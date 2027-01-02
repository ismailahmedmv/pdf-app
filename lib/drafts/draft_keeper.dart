import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../scan/scan_review.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/tool_work.dart';
import '../workspace/working_file.dart';
import 'draft.dart';
import 'draft_folder.dart';
import 'draft_seal.dart';

/// The tools that a draft can go on with, by the names it has for them. A panel has nothing to go on with.
final draftTools = {
  'comment': commentTool,
  'sign': signTool,
  'edit': editTool,
  'arrange': arrangeTool,
  'crop': cropTool,
  'scan': scanReviewTool,
};

/// What is open on a file.
typedef ToolState = ({DocumentTool? tool, QuickTool? quickTool, ToolWork? work});

/// Keeps the unfinished work of one open file on disk, because a phone may stop the app while it is not in sight, and
/// a computer may lose its power.
class DraftKeeper {
  DraftKeeper(this._file, {required this._toolState, required this._tell});
  final WorkingFile _file;
  final ToolState Function() _toolState;

  /// Shows a message to the person.
  final void Function(Wording message) _tell;

  /// Writes when the person rests for a moment, but does not wait for ever.
  static const _pause = Duration(seconds: 2), _longest = Duration(seconds: 10);

  /// A tool need not tell about every letter.
  static const _whileTyping = Duration(seconds: 5);

  /// The changed file and the files of its tool may take this much room together. What was opened comes on top, because
  /// it is no work of the person.
  @visibleForTesting
  static int maxSize = 300 * 1024 * 1024;

  /// While the open tool does not have its work back yet. The draft must stay as it is until then.
  bool isPaused = false;

  Timer? _soon, _latest;
  bool _isDisposed = false;

  /// Counts the attempts, because only the last one matters.
  int _attempt = 0;
  Future<void>? _newest;
  Set<Contents> _wanted = const {};

  /// The files of the open tool, so that none is written twice.
  List<({Uint8List bytes, Contents contents})> _toolFiles = const [];

  /// The work of the open tool as it was locked last, and what it was before that. It stays the same while nothing
  /// changes, so that it is not written again.
  ({DraftSeal seal, String plain, Uint8List text})? _sealed;

  /// See [Draft.locked].
  ({Contents open, Contents locked})? _locked;

  /// Why the last attempt failed, in words for the person. Null when it did not.
  Wording? _problem;
  bool _hasTold = false;

  bool get _hasWork => _file.isChanged || (_toolState().work?.hasChanges ?? false);

  /// To be called after every change.
  void changed() {
    if (isPaused || _isDisposed || _file.folder == null) return;
    // Nobody should be asked to go on with what is saved or undone.
    if (!_hasWork) return unawaited(keepNow());
    _soon?.cancel();
    _soon = Timer(_pause, keepNow);
    _latest ??= Timer(_longest, keepNow);
  }

  void dispose() {
    _isDisposed = true;
    _stopWaiting();
  }

  void _stopWaiting() {
    _soon?.cancel();
    _latest?.cancel();
    _latest = null;
  }

  /// One entry for each [keepNow] that runs at this moment, for all files, so that tests can wait for the disk.
  @visibleForTesting
  static final running = <Object>{};

  /// Writes what is new, or deletes the draft when there is no unfinished work. Gives the reason when that failed, about
  /// which the person hears only from the caller when this [isSilent].
  Future<Wording?> keepNow({bool isSilent = false}) async {
    final run = Object();
    running.add(run);
    try {
      _newest = _keepNow(isSilent: isSilent);
      // Another attempt may take over from this one.
      for (Future<void>? last; last != _newest;) {
        await (last = _newest);
      }
      return _problem;
    } finally {
      running.remove(run);
    }
  }

  Future<void> _keepNow({required bool isSilent}) async {
    final folder = _file.folder;
    if (isPaused || _isDisposed || folder == null) return;
    _stopWaiting();
    final attempt = ++_attempt;
    bool isLast() => attempt == _attempt;
    try {
      final draft = _hasWork ? await _makeDraft(isLast) : null;
      if (!isLast()) return;
      _wanted = draft?.contents ?? const {};
      if (draft == null) {
        // Their files go now, so the same work has to be written again.
        _locked = null;
        _sealed = null;
        _toolFiles = const [];
        await folder.deleteIndex();
      } else {
        if (draft.size > maxSize) return _fail((words) => words.tooBigToKeep, isSilent: isSilent);
        for (final contents in draft.contents) {
          await folder.put(contents);
          if (!isLast()) return;
        }
        _locked?.locked.release();
        for (final file in draft.sealed?.files ?? const <Contents>[]) {
          file.release();
        }
        // A long drawing makes a long text, so another isolate writes it.
        final text = await compute(jsonEncode, draft.toJson());
        await folder.writeIndex(text, draft.contents, isWanted: isLast);
      }
      await folder.keepOnly(() => {..._wanted, ..._file.contents});
      if (isLast()) {
        _problem = null;
        _hasTold = false;
      }
      if (isLast() && !_isDisposed && draft != null && _isTyping) _soon = Timer(_whileTyping, keepNow);
    } on MissingPluginException {
      // The app has no folder of its own here.
    } on Object catch (error) {
      if (!isLast() || folder.isClosed) return;
      _fail(reason(error), isSilent: isSilent);
    }
  }

  /// Why the work could not be kept, in words for the person.
  @visibleForTesting
  static Wording reason(Object error) => switch (error) {
    PdfEditException() => (words) => words.workNotLocked,
    FileSystemException(:final osError?) when _noRoom.contains(osError.errorCode) => (
      words,
    ) => words.noRoomToKeep,
    _ => (words) => words.workNotKept,
  };

  /// What a system says when the disk is full, or the part of it that this person may use.
  static final _noRoom = Platform.isWindows ? const {39, 112, 1295} : const {28, 69, 122};

  /// Null when there is nothing to keep. Only the last attempt remembers what it made, because the files of an older one may
  /// go at any moment.
  Future<Draft?> _makeDraft(bool Function() isLast) async {
    // All of this is from one moment.
    final state = _file.state;
    final open = _file.file;
    final password = _file.passwordForDraft;
    final (:tool, :quickTool, :work) = _toolState();
    final name = draftTools.keys.where((name) => draftTools[name] == tool).firstOrNull;
    final toolDraft = name != null && (work?.hasChanges ?? false) ? work!.draft : null;
    if (toolDraft == null && !_file.isChanged) return null;
    // Another isolate makes it, for the passwords of this moment.
    final seal = toolDraft == null ? null : await _file.findSeal();
    final sealed = toolDraft == null || seal == null ? null : await _seal(toolDraft, seal, isLast);
    if (!isLast()) return null;
    // What was locked before the password went cannot be read without it.
    if (sealed == null && _sealed != null) _toolFiles = const [];
    final files = [
      if (sealed == null)
        for (final file in toolDraft?.files ?? const <PdfFile>[])
          (name: file.name, contents: _known(file.bytes) ?? Contents(file.bytes)),
    ];
    if (sealed == null) {
      _sealed = null;
      _toolFiles = [for (final (name: _, :contents) in files) (bytes: contents.bytes!, contents: contents)];
    }

    if (password == null) {
      _locked = null;
    } else if (!identical(_locked?.open, state.now.contents)) {
      final bytes = await pdfEditor.setPassword(open, password, onlyForThisApp: true);
      _locked = (open: state.now.contents, locked: Contents(bytes));
    }
    return Draft(
      state,
      locked: _locked?.locked,
      tool: name,
      start: quickTool?.name,
      work: toolDraft == null || sealed != null ? null : (content: toolDraft.content, files: files),
      sealed: sealed,
    );
  }

  /// What was made of the same [bytes] the last time, unless its file went meanwhile.
  Contents? _known(Uint8List bytes) => _toolFiles
      .where((known) => known.contents.isInMemory || known.contents.fileName != null)
      .where((known) => known.bytes.length == bytes.length && listEquals(known.bytes, bytes))
      .firstOrNull
      ?.contents;

  /// Another isolate does the slow parts.
  Future<SealedWork> _seal(ToolDraft draft, DraftSeal seal, bool Function() isLast) async {
    final key = seal.key, locks = seal.locks;
    // What is known from before the file had a password is not locked.
    if (!identical(_sealed?.seal, seal)) _toolFiles = const [];
    final files = <({Uint8List bytes, Contents contents})>[];
    for (final PdfFile(:bytes) in draft.files) {
      final known =
          files.where((file) => identical(file.bytes, bytes)).firstOrNull?.contents ?? _known(bytes);
      files.add((
        bytes: bytes,
        contents: known ?? Contents(await compute(_lock, (bytes, key)), ending: 'locked'),
      ));
    }
    final names = [for (final file in draft.files) file.name];
    final plain = await compute(_textOf, (draft.content, names));
    final last = _sealed;
    final text = last != null && identical(last.seal, seal) && last.plain == plain
        ? last.text
        : await compute(_lock, (utf8.encode(plain), key));
    if (isLast()) {
      _sealed = (seal: seal, plain: plain, text: text);
      _toolFiles = files;
    }
    return SealedWork(text, locks, [for (final file in files) file.contents]);
  }

  static Uint8List _lock((Uint8List, Uint8List) task) => DraftSeal.lock(task.$1, task.$2);
  static String _textOf((Map<String, Object?>, List<String>) work) => SealedWork.textOf(work.$1, work.$2);

  static bool get _isTyping => primaryFocus?.context?.findAncestorStateOfType<EditableTextState>() != null;

  /// Tells the person only once until the work can be kept again, because they can do little about it.
  void _fail(Wording problem, {required bool isSilent}) {
    _problem = problem;
    if (_hasTold || isSilent) return;
    _hasTold = true;
    _tell(problem);
  }
}

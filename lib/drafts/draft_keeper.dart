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

  /// The files of the open tool, so that none is written twice. Those with a seal are locked with it.
  List<({DraftSeal? seal, Uint8List bytes, Contents contents})> _toolFiles = const [];

  /// Files of the open tool that are being locked, or were for an attempt that a newer one has overtaken. The newer one
  /// takes them over, because locking a large file again would take as long and as much memory again.
  final _locking = <({DraftSeal seal, Uint8List bytes, Future<Contents> contents})>[];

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
        _locking.clear();
        await folder.deleteIndex();
      } else {
        if (draft.size > maxSize) throw const _TooBig();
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
      if (!isLast()) return;
      _keepWritten();
      if (folder.isClosed) return;
      _fail(reason(error), isSilent: isSilent);
      await folder.keepOnly(() => {..._wanted, ..._file.contents});
    }
  }

  /// After an attempt that failed. What is on the disk already need not be made and written again, which matters when that
  /// is nearly full. The rest can be large, and nobody knows when the next attempt comes.
  void _keepWritten() {
    _sealed = null;
    _locking.clear();
    _toolFiles = [
      for (final file in _toolFiles)
        if (file.contents.fileName != null) file,
    ];
    if (_locked?.locked.fileName == null) _locked = null;
    _wanted = {for (final file in _toolFiles) file.contents, ?_locked?.locked};
    for (final contents in _wanted) {
      contents.release();
    }
  }

  /// Why the work could not be kept, in words for the person.
  @visibleForTesting
  static Wording reason(Object error) => switch (error) {
    _TooBig() => (words) => words.tooBigToKeep,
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
    // Before the work of locking it all. Locked files are a little larger.
    final added = Set<Uint8List>.identity()..addAll([...?toolDraft?.files.map((file) => file.bytes)]);
    if (added.fold(state.now.contents.size, (sum, bytes) => sum + bytes.length) > maxSize) {
      throw const _TooBig();
    }
    // Another isolate makes it, for the passwords of this moment.
    final seal = toolDraft == null ? null : await _file.findSeal();
    if (!isLast()) return null;
    final sealed = toolDraft == null || seal == null ? null : await _seal(toolDraft, seal, isLast);
    if (!isLast()) return null;
    final files = [
      if (sealed == null)
        for (final file in toolDraft?.files ?? const <PdfFile>[])
          (name: file.name, bytes: file.bytes, contents: _known(file.bytes, null) ?? Contents(file.bytes)),
    ];
    if (sealed == null) {
      _sealed = null;
      _locking.clear();
      _toolFiles = [
        for (final (name: _, :bytes, :contents) in files)
          (seal: null, bytes: contents.bytes ?? bytes, contents: contents),
      ];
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
      work: toolDraft == null || sealed != null
          ? null
          : (
              content: toolDraft.content,
              files: [for (final (:name, bytes: _, :contents) in files) (name: name, contents: contents)],
            ),
      sealed: sealed,
    );
  }

  /// What was made of the same [bytes] the last time, unless its file went meanwhile. What was locked with another [seal]
  /// cannot be read, and what was not locked at all must not stay.
  Contents? _known(Uint8List bytes, DraftSeal? seal) => _toolFiles
      .where((known) => identical(known.seal, seal))
      .where((known) => known.contents.isInMemory || known.contents.fileName != null)
      .where((known) => _areSame(known.bytes, bytes))
      .firstOrNull
      ?.contents;

  static bool _areSame(Uint8List a, Uint8List b) => a.length == b.length && listEquals(a, b);

  /// [bytes] locked with [seal], by this attempt or by one before it.
  Future<Contents> _lockOnce(Uint8List bytes, DraftSeal seal) {
    final known = _locking.where((file) => _areSame(file.bytes, bytes)).firstOrNull;
    if (known != null) return known.contents;
    final contents = lockFile(bytes, seal.key).then((locked) => Contents(locked, ending: 'locked'));
    _locking.add((seal: seal, bytes: bytes, contents: contents));
    // The next attempt tries again.
    contents.then<void>(
      (_) {},
      onError: (_) => _locking.removeWhere((file) => identical(file.contents, contents)),
    );
    return contents;
  }

  /// Another isolate does the slow parts. Null when a newer attempt has come meanwhile.
  Future<SealedWork?> _seal(ToolDraft draft, DraftSeal seal, bool Function() isLast) async {
    final key = seal.key, locks = seal.locks;
    _locking.removeWhere(
      (old) => !identical(old.seal, seal) || !draft.files.any((file) => _areSame(file.bytes, old.bytes)),
    );
    final files = <({DraftSeal seal, Uint8List bytes, Contents contents})>[];
    for (final PdfFile(:bytes) in draft.files) {
      files.add((seal: seal, bytes: bytes, contents: _known(bytes, seal) ?? await _lockOnce(bytes, seal)));
      if (!isLast()) return null;
    }
    final names = [for (final file in draft.files) file.name];
    final plain = await compute(_textOf, (draft.content, names));
    final last = _sealed;
    final text = last != null && identical(last.seal, seal) && last.plain == plain
        ? last.text
        : await compute(_lock, (utf8.encode(plain), key));
    if (!isLast()) return null;
    _sealed = (seal: seal, plain: plain, text: text);
    _toolFiles = files;
    _locking.clear();
    return SealedWork(text, locks, [for (final file in files) file.contents]);
  }

  /// Locks a file of a tool. Tests count how often.
  @visibleForTesting
  static Future<Uint8List> Function(Uint8List bytes, Uint8List key) lockFile = lockInIsolate;

  @visibleForTesting
  static Future<Uint8List> lockInIsolate(Uint8List bytes, Uint8List key) => compute(_lock, (bytes, key));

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

/// There is more work than [DraftKeeper.maxSize].
class _TooBig implements Exception {
  const _TooBig();
}

import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../files/reading_memory.dart';
import '../reader/reading_session.dart';
import 'page_order.dart';
import 'view_place.dart';

/// A state of an open file. States in which the pages are the same ones in the same order have the same [pages].
typedef _Version = ({PdfFile file, Set<String> changes, Object pages, _Move? move});

/// How the pages changed places since the state before, and what was remembered about them then.
typedef _Move = ({PageOrder order, ReadingNotes before});

/// A PDF that is open, with everything that was done to it. Nothing of that is on disk until a copy is saved.
class WorkingFile extends ChangeNotifier {
  WorkingFile._(OpenDocument opened, this._facts, this.reading, {required bool isNew})
    : _document = opened.document,
      _now = (file: opened.file, changes: const {}, pages: _firstPages, move: null),
      _saved = isNew ? null : opened.file;

  static const _firstPages = Object();

  /// Asks for a password when [file] needs one. Null when it cannot be opened, which the person has then been
  /// told, or when they turned back. A file [isNew] when this app has made it and the person has not saved it yet.
  static Future<WorkingFile?> open(BuildContext context, PdfFile file, {bool isNew = false}) async {
    final opened = await openDocument(context, file);
    if (opened == null) return null;
    final (facts, reading) = await (
      _inspect(opened.file),
      ReadingSession.start(readingMemory, opened.file),
    ).wait;
    return WorkingFile._(opened, facts, reading, isNew: isNew);
  }

  /// Null when it cannot be found out, which should not stop anyone from reading the file.
  static Future<PdfFacts?> _inspect(PdfFile file) async {
    try {
      return await pdfEditor.inspect(file);
    } on Object {
      return null;
    }
  }

  /// Together, the older versions may take this much memory. There is always one.
  @visibleForTesting
  static int roomForVersions = 300 * 1024 * 1024;

  /// The page in view, bookmarks and how pages are shown.
  final ReadingSession reading;

  PdfDocument _document;
  PdfFacts? _facts;
  _Version _now;
  final _before = <_Version>[];
  final _after = <_Version>[];

  /// Null while there is nothing on disk.
  PdfFile? _saved;

  /// The pages of the file that the reading notes are remembered for.
  Object _savedPages = _firstPages;
  bool _isClosed = false;

  /// Where the last view of the pages was. The next one starts there.
  ViewPlace? place;

  /// Another one after every change. Do not keep it, and do not dispose it.
  PdfDocument get document => _document;

  /// With everything that was done so far, under the name it was opened with.
  PdfFile get file => _now.file;

  /// What was opened, or the last copy that was saved. Null while there is nothing on disk.
  PdfFile? get saved => _saved;

  /// Whether [other] is the file that this one shows, apart from changes that are not saved.
  bool isFrom(PdfFile other) => _saved?.name == other.name && listEquals(_saved?.bytes, other.bytes);

  /// What the author allows, and more.
  PdfFacts? get facts => _facts;

  /// Whether this app has made the file and nothing of it is on disk yet.
  bool get isNew => _saved == null;

  bool get isChanged => !identical(_now.file.bytes, _saved?.bytes);
  bool get canUndo => _before.isNotEmpty;
  bool get canRedo => _after.isNotEmpty;

  /// What to save or share: the file with a name that says what was done. A new file has no original to tell it from.
  PdfFile get copy {
    if (!isChanged || isNew || _now.changes.isEmpty) return file;
    final named = nameCopy(file, _now.changes);
    // After going back from a saved copy and changing something else.
    return named.name == _saved?.name ? nameCopy(named, _now.changes) : named;
  }

  /// Like [copy], for a [changed] file that is only saved or shared. See [keep] for [change].
  PdfFile copyOf(PdfFile changed, String change) => nameCopy(changed, {..._now.changes, change});

  /// Makes [changed] the state of this file. [change] says in one or two words what was done, such as 'signed'.
  /// [order] says where the pages come from when they are no longer the same.
  Future<void> keep(PdfFile changed, String change, {PageOrder? order}) async {
    final last = _now;
    final notes = reading.notes;
    final isShown = await _show((
      file: PdfFile(name: file.name, bytes: changed.bytes, password: changed.password),
      changes: {..._now.changes, change},
      pages: order == null ? _now.pages : Object(),
      move: order == null ? null : (order: order, before: notes),
    ));
    if (!isShown) return;
    if (order != null) _followPages(notesAfter(notes, order));
    _before.add(last);
    _after.clear();
    var size = 0;
    final kept = _before.reversed
        .takeWhile((old) => (size += old.file.bytes.length) < roomForVersions)
        .length;
    if (kept < _before.length) _before.removeRange(0, _before.length - (kept == 0 ? 1 : kept));
    notifyListeners();
  }

  Future<void> undo() async {
    if (_before.isEmpty) return;
    final last = _now;
    final notes = reading.notes;
    if (!await _show(_before.last)) return;
    if (last.move case (:final order, :final before)) {
      _followPages(notesBefore(notes, order, before));
    }
    _before.removeLast();
    _after.add(last);
    notifyListeners();
  }

  Future<void> redo() async {
    if (_after.isEmpty) return;
    final last = _now;
    final (:file, :changes, :pages, :move) = _after.last;
    final notes = reading.notes;
    final again = move == null ? null : (order: move.order, before: notes);
    if (!await _show((file: file, changes: changes, pages: pages, move: again))) return;
    if (again != null) _followPages(notesAfter(notes, again.order));
    _after.removeLast();
    _before.add(last);
    notifyListeners();
  }

  void _followPages(ReadingNotes notes) {
    place = null;
    reading.followPages(notes, isOnDisk: _now.pages == _savedPages);
  }

  /// Opens the file again with the password of its owner, which lifts the limits that the author has set. They are back
  /// the next time that the person opens the file, because nothing keeps the password.
  Future<void> openAsOwner(String password) async {
    _Version owned(_Version version) => (
      file: version.file.withPassword(password),
      changes: version.changes,
      pages: version.pages,
      move: version.move,
    );
    if (!await _show(owned(_now))) return;
    _before.setAll(0, _before.map(owned).toList());
    _after.setAll(0, _after.map(owned).toList());
    notifyListeners();
  }

  /// The person has saved [saved], a copy of this file. It is the open file from now on.
  Future<void> markSaved(PdfFile saved) async {
    if (!identical(saved.bytes, file.bytes)) {
      if (!await _show((file: saved, changes: const {}, pages: _now.pages, move: null))) return;
      _before.clear();
      _after.clear();
    }
    _now = (file: saved.withPassword(file.password), changes: const {}, pages: _now.pages, move: _now.move);
    _saved = _now.file;
    _savedPages = _now.pages;
    unawaited(reading.goOnWith(saved));
    notifyListeners();
  }

  /// Opens [version] and puts it in the place of what is there now. False when this file was closed meanwhile.
  Future<bool> _show(_Version version) async {
    final password = version.file.password;
    var asked = 0;
    final opened = await PdfDocument.openData(
      version.file.bytes,
      sourceName: '${version.file.name}#${identityHashCode(version.file.bytes)}',
      firstAttemptByEmptyPassword: password == null,
      passwordProvider: () => asked++ == 0 ? password : null,
    );
    final facts = await _inspect(version.file);
    if (_isClosed) {
      await opened.dispose();
      return false;
    }
    final last = _document;
    _document = opened;
    _facts = facts;
    // A tool may have taken the password away. In a browser, the viewer does not know about it.
    final isLocked = opened.isEncrypted || (facts?.isEncrypted ?? true);
    _now = (
      file: version.file.withPassword(isLocked ? password : null),
      changes: version.changes,
      pages: version.pages,
      move: version.move,
    );
    // There may be fewer pages than before.
    final pageCount = opened.pages.length;
    if (reading.page > pageCount) reading.page = pageCount;
    if ((place?.page ?? 1) > pageCount) place = null;
    // The views of the last one go away with the next frame.
    WidgetsBinding.instance
      ..addPostFrameCallback((_) => last.dispose())
      ..ensureVisualUpdate();
    return true;
  }

  @override
  void dispose() {
    _isClosed = true;
    reading.dispose();
    _document.dispose();
    super.dispose();
  }
}

/// `lease.pdf` that was signed becomes `lease signed.pdf`, and `lease signed.pdf` becomes `lease signed 2.pdf`.
@visibleForTesting
PdfFile nameCopy(PdfFile file, Set<String> changes) {
  final change = changes.length == 1 ? changes.first : 'changed';
  final name = file.nameWithoutExtension;
  final again = RegExp(' ${RegExp.escape(change)}(?: (\\d{1,9}))?\$').firstMatch(name);
  if (again == null) return file.copyWith(name: copyName('$name.pdf', change));
  final number = int.parse(again[1] ?? '1') + 1;
  return file.copyWith(name: copyName('${name.substring(0, again.start)}.pdf', '$change $number'));
}

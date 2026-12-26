import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../files/reading_memory.dart';
import '../reader/reading_session.dart';
import 'view_place.dart';

/// A state of an open file.
typedef _Version = ({PdfFile file, Set<String> changes});

/// A PDF that is open, with everything that was done to it. Nothing of that is on disk until a copy is saved.
class WorkingFile extends ChangeNotifier {
  WorkingFile._(OpenDocument opened, this._facts, this.reading, {required bool isNew})
    : _document = opened.document,
      _now = (file: opened.file, changes: const {}),
      _saved = isNew ? null : opened.file;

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
    } on PdfEditException {
      return null;
    }
  }

  /// Together, the older versions may take this much memory. There is always one.
  static const _roomForVersions = 300 * 1024 * 1024;

  /// The page in view, bookmarks and how pages are shown.
  final ReadingSession reading;

  PdfDocument _document;
  PdfFacts? _facts;
  _Version _now;
  final _before = <_Version>[];
  final _after = <_Version>[];

  /// Null while there is nothing on disk.
  PdfFile? _saved;
  bool _isClosed = false;

  /// Where the last view of the pages was. The next one starts there.
  ViewPlace? place;

  /// Another one after every change. Do not keep it, and do not dispose it.
  PdfDocument get document => _document;

  /// With everything that was done so far, under the name it was opened with.
  PdfFile get file => _now.file;

  /// What the author allows, and more.
  PdfFacts? get facts => _facts;

  bool get isChanged => !identical(_now.file.bytes, _saved?.bytes);
  bool get canUndo => _before.isNotEmpty;
  bool get canRedo => _after.isNotEmpty;

  /// What to save or share: the file with a name that says what was done.
  PdfFile get copy => isChanged && _now.changes.isNotEmpty ? nameCopy(file, _now.changes) : file;

  /// Like [copy], for a [changed] file that is only saved or shared. See [keep] for [change].
  PdfFile copyOf(PdfFile changed, String change) => nameCopy(changed, {..._now.changes, change});

  /// Makes [changed] the state of this file. [change] says in one or two words what was done, such as 'signed'.
  Future<void> keep(PdfFile changed, String change) async {
    final last = _now;
    await _show((
      file: PdfFile(name: file.name, bytes: changed.bytes, password: changed.password),
      changes: {..._now.changes, change},
    ));
    _before.add(last);
    _after.clear();
    var size = 0;
    final kept = _before.reversed
        .takeWhile((old) => (size += old.file.bytes.length) < _roomForVersions)
        .length;
    if (kept < _before.length) _before.removeRange(0, _before.length - (kept == 0 ? 1 : kept));
    notifyListeners();
  }

  Future<void> undo() => _step(_before, _after);
  Future<void> redo() => _step(_after, _before);

  Future<void> _step(List<_Version> from, List<_Version> to) async {
    if (from.isEmpty) return;
    final last = _now;
    await _show(from.last);
    from.removeLast();
    to.add(last);
    notifyListeners();
  }

  /// The person has saved [saved], a copy of this file. It is the open file from now on.
  Future<void> markSaved(PdfFile saved) async {
    if (!identical(saved.bytes, file.bytes)) {
      await _show((file: saved, changes: const {}));
      _before.clear();
      _after.clear();
    }
    _now = (file: saved, changes: const {});
    _saved = saved;
    notifyListeners();
  }

  /// Opens [version] and puts it in the place of what is there now.
  Future<void> _show(_Version version) async {
    final password = version.file.password;
    var asked = 0;
    final opened = await PdfDocument.openData(
      version.file.bytes,
      sourceName: '${version.file.name}#${identityHashCode(version.file.bytes)}',
      passwordProvider: () => asked++ == 0 ? password : null,
    );
    final facts = await _inspect(version.file);
    if (_isClosed) {
      await opened.dispose();
      return;
    }
    final last = _document;
    _document = opened;
    _facts = facts;
    _now = version;
    // The views of the last one go away with the next frame.
    WidgetsBinding.instance
      ..addPostFrameCallback((_) => last.dispose())
      ..ensureVisualUpdate();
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
  final again = RegExp(' ${RegExp.escape(change)}(?: (\\d+))?\$').firstMatch(name);
  if (again == null) return file.copyWith(name: copyName(file.name, change));
  final number = int.parse(again[1] ?? '1') + 1;
  return file.copyWith(name: copyName('${name.substring(0, again.start)}.pdf', '$change $number'));
}

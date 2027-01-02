import 'dart:async';
import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../drafts/draft.dart';
import '../drafts/draft_folder.dart';
import '../drafts/draft_seal.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/content_key.dart';
import '../files/file_service.dart';
import '../files/reading_memory.dart';
import '../files/recent_files.dart';
import '../reader/reading_session.dart';
import '../words/words.dart';
import 'page_order.dart';
import 'view_place.dart';

/// A state of an open file. Every page has a number that it keeps for as long as the file is open. States in which the
/// pages are the same ones in the same order have the same list of [pages].
typedef _Version = ({
  String name,
  Contents contents,
  String? password,
  Set<String> changes,
  List<int> pages,
  _Move? move,
});

/// How the pages changed places since the state before, and what was remembered about them then.
typedef _Move = ({PageOrder order, ReadingNotes before});

/// A PDF that is open, with everything that was done to it. None of that is in a file of the person's own until a copy
/// is saved.
class WorkingFile extends ChangeNotifier {
  WorkingFile._(
    this._document,
    this._now,
    this._facts,
    this.reading, {
    this.folder,
    this.made,
    this._saved,
    this._password,
    this._seal,
    this._sealedWith = const {},
  }) : _savedPages = _saved?.pages ?? _now.pages,
       _nextPage = [..._now.pages, ...?_saved?.pages].fold(0, max) + 1;

  /// Asks for a password when [file] needs one. Null when it cannot be opened, which the person has then been
  /// told, or when they turned back. A file [isNew] when this app has made it and the person has not saved it yet.
  /// Older versions and unfinished work go into [folder].
  static Future<WorkingFile?> open(
    BuildContext context,
    PdfFile file, {
    bool isNew = false,
    DraftFolder? folder,
  }) async {
    final opened = await openDocument(context, file);
    if (opened == null) return null;
    final (facts, reading) = await (
      _inspect(opened.file, opened.document),
      ReadingSession.start(readingMemory, opened.file),
    ).wait;
    final PdfFile(:name, :bytes, :password) = opened.file;
    final version = (
      name: name,
      contents: Contents(bytes),
      password: password,
      changes: const <String>{},
      pages: _count(opened.document.pages.length),
      move: null,
    );
    return WorkingFile._(
      opened.document,
      version,
      facts,
      reading,
      folder: folder,
      made: isNew ? knownContentKey(bytes) : null,
      saved: isNew ? null : version,
      password: password,
    );
  }

  /// Opens a file as it was when [draft] was kept in [folder]. The open tool is left to the view, which gets the draft
  /// with its work unlocked.
  ///
  /// Asks for the password again. Null when the person turned back. Throws when something cannot be read.
  static Future<({WorkingFile file, Draft draft})?> goOn(
    BuildContext context,
    Draft draft,
    DraftFolder folder,
  ) async {
    final (:now, :changes, :saved, :made, :savedPages, :order, :page, :notes) = draft.file;
    final savedBytes = await saved?.contents.read();
    if (savedBytes != null) await saved!.contents.workOutKey(savedBytes);
    final kept = await (draft.locked ?? now.contents).read();
    if (!context.mounted) return null;
    Future<OpenDocument?> open(Uint8List bytes) => openDocument(
      context,
      PdfFile(name: now.name, bytes: bytes),
      onFailure: (message) => throw FormatException(message),
    );
    var opened = await open(kept);
    final password = opened?.file.password;
    DraftSeal? seal;
    var sealedWith = const <String>{};
    if (opened != null && draft.sealed != null) {
      final found = context.mounted ? await _openSeal(context, draft.sealed!, now.name, password) : null;
      if (found == null) {
        await opened.document.dispose();
        return null;
      }
      seal = found.seal;
      sealedWith = {found.password};
      DraftWork work;
      try {
        work = await draft.sealed!.open(seal);
      } on Object {
        // The view says that the work of the tool is not there.
        work = (content: const {}, files: const []);
      }
      draft = draft.opened(work);
    }
    var contents = now.contents;
    if (opened != null && draft.locked != null) {
      await opened.document.dispose();
      final bytes = await pdfEditor.setPassword(opened.file, null);
      contents = Contents(bytes);
      opened = context.mounted ? await open(bytes) : null;
    }
    if (opened == null) return null;
    final OpenDocument(:document, :file) = opened;
    contents.hold(file.bytes);
    final (facts, reading) = await (
      _inspect(file, document),
      ReadingSession.start(readingMemory, savedBytes == null ? file : file.copyWith(bytes: savedBytes)),
    ).wait;
    final before = reading.notes;
    final pageCount = document.pages.length;
    final shownPage = page.clamp(1, pageCount);
    if (notes == null) {
      reading.page = shownPage;
    } else {
      reading.followPages(notes.withPage(shownPage), isOnDisk: false);
    }
    final first = _count(saved == null ? pageCount : savedPages);
    var next = savedPages;
    final original = saved == null
        ? null
        : (
            name: saved.name,
            contents: saved.contents,
            password: password,
            changes: const <String>{},
            pages: first,
            move: null,
          );
    final version = (
      name: now.name,
      contents: contents,
      password: file.password,
      changes: changes,
      pages: order == null ? first : [for (final from in order) from ?? next++],
      move: order == null ? null : (order: order, before: before),
    );
    // Nobody knows the passwords of the other locks, and whether the file still has them. So later work gets a new key.
    if (seal != null && seal.locks.length > 1) seal = null;
    final result = WorkingFile._(
      document,
      version,
      facts,
      reading,
      folder: folder,
      made: made,
      saved: original,
      password: password,
      seal: seal,
      sealedWith: sealedWith,
    );
    if (original != null && result.isChanged) result._before.add(original);
    unawaited(result._putAway());
    return (file: result, draft: draft);
  }

  /// A file can have two passwords, and the person may have typed the other one this time. Then only the one from before
  /// unlocks the work. Gives the one that did. Null when the person turned back.
  static Future<({DraftSeal seal, String password})?> _openSeal(
    BuildContext context,
    SealedWork work,
    String name,
    String? password,
  ) async {
    var typed = password;
    while (true) {
      if (typed != null) {
        final seal = await DraftSeal.open(work.locks, typed);
        if (seal != null) return (seal: seal, password: typed);
      }
      if (!context.mounted) return null;
      typed = await askForPassword(context, name, problem: context.words.workHasOtherPassword);
      if (typed == null) return null;
    }
  }

  static List<int> _count(int pages) => List.generate(pages, (index) => index);

  /// Null when it cannot be found out, which should not stop anyone from using the file. Of a locked one, the limits
  /// have to be known.
  static Future<PdfFacts?> _inspect(PdfFile file, PdfDocument document) async {
    try {
      return await pdfEditor.inspect(file);
    } on Object {
      final isLocked = document.isEncrypted || saysLocked(file.bytes);
      return isLocked ? PdfFacts.unknown(pageCount: document.pages.length) : null;
    }
  }

  /// Together, the older versions may take this much room. There is always one. They are on disk where there is one, and
  /// a browser on a phone has little memory.
  @visibleForTesting
  static int roomForVersions = (kIsWeb && !ScreenKind.hasWindows ? 100 : 300) * 1024 * 1024;

  /// Where older versions and unfinished work are kept. Null in a browser.
  final DraftFolder? folder;

  /// What `contentKey` gives for a new file as the list of recent files has it: as this app has made it, or as it was
  /// when the person gave it a star later on. Null for other files, and when it is not in that list.
  String? made;

  /// The page in view, bookmarks and how pages are shown.
  final ReadingSession reading;

  PdfDocument _document;
  PdfFacts? _facts;

  /// Always in memory. The others are only on disk when they can be.
  _Version _now;
  final _before = <_Version>[];
  final _after = <_Version>[];

  /// Null while the person has no file of it.
  _Version? _saved;

  /// The pages of the file that the reading notes are remembered for.
  List<int> _savedPages;
  int _nextPage;

  /// Of what was opened, or saved last.
  String? _password;

  /// For each password of an owner that lifted limits, the one before it. Null for a file that opens without any.
  final _liftedFrom = <String, String?>{};
  DraftSeal? _seal;

  /// The passwords that [_seal] was last asked for, or the one that has opened it.
  Set<String> _sealedWith;
  bool _isClosed = false;

  /// Whether the person changes the file although there may be too little memory for that.
  bool goesOnWithLittleMemory = false;

  /// Where the last view of the pages was. The next one starts there.
  ViewPlace? place;

  /// Another one after every change. Do not keep it, and do not dispose it.
  PdfDocument get document => _document;

  /// With everything that was done so far, under the name it was opened with. It is the same object until that changes.
  PdfFile get file => _file;
  late PdfFile _file = _fileNow;
  PdfFile get _fileNow => PdfFile(name: _now.name, bytes: _now.contents.bytes!, password: _now.password);

  /// The state in view. Going back and forward between two states gives the same ones again.
  Contents get contentsNow => _now.contents;

  /// Whether [other] is the file that this one shows, apart from changes that are not saved.
  Future<bool> isFrom(PdfFile other) async {
    final saved = _saved;
    if (saved == null || saved.name != other.name || saved.contents.size != other.bytes.length) return false;
    try {
      return listEquals(await saved.contents.read(), other.bytes);
    } on Object {
      // Then it is opened once more, which does no harm.
      return false;
    }
  }

  _Version get _listed => _saved ?? _now;

  /// How the list of recent files knows this one. Changes that are not saved are not in that list.
  FileMark get mark => (name: _listed.name, content: (isNew ? made : null) ?? _listed.contents.key);

  int get listedSize => _listed.contents.size;

  /// What to put into that list when it is not there. Of a new file, that is the state in view.
  Future<PdfFile> readListed() async =>
      PdfFile(name: _listed.name, bytes: await _listed.contents.read(), password: _listed.password);

  /// What the author allows, and more. Null when nobody knows, and the file is not locked.
  PdfFacts? get facts => _facts;

  /// Whether the author allows only some uses to people without the owner password. Null when nobody knows.
  bool? get isLimited => _facts?.isKnown ?? false ? _facts!.limitsReaders : null;

  /// Whether this app has made the file and the person has not saved it yet.
  bool get isNew => _saved == null;

  bool get isChanged => !identical(_now.contents, _saved?.contents);
  bool get canUndo => _before.isNotEmpty;
  bool get canRedo => _after.isNotEmpty;

  /// What to save or share: the file with a name that says what was done. A new file has no original to tell it from.
  PdfFile get copy {
    if (!isChanged || isNew || _now.changes.isEmpty) return file;
    final named = nameCopy(file, _now.changes);
    // After going back from a saved copy and changing something else.
    return named.name == _saved?.name ? nameCopy(named, _now.changes) : named;
  }

  /// A [copy] with these [bytes], in which the answers of the form are locked.
  PdfFile lockedCopy(Uint8List bytes) => nameCopy(copy.copyWith(bytes: bytes), const {'final'});

  /// Like [copy], for a [changed] file that is only saved or shared. See [keep] for [change].
  PdfFile copyOf(PdfFile changed, String change) => nameCopy(changed, {..._now.changes, change});

  /// Makes [changed] the state of this file. [change] says in one or two words what was done, such as 'signed'.
  /// [order] says where the pages come from when they are no longer the same.
  Future<void> keep(PdfFile changed, String change, {PageOrder? order}) async {
    final last = _now;
    final notes = reading.notes;
    final isShown = await _show((
      name: last.name,
      contents: Contents(changed.bytes),
      password: changed.password,
      changes: {...last.changes, change},
      pages: order == null
          ? last.pages
          : [for (final from in order) from == null ? _nextPage++ : last.pages[from]],
      move: order == null ? null : (order: order, before: notes),
    ));
    if (!isShown) return;
    if (order != null) _followPages(notesAfter(notes, order));
    _before.add(last);
    _after.clear();
    var size = 0;
    final kept = _before.reversed.takeWhile((old) => (size += old.contents.size) < roomForVersions).length;
    if (kept < _before.length) _before.removeRange(0, _before.length - (kept == 0 ? 1 : kept));
    _changed();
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
    _changed();
  }

  Future<void> redo() async {
    if (_after.isEmpty) return;
    final last = _now;
    final next = _after.last;
    final notes = reading.notes;
    final again = next.move == null ? null : (order: next.move!.order, before: notes);
    final isShown = await _show((
      name: next.name,
      contents: next.contents,
      password: next.password,
      changes: next.changes,
      pages: next.pages,
      move: again,
    ));
    if (!isShown) return;
    if (again != null) _followPages(notesAfter(notes, again.order));
    _after.removeLast();
    _before.add(last);
    _changed();
  }

  void _followPages(ReadingNotes notes) {
    place = null;
    reading.followPages(notes, isOnDisk: _now.pages == _savedPages);
  }

  /// Opens the file again with the password of its owner, which lifts the limits that the author has set. They are back
  /// the next time that the person opens the file, because nothing keeps the password.
  Future<void> openAsOwner(String password) async {
    final last = _now.password;
    _Version owned(_Version version) {
      final (:name, :contents, password: old, :changes, :pages, :move) = version;
      // A tool may have made a version without a password, or from another file that has its own.
      if (old != last) return version;
      return (name: name, contents: contents, password: password, changes: changes, pages: pages, move: move);
    }

    final saved = _saved;
    if (!await _show(owned(_now))) return;
    if (password != last) _liftedFrom[password] = last;
    _saved = saved == null ? null : owned(saved);
    _before.setAll(0, _before.map(owned).toList());
    _after.setAll(0, _after.map(owned).toList());
    notifyListeners();
  }

  /// The person has saved [saved], a copy of this file. It is the open file from now on.
  Future<void> markSaved(PdfFile saved) async {
    if (!identical(saved.bytes, _now.contents.bytes)) {
      final isShown = await _show((
        name: saved.name,
        contents: Contents(saved.bytes),
        password: saved.password,
        changes: const {},
        pages: _now.pages,
        move: null,
      ));
      if (!isShown) return;
      _before.clear();
      _after.clear();
    }
    final (name: _, :contents, :password, changes: _, :pages, :move) = _now;
    _now = (
      name: saved.name,
      contents: contents,
      password: password,
      changes: const {},
      pages: pages,
      move: move,
    );
    _file = _fileNow;
    _saved = _now;
    _savedPages = pages;
    _password = password;
    unawaited(reading.goOnWith(saved));
    _changed();
  }

  void _changed() {
    notifyListeners();
    unawaited(_putAway());
  }

  /// Opens [version] and puts it in the place of what is there now. False when this file was closed meanwhile.
  Future<bool> _show(_Version version) async {
    final (:name, :contents, :password, :changes, :pages, :move) = version;
    final bytes = await contents.read();
    var asked = 0;
    final opened = await PdfDocument.openData(
      bytes,
      sourceName: '$name#${identityHashCode(bytes)}',
      firstAttemptByEmptyPassword: password == null,
      maxSizeToCacheOnMemory: largestCopy,
      passwordProvider: () => asked++ == 0 ? password : null,
    );
    final facts = await _inspect(PdfFile(name: name, bytes: bytes, password: password), opened);
    if (_isClosed) {
      await opened.dispose();
      return false;
    }
    final last = _document;
    _document = opened;
    _facts = facts;
    contents.hold(bytes);
    // A tool may have taken the password away. In a browser, the viewer does not know about it.
    final isLocked = opened.isEncrypted || (facts?.isEncrypted ?? true);
    final pageCount = opened.pages.length;
    _now = (
      name: name,
      contents: contents,
      password: isLocked ? password : null,
      changes: changes,
      // Not every tool says how it changed the pages.
      pages: pages.length == pageCount ? pages : [for (var i = 0; i < pageCount; i++) _nextPage++],
      move: move,
    );
    _file = _fileNow;
    // There may be fewer pages than before.
    if (reading.page > pageCount) reading.page = pageCount;
    if ((place?.page ?? 1) > pageCount) place = null;
    // The views of the last one go away with the next frame.
    WidgetsBinding.instance
      ..addPostFrameCallback((_) => last.dispose())
      ..ensureVisualUpdate();
    return true;
  }

  // On disk

  /// All contents that this file can still show.
  Set<Contents> get contents => {
    for (final version in [_now, ?_saved, ..._before, ..._after]) version.contents,
  };

  /// Leaves only the state in view in memory. The others stay there too when they cannot be written.
  Future<void> _putAway() async {
    final folder = this.folder;
    if (folder == null) return;
    for (final version in [?_saved, ..._before, ..._after]) {
      if (identical(version.contents, _now.contents) || !version.contents.isInMemory) continue;
      // Nobody should find the pages without the password that they had.
      if (version.password == null && _password != null) continue;
      try {
        await folder.put(version.contents);
      } on Object {
        return;
      }
      if (!identical(version.contents, _now.contents)) version.contents.release();
    }
  }

  /// The password to lock a draft with. Null when the file has one, or never had any.
  String? get passwordForDraft => _now.password == null ? _password : null;

  /// What locks the work of a tool in a draft. Null for a file that everybody can open, also when its owner has a password:
  /// nothing asks for that one when the person goes on.
  ///
  /// It is for the passwords of the moment when this is called. Making it takes a while.
  Future<DraftSeal?> findSeal() async {
    final passwords = <String>{};
    if (passwordForDraft case final password?) {
      passwords.add(password);
    } else {
      var password = _now.password;
      while (password != null && passwords.add(password) && _liftedFrom.containsKey(password)) {
        password = _liftedFrom[password];
      }
      if (password == null) return null;
    }
    // A password that the file no longer has opens nothing new.
    if (!passwords.containsAll(_sealedWith)) _seal = null;
    _sealedWith = passwords;
    final seal = _seal ??= DraftSeal();
    await passwords.map(seal.add).wait;
    return seal;
  }

  /// For a draft.
  FileState get state {
    final saved = _saved;
    final isSamePages = _now.pages == _savedPages;
    final places = {for (final (index, page) in _savedPages.indexed) page: index};
    return (
      now: (name: _now.name, contents: _now.contents),
      changes: _now.changes,
      saved: saved == null ? null : (name: saved.name, contents: saved.contents),
      made: made,
      savedPages: saved == null ? _now.pages.length : _savedPages.length,
      order: saved == null || isSamePages ? null : [for (final page in _now.pages) places[page]],
      page: reading.page,
      notes: saved != null && isSamePages ? null : reading.notes,
    );
  }

  @override
  void dispose() {
    _isClosed = true;
    reading.dispose();
    _document.dispose();
    super.dispose();
  }
}

/// Whether [pdf] says that it is locked. In a browser, the viewer does not know about it.
@visibleForTesting
bool saysLocked(Uint8List pdf) {
  // With one more letter it is another word, such as `/EncryptMetadata`.
  final word = RegExp('/Encrypt(?![A-Za-z])');
  final slash = '/'.codeUnitAt(0);
  for (var at = pdf.indexOf(slash); at >= 0; at = pdf.indexOf(slash, at + 1)) {
    if (word.matchAsPrefix(String.fromCharCodes(pdf, at, min(at + 9, pdf.length))) != null) return true;
  }
  return false;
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

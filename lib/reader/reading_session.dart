import 'dart:async';

import 'package:flutter/foundation.dart';

import '../core/pdf_file.dart';
import '../files/content_key.dart';
import '../files/reading_memory.dart';

/// Reading one file: where the person is, their bookmarks, and how pages are shown. Keeps all of it in a
/// [ReadingMemory].
class ReadingSession extends ChangeNotifier {
  ReadingSession._(this._memory, this._key, this._notes) : _page = _notes.page {
    _wasRemembered = isRemembered;
    _settings.addListener(_followSettings);
    _memory.forgotten.addListener(_forget);
  }

  /// Starts with nothing remembered when the memory does not work, because reading matters more.
  static Future<ReadingSession> start(ReadingMemory memory, PdfFile file) async {
    final key = await contentKey(file.bytes);
    var notes = const ReadingNotes();
    try {
      await memory.settings();
      notes = await memory.notesOf(key);
    } on Object {
      // See above.
    }
    return ReadingSession._(memory, key, notes);
  }

  /// How long the person stays on a page before it is kept as their place.
  static const _pause = Duration(milliseconds: 500);

  final ReadingMemory _memory;
  String _key;
  ReadingNotes _notes;
  int _page;
  Timer? _timer;

  /// The page in view when the person had everything about this file deleted. It is kept again after they have gone on
  /// reading, and not because they close the file.
  int? _forgottenPage;

  /// Whether the notes are about the pages as they are on disk. Only then they are remembered.
  bool _areKept = true;

  /// The same for all open files, so they change together.
  ValueListenable<ReadingSettings> get _settings => _memory.current;

  /// Whether the page and the bookmarks are there next time. The person can turn that off in the settings.
  bool get isRemembered => _settings.value.keepsFiles;
  late bool _wasRemembered;

  void _followSettings() {
    if (isRemembered && !_wasRemembered) {
      // What the person has marked meanwhile. As in [savePage].
      final notes = this.notes;
      unawaited(_changeNotes((_) => notes).catchError((Object _) {}));
    }
    _wasRemembered = isRemembered;
    notifyListeners();
  }

  void _forget() {
    if (!_memory.forgotten.value(_key)) return;
    _timer?.cancel();
    _notes = const ReadingNotes();
    _forgottenPage = _page;
    notifyListeners();
  }

  bool get darkPages => _settings.value.darkPages;
  bool get onePage => _settings.value.onePage;

  /// The page in view, counted from 1. At the start, the one where the person stopped last time.
  int get page => _page;

  ReadingNotes get notes => _notes.withPage(_page);
  List<Bookmark> get bookmarks => _notes.bookmarks;
  Bookmark? bookmarkOn(int page) => _notes.bookmarkOn(page);

  @override
  void dispose() {
    _settings.removeListener(_followSettings);
    _memory.forgotten.removeListener(_forget);
    unawaited(savePage());
    super.dispose();
  }

  set page(int page) {
    if (page == _page) return;
    _page = page;
    _forgottenPage = null;
    _timer?.cancel();
    _timer = Timer(_pause, savePage);
  }

  /// Keeps the page now, for when the app may not get another chance.
  Future<void> savePage() async {
    _timer?.cancel();
    final page = _page;
    if (page == _forgottenPage || page == 1 && _notes.isEmpty) return;
    try {
      await _changeNotes((notes) => notes.withPage(page));
    } on Object {
      // The person can still find the page by its number.
    }
  }

  /// The pages have changed places, and [notes] say where the place and the bookmarks are now. They are remembered when
  /// the file [isOnDisk] that way, or else as soon as a copy is saved.
  void followPages(ReadingNotes notes, {required bool isOnDisk}) {
    unawaited(savePage());
    _areKept = isOnDisk;
    _notes = notes;
    _page = notes.page;
    // As in [savePage].
    unawaited(_changeNotes((_) => notes).catchError((Object _) {}));
    notifyListeners();
  }

  /// From now on the person reads [copy], which starts with the same page and bookmarks.
  Future<void> goOnWith(PdfFile copy) async {
    await savePage();
    try {
      _key = await contentKey(copy.bytes);
      _areKept = true;
      await _changeNotes((_) => _notes);
    } on Object {
      // As in [savePage].
    }
  }

  Future<void> setDarkPages(bool darkPages) => _changeSettings((old) => old.copyWith(darkPages: darkPages));

  Future<void> setOnePage(bool onePage) => _changeSettings((old) => old.copyWith(onePage: onePage));

  /// Takes effect at once. Throws when it will not be there next time.
  Future<void> setBookmark(Bookmark bookmark) {
    final saved = _changeNotes((notes) => notes.withBookmark(bookmark));
    notifyListeners();
    return saved;
  }

  /// Like [setBookmark].
  Future<void> removeBookmark(int page) {
    final saved = _changeNotes((notes) => notes.withoutBookmark(page));
    notifyListeners();
    return saved;
  }

  Future<void> _changeNotes(ReadingNotes Function(ReadingNotes old) change) {
    _notes = change(_notes);
    _forgottenPage = null;
    return _areKept ? _memory.changeNotes(_key, change) : Future.value();
  }

  Future<void> _changeSettings(ReadingSettings Function(ReadingSettings old) change) async {
    try {
      await _memory.changeSettings(change);
    } on Object {
      // The switch still works for this file.
    }
  }
}

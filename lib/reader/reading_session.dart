import 'dart:async';

import 'package:flutter/foundation.dart';

import '../core/pdf_file.dart';
import '../files/content_key.dart';
import '../files/reading_memory.dart';

/// Reading one file: where the person is, their bookmarks, and how pages are shown. Keeps all of it in a
/// [ReadingMemory].
class ReadingSession extends ChangeNotifier {
  ReadingSession._(this._memory, this._key, this._settings, this._notes) : _page = _notes.page;

  /// Starts with nothing remembered when the memory does not work, because reading matters more.
  static Future<ReadingSession> start(ReadingMemory memory, PdfFile file) async {
    final key = await contentKey(file.bytes);
    var settings = const ReadingSettings();
    var notes = const ReadingNotes();
    try {
      settings = await memory.settings();
      notes = await memory.notesOf(key);
    } on Object {
      // See above.
    }
    return ReadingSession._(memory, key, settings, notes);
  }

  /// How long the person stays on a page before it is kept as their place.
  static const _pause = Duration(milliseconds: 500);

  final ReadingMemory _memory;
  final String _key;
  ReadingSettings _settings;
  ReadingNotes _notes;
  int _page;
  Timer? _timer;

  bool get darkPages => _settings.darkPages;
  bool get onePage => _settings.onePage;

  /// The page in view, counted from 1. At the start, the one where the person stopped last time.
  int get page => _page;

  List<Bookmark> get bookmarks => _notes.bookmarks;
  Bookmark? bookmarkOn(int page) => _notes.bookmarkOn(page);

  @override
  void dispose() {
    unawaited(savePage());
    super.dispose();
  }

  set page(int page) {
    if (page == _page) return;
    _page = page;
    _timer?.cancel();
    _timer = Timer(_pause, savePage);
  }

  /// Keeps the page now, for when the app may not get another chance.
  Future<void> savePage() async {
    _timer?.cancel();
    final page = _page;
    if (page == 1 && _notes.isEmpty) return;
    try {
      await _changeNotes((notes) => notes.withPage(page));
    } on Object {
      // The person can still find the page by its number.
    }
  }

  Future<void> setDarkPages(bool darkPages) =>
      _changeSettings((old) => ReadingSettings(darkPages: darkPages, onePage: old.onePage));

  Future<void> setOnePage(bool onePage) =>
      _changeSettings((old) => ReadingSettings(darkPages: old.darkPages, onePage: onePage));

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
    return _memory.changeNotes(_key, change);
  }

  Future<void> _changeSettings(ReadingSettings Function(ReadingSettings old) change) async {
    _settings = change(_settings);
    notifyListeners();
    try {
      await _memory.changeSettings(change);
    } on Object {
      // The switch still works for this file.
    }
  }
}

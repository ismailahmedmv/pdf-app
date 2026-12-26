import 'dart:convert';

import 'app_storage.dart';

/// How the person likes to read, for all files.
class ReadingSettings {
  const ReadingSettings({this.darkPages = false, this.onePage = false});

  ReadingSettings.fromJson(Map<String, Object?> json)
    : darkPages = json['darkPages'] == true,
      onePage = json['onePage'] == true;

  final bool darkPages;

  /// One page at a time, instead of scrolling through all of them.
  final bool onePage;

  Map<String, Object?> toJson() => {'darkPages': darkPages, 'onePage': onePage};
}

/// The person's own mark on a page. It is kept in the app, never in the PDF.
class Bookmark {
  const Bookmark(this.page, [this.name = '']);

  /// Counted from 1.
  final int page;

  /// Empty when the person gave none.
  final String name;
}

/// What the app remembers about one file. It never changes; a change makes new notes.
class ReadingNotes {
  const ReadingNotes({this.page = 1, this.bookmarks = const []});

  factory ReadingNotes.fromJson(Map<String, Object?> json) {
    var notes = ReadingNotes(page: json['page'] as int? ?? 1);
    for (final item in json['bookmarks'] as List<Object?>? ?? const []) {
      final bookmark = item! as Map<String, Object?>;
      notes = notes.withBookmark(Bookmark(bookmark['page']! as int, bookmark['name'] as String? ?? ''));
    }
    return notes;
  }

  /// Where the person stopped, counted from 1.
  final int page;

  /// In page order, at most one on each page.
  final List<Bookmark> bookmarks;

  bool get isEmpty => page == 1 && bookmarks.isEmpty;

  Bookmark? bookmarkOn(int page) => bookmarks.where((bookmark) => bookmark.page == page).firstOrNull;

  ReadingNotes withPage(int page) => ReadingNotes(page: page, bookmarks: bookmarks);

  /// Takes the place of a bookmark that is on the same page.
  ReadingNotes withBookmark(Bookmark bookmark) => ReadingNotes(
    page: page,
    bookmarks: [
      ...bookmarks.where((other) => other.page < bookmark.page),
      bookmark,
      ...bookmarks.where((other) => other.page > bookmark.page),
    ],
  );

  ReadingNotes withoutBookmark(int page) =>
      ReadingNotes(page: this.page, bookmarks: [...bookmarks.where((bookmark) => bookmark.page != page)]);

  Map<String, Object?> toJson() => {
    'page': page,
    if (bookmarks.isNotEmpty)
      'bookmarks': [
        for (final bookmark in bookmarks)
          {'page': bookmark.page, if (bookmark.name.isNotEmpty) 'name': bookmark.name},
      ],
  };
}

/// What the app remembers about reading: the settings, and for each file the page and the bookmarks.
///
/// Files are known by what `contentKey` gives for them, so their names are not kept here.
/// Every change starts from what is stored, because another window of the app
/// may have changed it. Methods throw when the storage does not work.
class ReadingMemory {
  ReadingMemory({AppStorage? storage, this.maxFiles = 200}) : _storage = storage ?? createAppStorage();

  /// The file not read for the longest time is forgotten first, those without bookmarks before the others.
  final int maxFiles;
  final AppStorage _storage;
  final _queue = ChangeQueue();

  static const _settingsName = 'reading_settings.json';
  static const _notesName = 'reading_notes.json';

  Future<ReadingSettings> settings() => _queue.add(_readSettings);

  Future<void> changeSettings(ReadingSettings Function(ReadingSettings old) change) =>
      _queue.add(() async => _storage.write(_settingsName, jsonEncode(change(await _readSettings()))));

  Future<ReadingSettings> _readSettings() async =>
      ReadingSettings.fromJson(_parse(await _storage.read(_settingsName)));

  Future<ReadingNotes> notesOf(String file) =>
      _queue.add(() async => (await _readNotes())[file] ?? const ReadingNotes());

  Future<void> changeNotes(String file, ReadingNotes Function(ReadingNotes old) change) =>
      _changeAll((files) {
        // Taken out and put back, because the file read last goes last.
        final notes = change(files.remove(file) ?? const ReadingNotes());
        if (!notes.isEmpty) files[file] = notes;
        while (files.length > maxFiles) {
          final others = files.keys.where((key) => files[key]!.bookmarks.isEmpty && key != file);
          files.remove(others.firstOrNull ?? files.keys.first);
        }
      });

  Future<void> forget(String file) => _changeAll((files) => files.remove(file));

  Future<void> forgetAll({Set<String> except = const {}}) =>
      _changeAll((files) => files.removeWhere((key, _) => !except.contains(key)));

  Future<void> _changeAll(void Function(Map<String, ReadingNotes> files) change) => _queue.add(() async {
    final files = await _readNotes();
    change(files);
    await _storage.write(_notesName, jsonEncode(files));
  });

  Future<Map<String, ReadingNotes>> _readNotes() async {
    final files = <String, ReadingNotes>{};
    for (final MapEntry(:key, :value) in _parse(await _storage.read(_notesName)).entries) {
      try {
        files[key] = ReadingNotes.fromJson(value! as Map<String, Object?>);
      } on Object {
        // One damaged entry must not cost the others.
      }
    }
    return files;
  }

  static Map<String, Object?> _parse(String? text) {
    try {
      return text == null ? {} : jsonDecode(text) as Map<String, Object?>;
    } on Object {
      return {};
    }
  }
}

/// Used by the whole app. Tests may replace it.
ReadingMemory readingMemory = ReadingMemory();

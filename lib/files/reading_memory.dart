import 'dart:convert';

import 'package:flutter/foundation.dart';

import '../arrange/picture_page.dart';
import '../words/words.dart';
import 'app_storage.dart';

/// What the person has chosen for the whole app.
@immutable
class ReadingSettings {
  const ReadingSettings({
    this.darkPages = false,
    this.onePage = false,
    this.language,
    this.keepsFiles = true,
    this.knowsSigning = false,
    this.photoPages,
  });

  ReadingSettings.fromJson(Map<String, Object?> json)
    : darkPages = json['darkPages'] == true,
      onePage = json['onePage'] == true,
      language = AppLanguage.values.asNameMap()[json['language']],
      keepsFiles = json['keepsFiles'] != false,
      knowsSigning = json['knowsSigning'] == true,
      photoPages = PhotoPages.values.asNameMap()[json['photoPages']];

  final bool darkPages;

  /// One page at a time, instead of scrolling through all of them.
  final bool onePage;

  /// Null until the person has chosen one. The home screen asks for it then.
  final AppLanguage? language;

  /// Whether there is a list of recent files, with a private copy, the page and the bookmarks of each.
  final bool keepsFiles;

  /// Whether the person has filled in or placed something before, and so needs no hint how to begin.
  final bool knowsSigning;

  /// What the person last wanted the pages of photos to look like. Null when nobody has asked yet.
  final PhotoPages? photoPages;

  ReadingSettings copyWith({
    bool? darkPages,
    bool? onePage,
    AppLanguage? language,
    bool? keepsFiles,
    bool? knowsSigning,
    PhotoPages? photoPages,
  }) => ReadingSettings(
    darkPages: darkPages ?? this.darkPages,
    onePage: onePage ?? this.onePage,
    language: language ?? this.language,
    keepsFiles: keepsFiles ?? this.keepsFiles,
    knowsSigning: knowsSigning ?? this.knowsSigning,
    photoPages: photoPages ?? this.photoPages,
  );

  Map<String, Object?> toJson() => {
    'darkPages': darkPages,
    'onePage': onePage,
    // Left out until it is chosen. Settings from before there was a question always have it, so nobody who has changed
    // any of them is asked.
    'language': ?language?.name,
    'keepsFiles': keepsFiles,
    if (knowsSigning) 'knowsSigning': true,
    'photoPages': ?photoPages?.name,
  };

  (bool, bool, AppLanguage?, bool, bool, PhotoPages?) get _all =>
      (darkPages, onePage, language, keepsFiles, knowsSigning, photoPages);

  @override
  bool operator ==(Object other) => other is ReadingSettings && other._all == _all;
  @override
  int get hashCode => _all.hashCode;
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

  /// The settings as last read or changed, the same for the whole app.
  ValueListenable<ReadingSettings> get current => _current;
  final _current = ValueNotifier(const ReadingSettings());

  /// How many changes are not written yet. [current] has them already, so what is read meanwhile is too old for it.
  int _waiting = 0;

  Future<ReadingSettings> settings() => _queue.add(() async {
    final stored = await _readSettings();
    if (_waiting == 0) _current.value = stored;
    return stored;
  });

  /// Takes effect at once, also when it cannot be kept for the next time.
  Future<void> changeSettings(ReadingSettings Function(ReadingSettings old) change) {
    _waiting++;
    final before = _current.value;
    final now = change(before);
    final written = _queue.add(() async {
      try {
        final changed = change(await _readSettings());
        await _storage.write(_settingsName, jsonEncode(changed));
        _unwrittenLanguage = null;
        if (_waiting == 1) _current.value = changed;
      } on Object {
        if (now.language != before.language) _unwrittenLanguage = now.language;
        rethrow;
      } finally {
        _waiting--;
      }
    });
    // Comes last, so that what others then keep is written with the new settings.
    _current.value = now;
    return written;
  }

  /// A language that could not be written. It stays until the app is closed, and goes with the next change that can be
  /// written, so that the words do not change back while somebody reads them.
  AppLanguage? _unwrittenLanguage;

  /// A person who has chosen a language is not asked again, whatever is stored.
  Future<ReadingSettings> _readSettings() async {
    final stored = ReadingSettings.fromJson(_parse(await _storage.read(_settingsName)));
    return stored.copyWith(language: _unwrittenLanguage ?? stored.language ?? _current.value.language);
  }

  Future<ReadingNotes> notesOf(String file) =>
      _queue.add(() async => (await _readNotes())[file] ?? const ReadingNotes());

  /// Does nothing while the person wants nothing to be kept about files.
  Future<void> changeNotes(String file, ReadingNotes Function(ReadingNotes old) change) =>
      _queue.add(() async {
        if (!(await _readSettings()).keepsFiles) return;
        await _changeAll((files) {
          // Taken out and put back, because the file read last goes last.
          final notes = change(files.remove(file) ?? const ReadingNotes());
          if (!notes.isEmpty) files[file] = notes;
          while (files.length > maxFiles) {
            final others = files.keys.where((key) => files[key]!.bookmarks.isEmpty && key != file);
            files.remove(others.firstOrNull ?? files.keys.first);
          }
        });
      });

  Future<void> forget(String file) => _forget((other) => other == file);

  Future<void> forgetAll({Set<String> except = const {}}) => _forget((file) => !except.contains(file));

  Future<void> _forget(bool Function(String file) isMeant) => _queue.add(() async {
    await _changeAll((files) => files.removeWhere((file, _) => isMeant(file)));
    _forgotten.value = isMeant;
  });

  /// Says of each file whether it was meant when the person last had something forgotten. An open file must not bring
  /// that back.
  ValueListenable<bool Function(String file)> get forgotten => _forgotten;
  final _forgotten = ValueNotifier<bool Function(String file)>((_) => false);

  /// For how many files something is remembered, with how many bookmarks, and how much room that takes.
  Future<({int files, int bookmarks, int size})> extent() => _queue.add(() async {
    final files = await _readNotes();
    return (
      files: files.length,
      bookmarks: files.values.fold(0, (sum, notes) => sum + notes.bookmarks.length),
      size: files.isEmpty ? 0 : utf8.encode(await _storage.read(_notesName) ?? '').length,
    );
  });

  Future<void> _changeAll(void Function(Map<String, ReadingNotes> files) change) async {
    final files = await _readNotes();
    change(files);
    await _storage.write(_notesName, jsonEncode(files));
  }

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

import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/arrange/picture_page.dart';
import 'package:pdf_app/files/app_storage_native.dart';
import 'package:pdf_app/files/content_key.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/words/words.dart';

void main() {
  late Directory dir;
  setUp(() => dir = Directory.systemTemp.createTempSync('memory'));
  tearDown(() => dir.deleteSync(recursive: true));

  ReadingMemory open({int maxFiles = 200}) =>
      ReadingMemory(storage: FolderStorage(() async => dir), maxFiles: maxFiles);
  File notesFile() => File('${dir.path}/reading_notes.json');
  List<(int, String)> marks(ReadingNotes notes) => [for (final b in notes.bookmarks) (b.page, b.name)];

  test('the key depends on every byte and on nothing else', () async {
    final bytes = Uint8List.fromList(List.generate(1003, (i) => i * 7 & 0xff));
    final key = await contentKey(bytes);
    expect(await contentKey(Uint8List.fromList(bytes)), key);
    // Also where the bytes do not start at a whole word in memory.
    expect(await contentKey(Uint8List.sublistView(Uint8List.fromList([1, 2, 3, ...bytes]), 3)), key);
    final others = {
      for (var i = 0; i < bytes.length; i++) await contentKey(Uint8List.fromList(bytes)..[i] ^= 1),
      await contentKey(Uint8List.sublistView(bytes, 0, 1002)),
      await contentKey(Uint8List.fromList([...bytes, 0])),
    };
    expect(others, hasLength(1005));
    expect(others, isNot(contains(key)));
    // A change to the calculation would lose every place and bookmark.
    expect(await contentKey(Uint8List.fromList(utf8.encode('%PDF-1.7 sample'))), '3ec5b491726bcdba-15');
  });

  test('a large file is read in parts and its end counts', () async {
    final bytes = Uint8List(9 * 1024 * 1024);
    final key = await contentKey(bytes);
    expect(await contentKey(Uint8List(9 * 1024 * 1024)..last = 1), isNot(key));
    expect(await contentKey(Uint8List(9 * 1024 * 1024)..[4 * 1024 * 1024] = 1), isNot(key));
  });

  test('remembers settings, pages and bookmarks after a restart', () async {
    final memory = open();
    expect((await memory.settings()).darkPages, isFalse);
    await memory.changeSettings((old) => ReadingSettings(darkPages: true, onePage: old.onePage));
    await memory.changeNotes('a', (old) => old.withPage(7).withBookmark(const Bookmark(9, 'Rent')));
    await memory.changeNotes('a', (old) => old.withBookmark(const Bookmark(2)));

    final settings = await open().settings();
    expect((settings.darkPages, settings.onePage), (true, false));
    final notes = await open().notesOf('a');
    expect(notes.page, 7);
    expect(marks(notes), [(2, ''), (9, 'Rent')]);
    expect((await open().notesOf('b')).isEmpty, isTrue);
  });

  test('remembers what the pages of photos should look like', () async {
    expect((await open().settings()).photoPages, isNull);
    await open().changeSettings((old) => old.copyWith(photoPages: PhotoPages.letter));
    await open().changeSettings((old) => old.copyWith(darkPages: true));
    final settings = await open().settings();
    expect((settings.photoPages, settings.language), (PhotoPages.letter, null));
    // A later version may have another kind of paper.
    File('${dir.path}/reading_settings.json').writeAsStringSync('{"photoPages": "a3"}');
    expect((await open().settings()).photoPages, isNull);
  });

  test('knows whether a language was chosen, also from older settings', () async {
    final file = File('${dir.path}/reading_settings.json');
    final memory = open();
    expect((await memory.settings()).language, isNull);
    // Another choice does not make one for the language.
    await memory.changeSettings((old) => old.copyWith(darkPages: true));
    expect(jsonDecode(file.readAsStringSync()), {'darkPages': true, 'onePage': false, 'keepsFiles': true});
    expect((await open().settings()).language, isNull);
    await memory.changeSettings((old) => old.copyWith(language: AppLanguage.english));
    expect((await open().settings()).language, AppLanguage.english);

    // Every file of an older version has a language, and a later one may have a language that this one does not know.
    for (final (kept, language) in [
      ('device', AppLanguage.device),
      ('dhivehi', AppLanguage.dhivehi),
      ('x', null),
    ]) {
      file.writeAsStringSync('{"darkPages":true,"onePage":false,"language":"$kept","keepsFiles":false}');
      final settings = await open().settings();
      expect((settings.language, settings.darkPages, settings.keepsFiles), (language, true, false));
    }
  });

  test('a language that could not be written stays until the app is closed, and is written later', () async {
    final memory = open();
    final block = Directory('${dir.path}/reading_settings.json.new')..createSync();
    await expectLater(
      memory.changeSettings((old) => old.copyWith(language: AppLanguage.dhivehi)),
      throwsA(isA<FileSystemException>()),
    );
    expect((await memory.settings()).language, AppLanguage.dhivehi);
    expect(memory.current.value.language, AppLanguage.dhivehi);
    expect((await open().settings()).language, isNull);
    block.deleteSync();
    await memory.changeSettings((old) => old.copyWith(onePage: true));
    expect((await open().settings()).language, AppLanguage.dhivehi);
  });

  test('so does one that was chosen after another, and only the language does', () async {
    final memory = open();
    await memory.changeSettings((old) => old.copyWith(language: AppLanguage.english));
    final block = Directory('${dir.path}/reading_settings.json.new')..createSync();
    for (final change in <ReadingSettings Function(ReadingSettings)>[
      (old) => old.copyWith(language: AppLanguage.dhivehi),
      (old) => old.copyWith(darkPages: true),
    ]) {
      await expectLater(memory.changeSettings(change), throwsA(isA<FileSystemException>()));
    }
    final settings = await memory.settings();
    expect((settings.language, settings.darkPages), (AppLanguage.dhivehi, false));
    expect((await open().settings()).language, AppLanguage.english);
    block.deleteSync();
    await memory.changeSettings((old) => old.copyWith(onePage: true));
    expect((await open().settings()).language, AppLanguage.dhivehi);
    // From then on, what is stored counts again. Another window may have changed it.
    await open().changeSettings((old) => old.copyWith(language: AppLanguage.english));
    expect((await memory.settings()).language, AppLanguage.english);
  });

  test('a page has one bookmark, which can be renamed and removed', () {
    final notes = const ReadingNotes()
        .withBookmark(const Bookmark(4, 'Old'))
        .withBookmark(const Bookmark(4, 'New'));
    expect(marks(notes), [(4, 'New')]);
    expect(notes.bookmarkOn(4)!.name, 'New');
    expect(notes.withoutBookmark(4).isEmpty, isTrue);
  });

  test('keeps all of many changes made at once, also from two windows', () async {
    final memory = open();
    await Future.wait([
      for (var page = 1; page <= 20; page++)
        memory.changeNotes('a', (old) => old.withBookmark(Bookmark(page))),
      for (var i = 0; i < 20; i++) memory.changeNotes('file $i', (old) => old.withPage(i + 2)),
    ]);
    // Another window started earlier and still has to see what the first one wrote.
    final other = open();
    await other.changeNotes('b', (old) => old.withPage(3));
    await memory.changeNotes('c', (old) => old.withPage(4));
    expect((await other.notesOf('a')).bookmarks, hasLength(20));
    expect(
      [for (var i = 0; i < 20; i++) (await other.notesOf('file $i')).page],
      [for (var i = 2; i < 22; i++) i],
    );
    expect(((await other.notesOf('b')).page, (await other.notesOf('c')).page), (3, 4));
  });

  test('forgets the file read longest ago first, and those with bookmarks last', () async {
    final memory = open(maxFiles: 2);
    await memory.changeNotes('marked', (old) => old.withBookmark(const Bookmark(1)));
    await memory.changeNotes('a', (old) => old.withPage(2));
    await memory.changeNotes('b', (old) => old.withPage(2));
    expect((jsonDecode(notesFile().readAsStringSync()) as Map).keys, ['marked', 'b']);
    await memory.changeNotes('c', (old) => old.withBookmark(const Bookmark(1)));
    await memory.changeNotes('d', (old) => old.withBookmark(const Bookmark(1)));
    expect((jsonDecode(notesFile().readAsStringSync()) as Map).keys, ['c', 'd']);
  });

  test('keeps nothing about a file on its first page without bookmarks', () async {
    final memory = open();
    await memory.changeNotes('a', (old) => old.withPage(5));
    await memory.changeNotes('a', (old) => old.withPage(1));
    expect(notesFile().readAsStringSync(), '{}');
  });

  test('forgets one file, or all but some', () async {
    final memory = open();
    for (final file in ['a', 'b', 'c']) {
      await memory.changeNotes(file, (old) => old.withPage(2));
    }
    await memory.forget('a');
    expect((await memory.notesOf('a')).isEmpty, isTrue);
    await memory.forgetAll(except: {'c'});
    expect(((await memory.notesOf('b')).page, (await memory.notesOf('c')).page), (1, 2));
  });

  test('says for how many files it remembers something, and how much room that takes', () async {
    final memory = open();
    expect(await memory.extent(), (files: 0, bookmarks: 0, size: 0));
    await memory.changeNotes('a', (old) => old.withPage(3));
    await memory.changeNotes(
      'b',
      (old) => old.withBookmark(const Bookmark(1, 'ކުލި')).withBookmark(const Bookmark(2)),
    );
    final (:files, :bookmarks, :size) = await memory.extent();
    expect((files, bookmarks), (2, 2));
    expect(size, notesFile().lengthSync());
    await memory.forgetAll();
    expect(await memory.extent(), (files: 0, bookmarks: 0, size: 0));
  });

  test('damage costs only what is damaged', () async {
    notesFile().writeAsStringSync('{"a":{"page":"x"},"b":{"page":3},"c":[],"d":{"page":2,"bookmarks":[{}]}}');
    final memory = open();
    expect((await memory.notesOf('b')).page, 3);
    await memory.changeNotes('e', (old) => old.withPage(4));
    expect((jsonDecode(notesFile().readAsStringSync()) as Map).keys, ['b', 'e']);
    // Not even text.
    notesFile().writeAsBytesSync([0xff, 0xfe, 0]);
    expect((await memory.notesOf('b')).isEmpty, isTrue);
    await memory.changeNotes('a', (old) => old.withPage(4));
    expect((await memory.notesOf('a')).page, 4);
  });

  test('a change that cannot be written is reported, and does not stop the next', () async {
    final memory = open();
    await memory.changeNotes('a', (old) => old.withPage(2));
    final block = Directory('${dir.path}/reading_notes.json.new')..createSync();
    await expectLater(memory.changeNotes('a', (old) => old.withPage(3)), throwsA(isA<FileSystemException>()));
    expect((await memory.notesOf('a')).page, 2);
    block.deleteSync();
    await memory.changeNotes('a', (old) => old.withPage(4));
    expect((await memory.notesOf('a')).page, 4);
  });
}

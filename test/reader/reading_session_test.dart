import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/content_key.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/reader/reading_session.dart';

import 'memory_storage.dart';

void main() {
  late PdfFile file;
  late MemoryStorage storage;
  setUp(() {
    file = PdfFile(name: 'a.pdf', bytes: Uint8List.fromList([1, 2, 3]));
    storage = MemoryStorage();
  });
  ReadingMemory memory() => ReadingMemory(storage: storage);

  test('comes back to the page, the bookmarks and the settings, also under another name', () async {
    final session = await ReadingSession.start(memory(), file);
    expect((session.page, session.darkPages, session.onePage), (1, false, false));
    session.page = 5;
    await session.setDarkPages(true);
    await session.setOnePage(true);
    await session.setBookmark(const Bookmark(3, 'Rent'));
    session.dispose();
    await pumpEventQueue();

    final renamed = PdfFile(name: 'b.pdf', bytes: Uint8List.fromList([1, 2, 3]));
    final again = await ReadingSession.start(memory(), renamed);
    expect((again.page, again.darkPages, again.onePage), (5, true, true));
    expect(again.bookmarkOn(3)!.name, 'Rent');
    await again.removeBookmark(3);
    expect(again.bookmarks, isEmpty);

    final other = await ReadingSession.start(
      memory(),
      PdfFile(name: 'a.pdf', bytes: Uint8List.fromList([4, 5, 6])),
    );
    expect((other.page, other.darkPages, other.bookmarks.length), (1, true, 0));
  });

  testWidgets('keeps the page after a pause, not on each page passed', (tester) async {
    final session = await ReadingSession.start(memory(), file);
    for (var page = 2; page < 30; page++) {
      session.page = page;
      await tester.pump(const Duration(milliseconds: 50));
    }
    expect(storage.writes, 0);
    await tester.pump(const Duration(seconds: 1));
    expect(storage.writes, 1);
    expect((await ReadingSession.start(memory(), file)).page, 29);
  });

  test('without a list of recent files, bookmarks last until the file is closed', () async {
    final kept = memory();
    await kept.changeSettings((old) => old.copyWith(keepsFiles: false));
    final session = await ReadingSession.start(kept, file);
    expect(session.isRemembered, isFalse);
    session.page = 5;
    await session.setBookmark(const Bookmark(3, 'Rent'));
    await session.savePage();
    expect(session.bookmarks, hasLength(1));
    expect((await kept.notesOf(await contentKey(file.bytes))).isEmpty, isTrue);

    // Turned on while the file is open: from now on it is remembered as it is.
    await kept.changeSettings((old) => old.copyWith(keepsFiles: true));
    await pumpEventQueue();
    session.dispose();
    final again = await ReadingSession.start(memory(), file);
    expect((again.isRemembered, again.page, again.bookmarkOn(3)?.name), (true, 5, 'Rent'));
  });

  group('what the person has deleted', () {
    late ReadingMemory kept;
    late ReadingSession session;
    late String key;
    setUp(() async {
      kept = memory();
      key = await contentKey(file.bytes);
      session = await ReadingSession.start(kept, file);
      session.page = 5;
      await session.setBookmark(const Bookmark(3, 'Rent'));
      await session.savePage();
      expect((await kept.notesOf(key)).page, 5);
    });

    test('does not come back when the open file is closed or saved', () async {
      var changes = 0;
      session.addListener(() => changes++);
      await kept.forgetAll();
      expect((session.page, session.bookmarks.length, changes), (5, 0, 1), reason: 'the page stays in view');
      final copy = PdfFile(name: 'copy.pdf', bytes: Uint8List.fromList([1, 2, 3, 4]));
      await session.savePage();
      expect((await kept.extent()).files, 0);
      await session.goOnWith(copy);
      expect((await kept.notesOf(await contentKey(copy.bytes))).bookmarks, isEmpty);
      session.dispose();
      await pumpEventQueue();
      expect((await kept.extent()).bookmarks, 0);
    });

    test('is not kept by closing the file either', () async {
      await kept.forget(key);
      session.dispose();
      await pumpEventQueue();
      expect(await kept.extent(), (files: 0, bookmarks: 0, size: 0));
    });

    test('goes on being remembered from what the person does next', () async {
      await kept.forgetAll();
      session.page = 6;
      session.page = 5;
      await session.savePage();
      expect((await kept.notesOf(key)).page, 5);
      await kept.forgetAll();
      await session.setBookmark(const Bookmark(5));
      session.dispose();
      await pumpEventQueue();
      final notes = await kept.notesOf(key);
      expect((notes.page, notes.bookmarks.single.page), (5, 5));
    });

    test('is not that of other files', () async {
      await kept.forget('another');
      await kept.forgetAll(except: {key});
      expect(session.bookmarks, hasLength(1));
    });

    test('does not come back with the list of recent files', () async {
      await kept.changeSettings((old) => old.copyWith(keepsFiles: false));
      await kept.forgetAll();
      await kept.changeSettings((old) => old.copyWith(keepsFiles: true));
      await pumpEventQueue();
      expect((await kept.notesOf(key)).bookmarks, isEmpty);
    });

    test('stays when it could not be deleted', () async {
      storage.isBroken = true;
      await expectLater(kept.forgetAll(), throwsStateError);
      expect(session.bookmarks, hasLength(1));
    });
  });

  test('reading goes on when nothing can be kept', () async {
    storage.isBroken = true;
    final session = await ReadingSession.start(memory(), file);
    await session.setDarkPages(true);
    expect(session.darkPages, isTrue);
    session.page = 4;
    await session.savePage();
    await expectLater(session.setBookmark(const Bookmark(2)), throwsStateError);
    expect(session.bookmarkOn(2), isNotNull);
    session.dispose();
  });
}

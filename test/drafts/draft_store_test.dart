import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/drafts/draft.dart';
import 'package:pdf_app/drafts/draft_folder.dart';
import 'package:pdf_app/drafts/draft_stay.dart';
import 'package:pdf_app/drafts/draft_store.dart';
import 'package:pdf_app/words/words.dart';

import 'draft_tester.dart';

/// A disk on which the index of a draft cannot be deleted.
base class _StuckIndex extends IOOverrides {
  @override
  File createFile(String path) {
    final file = super.createFile(path);
    return p.basename(path) == 'draft.json' ? _StuckFile(file) : file;
  }
}

class _StuckFile extends Fake implements File {
  _StuckFile(this._file);
  final File _file;

  @override
  String get path => _file.path;
  @override
  Future<bool> exists() => _file.exists();
  @override
  Future<Uint8List> readAsBytes() => _file.readAsBytes();
  @override
  Future<File> delete({bool recursive = false}) => throw FileSystemException('In use', path);
}

void main() {
  late Directory directory;
  late DraftStore store;
  setUp(() {
    directory = Directory.systemTemp.createTempSync('drafts');
    addTearDown(() => directory.deleteSync(recursive: true));
    store = DraftStore(directory: directory);
  });

  Draft draftOf(Contents now, {Contents? saved, int page = 1, Contents? added}) => Draft(
    (
      now: (name: 'lease.pdf', contents: now),
      changes: {'signed'},
      saved: saved == null ? null : (name: 'lease.pdf', contents: saved),
      made: null,
      savedPages: 3,
      order: null,
      page: page,
      notes: null,
    ),
    tool: 'arrange',
    work: added == null
        ? null
        : (content: {'pages': <Object?>[]}, files: [(name: 'added.pdf', contents: added)]),
  );

  Future<void> keep(DraftFolder folder, Draft draft) async {
    for (final contents in draft.contents) {
      await folder.put(contents);
    }
    await folder.writeIndex(jsonEncode(draft), draft.contents, isWanted: () => true);
  }

  /// A folder that a window has left behind. Gives its place.
  Future<String> leave(Draft draft, [DraftStore? window]) async {
    window ??= store;
    final folder = window.newFolder()!;
    await keep(folder, draft);
    await window.giveBack(folder);
    return p.join(directory.path, folder.id);
  }

  Uint8List bytes(int value, [int size = 1000]) => Uint8List(size)..fillRange(0, size, value);
  List<File> pdfs(String folder) => [
    for (final entry in Directory(folder).listSync())
      if (entry is File && entry.path.endsWith('.pdf')) entry,
  ];

  test('a draft is whole, wherever the app is stopped while it writes', () async {
    // More than is written in one go.
    const size = 1100000;
    final folder = store.newFolder()!;
    final opened = Contents(bytes(0, size));
    final states = [for (var i = 1; i < 5; i++) Contents(bytes(i, size))];
    var isDone = false;
    Future<void> write() async {
      for (final (index, state) in states.indexed) {
        await keep(folder, draftOf(state, saved: opened, page: index + 1));
        await folder.keepOnly(() => {opened, state});
      }
      isDone = true;
    }

    final writing = write();
    final stopped = <Directory>[];
    while (!isDone) {
      final copy = Directory.systemTemp.createTempSync('stopped');
      addTearDown(() => copy.deleteSync(recursive: true));
      DraftTester.copy(directory, copy);
      stopped.add(copy);
      // The writer comes one step further.
      await Future<void>.delayed(Duration.zero);
    }
    await writing;
    final seen = <int>[];
    for (final copy in stopped) {
      final next = DraftStore(directory: copy);
      await next.load();
      if (next.unfinished.isEmpty) {
        seen.add(0);
        continue;
      }
      final (:draft, folder: found) = await next.take(next.unfinished.single);
      final page = draft.file.page;
      expect(listEquals(await draft.file.now.contents.read(), bytes(page, size)), isTrue);
      expect(listEquals(await draft.file.saved!.contents.read(), bytes(0, size)), isTrue);
      seen.add(page);
      // What was only written in part is gone.
      expect(pdfs(p.join(copy.path, found.id)), hasLength(2));
      await next.discard(found);
    }
    expect(seen, orderedEquals([...seen]..sort()), reason: 'nothing goes back');
    expect(seen, containsAll([0, 1, 2, 3, 4]));
    expect(pdfs(p.join(directory.path, folder.id)), hasLength(2));
    await store.discard(folder);
    expect(directory.listSync(), isEmpty);
  });

  test('writes a PDF once, and nothing when nothing is new', () async {
    final folder = store.newFolder()!;
    final now = Contents(bytes(1)), added = Contents(bytes(2));
    await keep(folder, draftOf(now, saved: now, added: added));
    final path = p.join(directory.path, folder.id);
    expect(pdfs(path), hasLength(2));
    final index = File(p.join(path, 'draft.json'));
    final text = index.readAsStringSync();
    await Future<void>.delayed(const Duration(milliseconds: 5));
    await keep(folder, draftOf(now, saved: now, added: added));
    expect(index.readAsStringSync(), text, reason: 'the time is that of the last change');
    // The index is what counts, even when the open file no longer needs something.
    await folder.keepOnly(() => {});
    expect(pdfs(path), hasLength(2));
    await keep(folder, draftOf(now, saved: now));
    await folder.keepOnly(() => {});
    expect(pdfs(path), hasLength(1));
    await store.discard(folder);
  });

  test('contents leave the memory, and are the same ones for whoever still has them', () async {
    final folder = store.newFolder()!;
    final first = bytes(1);
    final contents = Contents(first)..release();
    expect(contents.bytes, same(first), reason: 'they are nowhere else');
    await folder.put(contents);
    contents.release();
    expect(contents.isInMemory, isFalse);
    expect(await contents.read(), same(first));
    final again = Contents.inFile(pdfs(p.join(directory.path, folder.id)).single, 1000);
    expect(await again.read(), first);
    pdfs(p.join(directory.path, folder.id)).single.writeAsBytesSync([1, 2, 3]);
    await expectLater(again.read(), throwsA(isA<FileSystemException>()));
    await store.discard(folder);
  });

  test('offers the newest first, and only what is not saved', () async {
    final paths = [
      for (var i = 0; i < 3; i++)
        await leave(draftOf(Contents(bytes(i)), saved: i == 1 ? null : Contents(bytes(9)))),
    ];
    final open = store.newFolder()!;
    await keep(open, draftOf(Contents(bytes(7))));
    final next = DraftStore(directory: directory);
    await store.load();
    expect([for (final work in store.unfinished) p.join(directory.path, work.id)], paths.reversed);
    expect([for (final work in store.unfinished) work.isNew], [false, true, false]);
    // Turning back leaves it there. It is not in the list while somebody is asked for the password.
    final work = store.unfinished.first;
    final (draft: _, :folder) = await store.take(work);
    expect(store.unfinished, hasLength(2));
    await store.load();
    expect(store.unfinished, hasLength(2));
    await store.giveBack(folder);
    expect(store.unfinished.first.id, work.id);
    await store.throwAway(work);
    expect(Directory(paths.last).existsSync(), isFalse);
    // Somebody else has thrown it away.
    await expectLater(store.throwAway(work), throwsA(isA<DraftException>()));
    expect(next.unfinished, isEmpty);
    await store.discard(open);
  });

  test('what cannot be read stays until it is thrown away', () async {
    final paths = [for (var i = 0; i < 4; i++) await leave(draftOf(Contents(bytes(i))))];
    pdfs(paths[0]).single.deleteSync();
    pdfs(paths[1]).single.writeAsBytesSync([1]);
    File(p.join(paths[2], 'draft.json')).writeAsStringSync('{"at":1,"dra');
    File(p.join(paths[3], 'draft.json'))
        .writeAsStringSync('{"at":1,"draft":{"now":{"name":"x","file":"../x"}}}');
    store = DraftStore(directory: directory);
    await store.load();
    expect([for (final work in store.unfinished) (work.name, work.at)], List.filled(4, (null, null)));
    final known = {for (final work in store.unfinished) p.join(directory.path, work.id): work.isNew};
    expect([for (final path in paths) known[path]], [true, true, null, null]);
    for (final path in paths) {
      expect(File(p.join(path, 'draft.json')).existsSync(), isTrue);
    }
    // It was fine when the list was made.
    final path = await leave(draftOf(Contents(bytes(5))));
    final work = store.unfinished.firstWhere((work) => work.name != null);
    pdfs(path).single.deleteSync();
    await expectLater(store.take(work), throwsA(isA<DraftException>()));
    await store.load();
    expect(store.unfinished, hasLength(5));
    for (final work in store.unfinished) {
      await store.throwAway(work);
    }
    expect([store.unfinished, directory.listSync()], [isEmpty, isEmpty]);
  });

  test('tidies what a stopped app has left, but not what may be new', () async {
    final folders = [
      for (final name in ['old', 'young']) Directory(p.join(directory.path, name))..createSync(),
    ];
    for (final folder in folders) {
      File(p.join(folder.path, 'lock')).createSync();
      File(p.join(folder.path, '1-0.pdf.new')).createSync();
    }
    expect(Process.runSync('touch', ['-t', '202001010000', folders.first.path]).exitCode, 0);
    await store.load();
    expect([for (final folder in folders) folder.existsSync()], [false, true]);
    expect(store.unfinished, isEmpty);
  }, testOn: '!windows');

  group('work that nobody touches', () {
    late DateTime now;
    setUp(() {
      now = DateTime.now();
      draftClock = () => now;
    });
    tearDown(() => draftClock = DateTime.now);

    /// Work in a file that the person has opened, so that the file itself is still somewhere else.
    Draft changed(int value) => draftOf(Contents(bytes(value)), saved: Contents(bytes(value + 100)));

    /// The app starts [days] later, and the person sees the home screen.
    Future<List<int?>> startAfter(int days, {DraftStore? window, bool isSeen = true}) async {
      now = now.add(Duration(days: days));
      store = window ?? DraftStore(directory: directory);
      await store.start();
      final left = [for (final work in store.unfinished) work.daysLeft];
      if (isSeen) {
        for (final work in store.unfinished) {
          if (work.daysLeft != null) await store.noteSeen(work);
        }
      }
      return left;
    }

    test('goes 30 days later, whether it can be read or not', () async {
      final whole = await leave(changed(1));
      final damaged = await leave(changed(2));
      pdfs(damaged).first.deleteSync();
      expect(await startAfter(22), [null, null]);
      expect(await startAfter(1), [7, 7]);
      expect(await startAfter(6), [1, 1]);
      // Whatever else the app does, it only goes when the app starts.
      now = now.add(const Duration(days: 1));
      await store.load();
      expect([for (final work in store.unfinished) work.daysLeft], [0, 0]);
      expect(await startAfter(0), isEmpty);
      expect([Directory(whole).existsSync(), Directory(damaged).existsSync()], [false, false]);
    });

    test('stays when nobody knows whether it was ever saved', () async {
      final path = await leave(changed(1));
      File(p.join(path, 'draft.json')).writeAsStringSync('{');
      for (final days in [22, 1, 6, 1, 100]) {
        expect(await startAfter(days), [null]);
      }
      expect(Directory(path).existsSync(), isTrue);
    });

    test('of an older version of the app has its week too, and so has any with damaged notes', () async {
      final paths = [for (var i = 0; i < 3; i++) await leave(changed(i))];
      File(p.join(paths[1], 'stay.json')).writeAsStringSync('{"told":1,');
      Directory(p.join(paths[2], 'stay.json')).createSync();
      expect(await startAfter(100), [7, 7, 7]);
      expect(
        await startAfter(6),
        unorderedEquals([1, 1, 7]),
        reason: 'where nothing can be written, nobody knows that it was seen',
      );
      expect(await startAfter(1), [7]);
      expect([for (final path in paths) Directory(path).existsSync()], [false, false, true]);
    });

    test('stays when the person has not seen when it goes', () async {
      await leave(changed(1));
      for (final days in [23, 7, 1, 30]) {
        expect(await startAfter(days, isSeen: false), [7]);
      }
    });

    test('gets its days again when somebody goes on with it', () async {
      final path = await leave(changed(1));
      await startAfter(29);
      final (draft: _, :folder) = await store.take(store.unfinished.single);
      // Open files stay, however old they are. This window knows its own, and others find them locked.
      now = now.add(const Duration(days: 90));
      await store.start();
      expect(store.unfinished, isEmpty);
      expect(Directory(path).existsSync(), isTrue);
      now = now.subtract(const Duration(days: 90));
      // The system stops the app. Nothing was changed.
      await folder.unlock();
      expect(await startAfter(1), [null]);
      expect(await startAfter(21), [null]);
      expect(await startAfter(1), [7]);
    });

    test('gets its days again when the person wants to keep it', () async {
      final path = await leave(changed(1));
      await leave(changed(2));
      await startAfter(29);
      UnfinishedWork find() => store.unfinished.firstWhere((work) => work.id == p.basename(path));
      final before = find();
      await store.keep(before);
      expect(store.unfinished.map((work) => work.daysLeft), unorderedEquals([7, null]));
      expect((find().daysLeft, find().at), (null, before.at), reason: 'that is when it was changed');
      expect(await startAfter(6), unorderedEquals([1, null]));
      expect(await startAfter(1), [null]);
      expect(await startAfter(15), [null]);
      expect(await startAfter(1), [7]);

      // When that cannot be noted, the person has to know.
      Directory(p.join(path, 'stay.json.new')).createSync();
      await expectLater(
        store.keep(store.unfinished.single),
        throwsA(
          isA<DraftException>().having(
            (e) => e.message(englishWords),
            'message',
            contains('may still be deleted'),
          ),
        ),
      );
      expect(store.unfinished.single.daysLeft, 7);
      Directory(p.join(path, 'stay.json.new')).deleteSync();
      await store.keep(store.unfinished.single);
      expect(store.unfinished.single.daysLeft, isNull);
    });

    test('stays when it is in no other place', () async {
      final whole = await leave(draftOf(Contents(bytes(1))));
      final damaged = await leave(draftOf(Contents(bytes(2))));
      pdfs(damaged).single.writeAsBytesSync([1]);
      for (final days in [23, 6, 1, 1, 300]) {
        expect(await startAfter(days), [null, null]);
      }
      expect([for (final work in store.unfinished) work.isNew], [true, true]);
      expect([Directory(whole).existsSync(), Directory(damaged).existsSync()], [true, true]);
    });

    test('is whole or gone, wherever the app is stopped while it deletes', () async {
      final path = await leave(draftOf(Contents(bytes(1, 3000000)), saved: Contents(bytes(2, 3000000))));
      await startAfter(23);
      await startAfter(6);
      now = now.add(const Duration(days: 1));
      var isDone = false;
      final deleting = DraftStore(directory: directory).start().then((_) => isDone = true);
      final stopped = <Directory>[];
      while (!isDone) {
        final copy = Directory.systemTemp.createTempSync('stopped');
        addTearDown(() => copy.deleteSync(recursive: true));
        DraftTester.copy(directory, copy);
        stopped.add(copy);
        await Future<void>.delayed(Duration.zero);
      }
      await deleting;
      expect(Directory(path).existsSync(), isFalse);
      final seen = <int>[];
      for (final copy in stopped) {
        final next = DraftStore(directory: copy);
        await next.load();
        seen.add(next.unfinished.length);
        for (final work in next.unfinished) {
          expect(await (await next.take(work)).draft.file.now.contents.read(), hasLength(3000000));
        }
      }
      expect(seen.first, 1);
      expect(
        seen,
        orderedEquals(<int>[...seen]..sort((a, b) => b.compareTo(a))),
        reason: 'nothing comes back',
      );
    });

    test('is still there when the system does not let go of it', () async {
      final path = await leave(changed(1));
      await startAfter(23);
      await startAfter(6);
      await IOOverrides.runWithIOOverrides(() async {
        expect(await startAfter(1), [0]);
        await expectLater(
          store.throwAway(store.unfinished.single),
          throwsA(
            isA<DraftException>().having(
              (e) => e.message(englishWords),
              'message',
              contains('not be deleted'),
            ),
          ),
        );
      }, _StuckIndex());
      expect(store.unfinished, hasLength(1));
      // It can be read as before.
      final (draft: _, :folder) = await store.take(store.unfinished.single);
      await store.discard(folder);
      expect(Directory(path).existsSync(), isFalse);
    });

    test('a day that begins while the app is open is noticed', () async {
      await leave(changed(1));
      expect(await startAfter(22), [null]);
      now = now.add(const Duration(days: 1));
      await store.loadOnNewDay();
      expect(store.unfinished.single.daysLeft, 7);
      var looks = 0;
      store.addListener(() => looks++);
      await store.loadOnNewDay();
      expect(looks, 0, reason: 'it is still the same day');
    });

    test('knows how much room it takes, apart from what is open', () async {
      await leave(draftOf(Contents(bytes(1, 5000)), saved: Contents(bytes(2, 7000))));
      final open = store.newFolder()!;
      expect((await store.sizes()).open, 0);
      await keep(open, draftOf(Contents(bytes(3, 20000))));
      final (left: size, open: openSize) = await store.sizes();
      expect(size, inInclusiveRange(12000, 13000));
      expect(openSize, inInclusiveRange(20000, 21000));
      await store.discard(open);
      await store.throwAway(store.unfinished.single);
      expect(await store.sizes(), (left: 0, open: 0));
    });
  });

  group('with another window of the app', () {
    final dart = p.join(
      Platform.environment['FLUTTER_ROOT'] ?? '',
      'bin',
      'cache',
      'dart-sdk',
      'bin',
      'dart',
    );

    /// Locks the folder at [path], or tries to.
    Future<(Process, String)> start(String path) async {
      final window = await Process.start(dart, ['test/drafts/other_window.dart', p.join(path, 'lock')]);
      addTearDown(window.kill);
      return (window, await window.stdout.transform(utf8.decoder).transform(const LineSplitter()).first);
    }

    test('leaves its work alone until it ends', () async {
      final path = await leave(draftOf(Contents(bytes(1))));
      final work = store.unfinished.single;
      final (window, answer) = await start(path);
      expect(answer, 'locked');
      final before = {for (final entry in Directory(path).listSync()) entry.path: entry.statSync().modified};
      // This window does not know yet.
      for (final action in [store.take, store.keep, store.throwAway]) {
        await expectLater(
          action(work),
          throwsA(
            isA<DraftException>().having(
              (e) => e.message(englishWords),
              'message',
              contains('Another window'),
            ),
          ),
        );
        expect(store.unfinished, isEmpty);
      }
      await store.load();
      expect(store.unfinished, isEmpty);
      expect({for (final entry in Directory(path).listSync()) entry.path: entry.statSync().modified}, before);
      // The system stops it.
      window.kill(ProcessSignal.sigkill);
      await window.exitCode;
      await store.load();
      expect(store.unfinished.single.id, work.id);
      await store.throwAway(work);
    });

    test('its work does not go, however old it is', () async {
      final path = await leave(draftOf(Contents(bytes(1)), saved: Contents(bytes(2))));
      var now = DateTime.now();
      draftClock = () => now;
      addTearDown(() => draftClock = DateTime.now);
      Future<void> startAfter(int days) async {
        now = now.add(Duration(days: days));
        await store.start();
        for (final work in store.unfinished) {
          await store.noteSeen(work);
        }
      }

      await startAfter(23);
      await startAfter(6);
      // It is announced for tomorrow, when another window goes on with it.
      final work = store.unfinished.single;
      final (window, answer) = await start(path);
      expect(answer, 'locked');
      final before = {for (final entry in Directory(path).listSync()) entry.path: entry.statSync().modified};
      await store.noteSeen(work);
      await startAfter(1);
      await startAfter(60);
      expect(store.unfinished, isEmpty);
      expect({for (final entry in Directory(path).listSync()) entry.path: entry.statSync().modified}, before);
      final (:left, :open) = await store.sizes();
      expect([left, open], [0, greaterThan(1000)]);
      // The other one was stopped before it could note anything.
      window.kill(ProcessSignal.sigkill);
      await window.exitCode;
      await startAfter(0);
      expect(Directory(path).existsSync(), isFalse);
    });

    test('keeps its own work to itself', () async {
      final folder = store.newFolder()!;
      await keep(folder, draftOf(Contents(bytes(1))));
      // Looking for work must not let go of it.
      await store.load();
      expect(store.unfinished, isEmpty);
      final path = p.join(directory.path, folder.id);
      expect((await start(path)).$2, 'in use');
      await store.giveBack(folder);
      expect((await start(path)).$2, 'locked');
    });
  });
}

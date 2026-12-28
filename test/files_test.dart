import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/app_storage_native.dart';
import 'package:pdf_app/files/content_key.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';

/// A disk that is full: the new list has room only when no more than [most] copies are left.
base class _FullDisk extends IOOverrides {
  _FullDisk(this.most);
  final int most;

  @override
  File createFile(String path) {
    final file = super.createFile(path);
    return path.endsWith('index.json.new') ? _NoRoom(file, most) : file;
  }
}

class _NoRoom extends Fake implements File {
  _NoRoom(this._file, this._most);
  final File _file;
  final int _most;

  @override
  Future<File> writeAsString(
    String contents, {
    FileMode mode = FileMode.write,
    Encoding encoding = utf8,
    bool flush = false,
  }) {
    final copies = _file.parent.listSync().where((entry) => entry.path.endsWith('.pdf'));
    if (copies.length > _most) throw FileSystemException('No space left on device', _file.path);
    return _file.writeAsString(contents, flush: flush);
  }

  @override
  Future<File> rename(String newPath) => _file.rename(newPath);
}

void main() {
  late Directory dir;
  setUp(() => dir = Directory.systemTemp.createTempSync('recent'));
  tearDown(() => dir.deleteSync(recursive: true));

  PdfFile file(String name, [int size = 3]) =>
      PdfFile(name: name, bytes: Uint8List(size), password: 'secret');

  /// Files whose contents differ with [content].
  PdfFile other(String name, int content) =>
      PdfFile(name: name, bytes: Uint8List.fromList([content, content, content]));
  List<String> names(RecentFiles recent) => [for (final file in recent.files) file.name];
  RecentFile named(RecentFiles recent, String name) => recent.files.firstWhere((file) => file.name == name);
  int copies() => dir.listSync().where((f) => f.path.endsWith('.pdf')).length;

  test('keeps the newest files, each only once, and deletes old copies', () async {
    final recent = RecentFiles(maxFiles: 2, directory: dir);
    // Added together on purpose: changes must not overlap.
    await Future.wait([
      for (final name in ['a.pdf', 'b.pdf', 'a.pdf', 'c.pdf']) recent.add(file(name)),
    ]);
    expect(recent.files.map((f) => f.name), ['c.pdf', 'a.pdf']);
    expect(copies(), 2);

    final reloaded = RecentFiles(directory: dir);
    await reloaded.load();
    expect(reloaded.files.map((f) => f.name), ['c.pdf', 'a.pdf']);
    expect((await reloaded.open(reloaded.files.first))!.bytes, hasLength(3));
  });

  test('says how many copies there are and how much room they take', () async {
    final recent = RecentFiles(directory: dir);
    expect(await recent.onDisk(), (count: 0, size: 0));
    await recent.add(file('a.pdf', 100));
    await recent.add(file('b.pdf', 50));
    expect(await recent.onDisk(), (count: 2, size: 150));
    // What is not in the list takes room too.
    File('${dir.path}/left.pdf').writeAsBytesSync([1]);
    expect(await recent.onDisk(), (count: 3, size: 151));
    await recent.clear();
    expect(await recent.onDisk(), (count: 0, size: 0));
  });

  test('never stores passwords', () async {
    await RecentFiles(directory: dir).add(file('a.pdf'));
    expect(File('${dir.path}/index.json').readAsStringSync(), isNot(contains('secret')));
  });

  test('skips large files, forgets missing ones, survives a damaged list, clears', () async {
    final recent = RecentFiles(directory: dir, maxFileSize: 10);
    await recent.add(file('big.pdf', 11));
    expect(recent.files, isEmpty);
    await recent.add(file('a.pdf'));
    await recent.add(file('b.pdf'));
    File('${dir.path}/${recent.files.first.id}.pdf').deleteSync();
    expect(await recent.open(recent.files.first), isNull);
    expect(recent.files.single.name, 'a.pdf');
    await recent.clear();
    expect(copies(), 0);
    File('${dir.path}/index.json').writeAsStringSync('{');
    await recent.load();
    expect(recent.files, isEmpty);
  });

  test('removes copies that the list does not know', () async {
    final recent = RecentFiles(directory: dir);
    await recent.add(file('a.pdf'));
    File('${dir.path}/index.json').writeAsStringSync('');
    final reloaded = RecentFiles(directory: dir);
    await reloaded.load();
    expect((reloaded.files.length, copies()), (0, 0));

    await reloaded.add(file('b.pdf'));
    File('${dir.path}/left.pdf').writeAsStringSync('left behind');
    await reloaded.clear();
    expect(copies(), 0);
  });

  test('reads a list from before stars, and keeps files that are opened again', () async {
    File('${dir.path}/1.pdf').writeAsBytesSync([1, 1, 1]);
    File('${dir.path}/index.json').writeAsStringSync('[{"id":"1","name":"a.pdf","size":3,"openedAt":5}]');
    final recent = RecentFiles(directory: dir);
    await recent.load();
    expect(
      [names(recent), recent.files.single.isStarred, copies()],
      [
        ['a.pdf'],
        false,
        1,
      ],
    );
    await recent.setStarred(recent.files.single, true);
    await recent.add(other('a.pdf', 1));
    expect((recent.files.single.isStarred, copies()), (true, 1));
  });

  test('one damaged entry does not cost the others', () async {
    final recent = RecentFiles(directory: dir);
    await recent.add(file('a.pdf'));
    final index = File('${dir.path}/index.json');
    index.writeAsStringSync(
      jsonEncode([
        {'id': 3},
        ...jsonDecode(index.readAsStringSync()) as List,
      ]),
    );
    final reloaded = RecentFiles(directory: dir);
    await reloaded.load();
    expect(
      [names(reloaded), copies()],
      [
        ['a.pdf'],
        1,
      ],
    );
  });

  test('deletes no copies when the system will not read the list', () async {
    await RecentFiles(directory: dir).add(file('a.pdf'));
    File('${dir.path}/index.json').deleteSync();
    Link('${dir.path}/index.json').createSync('/proc/self/mem');
    await expectLater(RecentFiles(directory: dir).load(), throwsA(isA<FileSystemException>()));
    expect(copies(), 1);
  }, skip: !Platform.isLinux);

  test('starred files stay when newer ones come, and do not take their places', () async {
    final recent = RecentFiles(maxFiles: 2, directory: dir);
    await recent.add(other('a.pdf', 1));
    await recent.add(other('b.pdf', 2));
    expect(await recent.setStarred(named(recent, 'a.pdf'), true), isTrue);
    for (final (i, name) in ['c.pdf', 'd.pdf', 'e.pdf'].indexed) {
      await recent.add(other(name, 10 + i));
    }
    expect(names(recent), ['e.pdf', 'd.pdf', 'a.pdf']);
    expect(copies(), 3);
    // Losing its star does not make it disappear at once.
    await recent.setStarred(named(recent, 'a.pdf'), false);
    expect(names(recent), ['e.pdf', 'd.pdf', 'a.pdf']);
    await recent.add(other('f.pdf', 20));
    expect(
      [names(recent), copies()],
      [
        ['f.pdf', 'e.pdf'],
        2,
      ],
    );
  });

  test('different files with the same name are all in the list, up to a few', () async {
    final recent = RecentFiles(directory: dir);
    Future<List<(bool, int)>> found() async => [
      for (final file in recent.files) (file.isStarred, (await recent.open(file))!.bytes.first),
    ];
    await recent.add(other('bill.pdf', 1));
    await recent.setStarred(recent.files.single, true);
    await recent.add(other('letter.pdf', 9));
    await recent.add(other('bill.pdf', 2));
    await recent.add(other('bill.pdf', 3));
    expect(await found(), [(false, 3), (false, 2), (false, 9), (true, 1)]);
    // One that is opened again comes first, and is not there twice.
    await recent.add(other('bill.pdf', 2));
    expect(await found(), [(false, 2), (false, 3), (false, 9), (true, 1)]);
    // Many versions of one file do not push out all others.
    await recent.add(other('bill.pdf', 4));
    await recent.add(other('bill.pdf', 5));
    expect(await found(), [(false, 5), (false, 4), (false, 2), (false, 9), (true, 1)]);
    expect(copies(), 5);
  });

  test('a newer version takes the place of the one that it was made from', () async {
    final recent = RecentFiles(directory: dir);
    final (first, second, third) = (other('scan.pdf', 1), other('scan.pdf', 2), other('scan.pdf', 3));
    await recent.add(first);
    await recent.add(second);
    await recent.add(third, older: await contentKey(first.bytes));
    expect([for (final file in recent.files) (await recent.open(file))!.bytes.first], [3, 2]);
    expect(copies(), 2);
    // Saved as it was.
    await recent.add(third, older: await contentKey(third.bytes));
    expect(recent.files, hasLength(2));
    // It gets the star too, and is there once when it was in the list before.
    await recent.setStarred(recent.find(third)!, true);
    await recent.add(second, older: await contentKey(third.bytes));
    expect(
      (recent.files.single.isStarred, recent.files.single.content),
      (true, await contentKey(second.bytes)),
    );
    // With a password, it has another name.
    await recent.add(other('scan locked.pdf', 4), older: await contentKey(second.bytes));
    expect(names(recent), ['scan locked.pdf']);
    expect((recent.files.single.isStarred, copies()), (true, 1));
    // Without a word about an older one, all stay as they are.
    await recent.add(other('scan locked.pdf', 5));
    expect([for (final file in recent.files) file.isStarred], [false, true]);
    expect(copies(), 2);
  });

  group('a file in a list from before the contents were noted', () {
    late RecentFiles recent;
    setUp(() async {
      for (final (id, content) in [(1, 1), (2, 2), (3, 1)]) {
        File('${dir.path}/$id.pdf').writeAsBytesSync(other('', content).bytes);
      }
      File('${dir.path}/index.json').writeAsStringSync(
        jsonEncode([
          {'id': '4', 'name': 'gone.pdf', 'size': 3, 'openedAt': 8, 'starred': true},
          {'id': '3', 'name': 'bill.pdf', 'size': 3, 'openedAt': 7},
          {'id': '2', 'name': 'bill.pdf', 'size': 3, 'openedAt': 6, 'limited': true},
          {'id': '1', 'name': 'bill.pdf', 'size': 3, 'openedAt': 5, 'starred': true, 'limited': true},
        ]),
      );
      recent = RecentFiles(directory: dir);
      await recent.load();
    });

    test('is there once when it is opened again, with its star', () async {
      await recent.add(other('bill.pdf', 1));
      expect(
        [for (final file in recent.files) (file.name, file.isStarred, file.isLimited)],
        [('bill.pdf', true, true), ('gone.pdf', true, false), ('bill.pdf', false, true)],
      );
      expect((await recent.open(recent.files.first))!.bytes, other('', 1).bytes);
      expect(copies(), 2);
    });

    test('stays when another one has its name and size', () async {
      await recent.add(other('bill.pdf', 3));
      expect([for (final file in recent.files) file.isStarred], [false, true, false, false, true]);
      expect((await recent.open(recent.files.last))!.bytes, other('', 1).bytes);
      expect(copies(), 4);
    });

    test('is written again when its copy is gone', () async {
      await recent.add(other('gone.pdf', 9));
      expect([for (final file in recent.files) file.name], ['gone.pdf', 'bill.pdf', 'bill.pdf', 'bill.pdf']);
      expect(recent.files.first.isStarred, isTrue);
      expect((await recent.open(recent.files.first))!.bytes, other('', 9).bytes);
    });
  });

  test('what the person deletes goes on a full disk too, and makes room for the new list', () async {
    final recent = RecentFiles(directory: dir);
    for (final (i, name) in ['a.pdf', 'b.pdf', 'c.pdf'].indexed) {
      await recent.add(other(name, i));
    }
    await recent.setStarred(named(recent, 'b.pdf'), true);
    Future<List<String>> reloaded() async {
      final next = RecentFiles(directory: dir);
      await next.load();
      return names(next);
    }

    // Other changes fail as before, and cost nothing.
    await expectLater(
      IOOverrides.runWithIOOverrides(() => recent.setStarred(named(recent, 'a.pdf'), true), _FullDisk(2)),
      throwsA(isA<FileSystemException>()),
    );
    expect(names(recent), ['c.pdf', 'b.pdf', 'a.pdf']);
    expect(copies(), 3);

    await IOOverrides.runWithIOOverrides(() => recent.remove(named(recent, 'c.pdf')), _FullDisk(2));
    expect(names(recent), ['b.pdf', 'a.pdf']);
    expect(copies(), 2);
    expect(await reloaded(), ['b.pdf', 'a.pdf']);
    await IOOverrides.runWithIOOverrides(() => recent.clear(keepStarred: true), _FullDisk(1));
    expect(names(recent), ['b.pdf']);
    expect(copies(), 1);
    expect(await reloaded(), ['b.pdf']);

    // Even without room for a list, the copies go.
    await expectLater(
      IOOverrides.runWithIOOverrides(recent.clear, _FullDisk(-1)),
      throwsA(isA<FileSystemException>()),
    );
    expect(copies(), 0);
    await recent.clear();
    expect((await reloaded()).length, 0);
  });

  test('a star belongs to one of two files with the same name and size', () async {
    final recent = RecentFiles(directory: dir);
    final (january, february) = (other('bill.pdf', 1), other('bill.pdf', 2));
    await recent.add(january);
    await recent.setStarred(recent.find(january)!, true);
    await recent.add(february);
    expect(recent.find(january)!.isStarred, isTrue);
    expect(recent.find(february)!.isStarred, isFalse);
    expect((await recent.open(recent.find(january)!))!.bytes, january.bytes);
  });

  test('stars have a limit', () async {
    final recent = RecentFiles(maxStarred: 1, directory: dir);
    await recent.add(other('a.pdf', 1));
    await recent.add(other('b.pdf', 2));
    expect(await recent.setStarred(named(recent, 'a.pdf'), true), isTrue);
    expect(await recent.setStarred(named(recent, 'b.pdf'), true), isFalse);
    expect(named(recent, 'b.pdf').isStarred, isFalse);
  });

  test('keeps every one of many quick changes, also from two windows', () async {
    final recent = RecentFiles(directory: dir);
    await Future.wait([for (var i = 0; i < 6; i++) recent.add(other('$i.pdf', i))]);
    final second = RecentFiles(directory: dir);
    await second.load();
    await Future.wait([for (final file in recent.files) recent.setStarred(file, true)]);
    await second.add(other('new.pdf', 50));
    await recent.remove(named(recent, '3.pdf'));
    expect(names(recent), ['new.pdf', '5.pdf', '4.pdf', '2.pdf', '1.pdf', '0.pdf']);
    expect(recent.files.where((file) => file.isStarred), hasLength(5));
  });

  test('forgets the page and bookmarks of removed files, not of pushed out ones', () async {
    final memory = ReadingMemory(storage: FolderStorage(() async => dir));
    final recent = RecentFiles(maxFiles: 3, directory: dir, memory: memory);
    final keys = <String, String>{};
    for (final (i, name) in ['out.pdf', 'a.pdf', 'b.pdf', 'c.pdf'].indexed) {
      final file = other(name, i);
      await recent.add(file);
      keys[name] = await contentKey(file.bytes);
      await memory.changeNotes(keys[name]!, (old) => old.withPage(i + 2).withBookmark(const Bookmark(1)));
    }
    Future<List<int>> pages() async => [
      for (final name in ['out.pdf', 'a.pdf', 'b.pdf', 'c.pdf']) (await memory.notesOf(keys[name]!)).page,
    ];
    expect(
      [names(recent), await pages()],
      [
        ['c.pdf', 'b.pdf', 'a.pdf'],
        [2, 3, 4, 5],
      ],
    );
    expect(await recent.bookmarkCount(named(recent, 'a.pdf')), 1);
    await recent.remove(named(recent, 'a.pdf'));
    expect(await pages(), [2, 1, 4, 5]);

    // The same contents under two names share their notes until both are gone.
    await recent.add(other('twin.pdf', 2));
    expect(await recent.bookmarkCount(named(recent, 'twin.pdf')), 0);
    await recent.remove(named(recent, 'twin.pdf'));
    expect(await pages(), [2, 1, 4, 5]);

    await recent.setStarred(named(recent, 'b.pdf'), true);
    await recent.clear(keepStarred: true);
    expect(
      [names(recent), await pages(), copies()],
      [
        ['b.pdf'],
        [1, 1, 4, 1],
        1,
      ],
    );
    await recent.clear();
    expect(
      [names(recent), await pages(), copies()],
      [
        <String>[],
        [1, 1, 1, 1],
        0,
      ],
    );
  });

  group('without a list', () {
    late ReadingMemory memory;
    late RecentFiles recent;
    late String key;
    setUp(() async {
      memory = ReadingMemory(storage: FolderStorage(() async => dir));
      recent = RecentFiles(directory: dir, memory: memory);
      key = await contentKey(other('a.pdf', 1).bytes);
      await recent.add(other('a.pdf', 1));
      await recent.add(other('b.pdf', 2));
      await recent.setStarred(named(recent, 'a.pdf'), true);
      await memory.changeNotes(key, (old) => old.withPage(4).withBookmark(const Bookmark(2)));
    });

    test('everything goes, also what has a star, and nothing is kept from then on', () async {
      await recent.keepFiles(false);
      expect((recent.files.length, copies()), (0, 0));
      expect((await memory.notesOf(key)).isEmpty, isTrue);

      await recent.add(other('c.pdf', 3));
      await memory.changeNotes(key, (old) => old.withPage(5));
      expect((recent.files.length, copies()), (0, 0));
      expect((await memory.notesOf(key)).isEmpty, isTrue);

      // The next start of the app, and another window that was open all the time.
      final next = ReadingMemory(storage: FolderStorage(() async => dir));
      final reloaded = RecentFiles(directory: dir, memory: next);
      await reloaded.load();
      await reloaded.add(other('c.pdf', 3));
      expect((next.current.value.keepsFiles, reloaded.files.length, copies()), (false, 0, 0));

      await reloaded.keepFiles(true);
      await recent.add(other('d.pdf', 4));
      expect(names(recent), ['d.pdf']);
      expect(copies(), 1);
    });

    test('a list that the app could not empty in time is emptied at the next start', () async {
      await memory.changeSettings((old) => old.copyWith(keepsFiles: false));
      expect(copies(), 2);
      final reloaded = RecentFiles(directory: dir, memory: memory);
      await reloaded.load();
      expect((reloaded.files.length, copies()), (0, 0));
      expect((await memory.notesOf(key)).isEmpty, isTrue);
    });

    test('a choice that cannot be kept is reported, and changes nothing', () async {
      final block = Directory('${dir.path}/reading_settings.json.new')..createSync();
      await expectLater(recent.keepFiles(false), throwsA(isA<FileSystemException>()));
      block.deleteSync();
      expect(memory.current.value.keepsFiles, isTrue);
      expect(names(recent), ['b.pdf', 'a.pdf']);
      expect((await memory.notesOf(key)).page, 4);
    });
  });

  test('finds files by words in their names', () {
    final files = [
      for (final name in ['Lease 2026.pdf', 'lease draft.pdf', 'Bill.pdf'])
        RecentFile(id: name, name: name, size: 1, openedAt: DateTime(2026)),
    ];
    List<String> find(String text) => [for (final file in findByName(files, text)) file.name];
    expect(find(''), hasLength(3));
    expect(find(' LEASE '), ['Lease 2026.pdf', 'lease draft.pdf']);
    expect(find('2026 lea'), ['Lease 2026.pdf']);
    expect(find('rent'), isEmpty);
  });

  test('copy names keep one extension', () {
    expect(copyName('lease.pdf', 'signed'), 'lease signed.pdf');
    expect(copyName('Lease.PDF', 'signed'), 'Lease signed.pdf');
  });

  test('a long name is cut between letters, and keeps its endings', () {
    int size(String name) => utf8.encode(name).length;
    expect(shortName('lease.pdf'), 'lease.pdf');
    // Letters of Dhivehi with their vowel signs, a family that is one sign, and an accent of its own.
    for (final letter in ['ކު', '👨‍👩‍👧', 'e\u0301', 'w']) {
      // Wherever the last byte with room falls.
      for (var start = 0; start < size(letter); start++) {
        final front = 'a' * start;
        final name = shortName('$front${letter * 200}.pdf');
        // Both parts may have room for less than a letter.
        expect(size(name), inInclusiveRange(200 - 2 * (size(letter) - 1), 200));
        final whole = RegExp('^$front(?:$letter)+…(?:$letter)+\\.pdf\$');
        expect(name, matches(whole));
        expect(shortName(name), name);
        final copy = copyName(name, 'signed');
        expect(size(copy), lessThanOrEqualTo(200));
        expect(copy.replaceFirst(' signed', ''), matches(whole));
      }
    }
    expect(copyName('${'a ' * 200}.pdf', 'signed 2'), endsWith('a signed 2.pdf'));
    // The end tells one from the other, also in a copy of a copy.
    final letters = [
      for (final number in [1, 2]) shortName('${'Letter about the harbour ' * 12}number $number.pdf'),
    ];
    expect([for (final name in letters) name.substring(name.length - 12)], ['number 1.pdf', 'number 2.pdf']);
    var copy = letters.first;
    for (var i = 0; i < 12; i++) {
      copy = copyName(copy, 'signed');
    }
    expect(size(copy), lessThanOrEqualTo(200));
    expect(copy, allOf(startsWith('Letter about'), matches(RegExp(r'^[^…]+…[^…]+$'))));
    // One letter that is longer than a name may be.
    expect(shortName('a${'\u0301' * 300}.pdf'), 'Document.pdf');
    // Not every dot begins an extension.
    expect(size(shortName('3. ${'ކު' * 200}')), lessThanOrEqualTo(200));
  });
}

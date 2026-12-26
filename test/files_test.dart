import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/recent_files.dart';

void main() {
  late Directory dir;
  setUp(() => dir = Directory.systemTemp.createTempSync('recent'));
  tearDown(() => dir.deleteSync(recursive: true));

  PdfFile file(String name, [int size = 3]) =>
      PdfFile(name: name, bytes: Uint8List(size), password: 'secret');
  int copies() => dir.listSync().where((f) => f.path.endsWith('.pdf')).length;

  test('keeps the newest files, one entry per name, and deletes old copies', () async {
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

  test('copy names keep one extension', () {
    expect(copyName('lease.pdf', 'signed'), 'lease signed.pdf');
    expect(copyName('Lease.PDF', 'signed'), 'Lease signed.pdf');
  });
}

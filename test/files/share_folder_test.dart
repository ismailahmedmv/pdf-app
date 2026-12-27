import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/share_folder.dart';
import 'package:pdf_app/workspace/working_file.dart';

void main() {
  test('copies for the share sheet keep their names, and go away after an hour', () async {
    final temporary = Directory.systemTemp.createTempSync('share_folder');
    addTearDown(() => temporary.deleteSync(recursive: true));
    final folder = ShareFolder(temporary: () async => temporary);
    final file = PdfFile(name: 'lease.pdf', bytes: Uint8List.fromList([1, 2, 3]));
    final old = await folder.add(file);
    final recent = await folder.add(file);
    expect((p.basename(old), p.basename(recent)), ('lease.pdf', 'lease.pdf'));
    // The copy that the other part of the share sheet makes.
    final another = File('${temporary.path}/share_plus/lease.pdf')..createSync(recursive: true);
    final beside = File('${temporary.path}/other/keep.pdf')..createSync(recursive: true);
    await Process.run('touch', [
      '-d',
      DateTime.now().subtract(const Duration(hours: 2)).toIso8601String(),
      p.dirname(old),
      another.path,
      beside.path,
    ]);
    await folder.tidy();
    expect([old, another.path, recent, beside.path].map((path) => File(path).existsSync()), [
      false,
      false,
      true,
      true,
    ]);
  }, testOn: 'linux');

  test('the copies take room, and all of them can be deleted at once', () async {
    final temporary = Directory.systemTemp.createTempSync('share_folder');
    addTearDown(() => temporary.deleteSync(recursive: true));
    final folder = ShareFolder(temporary: () async => temporary);
    expect(await folder.size(), 0);
    await folder.clear();
    await folder.add(PdfFile(name: 'lease.pdf', bytes: Uint8List(1000)));
    for (final name in ['share_plus/lease.pdf', 'file_picker/1/chosen.pdf', 'file_picker_save/save.tmp']) {
      File(p.join(temporary.path, name))
        ..createSync(recursive: true)
        ..writeAsBytesSync(Uint8List(100));
    }
    final beside = File(p.join(temporary.path, 'other', 'keep.pdf'))..createSync(recursive: true);
    expect(await folder.size(), 1300);
    await folder.clear();
    expect([await folder.size(), temporary.listSync().length, beside.existsSync()], [0, 1, true]);
  });

  test('on a computer, the folders beside it belong to other apps', () async {
    debugDefaultTargetPlatformOverride = TargetPlatform.windows;
    addTearDown(() => debugDefaultTargetPlatformOverride = null);
    final temporary = Directory.systemTemp.createTempSync('share_folder');
    addTearDown(() => temporary.deleteSync(recursive: true));
    final other = File(p.join(temporary.path, 'file_picker', 'theirs.pdf'))
      ..createSync(recursive: true)
      ..writeAsBytesSync([1, 2, 3]);
    final folder = ShareFolder(temporary: () async => temporary);
    expect(await folder.size(), 0);
    await folder.clear();
    expect(other.existsSync(), isTrue);
  });

  test('a file with a long Dhivehi name can still be shared when it was signed', () async {
    final temporary = Directory.systemTemp.createTempSync('share_folder');
    addTearDown(() => temporary.deleteSync(recursive: true));
    // Just short enough for a system.
    final original = File('${temporary.path}/${'ކު' * 62}.pdf')..writeAsBytesSync([1, 2, 3]);
    final file = PdfFile(name: p.basename(original.path), bytes: original.readAsBytesSync());
    final copy = await ShareFolder(temporary: () async => temporary).add(nameCopy(file, {'signed'}));
    expect(File(copy).readAsBytesSync(), file.bytes);
    expect(p.basename(copy), allOf(startsWith('${'ކު' * 36}…'), endsWith('ކު signed.pdf')));
  });
}

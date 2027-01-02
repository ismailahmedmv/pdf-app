import 'dart:io';
import 'dart:typed_data';

import 'package:file_picker/file_picker.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/file_service.dart';

/// The system's window for a folder, in which the person takes [folder] or cancels.
class _FolderPicker extends FilePickerPlatform {
  _FolderPicker(this.folder);
  final String? folder;

  @override
  Future<String?> getDirectoryPath({
    String? dialogTitle,
    String? initialDirectory,
    AndroidOptions androidOptions = const AndroidOptions(),
    WindowsOptions windowsOptions = const WindowsOptions(),
    LinuxOptions linuxOptions = const LinuxOptions(),
    WebOptions webOptions = const WebOptions(),
  }) async => folder;
}

void main() {
  late Directory folder;
  setUp(() => folder = Directory.systemTemp.createTempSync('my pictures'));
  tearDown(() => folder.deleteSync(recursive: true));

  PdfFile picture(int number) => PdfFile(name: 'page $number.jpg', bytes: Uint8List.fromList([number]));

  test('puts files into the folder and replaces none that is there', () async {
    FilePickerPlatform.instance = _FolderPicker(folder.path);
    File(p.join(folder.path, 'page 1.jpg')).writeAsBytesSync([9]);
    for (var round = 0; round < 2; round++) {
      final files = Stream.fromIterable([picture(1), picture(2)]);
      expect(await const FileService().saveFiles(files, mimeType: 'image/jpeg'), isTrue);
    }
    expect(
      {for (final file in folder.listSync()) p.basename(file.path): (file as File).readAsBytesSync().single},
      {'page 1.jpg': 9, 'page 1 (2).jpg': 1, 'page 1 (3).jpg': 1, 'page 2.jpg': 2, 'page 2 (2).jpg': 2},
    );
  });

  test('a file is whole or not there at all', () async {
    final target = File(p.join(folder.path, 'page 1.jpg'));
    await writeWhole(target, Uint8List(3000000));
    expect(target.lengthSync(), 3000000);
    expect(folder.listSync(), hasLength(1));

    // Nothing can take the place of a folder, so the last step fails.
    final taken = Directory(p.join(folder.path, 'page 2.jpg'))..createSync();
    File(p.join(taken.path, 'something')).createSync();
    await expectLater(writeWhole(File(taken.path), Uint8List(9)), throwsA(isA<FileSystemException>()));
    expect({for (final entry in folder.listSync()) p.basename(entry.path)}, {'page 1.jpg', 'page 2.jpg'});

    final gone = File(p.join(folder.path, 'gone', 'page.jpg'));
    await expectLater(writeWhole(gone, Uint8List(9)), throwsA(isA<FileSystemException>()));
  });

  test('two files of the same moment get names of their own until they are whole', () {
    final time = DateTime(2027);
    expect({for (var i = 0; i < 20; i++) nameUntilWhole(time)}, hasLength(20));
  });

  test('many files at the same moment do not get in the way of each other', () async {
    await [
      for (var i = 0; i < 200; i++) writeWhole(File(p.join(folder.path, '$i.jpg')), Uint8List.fromList([i])),
    ].wait;
    expect(folder.listSync(), hasLength(200));
    for (var i = 0; i < 200; i++) {
      expect(File(p.join(folder.path, '$i.jpg')).readAsBytesSync(), [i]);
    }
  });

  test('leaves none of them when one cannot be made', () async {
    FilePickerPlatform.instance = _FolderPicker(folder.path);
    File(p.join(folder.path, 'page 1.jpg')).writeAsBytesSync([9]);
    final files = Stream.fromIterable([1, 2, 3]).map((n) => n == 3 ? throw StateError('broken') : picture(n));
    await expectLater(const FileService().saveFiles(files, mimeType: 'image/jpeg'), throwsStateError);
    expect((folder.listSync().single as File).readAsBytesSync(), [9]);
  });

  test('takes the longest names', () async {
    FilePickerPlatform.instance = _FolderPicker(folder.path);
    final name = '${'a' * 251}.jpg';
    final files = Stream.value(PdfFile(name: name, bytes: Uint8List(9)));
    expect(await const FileService().saveFiles(files, mimeType: 'image/jpeg'), isTrue);
    expect(p.basename(folder.listSync().single.path), name);
  });

  test('makes nothing when the person cancels', () async {
    FilePickerPlatform.instance = _FolderPicker(null);
    var made = 0;
    final files = Stream.fromIterable([1, 2]).map((number) {
      made++;
      return picture(number);
    });
    expect(await const FileService().saveFiles(files, mimeType: 'image/jpeg'), isFalse);
    expect(made, 0);
  });
}

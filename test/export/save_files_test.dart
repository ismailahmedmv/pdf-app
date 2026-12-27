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

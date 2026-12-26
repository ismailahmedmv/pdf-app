import 'dart:io' show Platform;

import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:path/path.dart' as p;
import 'package:printing/printing.dart';
import 'package:share_plus/share_plus.dart';

import '../core/pdf_file.dart';

/// Moves files between the app and the rest of the device.
class FileService {
  const FileService();

  static const pictureExtensions = ['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif'];

  /// Asks the person for a PDF. Null when they cancel.
  Future<PdfFile?> pickPdf() async {
    final files = await pickPdfs(allowMultiple: false);
    return files.isEmpty ? null : files.first;
  }

  Future<List<PdfFile>> pickPdfs({bool allowMultiple = true}) async =>
      _pick(['pdf'], allowMultiple: allowMultiple);

  /// Pictures, as undecoded file contents.
  Future<List<PdfFile>> pickPictures() => _pick(pictureExtensions, allowMultiple: true);

  Future<List<PdfFile>> _pick(List<String> extensions, {required bool allowMultiple}) async {
    final picked = allowMultiple
        ? await FilePicker.pickFiles(type: FileType.custom, allowedExtensions: extensions)
        : [?await FilePicker.pickFile(type: FileType.custom, allowedExtensions: extensions)];
    final files = [for (final file in picked) PdfFile(name: file.name, bytes: await file.readAsBytes())];
    // Phones hand over a temporary copy. It is in memory now, so remove it.
    if (!kIsWeb && (Platform.isAndroid || Platform.isIOS)) await FilePicker.clearTemporaryFiles();
    return files;
  }

  /// Asks where to save. Returns false when the person cancels.
  Future<bool> saveCopy(PdfFile file) async {
    final name = file.name.toLowerCase().endsWith('.pdf') ? file.name : '${file.name}.pdf';
    return saveFile(name, file.bytes, mimeType: 'application/pdf');
  }

  /// Like [saveCopy], for a file that is not a PDF. [name] includes the extension.
  Future<bool> saveFile(String name, Uint8List bytes, {required String mimeType}) async {
    final extension = p.extension(name).substring(1).toLowerCase();
    final saved = await FilePicker.saveFile(
      fileName: name,
      bytes: bytes,
      mimeType: mimeType,
      darwinOptions: DarwinOptions(saveExtensions: [extension]),
      windowsOptions: WindowsOptions(saveExtensions: [extension]),
      linuxOptions: LinuxOptions(saveExtensions: [extension]),
    );
    // A browser starts a download and cannot say where it went.
    return kIsWeb || saved != null;
  }

  /// Linux has no share sheet.
  bool get canShare => kIsWeb || !Platform.isLinux;

  /// Opens the system's share sheet. [origin] is where it points on iPad.
  Future<void> share(PdfFile file, {Rect? origin}) =>
      shareFile(file.name, file.bytes, mimeType: 'application/pdf', origin: origin);

  /// Like [share], for a file that is not a PDF.
  Future<void> shareFile(String name, Uint8List bytes, {required String mimeType, Rect? origin}) async {
    await SharePlus.instance.share(
      ShareParams(
        files: [XFile.fromData(bytes, name: name, mimeType: mimeType)],
        fileNameOverrides: [name],
        sharePositionOrigin: origin,
        mailToFallbackEnabled: false,
      ),
    );
  }

  Future<void> printPdf(PdfFile file) async {
    await Printing.layoutPdf(name: file.nameWithoutExtension, onLayout: (_) => file.bytes);
  }
}

/// `lease.pdf` with suffix `signed` becomes `lease signed.pdf`.
String copyName(String name, String suffix) => '${p.basenameWithoutExtension(name)} $suffix.pdf';

/// The name of a new file. Includes the time, because recent files keep only one file of each name.
String timedName(String what, DateTime time) {
  String two(int number) => '$number'.padLeft(2, '0');
  final day = '${time.year}-${two(time.month)}-${two(time.day)}';
  return '$what $day ${two(time.hour)}.${two(time.minute)}.${two(time.second)}.pdf';
}

/// Used by the whole app. Tests may replace it.
FileService fileService = const FileService();

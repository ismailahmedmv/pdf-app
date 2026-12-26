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
    final saved = await FilePicker.saveFile(
      fileName: file.name,
      bytes: file.bytes,
      mimeType: 'application/pdf',
      darwinOptions: const DarwinOptions(saveExtensions: ['pdf']),
      windowsOptions: const WindowsOptions(saveExtensions: ['pdf']),
      linuxOptions: const LinuxOptions(saveExtensions: ['pdf']),
    );
    // A browser starts a download and cannot say where it went.
    return kIsWeb || saved != null;
  }

  /// Linux has no share sheet.
  bool get canShare => kIsWeb || !Platform.isLinux;

  /// Opens the system's share sheet. [origin] is where it points on iPad.
  Future<void> share(PdfFile file, {Rect? origin}) async {
    await SharePlus.instance.share(
      ShareParams(
        files: [XFile.fromData(file.bytes, name: file.name, mimeType: 'application/pdf')],
        fileNameOverrides: [file.name],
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

/// Used by the whole app. Tests may replace it.
FileService fileService = const FileService();

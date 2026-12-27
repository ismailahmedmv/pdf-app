import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../arrange/picture_page.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../words/words.dart';

/// Our own code on the system side: `PaperScanner.kt` and `PaperScanner.swift`.
const _channel = MethodChannel('paper_scanner');

/// Whether this device can scan paper: phones and tablets with a camera.
bool get canScan =>
    !kIsWeb &&
    (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

/// Paper could not be scanned.
class ScanException implements Exception {
  const ScanException(this.message, {this.hasScanner = true});

  /// What to tell the person.
  final Wording message;

  /// False when trying again can never help on this device.
  final bool hasScanner;

  @override
  String toString() => 'ScanException: ${message(englishWords)}';
}

/// Scans paper with the camera and makes a PDF. Null when the person cancels.
///
/// The system's own scanner finds the edges of the paper and straightens it. The pages are made here
/// and not by the scanner, so that they have the size of paper on every system.
///
/// Throws a [ScanException] when the scanner cannot be used.
Future<PdfFile?> scanPaper() async {
  final pictures = await _takePictures();
  if (pictures.isEmpty) return null;
  final pages = <PdfFile>[];
  try {
    for (final picture in pictures) {
      pages.add(await pictureAsPdf(PdfFile(name: 'page', bytes: await picture.readAsBytes())));
    }
    return PdfFile(name: timedName('Scan', DateTime.now()), bytes: await joinPages(pages));
  } on Object {
    throw ScanException((words) => words.scanNotPdf);
  } finally {
    for (final picture in pictures) {
      await _delete(picture);
    }
  }
}

Future<List<File>> _takePictures() async {
  try {
    final paths = await _channel.invokeListMethod<String>('scan');
    return [for (final path in paths ?? const <String>[]) File(path)];
  } on PlatformException catch (error) {
    throw ScanException(
      hasScanner: !const {'no_play_services', 'no_camera'}.contains(error.code),
      (words) => switch (error.code) {
        'no_play_services' => words.scanNeedsPlay,
        'no_camera' => words.scanNoCamera,
        'camera_not_allowed' => words.scanCameraNotAllowed,
        'not_started' => words.scanNotStarted,
        _ => words.scanFailed,
      },
    );
  }
}

/// Makes one PDF of files with one page each.
Future<Uint8List> joinPages(List<PdfFile> pages) async => pages.length == 1
    ? pages.single.bytes
    : pdfEditor.arrange(
        sources: pages,
        pages: [for (var i = 0; i < pages.length; i++) PagePick(source: i, page: 0)],
        keepDocument: false,
      );

Future<void> _delete(File picture) async {
  try {
    await picture.delete();
  } on FileSystemException {
    // It is in a temporary folder, which the system clears.
  }
}

import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../arrange/picture_page.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';

/// Our own code on the system side: `PaperScanner.kt` and `PaperScanner.swift`.
const _channel = MethodChannel('paper_scanner');

/// Whether this device can scan paper: phones and tablets with a camera.
bool get canScan =>
    !kIsWeb &&
    (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

/// Paper could not be scanned.
class ScanException implements Exception {
  const ScanException(this.message);

  /// Fit to show to the person.
  final String message;

  @override
  String toString() => message;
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
    return PdfFile(name: scanName(DateTime.now()), bytes: await _join(pages));
  } on Object {
    throw const ScanException('The scan could not be turned into a PDF. Try again with fewer pages.');
  } finally {
    for (final picture in pictures) {
      await _delete(picture);
    }
  }
}

/// Includes the time, because recent files keep only one file of each name.
String scanName(DateTime time) {
  String two(int number) => '$number'.padLeft(2, '0');
  final day = '${time.year}-${two(time.month)}-${two(time.day)}';
  return 'Scan $day ${two(time.hour)}.${two(time.minute)}.${two(time.second)}.pdf';
}

Future<List<File>> _takePictures() async {
  try {
    final paths = await _channel.invokeListMethod<String>('scan');
    return [for (final path in paths ?? const <String>[]) File(path)];
  } on PlatformException catch (error) {
    throw ScanException(switch (error.code) {
      'no_play_services' =>
        'Scanning needs Google Play services, which this device does not have. '
            'You can take photos instead, and add them to a PDF with Arrange pages.',
      'no_camera' => 'This device has no camera that can scan paper.',
      'camera_not_allowed' =>
        'This app may not use the camera. Allow it in the settings of your device, then try again.',
      'not_started' =>
        'The scanner could not start. Google Play services gets it from the internet the first time, '
            'so connect and try again. It does not work on phones with little memory.',
      _ => 'Scanning did not work. Try again.',
    });
  }
}

Future<Uint8List> _join(List<PdfFile> pages) async => pages.length == 1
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

import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../arrange/picture_page.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';

/// Our own code on the system side: `PaperScanner.kt` and `PaperScanner.swift`.
const _channel = MethodChannel('paper_scanner');

/// Whether this device can scan paper: phones and tablets with a camera.
bool get canScan =>
    !kIsWeb &&
    (defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS);

/// Paper could not be scanned.
class ScanException implements Exception {
  const ScanException(this.message, {this.hasScanner = true});

  /// Fit to show to the person.
  final String message;

  /// False when trying again can never help on this device.
  final bool hasScanner;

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
  try {
    return await _makePdf(pictures);
  } on Object {
    throw const ScanException('The scan could not be turned into a PDF. Try again with fewer pages.');
  } finally {
    await pictures.map(_delete).wait;
  }
}

Future<PdfFile> _makePdf(List<File> pictures) async {
  final pages = [
    for (final picture in pictures)
      await pictureAsPdf(PdfFile(name: 'page', bytes: await picture.readAsBytes())),
  ];
  return PdfFile(name: timedName('Scan', DateTime.now()), bytes: await joinPages(pages));
}

/// Android may stop the app while the scanner is in front of it. The pages then come to an app that has just started
/// and waits for nothing. Hands them to [keep] as a PDF, now and whenever they come later. [onFailure] gets words for the
/// person.
Future<void> keepLateScans(
  Future<void> Function(PdfFile scan) keep, {
  required ValueChanged<String> onFailure,
}) async {
  if (kIsWeb || defaultTargetPlatform != TargetPlatform.android) return;
  Future<void> take() async {
    final paths = await _channel.invokeListMethod<String>('late');
    final pictures = [for (final path in paths ?? const <String>[]) File(path)];
    if (pictures.isEmpty) return;
    try {
      await keep(await _makePdf(pictures));
    } on Object {
      onFailure('The pages that you scanned last could not be kept. Scan them again.');
    } finally {
      await pictures.map(_delete).wait;
    }
  }

  _channel.setMethodCallHandler((call) async {
    if (call.method == 'late') await take();
  });
  await take();
}

Future<List<File>> _takePictures() async {
  try {
    final paths = await _channel.invokeListMethod<String>('scan');
    return [for (final path in paths ?? const <String>[]) File(path)];
  } on PlatformException catch (error) {
    throw ScanException(
      hasScanner: !const {'no_play_services', 'no_camera'}.contains(error.code),
      switch (error.code) {
        'no_play_services' => 'Scanning needs Google Play services, which this device does not have.',
        'no_camera' => 'This device has no camera that can scan paper.',
        'camera_not_allowed' =>
          'This app may not use the camera. Allow it in the settings of your device, then try again.',
        'not_started' =>
          'The scanner could not start. Google Play services gets it from the internet the first time, '
              'so connect and try again. It does not work on phones with little memory.',
        _ => 'Scanning did not work. Try again.',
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

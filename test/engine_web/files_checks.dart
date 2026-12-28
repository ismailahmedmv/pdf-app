import 'dart:typed_data';
import 'dart:ui';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';

import '../engine/damaged_files.dart';

/// Making files smaller, cropping, and looking for damage.
Future<void> runFilesChecks(
  void Function(String name, Object? actual, Object? expected) check,
  Future<PdfFile> Function(String name) fixture,
  PdfFile Function(String name, Uint8List bytes) result,
  Future<String> Function(PdfFile file, int page, int x, int y) colorAt,
) async {
  Future<Object> damage(Uint8List bytes) async {
    final facts = await pdfEditor.inspect(PdfFile(name: 'x.pdf', bytes: bytes));
    return (facts.damagedPages, facts.isIncomplete);
  }

  final form = (await fixture('form.pdf')).bytes;
  final linear = (await fixture('engine/linear.pdf')).bytes;
  check('damaged page', await damage(withBrokenPage(form, 1)), ([1], false));
  check('too few pages', await damage(withTooManyPages(form)), ([3, 4, 5, 6, 7, 8], false));
  check('cut off', await damage(cutOff(linear, 0.6)), ([4, 5], true));
  check('with a hole', await damage(withHole(linear, block: 2)), ([3, 4], true));
  for (final MapEntry(key: how, value: bytes) in oddFiles(linear).entries) {
    check('whole $how', await damage(bytes), (<int>[], false));
  }

  final pictures = await fixture('engine/pictures.pdf');
  final small = result('shrink', await pdfEditor.shrink(pictures, PictureQuality.low));
  check('shrink', small.bytes.length < pictures.bytes.length * 0.6, true);
  // A gradient and a pattern on the same page as a picture.
  check('shrink keeps the page', await colorAt(small, 0, 130, 75), await colorAt(pictures, 0, 130, 75));
  check('shrink keeps the page', await colorAt(small, 0, 22, 197), await colorAt(pictures, 0, 22, 197));
  // The red corner of a picture that was swapped.
  final corner = await colorAt(small, 1, 23, 23);
  check('shrink keeps colours', corner.startsWith('f') && corner.endsWith('00'), true);

  final locked = (await fixture('engine/locked_pictures.pdf')).copyWith(password: 'secret');
  final smallLocked = result('shrink-locked', await pdfEditor.shrink(locked, PictureQuality.low));
  check('shrink with a password', smallLocked.bytes.length < locked.bytes.length * 0.6, true);
  final facts = await pdfEditor.inspect(smallLocked.copyWith(password: 'secret'));
  check('shrink keeps the password', (facts.pageCount, facts.isEncrypted), (2, true));

  // A page of a scan at 300 dots an inch.
  const width = 2480, height = 3508;
  final pixels = Uint8List(width * height * 4)..fillRange(0, width * height * 4, 255);
  for (var i = 0; i < pixels.length; i += 4) {
    if (i ~/ 4 ~/ width % 40 < 6 && i ~/ 4 % 23 < 9) pixels.fillRange(i, i + 3, 30);
  }
  final scan = await pdfEditor.pictureToPdf(
    RgbaPicture(pixels: pixels, width: width, height: height),
    width: 595.2,
    height: 841.9,
  );
  final time = Stopwatch()..start();
  final smallScan = await pdfEditor.shrink(result('scan', scan), PictureQuality.medium);
  check('shrink a scan', smallScan.length < scan.length * 0.6, true);
  // Shown in the report, not checked.
  check('shrink took ${time.elapsedMilliseconds} ms a page', true, true);

  final turned = await fixture('engine/turned.pdf');
  final cropped = result('crop', await pdfEditor.crop(turned, const {1: Rect.fromLTWH(200, 20, 180, 160)}));
  final before = await pdfEditor.readFields(turned), after = await pdfEditor.readFields(cropped);
  check('crop', after[1].rect, before[1].rect.translate(-200, -20));
  check('crop leaves other pages', after[2].rect, before[2].rect);
}

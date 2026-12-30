import 'dart:io';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/arrange/picture_page.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

Future<Uint8List> png(int width, int height, ui.Color color) async {
  final recorder = ui.PictureRecorder();
  ui.Canvas(recorder).drawColor(color, ui.BlendMode.src);
  final image = await recorder.endRecording().toImage(width, height);
  return (await image.toByteData(format: ui.ImageByteFormat.png))!.buffer.asUint8List();
}

void main() {
  setUpAll(AppTester.prepare);

  test('a sideways photo comes out upright', () async {
    // Stored 120 by 80 with red on its left, marked to be turned right.
    final picture = await decodePicture(await File('test/arrange/sideways.jpg').readAsBytes());
    expect((picture.width, picture.height), (80, 120));
    List<int> pixel(int x, int y) => picture.pixels.sublist((y * 80 + x) * 4, (y * 80 + x) * 4 + 4);
    expect(pixel(40, 10)[1], lessThan(80), reason: 'red at the top');
    expect(pixel(40, 110)[1], greaterThan(200), reason: 'white at the bottom');
  });

  test('large pictures are made smaller, small ones are left alone', () async {
    final large = await decodePicture(await png(3000, 1000, const ui.Color(0xFF0000FF)));
    expect((large.width, large.height), (2400, 800));
    expect(large.pixels.length, 2400 * 800 * 4);
    final small = await decodePicture(await png(30, 10, const ui.Color(0xFF0000FF)));
    expect((small.width, small.height), (30, 10));
  });

  test('see-through colours are not darkened', () async {
    final picture = await decodePicture(await png(4, 4, const ui.Color(0x80FF0000)));
    expect(picture.pixels.take(4), [255, 0, 0, 128]);
  });

  test('the page has the shape of the picture and fits A4', () {
    for (final (width, height, pageWidth, pageHeight) in [
      (1000, 1000, 595.28, 595.28),
      (4000, 3000, 793.71, 595.28),
      (3000, 4000, 595.28, 793.71),
      (100, 1000, 84.19, 841.89),
      (1000, 100, 841.89, 84.19),
    ]) {
      final size = pictureToPageSize(width, height);
      expect(size.width, closeTo(pageWidth, 0.01));
      expect(size.height, closeTo(pageHeight, 0.01));
    }
  });

  test('and is never larger, not even by a hair, for any picture', () {
    for (var width = 1; width <= maxPictureSide; width += 7) {
      for (var height = 1; height <= maxPictureSide; height += 11) {
        final size = pictureToPageSize(width, height);
        if (size.longestSide > 841.89 || size.shortestSide > 595.28) fail('$width x $height gives $size');
      }
    }
  });

  test('photos of every common shape get a full A4 page', () async {
    for (final (width, height) in [
      (720, 1600),
      (1080, 1920),
      (1600, 900),
      (1680, 1050),
      (3000, 4000),
      (50, 50),
    ]) {
      final photo = PdfFile(name: 'photo.png', bytes: await png(width, height, const ui.Color(0xFF0000FF)));
      final pdf = await pictureAsPdf(photo, pages: PhotoPages.a4);
      final document = await PdfDocument.openData(pdf.bytes);
      final page = document.pages.single;
      final isWide = width > height;
      expect(page.width, closeTo(isWide ? 841.89 : 595.28, 0.01), reason: '$width x $height');
      expect(page.height, closeTo(isWide ? 595.28 : 841.89, 0.01), reason: '$width x $height');
      await document.dispose();
    }
  });
}

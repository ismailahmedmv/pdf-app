import 'dart:io';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/arrange/picture_page.dart';

Future<Uint8List> png(int width, int height, ui.Color color) async {
  final recorder = ui.PictureRecorder();
  ui.Canvas(recorder).drawColor(color, ui.BlendMode.src);
  final image = await recorder.endRecording().toImage(width, height);
  return (await image.toByteData(format: ui.ImageByteFormat.png))!.buffer.asUint8List();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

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
}

import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/arrange/picture_page.dart';
import 'package:pdf_app/core/free_memory.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/picture_room.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

Future<Uint8List> png(int width, int height, ui.Color color) async {
  final recorder = ui.PictureRecorder();
  ui.Canvas(recorder).drawColor(color, ui.BlendMode.src);
  final image = await recorder.endRecording().toImage(width, height);
  return (await image.toByteData(format: ui.ImageByteFormat.png))!.buffer.asUint8List();
}

/// A PNG that says it has 14,000 by 14,000 pixels.
final hugePng = base64Decode(
  'iVBORw0KGgoAAAANSUhEUgAANrAAADawCAAAAACBsKq1AAAADElEQVR4nGNgoD0AAABkAAGGZDw1AAAAAElFTkSuQmCC',
);

/// The start of a JPEG with three colours, of which [together] come at once. [kind] is 0xc2 for one that gets sharper
/// step by step.
Uint8List _jpeg({int kind = 0xc0, int together = 3}) => Uint8List.fromList([
  ...[0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0],
  ...[0xff, kind, 0, 17, 8, 1, 1, 1, 1, 3, ...List.filled(9, 1)],
  ...[0xff, 0xda, 0, 12, together, ...List.filled(9, 0)],
]);

/// The start of a photo of [width] by [height] as newer phones make it, with a tile that has a size of its own.
Uint8List _heic(int width, int height) {
  List<int> size(int width, int height) => [
    ...[0, 0, 0, 20, ...ascii.encode('ispe'), 0, 0, 0, 0],
    for (final side in [width, height]) ...[side >> 24, side >> 16 & 255, side >> 8 & 255, side & 255],
  ];
  return Uint8List.fromList([
    ...[0, 0, 0, 16, ...ascii.encode('ftypheic'), 0, 0, 0, 0],
    ...size(512, 512),
    ...size(width, height),
  ]);
}

void main() {
  setUpAll(AppTester.prepare);

  void setFree(int? bytes) {
    final last = freeMemory;
    addTearDown(() => freeMemory = last);
    freeMemory = () => bytes;
  }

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

  test('photos of phones have room, small files that hold huge pictures have not', () {
    setFree(4 << 30);
    // As a camera makes them, at least.
    Uint8List file(int size, [List<int> start = const []]) =>
        Uint8List(size)..setRange(0, start.length, start);
    for (final (name, picture, width, height, hasRoom) in [
      ('JPEG of 200 million', _jpeg(), 16384, 12288, true),
      ('JPEG as large as they get', _jpeg(), 65535, 65535, true),
      ('HEIC of 200 million', file(5000000, _heic(16384, 12288)), 16384, 12288, true),
      ('PNG of 108 million', file(20000000), 12000, 9000, true),
      ('scan of paper in two colours', file(100000), 9921, 7016, true),
      ('small PNG', file(700000), 14000, 14000, false),
      ('padded PNG', file(90000000), 25000, 25000, false),
      ('small HEIC', _heic(16384, 12288), 16384, 12288, false),
      ('JPEG that is held as a whole', _jpeg(kind: 0xc2), 65535, 65535, false),
      ('JPEG with its colours one by one', _jpeg(together: 1), 65535, 65535, false),
    ]) {
      expect(hasRoomForPicture(picture, width, height), hasRoom, reason: name);
    }
  });

  test('with little free memory only smaller pictures have room', () {
    setFree(100000000);
    expect(hasRoomForPicture(Uint8List(100), 5000, 5000), isTrue);
    expect(hasRoomForPicture(Uint8List(100), 5000, 5001), isFalse);
    expect(hasRoomForPicture(_heic(5000, 5000), 5000, 5000), isFalse);
    expect(hasRoomForPicture(_jpeg(), 16384, 12288), isTrue);
  });

  test('a picture without room is not unpacked', () async {
    await expectLater(decodePicture(hugePng), throwsA(isA<PictureTooLarge>()));
    // Android would unpack this one before it tells the size.
    await expectLater(decodePicture(_heic(40000, 40000)), throwsA(isA<PictureTooLarge>()));
    await expectLater(decodePicture(_heic(4000, 3000)), throwsA(isNot(isA<PictureTooLarge>())));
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

  test('photos of every common shape get a whole sheet of paper with a white edge', () async {
    for (final (width, height) in [
      (720, 1600),
      (1080, 1920),
      (1600, 900),
      (1680, 1050),
      (3000, 4000),
      (50, 50),
    ]) {
      final photo = PdfFile(name: 'photo.png', bytes: await png(width, height, const ui.Color(0xFF0000FF)));
      for (final (pages, short, long) in [(PhotoPages.a4, 595.28, 841.89), (PhotoPages.letter, 612, 792)]) {
        final reason = '$width x $height on ${pages.name}';
        final pdf = await pictureAsPdf(photo, pages: pages);
        final document = await PdfDocument.openData(pdf.bytes);
        final page = document.pages.single;
        final isWide = width > height;
        expect(page.width, closeTo(isWide ? long : short, 0.01), reason: reason);
        expect(page.height, closeTo(isWide ? short : long, 0.01), reason: reason);
        // One pixel for each point.
        final drawn = (await page.render(backgroundColor: 0xFFFFFFFF))!;
        bool isWhite(int x, int y) => drawn.pixels[(y * drawn.width + x) * 4 + 1] > 200;
        final middleX = drawn.width ~/ 2, middleY = drawn.height ~/ 2;
        final edge = paperEdge.toInt();
        for (final (x, y) in [
          (edge - 2, middleY),
          (drawn.width - edge + 1, middleY),
          (middleX, edge - 2),
          (middleX, drawn.height - edge + 1),
        ]) {
          expect(isWhite(x, y), isTrue, reason: '$reason at $x, $y');
        }
        expect(isWhite(middleX, middleY), isFalse, reason: reason);
        // As large as there is room, so two sides touch the edge.
        final touches = !isWhite(edge + 2, middleY) || !isWhite(middleX, edge + 2);
        expect(touches, isTrue, reason: reason);
        drawn.dispose();
        await document.dispose();
      }
    }
  });
}

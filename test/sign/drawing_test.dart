import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/sign/stamp_drawing.dart';
import 'package:pdf_app/words/words.dart';

/// The box around everything drawn, in points from the top left of the page.
ui.Rect inkBounds(PictureStamp stamp) {
  final RgbaPicture(:pixels, :width, :height) = stamp.picture;
  var left = width, top = height, right = 0, bottom = 0;
  for (var y = 0; y < height; y++) {
    for (var x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] < 128) continue;
      if (x < left) left = x;
      if (x + 1 > right) right = x + 1;
      if (y < top) top = y;
      if (y + 1 > bottom) bottom = y + 1;
    }
  }
  final scaleX = stamp.rect.width / width, scaleY = stamp.rect.height / height;
  return ui.Rect.fromLTRB(
    left * scaleX,
    top * scaleY,
    right * scaleX,
    bottom * scaleY,
  ).shift(stamp.rect.topLeft);
}

TextItem text(String text, {double? width}) => TextItem(
  id: 1,
  page: 2,
  position: const ui.Offset(30, 40),
  text: text,
  fontSize: 10,
  ink: InkColor.blue,
  maxWidth: 500,
  width: width,
);

Future<PictureStamp> drawOne(PlacedItem item) async => (await drawStamps([item])).single;

Future<Uint8List> pngOf(int width, int height) async {
  final recorder = ui.PictureRecorder();
  ui.Canvas(recorder).drawColor(const ui.Color(0xFF00FF00), ui.BlendMode.src);
  final image = await recorder.endRecording().toImage(width, height);
  return (await image.toByteData(format: ui.ImageByteFormat.png))!.buffer.asUint8List();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('text is drawn sharp, see-through, and in its place', () async {
    // The test font draws every letter as a full square.
    final item = text('ab');
    final stamp = await drawOne(item);
    expect(stamp.page, 2);
    expect(stamp.rect, item.rect);
    expect(stamp.picture.width, (item.rect.width * 4).ceil());
    expect(stamp.picture.pixels.length, stamp.picture.width * stamp.picture.height * 4);
    expect(stamp.picture.pixels.sublist(0, 4), [0, 0, 0, 0]);
    final bounds = inkBounds(stamp);
    expect(bounds.left, closeTo(32, 0.3));
    expect(bounds.width, closeTo(20, 0.5));
    expect(bounds.height, closeTo(10, 0.5));
    final middle = (stamp.picture.height ~/ 2 * stamp.picture.width + stamp.picture.width ~/ 2) * 4;
    expect(stamp.picture.pixels.sublist(middle, middle + 4), [0x1B, 0x45, 0xB8, 0xFF]);
  });

  test('right-to-left text starts at the right of its box', () async {
    final ltr = inkBounds(await drawOne(text('ab', width: 100)));
    final rtl = inkBounds(await drawOne(text('\u200Fab', width: 100)));
    expect(ltr.left, closeTo(32, 0.5));
    expect(rtl.right, closeTo(128, 0.5));
  });

  test('marks and signatures stay inside their box', () async {
    const drawn = DrawnSignature(
      size: ui.Size(100, 50),
      ink: InkColor.black,
      strokes: [
        [ui.Offset(3, 3), ui.Offset(50, 47), ui.Offset(97, 3)],
        [ui.Offset(50, 25)],
      ],
    );
    final items = <PlacedItem>[
      for (final mark in Mark.values)
        MarkItem(id: 1, page: 0, position: const ui.Offset(5, 5), mark: mark, side: 14, ink: InkColor.red),
      const SignatureItem(id: 2, page: 0, position: ui.Offset(5, 5), art: drawn, width: 60),
      const SignatureItem(
        id: 3,
        page: 0,
        position: ui.Offset(5, 5),
        art: TypedSignature('Ali', InkColor.black),
        width: 60,
      ),
    ];
    for (final item in items) {
      final bounds = inkBounds(await drawOne(item));
      expect(bounds.width, greaterThan(item.rect.width * 0.5), reason: item.label(englishWords));
      expect(item.rect.expandToInclude(bounds), item.rect, reason: item.label(englishWords));
      expect(bounds.left, greaterThan(item.rect.left), reason: item.label(englishWords));
    }
  });

  test('a cropped drawing holds all strokes', () {
    final art = DrawnSignature.crop([
      [const ui.Offset(50, 60), const ui.Offset(90, 80)],
      [const ui.Offset(100, 70)],
    ], InkColor.black);
    expect(art.size, const ui.Size(56, 26));
    expect(art.strokes[1].single, const ui.Offset(53, 13));
    expect(
      DrawnSignature.crop([
        [const ui.Offset(5, 5)],
      ], InkColor.black).size,
      const ui.Size(6, 6),
    );
  });

  test('very large items are capped, not left out', () async {
    final stamp = await drawOne(
      const SignatureItem(
        id: 1,
        page: 0,
        position: ui.Offset.zero,
        art: TypedSignature('A', InkColor.black),
        width: 3000,
      ),
    );
    expect(stamp.picture.width, lessThanOrEqualTo(4096));
    expect(stamp.picture.height, lessThanOrEqualTo(4096));
  });

  group('remembered signature', () {
    late Directory folder;
    late SignatureStore store;
    setUp(() {
      folder = Directory.systemTemp.createTempSync('sign_store');
      store = SignatureStore(folder: () async => Directory('${folder.path}/new'));
    });
    tearDown(() => folder.deleteSync(recursive: true));

    test('is nothing at first', () async => expect(await store.load(), isNull));

    test('comes back as it was, and can be deleted', () async {
      final picture = await PictureSignature.decode(await pngOf(40, 20));
      final drawn = DrawnSignature.crop([
        [const ui.Offset(1, 2), const ui.Offset(30, 9)],
      ], InkColor.red);
      for (final art in [drawn, const TypedSignature('ޢަލީ', InkColor.blue), picture]) {
        await store.save(art);
        final loaded = await store.load();
        expect(jsonEncode(loaded!.toJson()), jsonEncode(art.toJson()));
        expect(loaded.size, art.size);
      }
      await store.delete();
      expect(await store.load(), isNull);
      expect(folder.listSync(recursive: true).whereType<File>(), isEmpty);
    });

    test('is ignored when damaged', () async {
      await store.save(const TypedSignature('A', InkColor.black));
      File('${folder.path}/new/signature.json').writeAsStringSync('{"kind":"dr');
      expect(await store.load(), isNull);
    });
  });

  test('pictures are shrunk to a sensible size, and other files refused', () async {
    expect((await PictureSignature.decode(await pngOf(3200, 100))).size, const ui.Size(1600, 50));
    await expectLater(PictureSignature.decode(Uint8List.fromList([1, 2, 3])), throwsA(anything));
  });
}

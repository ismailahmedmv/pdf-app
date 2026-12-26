import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

Future<PdfFile> shrink(PdfFile file, PictureQuality quality) async =>
    result(await pdfEditor.shrink(file, quality), password: file.password);

/// The largest difference between two drawings, taken over squares of 8 by 8
/// pixels, so that the fine noise of a JPEG does not count.
double difference(Drawing a, Drawing b) {
  expect((a.width, a.height), (b.width, b.height));
  var most = 0.0;
  for (var top = 0; top + 8 <= a.height; top += 8) {
    for (var left = 0; left + 8 <= a.width; left += 8) {
      var red = 0.0, green = 0.0, blue = 0.0;
      for (var i = 0; i < 64; i++) {
        final before = a.at(left + i % 8, top + i ~/ 8), after = b.at(left + i % 8, top + i ~/ 8);
        red += before.r - after.r;
        green += before.g - after.g;
        blue += before.b - after.b;
      }
      most = [most, red.abs(), green.abs(), blue.abs()].reduce(max);
    }
  }
  return most / 64 * 255;
}

/// The pictures that each page lists, by name: width, colour space and packing.
/// Only for files without a password that PDFium wrote.
List<Map<String, String>> pictures(PdfFile file) {
  final saved = SavedFile(file.bytes);
  Map<String, Object?> map(Object? value) =>
      (saved.follow(value) ?? const <String, Object?>{}) as Map<String, Object?>;
  final pages = map(map(saved.trailer['Root'])['Pages'])['Kids']! as List;
  return [
    for (final page in pages)
      {
        for (final MapEntry(:key, :value) in map(map(map(page)['Resources'])['XObject']).entries)
          if (map(value)
              case {'Subtype': '/Image', 'Width': final width, 'Filter': final filter} && final picture)
            key: '$width ${asText(saved.follow(picture['ColorSpace'])).split(' ').first} $filter',
      },
  ];
}

/// A photo-like picture: smooth, but never quite flat.
RgbaPicture photo(int width, int height) {
  final random = Random(1);
  final pixels = Uint8List(width * height * 4);
  for (var i = 0; i < width * height; i++) {
    final x = i % width / width, y = i ~/ width / height, noise = random.nextInt(9);
    pixels.setAll(i * 4, [(x * 240).toInt() + noise, (y * 240).toInt() + noise, 120 + noise, 255]);
  }
  return RgbaPicture(pixels: pixels, width: width, height: height);
}

void main() {
  setUpAll(pdfrxInitialize);
  final samples = fixture('engine/pictures.pdf');

  test('makes files smaller step by step, and pages keep looking the same', () async {
    final before = [for (var page = 0; page < 5; page++) await draw(samples, page)];
    var size = samples.bytes.length;
    for (final (quality, most) in [
      (PictureQuality.high, 8.0),
      (PictureQuality.medium, 14.0),
      (PictureQuality.low, 18.0),
    ]) {
      final file = await shrink(samples, quality);
      expect(file.bytes.length, lessThan(size), reason: quality.name);
      size = file.bytes.length;
      for (var page = 0; page < 5; page++) {
        expect(
          difference(await draw(file, page), before[page]),
          lessThan(most),
          reason: '$quality, page $page',
        );
      }
    }
    expect(size, lessThan(samples.bytes.length * 0.6));
  });

  test('swaps only what it can swap safely', () async {
    final [first, second, masks, colours, elsewhere] = pictures(await shrink(samples, PictureQuality.medium));
    // Shown at 60 points, so 150 dots an inch are 125 pixels.
    expect(masks, {
      'A': '125 /DeviceRGB /DCTDecode',
      'B': '125 /DeviceRGB /DCTDecode',
      'C': '240 /DeviceRGB /DCTDecode',
      'D': '240 /DeviceRGB /FlateDecode',
    });
    expect(colours, {
      'A': '125 /DeviceRGB /DCTDecode',
      'B': '125 /DeviceRGB /DCTDecode',
      'C': '125 [/ICCBased /DCTDecode',
      'D': '240 /DeviceCMYK /DCTDecode',
      'E': '240 [/Indexed /FlateDecode',
      'F': '240 /DeviceGray /FlateDecode',
    });
    // These are also in a note and in a pattern, where they are larger.
    expect(elsewhere, {'A': '240 /DeviceRGB /DCTDecode', 'B': '240 /DeviceRGB /DCTDecode'});
    // The largest place where a picture is shown counts for all.
    expect((first['P'], second['P']), ('240 /DeviceRGB /DCTDecode', '240 /DeviceRGB /DCTDecode'));
    final [firstLow, secondLow, ...] = pictures(await shrink(samples, PictureQuality.low));
    expect((firstLow['P'], secondLow['P']), ('139 /DeviceRGB /DCTDecode', '139 /DeviceRGB /DCTDecode'));
  });

  test('leaves pictures alone where a page exchanges colours by a table', () async {
    final page = result(await pdfEditor.pictureToPdf(photo(1600, 1200), width: 400, height: 300));
    final again = await pdfEditor.arrange(sources: [page], pages: const [PagePick(source: 0, page: 0)]);
    PdfFile withState(Map<String, Object?> state) {
      final saved = SavedFile(again);
      final writer = FileWriter();
      for (final number in saved.numbers) {
        final object = saved[number];
        object is Map && object['Type'] == '/Page'
            ? writer.add(number, {
                ...object,
                'Resources': {
                  ...saved.follow(object['Resources'])! as Map,
                  'ExtGState': {'E': state},
                },
              })
            : writer.addRaw(number, saved.rawOf(number));
      }
      return result(writer.write(saved.trailer));
    }

    const table = {
      'FunctionType': '2',
      'Domain': ['0', '1'],
      'N': '1',
    };
    final exchanged = withState({'TR': table});
    expect((await shrink(exchanged, PictureQuality.low)).bytes, exchanged.bytes);
    for (final harmless in [
      {'TR': '/Identity', 'TR2': '/Default'},
      {
        'SMask': {'G': '/None', 'TR': table},
      },
    ]) {
      final file = withState(harmless);
      expect((await shrink(file, PictureQuality.low)).bytes.length, lessThan(file.bytes.length / 5));
    }
  });

  test('keeps the edges of a cut-out picture clean', () async {
    // Its clear part is black, which must not get into the edge.
    Future<List<Color>> edge(PdfFile file) => withDocument(file, (document) async {
      final page = document.pages[2];
      final image = (await page.render(fullWidth: page.width * 4, fullHeight: page.height * 4))!;
      final drawing = Drawing(image.width, image.height, Uint8List.fromList(image.pixels));
      image.dispose();
      return [for (var x = 20 * 4; x < 80 * 4; x++) drawing.at(x, 70 * 4)];
    });
    final before = await edge(samples), after = await edge(await shrink(samples, PictureQuality.low));
    for (final (i, colour) in before.indexed) {
      expect((colour.computeLuminance() - after[i].computeLuminance()).abs(), lessThan(0.06), reason: '$i');
    }
  });

  test('keeps the password', () async {
    final locked = fixture('engine/locked_pictures.pdf', password: 'secret');
    for (final quality in PictureQuality.values) {
      final file = await shrink(locked, quality);
      expect(file.bytes.length, lessThan(locked.bytes.length * 0.75));
      expect((await pdfEditor.inspect(file)).isEncrypted, isTrue);
      await expectLater(
        pdfEditor.inspect(PdfFile(name: '', bytes: file.bytes)),
        throwsA(isA<PdfEditException>()),
      );
      expect((await pdfEditor.inspect(file.copyWith(password: 'owner'))).pageCount, 2);
      for (var page = 0; page < 2; page++) {
        expect(difference(await draw(file, page), await draw(locked, page)), lessThan(18));
      }
    }
  });

  test('keeps answers, links and the contents list', () async {
    const odd = r'a ) \ (( >> stream [ 1 0 R % endobj';
    final stamp = PictureStamp(
      page: 1,
      rect: const Rect.fromLTWH(100, 200, 144, 72),
      picture: photo(1200, 600),
    );
    for (final (source, answer) in [
      (fixture('form.pdf'), const FieldValue.text('0:0', odd)),
      (fixture('engine/fields.pdf'), const FieldValue.text('0:2', odd)),
    ]) {
      final large = result(await pdfEditor.fill(source, values: [answer], stamps: [stamp]));
      final file = await shrink(large, PictureQuality.medium);
      expect(file.bytes.length, lessThan(large.bytes.length / 10));
      expect(difference(await draw(file, 1), await draw(large, 1)), lessThan(6));
      expect((await draw(file)).sameAs(await draw(large)), isTrue);
      final before = await pdfEditor.readFields(large), after = await pdfEditor.readFields(file);
      expect(after.map((field) => field.value), contains(odd));
      expect(
        [for (final field in after) (field.id, field.name, field.value, field.isChecked, field.rect)],
        [for (final field in before) (field.id, field.name, field.value, field.isChecked, field.rect)],
      );
      Future<Object> extras(PdfFile file) => withDocument(
        file,
        (document) async => (
          [for (final node in await document.loadOutline()) '${node.title} ${node.dest?.pageNumber}']
              .join(', '),
          [for (final link in await document.pages.first.loadLinks()) '${link.url}'].join(', '),
        ),
      );
      expect(await extras(file), await extras(large));
    }
  });

  test('makes a photo page smaller, and leaves it alone the second time', () async {
    final page = result(await pdfEditor.pictureToPdf(photo(1600, 1200), width: 400, height: 300));
    final once = await shrink(page, PictureQuality.medium);
    expect(once.bytes.length, lessThan(page.bytes.length / 2));
    expect((await shrink(once, PictureQuality.medium)).bytes, once.bytes);
    expect((await shrink(once, PictureQuality.high)).bytes, once.bytes);
  });

  test('gives back the same file when there is nothing to gain', () async {
    final small = result(
      await pdfEditor.arrange(sources: [fixture('beta.pdf')], pages: const [PagePick(source: 0, page: 0)]),
    );
    expect((await shrink(small, PictureQuality.low)).bytes, small.bytes);
  });

  test('refuses files it cannot read or change', () async {
    for (final file in [
      fixture('broken.pdf'),
      fixture('locked.pdf'),
      fixture('locked.pdf', password: 'wrong'),
      fixture('engine/dynamic_form.pdf'),
    ]) {
      await expectLater(shrink(file, PictureQuality.low), throwsA(isA<PdfEditException>()));
    }
  });

  test('reads and writes the objects of a saved file', () async {
    final bytes = (await shrink(samples, PictureQuality.low)).bytes;
    final file = SavedFile(bytes);
    final writer = FileWriter();
    for (final number in file.numbers) {
      writer.addRaw(number, file.rawOf(number));
    }
    expect(latin1.decode(writer.write(file.trailer)), latin1.decode(bytes));
  });
}

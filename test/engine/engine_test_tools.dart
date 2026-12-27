import 'dart:io';
import 'dart:typed_data';
import 'dart:ui';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

PdfFile fixture(String name, {String? password}) =>
    PdfFile(name: name, bytes: File('test/fixtures/$name').readAsBytesSync(), password: password);

PdfFile result(Uint8List bytes, {String? password}) {
  // Kept for tool/check_saved_files.py. The tests of several files run at the same time, so the name has the time in it.
  final keep = Platform.environment['ENGINE_TEST_OUTPUT'];
  if (keep != null && isSound) {
    final name = '$keep/${DateTime.now().microsecondsSinceEpoch}-${_count++}';
    File('$name.pdf').writeAsBytesSync(bytes);
    if (password != null) File('$name.password').writeAsStringSync(password);
  }
  return PdfFile(name: 'result.pdf', bytes: bytes, password: password);
}

var _count = 0;

/// False in a test whose file is damaged on purpose, so that other programs need not open it.
var isSound = true;

Future<T> withDocument<T>(PdfFile file, Future<T> Function(PdfDocument document) action) async {
  final document = await PdfDocument.openData(
    file.bytes,
    passwordProvider: () => file.password,
    firstAttemptByEmptyPassword: file.password == null,
  );
  try {
    return await action(document);
  } finally {
    await document.dispose();
  }
}

/// The first line of text on each page.
Future<List<String>> titles(PdfFile file) => withDocument(
  file,
  (document) async => [
    for (final page in document.pages)
      (await page.loadText())!.fullText.trim().split(RegExp(r'[\r\n]')).first,
  ],
);

Future<List<String>> texts(PdfFile file) => withDocument(
  file,
  (document) async => [for (final page in document.pages) (await page.loadText())!.fullText],
);

Future<List<Size>> sizes(PdfFile file) =>
    withDocument(file, (document) async => [for (final page in document.pages) page.size]);

/// A page drawn at one pixel a point.
class Drawing {
  Drawing(this.width, this.height, this._bgra);
  final int width;
  final int height;
  final Uint8List _bgra;

  Color at(num x, num y) {
    final i = (y.floor() * width + x.floor()) * 4;
    return Color.fromARGB(255, _bgra[i + 2], _bgra[i + 1], _bgra[i]);
  }

  /// How many pixels in [area] are darker than middle grey.
  int ink([Rect? area]) {
    final Rect(:left, :top, :right, :bottom) =
        area ?? Rect.fromLTWH(0, 0, width.toDouble(), height.toDouble());
    var count = 0;
    for (var y = top.floor(); y < bottom; y++) {
      for (var x = left.floor(); x < right; x++) {
        if (at(x, y).computeLuminance() < 0.2) count++;
      }
    }
    return count;
  }

  bool sameAs(Drawing other) =>
      width == other.width &&
      height == other.height &&
      Iterable<int>.generate(_bgra.length).every((i) => (_bgra[i] - other._bgra[i]).abs() < 8);
}

Future<Drawing> draw(PdfFile file, [int page = 0]) => withDocument(file, (document) async {
  final image = (await document.pages[page].render(backgroundColor: 0xffffffff))!;
  try {
    return Drawing(image.width, image.height, Uint8List.fromList(image.pixels));
  } finally {
    image.dispose();
  }
});

/// A picture with a different colour in each quarter: red and green above blue and clear.
RgbaPicture quarters({int size = 20}) {
  final pixels = Uint8List(size * size * 4);
  for (var y = 0; y < size; y++) {
    for (var x = 0; x < size; x++) {
      final isLeft = x < size / 2, isTop = y < size / 2;
      final color = isTop ? (isLeft ? [255, 0, 0, 255] : [0, 255, 0, 255]) : [0, 0, 255, isLeft ? 255 : 0];
      pixels.setAll((y * size + x) * 4, color);
    }
  }
  return RgbaPicture(pixels: pixels, width: size, height: size);
}

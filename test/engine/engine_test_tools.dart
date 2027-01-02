import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/page_stream.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';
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

  /// Whether a pixel has the colour that [other] has at [otherX], [otherY], or nearly.
  bool isLike(int x, int y, Drawing other, int otherX, int otherY, {int tolerance = 8}) {
    final i = (y * width + x) * 4, j = (otherY * other.width + otherX) * 4;
    for (var channel = 0; channel < 4; channel++) {
      if ((_bgra[i + channel] - other._bgra[j + channel]).abs() >= tolerance) return false;
    }
    return true;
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

Future<Drawing> draw(PdfFile file, [int page = 0]) =>
    withDocument(file, (document) => _draw(document.pages[page]));

/// All pages, each turned back by the quarter [turns] that it has been turned since.
Future<List<Drawing>> drawAll(PdfFile file, {List<int>? turns}) => withDocument(
  file,
  (document) async => [
    for (final (index, page) in document.pages.indexed)
      await _draw(page, turns: turns?.elementAtOrNull(index) ?? 0),
  ],
);

Future<Drawing> _draw(PdfPage page, {int turns = 0}) async {
  final PdfPage(:width, :height, :rotation) = page;
  final image = (await page.render(
    backgroundColor: 0xffffffff,
    fullWidth: turns.isEven ? width : height,
    fullHeight: turns.isEven ? height : width,
    rotationOverride: PdfPageRotation.values[(rotation.index - turns) % 4],
  ))!;
  try {
    return Drawing(image.width, image.height, Uint8List.fromList(image.pixels));
  } finally {
    image.dispose();
  }
}

/// The permissions of a file whose author allows nothing but comments, which includes filling in.
const onlyComments = -3904 | 0x20;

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

/// Every place where [after] differs from [before] has to be in [areas], which are in points.
Future<int> expectSameOutside(PdfFile before, PdfFile after, int page, List<Rect> areas) async {
  final a = await draw(before, page), b = await draw(after, page);
  expect((a.width, a.height), (b.width, b.height));
  var changed = 0;
  for (var y = 0; y < a.height; y++) {
    for (var x = 0; x < a.width; x++) {
      if (a.isLike(x, y, b, x, y)) continue;
      changed++;
      if (!areas.any((area) => area.inflate(2).contains(Offset(x + 0.5, y + 0.5)))) {
        fail('Page $page differs at $x, $y');
      }
    }
  }
  return changed;
}

/// Everything in the file that can hold words, unpacked.
String everythingIn(PdfFile file) {
  final saved = SavedFile(file.bytes);
  final all = StringBuffer();
  for (final number in saved.numbers) {
    final object = saved[number];
    all.writeln(asText(object));
    if (object case {'Filter': '/FlateDecode' || [..., '/FlateDecode']}) {
      try {
        all.writeln(latin1.decode(unpackStream(saved, number)));
      } on UnknownStream {
        all.writeln(latin1.decode(saved.streamOf(number)));
      }
    } else if (object case {'Length': _}) {
      all.writeln(latin1.decode(saved.streamOf(number)));
    }
  }
  return '$all';
}

/// A file with one page that draws [content], given as often as [times]. [lists] come on top of the font, and can point to
/// the objects in [more], which start at number 5. [facts] are what else the page has, such as its annotations.
PdfFile page(
  String content, {
  int times = 1,
  String font = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  String lists = '',
  String facts = '',
  List<String> more = const [],
}) {
  final stream = deflate(latin1.encode(content));
  final bytes = BytesBuilder()
    ..add(
      latin1.encode(
        '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources << /Font << /F1 $font >> $lists >> '
        '/Contents [${'4 0 R ' * times}] $facts >>\nendobj\n'
        '4 0 obj\n<< /Length ${stream.length} /Filter /FlateDecode >>\nstream\n',
      ),
    )
    ..add(stream)
    // PDFium finds the objects without a table.
    ..add(
      latin1.encode(
        '\nendstream\nendobj\n${[for (final (i, object) in more.indexed) '${i + 5} 0 obj\n$object\nendobj\n'].join()}'
        'trailer\n<< /Root 1 0 R /Size ${more.length + 5} >>\n%%EOF\n',
      ),
    );
  return PdfFile(name: 'page.pdf', bytes: bytes.takeBytes());
}

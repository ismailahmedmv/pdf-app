import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

/// Words in Helvetica, in letters of 10 points. The letters used here are all as wide as each other.
String write(double x, double y, String text) => 'BT /F1 10 Tf $x $y Td ($text) Tj ET ';
double widthOf(String text) {
  assert(!text.contains(RegExp('[^abdeghnopqu0-9 ]')), 'Some letters are wider than others.');
  return text.split('').fold(0, (width, letter) => width + (letter == ' ' ? 2.78 : 5.56));
}

Future<List<String>> linesOf(PdfFile file) async => [
  for (final line in (await pdfEditor.readPageItems(file, 0)).lines) line.text,
];

void main() {
  setUpAll(pdfrxInitialize);

  group('keeps apart', () {
    const left = ['one dog and a hen', 'one bee', 'on and on and bang', 'an ebb and a pond'];
    const right = ['a hound had a bone', 'e gap', 'gone on a bend', 'no end'];
    final widest = left.map(widthOf).reduce((a, b) => a > b ? a : b);

    for (final room in [12.0, 5.0]) {
      final x = 20 + widest + room;
      for (final (order, isByRow) in [('one after the other', false), ('row by row', true)]) {
        test('two columns with $room points between, drawn $order', () async {
          final file = page(
            isByRow
                ? [
                    for (final (i, text) in left.indexed)
                      write(20, 300 - i * 12, text) + write(x, 300 - i * 12, right[i]),
                  ].join()
                : [
                    for (final (i, text) in left.indexed) write(20, 300 - i * 12, text),
                    for (final (i, text) in right.indexed) write(x, 300 - i * 12, text),
                  ].join(),
          );
          expect(await linesOf(file), unorderedEquals([...left, ...right]));
          final items = await pdfEditor.readPageItems(file, 0);
          final line = items.lines.firstWhere((line) => line.text == left[2]);
          final after = result(await pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]));
          expect(await expectSameOutside(file, after, 0, [line.box]), greaterThan(0));
          expect((await texts(after)).single, contains(right[2]));
        });
      }
    }

    // Each fills its cell but for a point or two.
    const names = ['banana', 'bread', 'egg'], counts = ['100', '20', '3'];
    const cells = ['banana', '100', 'bread', '20', 'egg', '3'];
    String table(double room) => [
      for (final (i, name) in names.indexed)
        write(60 - widthOf(name.replaceAll('r', 'n')) - room / 2, 300 - i * 14, name) +
            write(60 + room / 2, 300 - i * 14, counts[i]),
    ].join();
    for (final (name, before, after) in [
      ('a thin area between them', '', '0 g 59.8 200 0.4 120 re f'),
      (
        'lines around them',
        '',
        '0.5 w 20 310 80 -14 re 20 296 80 -14 re 20 282 80 -14 re 60 310 m 60 268 l S',
      ),
      ('a colour in every second cell', '0.8 g 20 268 40 42 re f 0.9 g 60 268 40 42 re f 0 g ', ''),
    ]) {
      test('cells with $name', () async {
        expect(await linesOf(page('$before${table(4)}$after')), unorderedEquals(cells));
      });
    }

    test('cells with nothing between them but some room', () async {
      expect(await linesOf(page(table(9))), unorderedEquals(cells));
    });
  });

  group('keeps together', () {
    const words = ['one', 'dog', 'and', 'a', 'hen', 'had', 'a', 'bone'];
    String inRow(double room) {
      var x = 20.0;
      final row = StringBuffer();
      for (final word in words) {
        row.write(write(x, 300, word));
        x += widthOf(word) + room;
      }
      return '$row';
    }

    final whole = words.join(' ');
    for (final (name, content) in [
      ('words that are placed one by one', inRow(2.78)),
      ('a line with wide room between all of its words', inRow(8)),
      ('a line that is spread in one instruction', 'BT /F1 10 Tf 7 Tw 20 300 Td ($whole) Tj ET'),
      ('letters that are set apart', 'BT /F1 10 Tf 4 Tc 20 300 Td (a bone) Tj ( and a hen) Tj ET'),
      ('words with a line under them', '${inRow(2.78)} 0 g 20 298.5 200 0.5 re f'),
      ('words with a colour behind them', '1 1 0 rg 38 297 19 12 re f 0 g ${inRow(2.78)}'),
    ]) {
      test(name, () async {
        expect(await linesOf(page(content)), [name.startsWith('letters') ? 'a bone and a hen' : whole]);
      });
    }

    test('also when the lines above and below are other ones', () async {
      final content = [
        for (final (i, text) in ['on and on and bang', 'a hound had a bone'].indexed)
          write(20, 324 - i * 12.0, text),
        inRow(4.5),
        write(20, 288, 'an ebb and a pond'),
      ].join();
      expect(await linesOf(page(content)), contains(whole));
    });
  });

  group('a box to tick stays as it is', () {
    const names =
        'begincmap 1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfchar <6F> <F06F> endbfchar endcmap';
    const helvetica = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
    for (final (name, font) in [
      (
        'in a font that does not say what it is',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
      ),
      ('in a font that says it is an o', '<< /Type /Font /Subtype /TrueType /BaseFont /Wingdings-Regular >>'),
    ]) {
      final file = page(
        'BT /F1 10 Tf 20 300 Td (I agree:) Tj /F2 10 Tf 41 0 Td (o) Tj /F1 10 Tf 13 0 Td (Yes) Tj '
        '/F2 10 Tf 21 0 Td (o) Tj /F1 10 Tf 13 0 Td (No, never) Tj ET',
        font: '$helvetica /F2 $font',
        more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
      );
      test(name, () async {
        final items = await pdfEditor.readPageItems(file, 0);
        expect([for (final line in items.lines) line.text], ['I agree:', '', 'Yes', '', 'No, never']);
        for (final line in items.lines.where((line) => line.text.isNotEmpty)) {
          final after = result(await pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]));
          expect(await expectSameOutside(file, after, 0, [line.box]), greaterThan(0));
          final left = await pdfEditor.readPageItems(after, 0);
          expect(left.lines.where((line) => line.text.isEmpty), hasLength(2));
        }
      });
    }
  });
}

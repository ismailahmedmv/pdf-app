import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'edit_lines_test.dart' show widthOf, write;
import 'engine_test_tools.dart';

const _bold = '/F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';

/// A page with a second font, which is bold.
PdfFile _page(String content) =>
    page(content, font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> $_bold');

void main() {
  setUpAll(pdfrxInitialize);

  Future<List<PageLine>> linesOf(PdfFile file) async => (await pdfEditor.readPageItems(file, 0)).lines;
  List<(String, int, bool)> looksOf(PageLine line) => [
    for (final (:start, :end, :look) in line.runs) (line.text.substring(start, end), look.color, look.isBold),
  ];

  test('a line tells which of its words are bold or have another colour', () async {
    final line = (await linesOf(
      _page(
        'BT /F1 10 Tf 20 300 Td (Please pay ) Tj /F2 10 Tf (500 dollars) Tj /F1 10 Tf ( before ) Tj '
        '1 0 0 rg (Monday) Tj 0 g ( morning) Tj ET',
      ),
    )).single;
    expect(line.text, 'Please pay 500 dollars before Monday morning');
    expect((line.isBold, line.color), (false, 0xFF000000));
    expect(looksOf(line), [('500 dollars', 0xFF000000, true), ('Monday', 0xFFFF0000, false)]);
  });

  test('words of one look that are texts of their own are one part, and an ordinary line has none', () async {
    final lines = await linesOf(
      _page(
        'BT /F2 10 Tf 20 300 Td (Big) Tj 20 0 Td (news) Tj /F1 10 Tf 28 0 Td (for everybody here) Tj ET '
        '${write(20, 200, 'one dog and a hen')}',
      ),
    );
    expect(looksOf(lines.firstWhere((line) => line.text.startsWith('Big'))), [
      ('Big news', 0xFF000000, true),
    ]);
    expect(lines.firstWhere((line) => line.text.startsWith('one')).runs, isEmpty);
  });

  group('a number', () {
    // All of them end at 200.
    String column(List<String> numbers, {double y = 300}) =>
        [for (final (i, number) in numbers.indexed) write(200 - widthOf(number), y - i * 14, number)].join();

    test('in a column where all end at the same place grows to the left', () async {
      final lines = await linesOf(page(column(['100', '2500', '30', '99000'])));
      expect(
        {for (final line in lines) line.text: line.isRightAligned},
        {'100': true, '2500': true, '30': true, '99000': true},
      );
      expect(lines.any((line) => line.isRightToLeft), isFalse);
    });

    test('grows to the right when all start at the same place, or none is near', () async {
      final left = [
        for (final (i, number) in ['100', '2500', '30'].indexed) write(50, 300 - i * 14, number),
      ];
      for (final content in [
        left.join(),
        write(50, 300, '100'),
        write(50, 300, '100') + column(['2500'], y: 20),
      ]) {
        expect((await linesOf(page(content))).any((line) => line.isRightAligned), isFalse);
      }
    });

    test(
      'of money grows to the left also when all are as wide as each other, but no other number does',
      () async {
        for (final (numbers, isMoney) in [
          (['12.50', '45.00', '30.25'], true),
          (['1,250.00', '4,500.00'], true),
          (['100', '200', '300'], false),
          (['12.03.26', '13.04.26'], false),
        ]) {
          final lines = await linesOf(
            page([for (final (i, number) in numbers.indexed) write(100, 300 - i * 14, number)].join()),
          );
          expect(lines.map((line) => line.isRightAligned).toSet(), {isMoney}, reason: '$numbers');
        }
      },
    );

    test('is not told by words that end there', () async {
      final lines = await linesOf(page(column(['one dog', 'a hen', '100'])));
      expect(lines.any((line) => line.isRightAligned), isFalse);
    });
  });

  group('a Dhivehi line with more English letters', () {
    /// `3` and `4` stand for two Dhivehi letters.
    PdfFile seen(List<(double x, String text)> rows) {
      const names =
          'begincmap 1 begincodespacerange <00> <FF> endcodespacerange 2 beginbfrange <20> <32> <0020> '
          '<41> <7E> <0041> endbfrange 2 beginbfchar <33> <0789> <34> <0788> endbfchar endcmap';
      return page(
        [for (final (i, (x, text)) in rows.indexed) write(x, 300 - i * 14, text)].join(),
        font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
        more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
      );
    }

    (double, String) endingAt(double x, String text) => (x - widthOf(text), text);

    test('goes from right to left among lines that do', () async {
      final lines = await linesOf(
        seen([endingAt(200, '3434 3343'), endingAt(200, 'dog and hen 43'), endingAt(200, '443 3434')]),
      );
      final line = lines.firstWhere((line) => line.text.contains('dog'));
      expect((line.text, line.isRightToLeft), ('\u0789\u0788 dog and hen', true));
    });

    test('goes from left to right alone, and below English lines', () async {
      for (final rows in [
        [endingAt(200, 'dog and hen 43')],
        [(50.0, 'one dog'), (50.0, 'dog and hen 43'), endingAt(50 + widthOf('dog and hen 43'), '3434 3343')],
      ]) {
        final line = (await linesOf(seen(rows))).firstWhere((line) => line.text.contains('hen'));
        expect((line.text, line.isRightToLeft), ('dog and hen \u0789\u0788', false));
      }
    });
  });

  group('a page that cannot be changed', () {
    /// So much unseen text in the place of the line that the copies of it cannot be looked for.
    final unseen = [
      'BT /F1 10 Tf 3 Tr 4 Tz ',
      for (final (i, slope) in const [-0.042, -0.021, 0.0, 0.021].indexed)
        '1 $slope ${-slope} 1 20 200 Tm (${'.' * (4900 - i)}) Tj '
            '1 0 0 1 20 ${100 - i * 12} Tm (${'.' * (4860 - i)}) Tj ',
      'ET',
    ].join();

    test('says so when it is read', () async {
      final items = await pdfEditor.readPageItems(page('BT /F1 10 Tf 30 200 Td (....) Tj ET $unseen'), 0);
      expect((items.canEdit, items.isScan, items.lines.length, items.pictures.length), (false, false, 0, 0));
    });

    test('is not one where a picture can go', () async {
      final items = await pdfEditor.readPageItems(
        page(
          'BT /F1 10 Tf 30 200 Td (....) Tj ET $unseen q 50 0 0 50 200 320 cm BI /W 1 /H 1 /BPC 8 /CS /G ID a EI Q',
        ),
        0,
      );
      expect((items.canEdit, items.pictures.length), (true, 1));
    });

    test('is not one where the middle line can be changed', () async {
      final items = await pdfEditor.readPageItems(
        page('BT /F1 10 Tf 30 200 Td (....) Tj 0 120 Td (one) Tj 0 20 Td (hen) Tj ET $unseen'),
        0,
      );
      expect(items.canEdit, isTrue);
    });
  });

  test('reading a page leaves the file as it is', () async {
    final file = page(write(20, 300, 'one dog'));
    final before = base64Encode(file.bytes);
    await pdfEditor.readPageItems(file, 0);
    expect(base64Encode(file.bytes), before);
  });
}

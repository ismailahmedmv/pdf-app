import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

/// All of these took far longer before, or would take hours with a little more. The times are generous, because a busy
/// computer needs many times as long.
void main() {
  setUpAll(pdfrxInitialize);

  Future<T> within<T>(int seconds, Future<T> Function() action) async {
    final watch = Stopwatch()..start();
    final result = await action();
    expect(watch.elapsed, lessThan(Duration(seconds: seconds)));
    return result;
  }

  Future<PageItems> read(PdfFile file) => within(6, () => pdfEditor.readPageItems(file, 0));

  /// Letters from right to left, each with a vowel sign.
  PdfFile signs(List<int> lines) {
    const names =
        '1 begincodespacerange <00> <FF> endcodespacerange '
        '2 beginbfchar <61> <0628> <62> <064E> endbfchar';
    return page(
      'BT /F1 1 Tf 10 390 Td ${[for (final count in lines) '(${'ab' * count}) Tj 0 -9 Td'].join(' ')} ET',
      font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
      more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
    );
  }

  test('a line with very many vowel signs is read quickly, and one that no page has is refused', () async {
    final items = await read(signs([2400, 2400, 2400]));
    expect([for (final line in items.lines) line.text.length], everyElement(greaterThan(2400)));
    expect(items.lines, hasLength(3));
    expect((await read(signs([64000]))).canEdit, isFalse);
  });

  test('a page with letters that have no shape is refused', () async {
    const proc = '1000 0 d0';
    const names = '1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfchar <61> <0061> endbfchar';
    final file = page(
      'BT /F1 10 Tf 20 300 Td (aaa) Tj ET',
      font:
          '<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] '
          '/CharProcs << /a 5 0 R >> /Encoding << /Type /Encoding /Differences [97 /a] >> '
          '/FirstChar 97 /LastChar 97 /Widths [1000] /ToUnicode 6 0 R >>',
      more: [
        for (final text in [proc, names]) '<< /Length ${text.length} >>\nstream\n$text\nendstream',
      ],
    );
    final items = await read(file);
    expect((items.canEdit, items.lines.length), (false, 0));
  });

  test('more text than any page has is refused, on one line or on many', () async {
    Future<(bool, int)> linesOf(String content) async {
      final items = await read(page('BT /F1 0.6 Tf $content ET'));
      return (items.canEdit, items.lines.length);
    }

    String rows(int count, int inEach) => [
      for (var y = 0; y < count; y++)
        for (var x = 0; x < inEach; x++) '1 0 0 1 ${x * 2} ${y * 9} Tm (a) Tj',
    ].join(' ');

    expect(await linesOf('10 Tz 9 200 Td (${'a' * 4900}) Tj'), (true, 1));
    expect(await linesOf('10 Tz 9 200 Td (${'a' * 5100}) Tj'), (false, 0));
    expect(await linesOf(rows(38, 130)), (true, 4940));
    expect(await linesOf(rows(39, 130)), (false, 0));
    // The large letter is on the first line too, but does not join the small ones, which are far apart.
    expect(await linesOf('${rows(1, 130)} /F1 400 Tf 1 0 0 1 0 0 Tm (I) Tj'), (true, 131));
    expect(await linesOf('9 200 Td ${'(a) Tj ' * 20100}'), (false, 0));
  });

  test('a page with thousands of pictures is read quickly, and more than any page has are refused', () async {
    final items = await read(_file(pages: 1, pictures: 4900));
    expect(items.pictures, hasLength(4900));
    expect((await read(_file(pages: 1, pictures: 5100))).canEdit, isFalse);
  });

  test('a picture is taken out quickly when very many pages share their pictures', () async {
    for (final isInGroup in [false, true]) {
      final file = _file(pages: 2000, pictures: 2000, isInGroup: isInGroup);
      final first = (await pdfEditor.readPageItems(file, 0)).pictures.first.id;
      final after = await within(8, () {
        return pdfEditor.editPages(file, [
          PageEdit(page: 0, removed: {first}),
        ]);
      });
      expect(RegExp('/Subtype ?/Image').allMatches(latin1.decode(after)), hasLength(1999));
    }
  });

  Future<Uint8List> delete(PdfFile file, String text) async {
    final line = (await read(file)).lines.firstWhere((line) => line.text == text);
    return within(8, () {
      return pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]);
    });
  }

  test('a line goes quickly from a page with very much unseen text', () async {
    final words = [for (var i = 0; i < 20; i++) '1 0 0 1 ${10 + i * 14} 300 Tm (b) Tj'].join(' ');
    final file = page(
      'BT /F1 10 Tf 1 0 0 1 20 200 Tm (....) Tj /F1 6 Tf $words 3 Tr 3 Tz 1 0 0 1 5 300 Tm (${'.' * 4900}) Tj ET',
    );
    expect(await delete(file, '....'), isNotEmpty);
  });

  test('a page with very many pictures and links is refused', () async {
    const link = '<< /Subtype /Link /Rect [20 200 60 210] /A << /S /URI /URI (https://a.example) >> >>';
    final pictures = [
      for (var i = 0; i < 15000; i++)
        'q 1 0 0 1 ${i % 140 * 2} ${i ~/ 140 * 2} cm BI /W 1 /H 1 /BPC 8 /CS /G ID 0 EI Q',
    ].join(' ');
    final file = page('BT /F1 10 Tf 20 200 Td (hen) Tj ET $pictures', facts: '/Annots [${link * 20000}]');
    // Already when the page is read, and also for whoever asks for the change all the same.
    expect((await within(8, () => read(file))).canEdit, isFalse);
    await expectLater(
      within(
        8,
        () => pdfEditor.editPages(file, [
          const PageEdit(page: 0, removed: {0}),
        ]),
      ),
      throwsA(isA<PdfEditException>().having((it) => it.reason, 'reason', PdfEditReason.pageUnchangeable)),
    );
  });

  test('a gap that is wider than any page does not become very many spaces', () async {
    String row(double y, int room, int times) => '1 0 0 1 20 $y Tm [${'(a) -${room}000 ' * times}(b)] TJ ';
    final items = await read(page('BT /F1 10 Tf ${row(200, 400000, 1)}ET'));
    expect(items.lines.single.text, matches(RegExp(r'^a {200,1000}b$')));
    expect((await read(page('BT /F1 10 Tf ${row(200, 400000, 2000)}ET'))).canEdit, isFalse);
  });

  group('when very much unseen text is in the place of a line,', () {
    final unseen = StringBuffer('BT /F1 10 Tf 3 Tr 4 Tz ');
    for (final (i, slope) in const [-0.042, -0.021, 0.0, 0.021].indexed) {
      unseen
        ..write('1 $slope ${-slope} 1 20 200 Tm (${'.' * (4900 - i)}) Tj ')
        ..write('1 0 0 1 20 ${100 - i * 12} Tm (${'.' * (4860 - i)}) Tj ');
    }
    unseen.write('ET');
    const seen = 'BT /F1 10 Tf 30 200 Td (....) Tj ET ';

    test('the line stays, and that is said soon', () async {
      final file = page('$seen$unseen');
      expect((await within(12, () => read(file))).canEdit, isFalse);
      const removed = [
        PageEdit(page: 0, removed: {0}),
      ];
      await within(
        12,
        () => expectLater(pdfEditor.editPages(file, removed), throwsA(isA<PdfEditException>())),
      );
    });

    test('the page is read soon when that text is in a nested drawing', () async {
      final file = page(
        '$seen /X1 Do',
        lists: '/XObject << /X1 5 0 R >>',
        more: [
          '<< /Type /XObject /Subtype /Form /BBox [0 0 300 400] /Resources << /Font << /F1 '
              '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Length ${unseen.length} >>\n'
              'stream\n$unseen\nendstream',
        ],
      );
      final items = await within(12, () => pdfEditor.readPageItems(file, 0));
      expect(items.lines.single.leavesWords, isTrue);
    });

    test('the page is read soon when nobody knows what that text says', () async {
      const names =
          'begincmap 1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfchar <61> <E000> endbfchar endcmap';
      final dots = [
        for (var i = 0; i < 420; i++) '1 0 0 1 ${5 + i % 140 * 2} ${200 + i ~/ 140 * 0.16} Tm (.) Tj',
      ];
      final unknown = <String>[];
      for (var i = 0; i < 40; i++) {
        final angle = (i % 18 - 9) * 0.021;
        final along = cos(angle).toStringAsFixed(4),
            up = sin(angle).toStringAsFixed(4),
            down = sin(-angle).toStringAsFixed(4);
        unknown.add('$along $up $down $along 0 ${200 + i ~/ 18 * 0.31} Tm (${'a' * (4750 - i)}) Tj');
      }
      final file = page(
        'BT /F1 1 Tf ${dots.join(' ')} /F2 2 Tf 7 Tr ${unknown.join(' ')} ET',
        font:
            '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> '
            '/F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
        more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
      );
      final items = await within(12, () => pdfEditor.readPageItems(file, 0));
      expect(items.lines, hasLength(420));
    });
  });

  test('a line goes quickly when very many pages share a list of drawings', () async {
    const pages = 2500;
    const lists = '/Properties << /P 5 0 R >> /XObject 6 0 R';
    final file = page(
      '/Span /P BDC BT /F1 10 Tf 20 200 Td (hen) Tj ET EMC',
      lists: lists,
      more: [
        '<< /ActualText (hen) >>',
        '<< ${[for (var i = 0; i < pages; i++) '/D$i ${7 + i} 0 R'].join(' ')} >>',
        for (var i = 0; i < pages; i++) '<< /Type /XObject /Subtype /Form /BBox [0 0 1 1] /Resources << >> /Length 1 >>\nstream\nn\nendstream',
        for (var i = 0; i < pages; i++)
          '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources << $lists >> >>',
      ],
    );
    final kids = [for (var i = 0; i < pages; i++) '${7 + pages + i} 0 R'].join(' ');
    final all = latin1
        .decode(file.bytes)
        .replaceFirst('/Kids [3 0 R] /Count 1', '/Kids [3 0 R $kids] /Count ${pages + 1}');
    final after = await delete(PdfFile(name: 'many.pdf', bytes: latin1.encode(all)), 'hen');
    expect(latin1.decode(after), isNot(contains('hen')));
  });
}

/// The first page shows all [pictures], and every other page the last one. Their list is in an object of its own, or
/// [isInGroup] that all pages are in.
PdfFile _file({required int pages, required int pictures, bool isInGroup = false}) {
  final first = 5 + pages;
  final lists =
      '<< /XObject << ${[for (var i = 0; i < pictures; i++) '/P$i ${first + i} 0 R'].join(' ')} >> >>';
  final all = [for (var i = 0; i < pictures; i++) 'q 4 0 0 4 ${i % 70 * 4} ${i ~/ 70 * 4} cm /P$i Do Q']
      .join('\n');
  final last = 'q 9 0 0 9 9 9 cm /P${pictures - 1} Do Q';
  final objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count $pages /Kids [${[for (var i = 0; i < pages; i++) '${5 + i} 0 R'].join(' ')}] '
        '${isInGroup ? '/Resources $lists' : ''} >>',
    '<< /Length ${all.length} >>\nstream\n$all\nendstream',
    isInGroup ? '<< /Length ${last.length} >>\nstream\n$last\nendstream' : lists,
    for (var i = 0; i < pages; i++)
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] ${isInGroup ? '' : '/Resources 4 0 R'} '
          '${i == 0
              ? '/Contents 3 0 R'
              : isInGroup
              ? '/Contents 4 0 R'
              : ''} >>',
    for (var i = 0; i < pictures; i++)
      '<< /Type /XObject /Subtype /Image /Width 1 /Height 1 /BitsPerComponent 8 /ColorSpace /DeviceGray /Length 1 >>\n'
          'stream\n0\nendstream',
  ];
  // PDFium finds the objects without a table.
  final text = StringBuffer('%PDF-1.4\n');
  for (final (i, object) in objects.indexed) {
    text.write('${i + 1} 0 obj\n$object\nendobj\n');
  }
  text.write('trailer\n<< /Root 1 0 R /Size ${objects.length + 1} >>\n%%EOF\n');
  return PdfFile(name: 'many.pdf', bytes: latin1.encode('$text'));
}

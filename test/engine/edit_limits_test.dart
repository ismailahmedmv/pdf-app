import 'dart:convert';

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

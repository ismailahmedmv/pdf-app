import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/page_lines.dart';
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

    test('numbers that end in the same place, with only a little room before the next cell', () async {
      const rows = [('12', 'bag'), ('140', 'dog and hen'), ('1', 'pen'), ('2500', 'hound'), ('90', 'pond')];
      final content = [
        for (final (i, (number, name)) in rows.indexed)
          write(60 - widthOf(number), 300 - i * 14, number) + write(62.5, 300 - i * 14, name),
      ].join();
      expect(
        await linesOf(page(content)),
        unorderedEquals([
          for (final (number, name) in rows) ...[number, name],
        ]),
      );
    });

    test('what is around a raised or a lowered figure', () async {
      final water = page(
        '${write(20, 300, 'H')} BT /F1 6 Tf 27.4 298 Td (2) Tj ET ${write(31, 300, 'O and')} ${write(61.2, 300, 'bread')}'
        '${write(20, 200, 'one hound')} BT /F1 6 Tf 68 204 Td (1) Tj ET ${write(73, 200, 'had a bone')}',
      );
      expect(
        await linesOf(water),
        unorderedEquals(['H', '2', 'O and bread', 'one hound', '1', 'had a bone']),
      );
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

    test('letters from right to left with a little room between some of them', () async {
      // As in justified Arabic from browsers.
      const names =
          '1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfrange <61> <7A> <0628> endbfrange';
      var x = 20.0;
      final row = StringBuffer();
      for (final word in ['bane', 'onand', 'hound', 'ab', 'gapu', 'ebbe']) {
        for (final (i, letter) in word.split('').indexed) {
          row.write(write(x, 300, letter));
          x += widthOf(letter) + (i.isOdd ? 0.9 : 0);
        }
        x += 6;
      }
      final file = page(
        '$row',
        font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
        more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
      );
      expect((await linesOf(file)).single.split(' '), hasLength(6));
    });

    test('lines that all start with the same word', () async {
      final rows = [
        for (final (i, text) in ['a bone', 'one hen', 'bread', 'an egg'].indexed) 'bed ${i + 2} $text',
      ];
      final content = StringBuffer();
      for (final (i, row) in rows.indexed) {
        var x = 20.0;
        for (final word in row.split(' ')) {
          content.write(write(x, 300 - i * 14, word));
          x += widthOf(word.replaceAll('r', 'n')) + 2.78;
        }
      }
      expect(await linesOf(page('$content')), rows);
    });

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

  // Both programs write a letter and its vowel sign as one shape. The files have the same lines in Noto Sans Thaana and in
  // FreeSerif, which has narrow spaces.
  for (final (name, program) in [('browser', 'Chrome'), ('office', 'LibreOffice')]) {
    for (final (kind, what, pages) in [
      ('dhivehi', 'Dhivehi', 2),
      ('signs', 'a line from right to left with brackets, quotation marks and joined letters', 1),
      ('numbers', 'a line with dates, phone numbers and prices beside words from right to left', 1),
    ]) {
      test('$what from $program is read as it was written', () async {
        final lines = const LineSplitter().convert(File('test/fixtures/edit/$kind.txt').readAsStringSync());
        final file = fixture('edit/${kind}_$name.pdf');
        final found = <String>[], ways = <bool>[];
        for (var page = 0; page < pages; page++) {
          final items = await pdfEditor.readPageItems(file, page);
          final inOrder = [...items.lines]..sort((a, b) => a.box.center.dy.compareTo(b.box.center.dy));
          found.addAll([for (final line in inOrder) line.text]);
          ways.addAll([for (final line in inOrder) line.isRightToLeft]);
        }
        expect(found, [for (var page = 0; page < pages; page++) ...lines]);
        // As in make_fixtures.py.
        final english = RegExp('^[0-9. ]*[A-Za-z]');
        expect(ways, [for (final line in found) !english.hasMatch(line)]);
      });
    }
  }

  group('from right to left,', () {
    /// [text] as it is seen, in a font that says that the digits from 1 stand for [letters].
    PdfFile seen(String text, List<String> letters) {
      final digits = [for (final (i, letter) in letters.indexed) '<3${i + 1}> <$letter>'].join(' ');
      final names =
          'begincmap 1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfrange <20> <30> <0020> endbfrange '
          '1 beginbfrange <41> <7E> <0041> endbfrange ${letters.length} beginbfchar $digits endbfchar endcmap';
      return page(
        'BT /F1 10 Tf 20 300 Td ($text) Tj ET',
        font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
        more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
      );
    }

    const alef = '05D0', bet = '05D1';
    test('brackets are around a long English name', () async {
      expect(await linesOf(seen(r'21 \)Annual\(', [alef, bet])), ['(Annual) \u05d0\u05d1']);
    });

    test('brackets are around the start of a reference number, also without another word', () async {
      expect(await linesOf(seen(r'A-B/CDEF\)HRM\( 1', [alef])), ['\u05d0 (HRM)A-B/CDEF']);
      expect(await linesOf(seen(r'A-B/CDEF\)HRM\(', [alef])), ['A-B/CDEF(HRM)']);
      // These are not such brackets.
      expect(await linesOf(seen(r'A\) first \(see', [alef])), ['A) first (see']);
    });

    test('a page can be read that has one sign for a bracket and two letters', () async {
      expect(await linesOf(seen('1', ['002800410787'])), hasLength(1));
    });

    test('brackets are around a word in a file that says what they look like', () async {
      final file = seen(r'21 \(221\) 12', [alef, bet]);
      expect(await linesOf(file), ['\u05d1\u05d0 (\u05d0\u05d1\u05d1) \u05d0\u05d1']);
    });

    test('signs in an English line with a Hebrew word say what they said', () async {
      for (final text in [
        'Age >98 years',
        'Temp< 95 today',
        'Total >= 98 days',
        '9 <8 and 7> 6',
        'Not so good :(',
      ]) {
        final file = seen('${text.replaceAll('(', r'\(')} 12', [alef, bet]);
        expect(await linesOf(file), ['$text \u05d1\u05d0']);
      }
    });

    test('less than and more than stay beside their number in a line from right to left', () async {
      for (final (seenText, text) in [
        ('89> 21', '\u05d0\u05d1 >89'),
        ('89< 21', '\u05d0\u05d1 <89'),
        ('21 89> 21', '\u05d0\u05d1 >89 \u05d0\u05d1'),
      ]) {
        expect(await linesOf(seen(seenText, [alef, bet])), [text]);
      }
    });

    test('amounts after a Hebrew word in brackets stay in their order, with their signs', () async {
      for (final (seenText, text) in [
        (r'for \(21\) $50 $70', 'for (\u05d0\u05d1) \$70 \$50'),
        (r'for \(21\) 70% 5', 'for (\u05d0\u05d1) 5 70%'),
      ]) {
        expect(await linesOf(seen(seenText, [alef, bet])), [text]);
      }
    });

    // Lam with khah between tah and alef, and lam with alef.
    for (final (name, lamKhah, lamAlef) in [
      ('one sign stands for', 'FCCB', 'FEFB'),
      ('the file names', '0644062E', '06440627'),
    ]) {
      test('two Arabic letters in one shape are in order when $name them', () async {
        final file = seen('4 321', ['0627', lamKhah, '0637', lamAlef]);
        expect(await linesOf(file), ['\u0627\u0644\u062e\u0637 \u0644\u0627']);
      });
    }

    test(
      'lam and alef with a vowel sign between them are in order when they come back to front, as in browsers',
      () {
        TextPiece piece(int id, List<Letter> letters) => TextPiece(
          id: id,
          x: 50,
          y: 100,
          angle: 0,
          isMirrored: false,
          size: 10,
          box: const [50, 90, 6, 12],
          letters: letters,
          color: 0xff000000,
          look: (isBold: false, isItalic: false, family: 'plain'),
        );
        final letters = [
          for (final (i, unicode) in [0x627, 0x64e, 0x644].indexed)
            Letter(
              unicode: unicode,
              index: i,
              x: 50,
              y: 100,
              box: [50.0 + 2 * i, 90, 2, 12],
              isAfterSpace: false,
            ),
        ];
        // The vowel sign is a text of its own, of which PDFium gives no letter.
        final [line] = joinLines([piece(1, letters), piece(2, const [])])!;
        expect(lettersOf(line).single.text, '\u0644\u064e\u0627');
      },
    );
  });

  group('a row in one text keeps the room between its cells', () {
    const fixed = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>';
    test('in letters that are all as wide as each other', () async {
      const row = '01.03.2026  Rent          8,500.00            12,300.00';
      expect(await linesOf(page('BT /F1 8 Tf 20 300 Td ($row) Tj ET', font: fixed)), [row]);
    });

    test('when the room is a number', () async {
      final file = page('BT /F1 10 Tf 20 300 Td [(one hen) -3000 (100) -5000 (20) -300 (and 3)] TJ ET');
      expect((await linesOf(file)).single, matches(r'^one hen {11,14}100 {19,22}20 and 3$'));
    });

    test('from right to left', () async {
      const names =
          '1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfchar <61> <0780> endbfchar '
          '1 beginbfrange <30> <39> <0030> endbfrange 1 beginbfchar <2E> <002E> endbfchar';
      final file = page(
        'BT /F1 10 Tf 20 300 Td [(12.50) -4000 (340) -2000 (aaa) -300 (aa)] TJ ET',
        font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
        more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
      );
      expect((await linesOf(file)).single, matches('^\u0780{2} \u0780{3} {7,10}340 {15,18}12.50\$'));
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

    test('but fonts with a similar name have letters', () async {
      for (final (name, text) in [
        ('LexiconSans-Regular', 'bee'),
        ('SiliconSerif', 'bee'),
        ('MaterialIcons-Regular', ''),
        ('bootstrap-icons', ''),
      ]) {
        final file = page(
          'BT /F1 10 Tf 20 300 Td (bee) Tj ET',
          font: '<< /Type /Font /Subtype /TrueType /BaseFont /$name >>',
        );
        expect(await linesOf(file), [text], reason: name);
      }
    });
  });
}

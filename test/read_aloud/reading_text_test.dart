import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/read_aloud/reading_text.dart';
import 'package:pdfrx/pdfrx.dart';

PdfPageRawText plain(String text) => PdfPageRawText(text, const []);

List<String> split(String text) => [for (final sentence in sentencesOf(plain(text))) sentence.text];

void main() {
  setUpAll(pdfrxInitialize);

  Future<T> withPage<T>(int number, T Function(PdfPageRawText text) action) async {
    final document = await PdfDocument.openData(File('test/read_aloud/languages.pdf').readAsBytesSync());
    try {
      return action((await document.pages[number - 1].loadText())!);
    } finally {
      await document.dispose();
    }
  }

  List<(String, String)> read(PdfPageRawText page) => [
    for (final sentence in sentencesOf(page)) (sentence.language, sentence.text),
  ];

  test('a real page is split at its headings and sentences', () async {
    expect(await withPage(1, read), [
      ('en', 'Looking after a bicycle'),
      ('en', 'A bicycle needs little care.'),
      ('en', 'Clean the chain with oil No. 5 once a week, e.g. on Sunday.'),
      ('en', 'Is the chain dry?'),
      (
        'en',
        'Then put 2.5 ml of oil on it and wipe the rest away with an old cloth, because oil on the outside '
            'collects an extraordinary amount of dust.',
      ),
      ('en', 'Tyres'),
      ('en', 'Press each tyre with your thumb.'),
      ('en', 'It should feel hard!'),
    ]);
  });

  test('a page with only a picture has no sentences', () async {
    expect(await withPage(2, read), isEmpty);
  });

  test('Dhivehi and Arabic words come out in reading order', () async {
    expect(await withPage(3, (page) => page.fullText), isNot(contains('جملة')), reason: 'PDFium turns it');
    expect(await withPage(3, read), [
      ('dv', 'މިއީ ދިވެހި ބަހުން ލިޔެފައިވާ ޖުމުލައެކެވެ.'),
      ('dv', 'މިއީ ދެވަނަ ޖުމުލަ އެވެ.'),
      ('dv', 'ކިހިނެއްތަ؟'),
      ('dv', 'ރަނގަޅު.'),
      ('ar', 'هذه جملة باللغة العربية.'),
      ('ar', 'هل هذه جملة ثانية؟'),
      ('ar', 'نعم، وهذه هي الجملة الثالثة في هذه الصفحة الطويلة.'),
    ]);
  });

  test('each line of a sentence gets a box, also from right to left', () async {
    await withPage(1, (page) {
      final long = sentencesOf(page)[4];
      final lines = linesOf(page, long);
      expect(lines, hasLength(4));
      for (final (i, line) in lines.indexed) {
        expect(line.left, greaterThan(40));
        expect(line.right, lessThan(420));
        if (i > 0) expect(line.top, lessThan(lines[i - 1].bottom + 2));
      }
    });
    await withPage(3, (page) {
      final [first, ...] = sentencesOf(page);
      final [box] = linesOf(page, first);
      expect(box.right, closeTo(401, 2));
      expect(box.left, closeTo(236, 3), reason: 'ends at the full stop');
    });
  });

  test('sentences end where people pause', () {
    expect(split('One. Two! Three?! “Four.” (Five.) Six… Seven'), [
      'One.',
      'Two!',
      'Three?!',
      '“Four.”',
      '(Five.)',
      'Six…',
      'Seven',
    ]);
    expect(split('Version 2.5 of a.b.c is out. Ask Prof. A. or see p. 12 etc. for more. Done.'), [
      'Version 2.5 of a.b.c is out.',
      'Ask Prof. A. or see p. 12 etc. for more.',
      'Done.',
    ]);
    expect(split('1. First point. 2. Second point.'), ['1. First point.', '2. Second point.']);
    expect(split('今日は雨です。明日は晴れ！'), ['今日は雨です。', '明日は晴れ！']);
    expect(split('यह पहला है। यह दूसरा है।'), ['यह पहला है।', 'यह दूसरा है।']);
  });

  test('line breaks inside a paragraph do not end a sentence, short lines do', () {
    expect(
      split(
        'Shopping list\r\nMilk and bread\r\nThis paragraph is about the shop at the corner and goes on\r\n'
        'here\r\nwith small letters.\r\n\r\nA new paragraph starts after an empty line, as it should be',
      ),
      [
        'Shopping list',
        'Milk and bread',
        'This paragraph is about the shop at the corner and goes on here with small letters.',
        'A new paragraph starts after an empty line, as it should be',
      ],
    );
  });

  test('rows of dots, control characters and lone signs are not read', () {
    expect(split('Contents . . . . . . . . 12'), ['Contents 12']);
    expect(split('Chapter one ........ 12'), ['Chapter one', '12']);
    expect(split('Name: ____________ Date: ------'), ['Name: Date:']);
    expect(split('com\ufffemon wo\u00adrd\u0000s'), ['common word s']);
    expect(split(' \r\n•\r\n—\r\n'), isEmpty);
    expect(split(''), isEmpty);
  });

  test('long texts are cut at commas, spaces, or not inside a letter', () {
    final clauses = List.filled(40, 'one two three four,').join(' ');
    final words = List.filled(200, 'word').join(' ');
    final solid = 'x' * 1000;
    final rare = '𐐀' * 500;
    for (final text in [clauses, words, solid, rare]) {
      final parts = sentencesOf(plain('$text a'));
      expect(parts.every((part) => part.end - part.start <= longestSentence + 2), isTrue);
      expect(
        parts.map((part) => part.text).join().replaceAll(' ', ''),
        contains(text.replaceAll(' ', '').substring(0, 400)),
      );
    }
    expect(split(clauses).first, endsWith('four,'));
    expect(split(words).every((part) => part.split(' ').every((word) => word == 'word')), isTrue);
    for (final part in split(rare)) {
      expect(part.codeUnitAt(0) & 0xfc00, isNot(0xdc00), reason: 'starts with half a letter');
    }
  });

  test('every word of a page is in one sentence, in order', () {
    const text = 'Heading\r\nSome text, e.g. this one. And (more) here!\r\nEnd';
    final parts = sentencesOf(plain(text));
    expect(parts.map((part) => text.substring(part.start, part.end)).join(), text);
  });

  test('very long pages are quick', () {
    final text = StringBuffer();
    for (var i = 0; i < 20000; i++) {
      text.write('Sentence number $i is here, and it has ${i % 7 == 0 ? 'no end\r\n' : 'an end. '}');
    }
    text.write('.' * 100000);
    text.write(' ' * 100000);
    final clock = Stopwatch()..start();
    expect(sentencesOf(plain('$text')).length, greaterThan(15000));
    expect(clock.elapsed, lessThan(const Duration(seconds: 5)));
  });

  test('order is left alone when the places on the page are right, unknown or mixed', () {
    PdfRect at(double left, double right) => PdfRect(left, 10, right, 0);
    // A vowel sign right above its letter, a little wider than it.
    const word = 'ބަސް';
    expect(inReadingOrder(PdfPageRawText(word, [at(20, 25), at(19, 26), at(10, 15), at(9, 16)])), word);
    expect(inReadingOrder(PdfPageRawText('لمج', const [])), 'لمج');
    expect(inReadingOrder(PdfPageRawText('مج2', [at(1, 2), at(3, 4), at(5, 6)])), 'مج2');
    expect(
      inReadingOrder(PdfPageRawText('مج abc', [for (var i = 0; i < 6; i++) at(i * 2, i * 2 + 1)])),
      'جم abc',
    );
  });
}

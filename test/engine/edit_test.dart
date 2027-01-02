import 'dart:convert';
import 'dart:io';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

PdfFile open(String name, {String? password}) => fixture('edit/$name.pdf', password: password);

Future<PdfFile> edit(PdfFile file, List<PageEdit> edits) async =>
    result(await pdfEditor.editPages(file, edits), password: file.password);

Future<PdfFile> remove(PdfFile file, Set<int> ids, {int page = 0}) =>
    edit(file, [PageEdit(page: page, removed: ids)]);

double _short(double value) => (value * 10).round() / 10;
List<double> _numbers(Rect box) => [
  for (final value in [box.left, box.top, box.width, box.height]) _short(value),
];

Object _describe(PageItems items) => {
  'canEdit': items.canEdit,
  'isScan': items.isScan,
  'lines': [
    for (final line in items.lines)
      {
        'ids': [...line.ids],
        // The Swift app reads these lists too, and has one space between words.
        'text': line.text.replaceAll(RegExp(' {2,}'), ' '),
        'box': _numbers(line.box),
        'baseline': _short(line.baseline),
        'size': _short(line.size),
        'color': line.color.toRadixString(16).substring(2),
        'family': line.family.name,
        for (final (name, isSo) in [
          ('isBold', line.isBold),
          ('isItalic', line.isItalic),
          ('isRightToLeft', line.isRightToLeft),
          ('isLevel', line.isLevel),
        ])
          name: isSo,
      },
  ],
  'pictures': [
    for (final picture in items.pictures) {'id': picture.id, 'box': _numbers(picture.box)},
  ],
};

const _files = [
  'browser',
  'instructions',
  'layout',
  'turned',
  'shared',
  'spoken',
  'pictures',
  'unknown',
  'tagged',
  'scan',
];

void main() {
  setUpAll(pdfrxInitialize);

  group('finds what is written down in', () {
    for (final name in _files) {
      test('$name.json', () async {
        final file = open(name);
        final count = (await pdfEditor.inspect(file)).pageCount;
        final found = [
          for (var page = 0; page < count; page++) _describe(await pdfEditor.readPageItems(file, page)),
        ];
        final expected = File('test/fixtures/edit/$name.json');
        if (Platform.environment['WRITE_EDIT_FIXTURES'] != null) {
          // One line for each thing found, so that a change is easy to see.
          final text = jsonEncode(found).replaceAll(RegExp(r'(?=\{"(canEdit|ids|id)")'), '\n');
          expected.writeAsStringSync('$text\n');
        }
        expect(jsonDecode(jsonEncode(found)), jsonDecode(expected.readAsStringSync()));
      });
    }
  });

  group('takes out each line and picture alone, and nothing else moves, in', () {
    for (final name in _files.where((name) => name != 'unknown')) {
      test(name, () async {
        isSound = name != 'pictures';
        addTearDown(() => isSound = true);
        final file = open(name);
        final count = (await pdfEditor.inspect(file)).pageCount;
        for (var page = 0; page < count; page++) {
          final before = await pdfEditor.readPageItems(file, page);
          final items = [
            for (final line in before.lines) (ids: line.ids, box: line.box),
            for (final picture in before.pictures) (ids: {picture.id}, box: picture.box),
          ];
          for (final item in items) {
            final after = await remove(file, item.ids, page: page);
            expect(await expectSameOutside(file, after, page, [item.box]), greaterThan(0));
            final left = await pdfEditor.readPageItems(after, page);
            expect(
              [for (final line in left.lines) '${line.text} ${_numbers(line.box)}'],
              [
                for (final line in before.lines)
                  if (line.ids != item.ids) '${line.text} ${_numbers(line.box)}',
              ],
            );
            expect(
              left.pictures.length,
              before.pictures.where((picture) => !item.ids.contains(picture.id)).length,
            );
          }
        }
      });
    }
  });

  test('takes out each piece of a line alone', () async {
    final file = open('instructions');
    final before = await pdfEditor.readPageItems(file, 0);
    for (final line in before.lines) {
      for (final id in line.ids) {
        await expectSameOutside(file, await remove(file, {id}), 0, [line.box]);
      }
    }
  });

  test('takes out everything at once', () async {
    final file = open('browser');
    final items = await pdfEditor.readPageItems(file, 0);
    final after = await remove(file, {
      for (final line in items.lines) ...line.ids,
      for (final picture in items.pictures) picture.id,
    });
    final left = await pdfEditor.readPageItems(after, 0);
    expect((left.lines.length, left.pictures.length, left.canEdit), (0, 0, true));
    expect((await texts(after)).single.trim(), isEmpty);
    expect((await draw(after)).at(200, 170), (await draw(file)).at(200, 170));
  });

  test('leaves another page alone that has the same stream and pictures', () async {
    final file = open('shared');
    final items = await pdfEditor.readPageItems(file, 0);
    final after = await remove(file, {...items.lines.single.ids, items.pictures.single.id});
    expect((await draw(after, 1)).sameAs(await draw(file, 1)), isTrue);
    expect((await texts(after))[1], contains('On both pages'));
    expect((await texts(after))[0], isNot(contains('On both')));
  });

  test('the words and pictures are gone from the file', () async {
    final spoken = open('spoken');
    final lines = (await pdfEditor.readPageItems(spoken, 0)).lines;
    final after = await remove(spoken, {...lines[0].ids, ...lines[1].ids});
    expect(everythingIn(after), isNot(contains('Secret')));
    expect(await texts(after), [contains('Stays')]);
    expect((await texts(after)).single, isNot(contains('Secret')));

    final pictures = open('browser');
    final items = await pdfEditor.readPageItems(pictures, 0);
    final without = await remove(pictures, {items.pictures.single.id});
    final other = await remove(pictures, items.lines.first.ids);
    expect(everythingIn(other), contains('/Subtype /Image'));
    expect(everythingIn(without), isNot(contains('/Subtype /Image')));
  });

  for (final isLocked in [false, true]) {
    test('screen readers and programs do not keep the words${isLocked ? ' of a locked file' : ''}', () async {
      const password = 'secret';
      var file = open('tagged');
      if (isLocked) file = result(await pdfEditor.setPassword(file, password), password: password);
      final [name, sum, _] = (await pdfEditor.readPageItems(file, 0)).lines;
      Future<String> without(Set<int> ids) async {
        final after = await remove(file, ids);
        return everythingIn(result(await pdfEditor.setPassword(after, null)));
      }

      final noName = await without(name.ids);
      expect(noName, isNot(contains('Secret name')));
      expect(
        'Secret sum'.allMatches(noName),
        hasLength(3),
        reason: 'on the page, and twice for screen readers',
      );
      expect(noName, allOf(contains('/ActualText (Open words)'), contains('/Lang (en)')));
      expect(await without({...name.ids, ...sum.ids}), isNot(contains('Secret')));
    });
  }

  test('a deleted scan takes its unseen words with it, also out of lists for all pages', () async {
    final file = open('scan');
    final scan = await pdfEditor.readPageItems(file, 0);
    expect(scan.isScan, isTrue);
    expect((await texts(file)).first, contains('Words of the scan'));
    final after = await remove(file, {scan.pictures.single.id});
    expect(everythingIn(after), allOf(isNot(contains('Words of')), isNot(contains('/Subtype /Image'))));
    expect((await texts(after))[1], contains('Another page'));
    expect((await draw(after, 1)).sameAs(await draw(file, 1)), isTrue);
  });

  test('a scan can have a small line of text on it, but no title', () async {
    const picture = 'q 300 0 0 400 0 0 cm BI /W 1 /H 1 /BPC 8 /CS /G ID a EI Q ';
    for (final (size, isScan) in [(6, true), (30, false)]) {
      final items = await pdfEditor.readPageItems(
        page('$picture BT /F1 $size Tf 20 20 Td (Scanned with it) Tj ET'),
        0,
      );
      expect((items.isScan, items.canEdit), (isScan, true));
      expect(items.lines.single.text, 'Scanned with it');
      expect(items.pictures, hasLength(1));
    }
    final items = await pdfEditor.readPageItems(page('BT /F1 6 Tf 20 20 Td (Small) Tj ET'), 0);
    expect(items.isScan, isFalse);
  });

  group('a deleted line takes its unseen copies with it', () {
    const seen = 'BT /F1 20 Tf 0 Tr 30 300 Td (Secret 4711) Tj ET ';
    const other = 'BT /F1 20 Tf 30 200 Td (Stays 12) Tj ET ';
    for (final (name, before, after, left) in [
      ('over it', '', 'BT /F1 20 Tf 3 Tr 30 300 Td (Secret 4711) Tj ET', ''),
      ('under it', 'BT /F1 20 Tf 3 Tr 30 300 Td (Secret 4711) Tj ET', '', ''),
      ('over it many times', '', 'BT /F1 20 Tf 3 Tr 30 300 Td (Secret 4711) Tj ET ' * 20, ''),
      ('a little beside it', '', 'BT /F1 18 Tf 3 Tr 33 297 Td (Secret 4711) Tj ET', ''),
      // PDFium takes these for the same text drawn twice, and gives no letters for them.
      ('just below it', '', 'BT /F1 20 Tf 3 Tr 30 289 Td (Secret 4711) Tj ET', ''),
      ('a little further below it', '', 'BT /F1 20 Tf 3 Tr 30 288 Td (Secret 4711) Tj ET', ''),
      ('without a colour', '', '/None gs BT /F1 18 Tf 33 297 Td (Secret 4711) Tj ET', ''),
      ('too small to read', '', 'BT /F1 0.2 Tf 200 100 Td (Secret 4711) Tj ET', ''),
      ('outside the page', '', 'BT /F1 20 Tf 30 -300 Td (Secret 4711) Tj 0 -30 Td (Beside) Tj ET', 'Beside'),
      ('elsewhere on the page', '', 'BT /F1 8 Tf 3 Tr 200 20 Td (secret  4711) Tj ET', ''),
      ('read wrong', '', 'BT /F1 20 Tf 3 Tr 30 300 Td (Seoret 47ll) Tj ET', ''),
      (
        'in words, beside those of other lines',
        '',
        'BT /F1 19 Tf 3 Tr 31 299 Td (Secret) Tj 65 0 Td (4711) Tj -65 -100 Td (Stays) Tj 55 0 Td (12) Tj ET',
        'Stays 12',
      ),
      (
        'in letters',
        '',
        'BT /F1 8 Tf 3 Tr 30 -100 Td ${'Secret'.split('').map((letter) => '($letter) Tj').join(' ')} 60 0 Td (4711) Tj ET',
        '',
      ),
      (
        'in two rows',
        '',
        'BT /F1 8 Tf 3 Tr 30 -100 Td (Code: Secret) Tj 0 -10 Td (4711.) Tj 0 -10 Td (Next) Tj ET',
        'Next',
      ),
      ('cut short', '', 'BT /F1 8 Tf 3 Tr 30 -100 Td (Secret) Tj ET', ''),
      (
        'with other words in one text',
        '',
        'BT /F1 8 Tf 3 Tr 30 -100 Td (The code Secret 4711 is new) Tj 0 -10 Td (Secrets 47110) Tj ET',
        'Secrets 47110',
      ),
    ]) {
      test(name, () async {
        final file = page('$before $seen $other $after', lists: '/ExtGState << /None << /ca 0 >> >>');
        final items = await pdfEditor.readPageItems(file, 0);
        final line = items.lines.singleWhere((line) => line.box.top < 150);
        final result = await remove(file, line.ids);
        final words = (await texts(result)).single.split(RegExp(r'\s+')).where((word) => word.isNotEmpty);
        final expected = ['Stays', '12', ...left.split(' ').where((word) => word.isNotEmpty)];
        expect(words.toSet(), expected.toSet());
        if (left.isEmpty) expect(everythingIn(result), isNot(matches('Secret|4711')));
        // What people see of the rest is the same.
        await expectSameOutside(file, result, 0, [line.box]);
        expect(
          [for (final line in (await pdfEditor.readPageItems(result, 0)).lines) line.text],
          ['Stays 12'],
        );
      });
    }
  });

  test('the unseen copy of a line from right to left goes too, on a turned page of a locked file', () async {
    const names =
        '1 begincodespacerange <00> <FF> endcodespacerange '
        '4 beginbfchar <61> <0780> <62> <07A6> <63> <0781> <64> <07A8> endbfchar';
    final upright = page(
      // The copy has more texts than the line, in another order.
      'BT /F1 20 Tf 100 300 Td (cdab cb) Tj ET BT /F1 10 Tf 3 Tr 120 100 Td (ab) Tj -11 0 Td (cd) Tj 25 0 Td (cb) Tj ET',
      font: '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 5 0 R >>',
      more: ['<< /Length ${names.length} >>\nstream\n$names\nendstream'],
    );
    final turned = latin1.decode(upright.bytes).replaceFirst('/MediaBox', '/Rotate 90 /MediaBox');
    final file = result(
      await pdfEditor.setPassword(PdfFile(name: 'turned.pdf', bytes: latin1.encode(turned)), 'secret'),
      password: 'secret',
    );
    final line = (await pdfEditor.readPageItems(file, 0)).lines.single;
    expect((line.isRightToLeft, line.isLevel), (true, false));
    expect((await texts(await remove(file, line.ids))).single.trim(), isEmpty);
  });

  test('unseen words stay when they belong to something else', () async {
    // Two lines that say the same, and a word that was typed on the dots of a scan.
    final file = page(
      'BT /F1 12 Tf 30 300 Td (Total 100) Tj 0 -100 Td (Total 100) Tj 60 -100 Td (Alibe) Tj ET '
      'BT /F1 12 Tf 3 Tr 30 300 Td (Total 100) Tj 0 -100 Td (Total 100) Tj 0 -100 Td (Name: ............ Age) Tj ET',
    );
    final lines = (await pdfEditor.readPageItems(file, 0)).lines;
    expect([for (final line in lines) line.text], ['Total 100', 'Total 100', 'Alibe']);
    expect(
      everythingIn(await remove(file, lines[1].ids)).replaceAll(RegExp(' +'), ' '),
      contains('3 Tr 30 300 Td (Total 100) Tj 0 -100 Td 0 -100 Td'),
    );
    expect(everythingIn(await remove(file, lines[2].ids)), contains('Td (Name: ............ Age) Tj'));
    expect(
      everythingIn(await remove(file, {for (final line in lines) ...line.ids})),
      isNot(contains('Total')),
    );
  });

  test('says when words stay in a part of the page that cannot be changed', () async {
    Future<List<bool>> stays(String nested, {String after = ''}) async {
      final file = page(
        'q 100 0 0 50 30 20 cm /Dot Do Q BT /F1 20 Tf 30 300 Td (Secret 4711) Tj 0 -100 Td (Open) Tj ET /Nested Do $after',
        lists: '/XObject << /Dot 5 0 R /Nested 6 0 R >>',
        more: [
          '<< /Type /XObject /Subtype /Image /Width 1 /Height 1 /BitsPerComponent 8 /ColorSpace /DeviceGray '
              '/Length 1 >>\nstream\n0\nendstream',
          '<< /Type /XObject /Subtype /Form /BBox [-500 -500 500 500] /Resources << /Font << /F1 << /Type /Font '
              '/Subtype /Type1 /BaseFont /Helvetica >> >> >> /Length ${nested.length} >>\nstream\n$nested\nendstream',
        ],
      );
      final items = await pdfEditor.readPageItems(file, 0);
      final result = await remove(file, items.lines.first.ids);
      expect((await texts(result)).single.contains('4711'), items.lines.first.leavesWords, reason: nested);
      return [for (final line in items.lines) line.leavesWords, items.pictures.single.leavesWords];
    }

    expect(await stays('BT /F1 9 Tf 200 20 Td (Something else) Tj ET'), [false, false, false]);
    expect(await stays('BT /F1 9 Tf 3 Tr 200 200 Td (secret 4711) Tj ET'), [true, false, false]);
    expect(await stays('BT /F1 9 Tf 30 -200 Td (secret 4711) Tj ET'), [true, false, false]);
    expect(await stays('BT /F1 9 Tf 3 Tr 60 40 Td (On it) Tj ET'), [false, false, true]);
    expect(await stays('', after: 'BT /F1 20 Tf 7 Tr 30 300 Td (Secret 4711) Tj ET'), [true, false, false]);
  });

  test('a picture on two pages goes with the second one', () async {
    var file = open('shared');
    final count = '/Subtype /Image'.allMatches(everythingIn(file)).length;
    for (final (page, left) in [(0, count), (1, count - 1)]) {
      final picture = (await pdfEditor.readPageItems(file, page)).pictures.single;
      file = await remove(file, {picture.id}, page: page);
      expect('/Subtype /Image'.allMatches(everythingIn(file)), hasLength(left), reason: 'after page $page');
    }
  });

  test('a picture stays while letters on another page are drawn with it', () async {
    final old = fixture('engine/old_font.pdf');
    final text = latin1.decode(old.bytes);
    // The same file, but its letters are squares and need no picture.
    final squares = PdfFile(
      name: 'squares.pdf',
      bytes: latin1.encode(text.replaceFirst('800 0 0 800 0 0 cm /Im1 Do', '0 0 800 800 re f'.padRight(26))),
    );
    for (final (file, pictures) in [(old, 1), (squares, 0)]) {
      final items = await pdfEditor.readPageItems(file, 1);
      final after = await remove(file, {items.pictures.single.id}, page: 1);
      expect((await draw(file)).ink(), greaterThan(3000));
      expect((await draw(after)).sameAs(await draw(file)), isTrue);
      expect((await pdfEditor.readPageItems(after, 1)).pictures, isEmpty);
      expect('/Image'.allMatches(latin1.decode(after.bytes)), hasLength(pictures));
    }
  });

  test('a picture stays when a letter of a damaged font is no drawing', () async {
    final text = latin1.decode(fixture('engine/old_font.pdf').bytes);
    final damaged = PdfFile(
      name: 'damaged.pdf',
      bytes: latin1.encode(text.replaceFirst('/CharProcs << /a 9 0 R', '/CharProcs << /a 5 0 R')),
    );
    expect(latin1.decode(damaged.bytes), contains('/a 5 0 R'));
    final items = await pdfEditor.readPageItems(damaged, 1);
    final after = await remove(damaged, {items.pictures.single.id}, page: 1);
    expect((await pdfEditor.readPageItems(after, 1)).pictures, isEmpty);
    expect('/Image'.allMatches(latin1.decode(after.bytes)), hasLength(1));
  });

  test('keeps small text apart whose letters are not known', () async {
    final file = page(
      '/Span << /ActualText (Big) >> BDC BT /F1 24 Tf 30 350 Td (Big title) Tj ET '
      'BT /F1 8 Tf 30 338 Td (small line below) Tj ET EMC',
    );
    final lines = (await pdfEditor.readPageItems(file, 0)).lines;
    expect(
      [for (final line in lines) line.ids],
      [
        {0},
        {1},
      ],
    );
  });

  test('pages that are made to fill the memory cannot be edited', () async {
    final deep = page('${'/A BMC ' * 20000}BT /F1 9 Tf ${'(a) Tj ' * 20000}ET');
    final numbers = page('1 ' * 3000000);
    final long = page('BT /F1 9 Tf [${'1 ' * 3000000}(a)] TJ ET');
    final repeated = page('q Q ' * 1000000, times: 60);
    for (final file in [deep, numbers, long, repeated]) {
      final watch = Stopwatch()..start();
      expect((await pdfEditor.readPageItems(file, 0)).canEdit, isFalse);
      expect(watch.elapsed, lessThan(const Duration(seconds: 10)));
    }
  });

  test('a page with very many pieces is read quickly', () async {
    final rows = [
      for (var y = 0; y < 100; y++)
        for (var x = 0; x < 180; x++)
          '1 0 0 1 ${5 + x * 0.84} ${395 - y * 3.9} Tm (${x.isOdd ? ' ' : 'a'}) Tj',
    ];
    final watch = Stopwatch()..start();
    final items = await pdfEditor.readPageItems(page('BT /F1 2 Tf ${rows.join(' ')} ET'), 0);
    expect((items.canEdit, items.lines.length), (true, 100));
    expect(watch.elapsed, lessThan(const Duration(seconds: 3)));
  });

  test('puts pictures on top, upright, however the page is turned', () async {
    final file = open('turned');
    const place = Rect.fromLTWH(100, 100, 40, 40);
    final after = await edit(file, [
      for (var page = 0; page < 4; page++)
        PageEdit(
          page: page,
          added: [PictureStamp(page: page, rect: place, picture: quarters())],
        ),
    ]);
    for (var page = 0; page < 4; page++) {
      final drawing = await draw(after, page);
      expect(drawing.at(110, 110), const Color(0xFFFF0000));
      expect(drawing.at(130, 110), const Color(0xFF00FF00));
      expect(drawing.at(110, 130), const Color(0xFF0000FF));
      expect(drawing.at(130, 130), (await draw(file, page)).at(130, 130), reason: 'clear there');
      await expectSameOutside(file, after, page, [place]);
    }
  });

  test('a picture goes where it should on a page that leaves settings behind', () async {
    isSound = false;
    addTearDown(() => isSound = true);
    final file = open('pictures');
    const place = Rect.fromLTWH(200, 200, 40, 40);
    final line = (await pdfEditor.readPageItems(file, 2)).lines.last;
    final after = await edit(file, [
      PageEdit(
        page: 2,
        removed: line.ids,
        added: [PictureStamp(page: 2, rect: place, picture: quarters())],
      ),
    ]);
    expect((await draw(after, 2)).at(210, 210), const Color(0xFFFF0000));
    await expectSameOutside(file, after, 2, [place, line.box]);
  });

  test('can change a page again and again', () async {
    var file = open('browser');
    const place = Rect.fromLTWH(200, 300, 40, 40);
    for (var i = 0; i < 3; i++) {
      final items = await pdfEditor.readPageItems(file, 0);
      final last = items.pictures.last;
      file = await edit(file, [
        PageEdit(
          page: 0,
          removed: {items.lines.first.ids.first, if (i > 0) last.id},
          added: [PictureStamp(page: 0, rect: place, picture: quarters())],
        ),
      ]);
      expect((await pdfEditor.readPageItems(file, 0)).pictures, hasLength(2));
    }
    expect((await pdfEditor.readPageItems(file, 0)).canEdit, isTrue);
  });

  group('keeps the lock of', () {
    for (final (name, password) in [
      ('locked', 'secret'),
      ('locked_old', 'secret'),
      ('limited', null),
      ('limited', 'owner'),
    ]) {
      test('$name with ${password ?? 'none'}', () async {
        final file = open(name, password: password);
        const place = Rect.fromLTWH(200, 300, 40, 40);
        final facts = await pdfEditor.inspect(file);
        final items = await pdfEditor.readPageItems(file, 0);
        expect(items.lines.single.text, 'On both pages');
        final after = await edit(file, [
          PageEdit(
            page: 0,
            removed: items.lines.single.ids,
            added: [PictureStamp(page: 0, rect: place, picture: quarters())],
          ),
        ]);
        await expectSameOutside(file, after, 0, [items.lines.single.box, place]);
        expect((await draw(after)).at(210, 310), const Color(0xFFFF0000));
        for (final page in [1, 2, 3]) {
          expect((await draw(after, page)).sameAs(await draw(file, page)), isTrue);
        }
        final now = await pdfEditor.inspect(after);
        expect(now.isEncrypted, isTrue);
        expect((now.allowsChanging, now.limitsReaders), (facts.allowsChanging, facts.limitsReaders));
        if (password == 'secret') {
          await expectLater(
            pdfEditor.inspect(PdfFile(name: 'x', bytes: after.bytes)),
            throwsA(isA<PdfEditException>()),
          );
        }
      });
    }
  });

  test('refuses what it cannot do for sure', () async {
    final file = open('unknown');
    await expectLater(
      remove(file, {0}),
      throwsA(isA<PdfEditException>().having((e) => e.reason, 'reason', PdfEditReason.pageUnchangeable)),
    );
    await expectLater(remove(open('layout'), {999}), throwsA(isA<PdfEditException>()));
    await expectLater(
      pdfEditor.editPages(fixture('engine/dynamic_form.pdf'), [const PageEdit(page: 0)]),
      throwsA(isA<PdfEditException>()),
    );
  });

  test('draws a part of the page without a line, and keeps what is behind it', () async {
    final file = open('browser');
    final line = (await pdfEditor.readPageItems(
      file,
      0,
    )).lines.singleWhere((line) => line.text == 'On a gradient');
    final area = Rect.fromLTRB(
      line.box.left.floorToDouble(),
      line.box.top.floorToDouble(),
      line.box.right.ceilToDouble(),
      line.box.bottom.ceilToDouble(),
    );
    final picture = await pdfEditor.drawWithout(file, 0, line.ids, area: area, scale: 2);
    expect((picture.width, picture.height), (area.width * 2, area.height * 2));
    final after = await draw(await remove(file, line.ids));
    for (var y = 0; y < area.height; y += 3) {
      for (var x = 0; x < area.width; x += 5) {
        final i = (y * 2 * picture.width + x * 2) * 4;
        final there = after.at(area.left + x, area.top + y);
        expect(picture.pixels[i], closeTo(there.r * 255, 4), reason: '$x, $y');
        expect(picture.pixels[i + 2], closeTo(there.b * 255, 4), reason: '$x, $y');
      }
    }
  });

  test('works on the files of the other tests', () async {
    for (final entry in Directory('test/fixtures/engine').listSync().whereType<File>()) {
      final name = entry.uri.pathSegments.last;
      if (!name.endsWith('.pdf')) continue;
      final file = fixture('engine/$name');
      try {
        if ((await pdfEditor.inspect(file)).isDynamicForm) continue;
        final items = await pdfEditor.readPageItems(file, 0);
        final line = items.lines.firstOrNull;
        if (line == null) continue;
        await expectSameOutside(file, await remove(file, line.ids), 0, [line.box]);
      } on PdfEditException catch (error) {
        const known = {
          PdfEditReason.needsPassword,
          PdfEditReason.pageDamaged,
          PdfEditReason.pageUnchangeable,
          PdfEditReason.notPdf,
          PdfEditReason.unusualLock,
        };
        expect(known, contains(error.reason), reason: name);
        printOnFailure('$name: $error');
      }
    }
  });
}

import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/page_stream.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';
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
        'text': line.text,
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

/// A file with one page that draws [content], given as often as [times].
PdfFile page(String content, {int times = 1}) {
  const font = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
  final stream = deflate(latin1.encode(content));
  final bytes = BytesBuilder()
    ..add(
      latin1.encode(
        '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources << /Font << /F1 $font >> >> '
        '/Contents [${'4 0 R ' * times}] >>\nendobj\n'
        '4 0 obj\n<< /Length ${stream.length} /Filter /FlateDecode >>\nstream\n',
      ),
    )
    ..add(stream)
    // PDFium finds the objects without a table.
    ..add(latin1.encode('\nendstream\nendobj\ntrailer\n<< /Root 1 0 R /Size 5 >>\n%%EOF\n'));
  return PdfFile(name: 'page.pdf', bytes: bytes.takeBytes());
}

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

  test('a picture on two pages goes with the second one', () async {
    var file = open('shared');
    final count = '/Subtype /Image'.allMatches(everythingIn(file)).length;
    for (final (page, left) in [(0, count), (1, count - 1)]) {
      final picture = (await pdfEditor.readPageItems(file, page)).pictures.single;
      file = await remove(file, {picture.id}, page: page);
      expect('/Subtype /Image'.allMatches(everythingIn(file)), hasLength(left), reason: 'after page $page');
    }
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
          '1 0 0 1 ${5 + x * 1.6} ${395 - y * 3.9} Tm (${x.isOdd ? ' ' : 'a'}) Tj',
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

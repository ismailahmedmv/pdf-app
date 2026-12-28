import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

List<PagePick> picks(List<int> pages, {int source = 0}) => [
  for (final page in pages) PagePick(source: source, page: page),
];

Future<PdfFile> arrange(List<PdfFile> sources, List<PagePick> pages, {bool keep = true}) async => result(
  await pdfEditor.arrange(sources: sources, pages: pages, keepDocument: keep),
  password: keep ? sources.first.password : null,
);

void main() {
  setUpAll(pdfrxInitialize);
  final form = fixture('form.pdf');
  final beta = fixture('beta.pdf');

  for (final keep in [true, false]) {
    group('keepDocument $keep', () {
      test('reorders, removes and repeats pages', () async {
        for (final order in [
          [2, 0, 1],
          [2, 1, 0],
          [1],
          [2, 0],
          [0, 0, 2, 0],
          [2, 2, 1, 1, 0, 0, 2],
        ]) {
          final file = await arrange([form], picks(order), keep: keep);
          expect(await titles(file), [for (final page in order) 'Alpha page ${page + 1}']);
        }
      });

      test('mixes pages of several files', () async {
        final locked = fixture('locked.pdf', password: 'secret');
        final file = await arrange(
          [form, beta, locked],
          [
            ...picks([1], source: 1),
            ...picks([2]),
            ...picks([0, 1], source: 2),
            ...picks([0]),
            ...picks([1], source: 1),
          ],
          keep: keep,
        );
        expect(await titles(file), [
          'Beta page 2',
          'Alpha page 3',
          'Beta page 1',
          'Beta page 2',
          'Alpha page 1',
          'Beta page 2',
        ]);
      });

      test('may leave out the first file altogether', () async {
        final file = await arrange([form, beta], picks([1, 0], source: 1), keep: keep);
        expect(await titles(file), ['Beta page 2', 'Beta page 1']);
      });

      test('adds turns to the page own turn', () async {
        final turned = fixture('engine/turned.pdf');
        final file = await arrange(
          [turned],
          [
            for (var i = 0; i < 4; i++) PagePick(source: 0, page: i, quarterTurns: i.isEven ? 1 : -1),
            const PagePick(source: 0, page: 1, quarterTurns: 2),
          ],
          keep: keep,
        );
        await withDocument(file, (document) async {
          expect([for (final page in document.pages) page.rotation.index], [1, 0, 3, 2, 3]);
        });
      });

      test('keeps what pages inherit from nested page groups', () async {
        final nested = fixture('engine/nested.pdf');
        final before = [for (var i = 0; i < 4; i++) await draw(nested, i)];
        for (final order in [
          [3, 2, 1, 0],
          [2, 0, 1, 3],
          [0, 3, 1, 2, 0, 2],
          [1, 3],
        ]) {
          final file = await arrange([nested], picks(order), keep: keep);
          for (final (index, page) in order.indexed) {
            expect((await draw(file, index)).sameAs(before[page]), isTrue, reason: '$order at $index');
          }
        }
      });

      test('keeps crop boxes away from 0,0', () async {
        final offset = fixture('engine/offset.pdf');
        final file = await arrange([offset], picks([1, 0, 1]), keep: keep);
        for (final (index, page) in [1, 0, 1].indexed) {
          expect((await draw(file, index)).sameAs(await draw(offset, page)), isTrue);
        }
      });

      test('keeps the answers of copied form pages visible', () async {
        final fields = fixture('engine/fields.pdf');
        final file = await arrange(
          [beta, fields],
          [
            ...picks([0]),
            ...picks([0, 1], source: 1),
          ],
          keep: keep,
        );
        expect((await draw(file, 1)).sameAs(await draw(fields, 0)), isTrue);
        expect((await draw(file, 2)).sameAs(await draw(fields, 1)), isTrue);
        expect((await texts(file))[2], contains('Page two value'));
        final links = await withDocument(file, (document) => document.pages[1].loadLinks());
        expect(links.map((link) => link.url.toString()), contains('https://example.com/'));
      });

      test('keeps the answers of turned and cropped form pages in place', () async {
        final turned = result(
          await pdfEditor.fill(
            fixture('engine/turned.pdf'),
            values: [for (var i = 0; i < 4; i++) FieldValue.text('$i:0', 'Answer $i')],
          ),
        );
        for (final (source, pages) in [
          (turned, [0, 1, 2, 3]),
          (fixture('engine/cropped_form.pdf'), [0, 1]),
        ]) {
          final file = await arrange(
            [beta, source],
            [
              ...picks([0]),
              ...picks(pages, source: 1),
            ],
            keep: keep,
          );
          for (final page in pages) {
            final original = await draw(source, page);
            expect(original.ink(), greaterThan(50));
            expect((await draw(file, page + 1)).sameAs(original), isTrue, reason: 'page $page');
          }
        }
      });

      test('refuses impossible requests', () async {
        final refused = throwsA(isA<PdfEditException>());
        await expectLater(arrange([form], [], keep: keep), refused);
        await expectLater(arrange([form], picks([3]), keep: keep), refused);
        await expectLater(arrange([form], picks([-1]), keep: keep), refused);
        await expectLater(arrange([form], picks([0], source: 1), keep: keep), refused);
        await expectLater(arrange([], picks([0]), keep: keep), refused);
        await expectLater(arrange([fixture('broken.pdf')], picks([0]), keep: keep), refused);
        await expectLater(arrange([fixture('locked.pdf')], picks([0]), keep: keep), refused);
        await expectLater(arrange([form, fixture('locked.pdf')], picks([0], source: 1), keep: keep), refused);
      });
    });
  }

  test('keeps fonts that borrow a picture from the list shared by the pages', () async {
    final old = fixture('engine/old_font.pdf');
    final file = await arrange([old], picks([0]), keep: false);
    expect((await draw(file)).ink(), greaterThan(3000));
    expect((await draw(file)).sameAs(await draw(old)), isTrue);
  });

  test('leaves the old copy of a form out of use, and refuses a form that is only a stand-in', () async {
    final file = await arrange([fixture('engine/second_form.pdf')], picks([2, 0]));
    expect(latin1.decode(file.bytes), isNot(contains('/XFA')));
    await expectLater(
      arrange([fixture('engine/dynamic_form.pdf')], picks([0])),
      throwsA(isA<PdfEditException>()),
    );
  });

  test('keeps the contents list, fields and values', () async {
    final filled = result(await pdfEditor.fill(form, values: const [FieldValue.text('0:0', 'Aminath')]));
    final file = await arrange([filled], picks([1, 2, 0]));
    await withDocument(file, (document) async {
      final outline = await document.loadOutline();
      expect(outline.map((node) => node.title), ['Chapter 1', 'Chapter 2', 'Chapter 3']);
      expect(outline.map((node) => node.dest?.pageNumber), [3, 1, 2]);
    });
    final fields = await pdfEditor.readFields(file);
    expect(fields.map((field) => (field.name, field.page, field.value)), [
      ('name', 2, 'Aminath'),
      ('ok', 2, ''),
    ]);
  });

  test('keeps the password, and needs none after extracting', () async {
    final locked = fixture('locked.pdf', password: 'secret');
    final kept = await arrange(
      [locked, form],
      [
        ...picks([1, 0]),
        ...picks([2], source: 1),
      ],
    );
    expect(await titles(kept), ['Beta page 2', 'Beta page 1', 'Alpha page 3']);
    expect((await pdfEditor.inspect(kept)).isEncrypted, isTrue);
    await expectLater(
      pdfEditor.inspect(PdfFile(name: '', bytes: kept.bytes)),
      throwsA(isA<PdfEditException>()),
    );
    final extracted = await arrange([locked], picks([1]), keep: false);
    expect((await pdfEditor.inspect(extracted)).isEncrypted, isFalse);
    expect(await titles(extracted), ['Beta page 2']);
  });

  group('extracting leaves nothing of the other pages', () {
    /// Everything in the file, unpacked, whether or not a page uses it.
    String raw(PdfFile file) {
      final all = String.fromCharCodes(file.bytes);
      final streams = RegExp(r'FlateDecode[^>]*?/Length (\d+)[^\r]*?stream\r\n').allMatches(all);
      return [
        all,
        for (final stream in streams)
          String.fromCharCodes(
            zlib.decode(file.bytes.sublist(stream.end, stream.end + int.parse(stream.group(1)!))),
          ),
      ].join('\n');
    }

    test('in ordinary files', () async {
      final text = raw(await arrange([form], picks([1]), keep: false));
      expect(text, contains('Alpha page 2'));
      expect(text, isNot(contains('Alpha page 1')));
      expect(text, isNot(contains('Alpha page 3')));
      expect(text, isNot(contains('Chapter')));
    });

    test('in lists of resources shared between pages', () async {
      final text = raw(await arrange([fixture('engine/nested.pdf')], picks([2]), keep: false));
      expect(text, contains('Nested page 3'));
      for (final other in [1, 2, 4]) {
        expect(text, isNot(contains('Nested page $other')));
      }
    });

    test('in fields that belong together', () async {
      final text = raw(await arrange([fixture('engine/shared.pdf')], picks([0]), keep: false));
      expect(text, contains('Open value'));
      expect(text, isNot(contains('Private value')));
      expect(text, isNot(contains('Shared page 2')));
    });
  });

  test('extracting does not spoil drawings that borrow a font from the page', () async {
    final borrowed = fixture('engine/borrowed.pdf');
    final file = await arrange([borrowed], picks([1, 0, 1]), keep: false);
    for (final (index, page) in [1, 0, 1].indexed) {
      expect((await draw(file, index)).sameAs(await draw(borrowed, page)), isTrue);
    }
    final one = await arrange([borrowed], picks([0]), keep: false);
    expect((await draw(one)).sameAs(await draw(borrowed)), isTrue);
  });

  test('layers that are out of sight stay so in every copy of a page', () async {
    final borrowers = fixture('engine/borrowers.pdf');
    const last = 9;
    final before = await draw(borrowers, last);
    final locked = result(await pdfEditor.setPassword(borrowers, 'open'), password: 'open');
    // Once more in a file that has layers, in one without, and again from there.
    final twice = await arrange([locked], picks([last, last, 0]));
    final joined = await arrange(
      [beta, twice],
      [
        ...picks([0]),
        ...picks([1, 0], source: 1),
      ],
    );
    final again = await arrange([joined], picks([2]), keep: false);
    for (final (file, page) in [(twice, 0), (twice, 1), (joined, 1), (joined, 2), (again, 0)]) {
      expect((await draw(file, page)).sameAs(before), isTrue, reason: 'page $page');
    }
  });

  test('a page that cannot be read stops nothing but the changes around it', () async {
    // PDFium crashes when it moves or deletes pages beside such a page.
    final file = _withBrokenPage();
    isSound = false;
    addTearDown(() => isSound = true);
    final all = [for (var page = 0; page < 5; page++) page];
    Future<int> pagesAfter(List<PagePick> pages, {bool keep = true}) async =>
        withDocument(await arrange([file], pages, keep: keep), (document) async => document.pages.length);
    final tellsWhich = throwsA(
      isA<PdfEditException>().having(englishWords.problem, 'message', startsWith('Page 2 is damaged.')),
    );

    await expectLater(pagesAfter(picks([0, 1, 2, 4])), tellsWhich);
    await expectLater(pagesAfter(picks([0, 1, 3, 2, 4])), tellsWhich);
    await expectLater(pagesAfter(picks([...all, 0])), tellsWhich);
    expect(await pagesAfter(picks([0, 2, 3, 4])), 4);
    expect(await pagesAfter(picks([4, 0, 3])), 3);
    expect(await pagesAfter(picks([4, 0, 3, 0])), 4);
    expect(await pagesAfter(picks([4, 3]), keep: false), 2);
    expect(
      await pagesAfter([for (final page in all) PagePick(source: 0, page: page, quarterTurns: page ~/ 3)]),
      5,
    );
  });

  test('does not change its input, and works while the file is on screen', () async {
    final copy = PdfFile(name: 'form.pdf', bytes: form.bytes.sublist(0));
    await withDocument(form, (document) async {
      final drawings = Future.wait([for (final page in document.pages) page.render()]);
      await Future.wait([
        arrange([form], picks([2, 1])),
        arrange([form], picks([1, 0]), keep: false),
      ]);
      for (final image in await drawings) {
        image!.dispose();
      }
      expect((await document.pages.first.loadText())!.fullText, startsWith('Alpha page 1'));
    });
    expect(form.bytes, copy.bytes);
  });
}

/// Five pages. The file says that the second one is at a place beyond its end.
PdfFile _withBrokenPage() {
  final objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Count 5/Kids[3 0 R 4 0 R 5 0 R 6 0 R 7 0 R]/MediaBox[0 0 400 500]>>',
    for (var page = 0; page < 5; page++) '<</Type/Page/Parent 2 0 R>>',
  ];
  final text = StringBuffer('%PDF-1.7\n');
  final offsets = <int>[];
  for (final (i, object) in objects.indexed) {
    offsets.add(i == 3 ? 60000 : text.length);
    text.write('${i + 1} 0 obj\n$object\nendobj\n');
  }
  final table = text.length;
  text.write('xref\n0 ${objects.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    text.write('${'$offset'.padLeft(10, '0')} 00000 n \n');
  }
  text.write('trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return PdfFile(name: 'broken.pdf', bytes: ascii.encode(text.toString()));
}

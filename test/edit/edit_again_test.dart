import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/page_pieces.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';

import '../app_tester.dart';
import '../engine/engine_test_tools.dart';

/// Types [text] in a line of [file], as the Edit tool does.
Future<PdfFile> type(
  PdfFile file,
  bool Function(PageLine line) isIt,
  String text, {
  int page = 0,
  void Function(EditSession session)? more,
}) async {
  final session = EditSession(
    file: file,
    pageSizes: await sizes(file),
    onProblem: (problem) => fail('$problem'),
  );
  final line = (await pdfEditor.readPageItems(file, page)).lines.singleWhere(isIt);
  session
    ..edit(page, line)
    ..type(text, 0);
  more?.call(session);
  final after = (await session.finish())!;
  session.dispose();
  return result(after.bytes, password: file.password);
}

const boat = 'Boat times today';
const both = 'އަގަކީ 25.50 ރުފިޔާ (Tax ހިމެނޭ)';

bool isTitle(PageLine line) => line.text == 'Ferry times';

/// The line that was put on the page last.
Future<PageLine> lastLine(PdfFile file, {int page = 0}) async =>
    (await pdfEditor.readPageItems(file, page)).lines.last;

/// Runs [body] where texts are drawn with the letters of the app, and time goes on.
void testFile(String name, Future<void> Function() body) => testWidgets(name, (tester) async {
  await AppTester.loadFonts(tester);
  await tester.runAsync(body);
});

void expectSameLine(PageLine line, PageLine other) {
  expect(line.text, other.text);
  for (final (a, b) in [
    (line.box.left, other.box.left),
    (line.box.right, other.box.right),
    (line.box.top, other.box.top),
    (line.baseline, other.baseline),
    (line.size, other.size),
  ]) {
    expect(a, closeTo(b, 0.05));
  }
  expect(
    (line.color, line.family, line.isBold, line.isItalic, line.isRightToLeft, line.isLevel),
    (other.color, other.family, other.isBold, other.isItalic, other.isRightToLeft, other.isLevel),
  );
}

void main() {
  group('search and typing find again', () {
    for (final (text, isFoundWhole) in [
      (boat, true),
      ('Office (new) “quoted” – 25.50', true),
      ('އައިޝަތު ނަސީމް މިއަދު މާލެއަށް', true),
      ('مرحبا بكم في الجزيرة الجميلة، الساعة 8:30', true),
      ('السلام لا إله', true),
      ('été naïve 😀 x', true),
      ('a', true),
      // PDFium puts the parts of such lines in an order of its own.
      (both, false),
      ('Ferry ފެރީ 9:00 (ރޭގަނޑު)', false),
    ]) {
      testFile(text, () async {
        final file = await type(fixture('edit/browser.pdf'), isTitle, text);
        final found = (await texts(file)).single;
        for (final part
            in isFoundWhole ? [text] : text.split(RegExp('[ ()]+')).where((part) => part.isNotEmpty)) {
          expect(found, contains(part));
        }
        final items = await pdfEditor.readPageItems(file, 0);
        expect(items.lines.last.text, text);
        expect(items.pictures, hasLength(1), reason: 'the picture of the line is not one to delete');
      });
    }
  });

  testFile('a found word is marked where it stands', () async {
    final file = await type(fixture('edit/browser.pdf'), isTitle, boat);
    final line = await lastLine(file);
    await withDocument(file, (document) async {
      final page = document.pages.first, text = (await page.loadText())!;
      final start = text.fullText.indexOf('times today');
      final first = text.charRects[start], last = text.charRects[start + 'times today'.length - 1];
      expect(last.right, closeTo(line.box.right, 0.5));
      expect(first.left, inExclusiveRange(line.box.left + 20, line.box.center.dx));
      expect(page.height - first.top, closeTo(line.box.top, 1.5));
      expect(page.height - first.bottom, closeTo(line.box.bottom, 1.5));
    });
  });

  testFile('a line can be changed again and again, and nothing of the old words stays', () async {
    var file = fixture('edit/browser.pdf');
    final first = await type(
      file,
      isTitle,
      'Secret one',
      more: (session) => session
        ..setFamily(LetterFamily.serif)
        ..setBold(isBold: false)
        ..setSize(20),
    );
    final line = await lastLine(first);
    expect((line.family, line.isBold, line.size), (LetterFamily.serif, false, 20.0));
    expect(line.baseline, closeTo(29.25, 0.01));
    file = first;
    for (final text in ['Secret two', 'Secret one']) {
      file = await type(file, (line) => line.text.startsWith('Secret'), text);
    }
    expectSameLine(await lastLine(file), line);
    expect((await draw(file)).sameAs(await draw(first)), isTrue);
    final all = everythingIn(file);
    expect('/Type3'.allMatches(all), hasLength(1));
    expect(
      '/Subtype /Image'.allMatches(all),
      hasLength('/Subtype /Image'.allMatches(everythingIn(first)).length),
    );
    final ids = (await lastLine(file)).ids;
    final without = result(await pdfEditor.editPages(file, [PageEdit(page: 0, removed: ids)]));
    final left = everythingIn(without);
    expect(left, isNot(contains('/Type3')));
    expect(left, isNot(contains('/Text [')));
    expect((await texts(without)).single, isNot(contains('Secret')));
  });

  testFile('the unseen words change nothing that is seen', () async {
    final file = await type(fixture('edit/browser.pdf'), isTitle, both);
    final line = await lastLine(file);
    final before = fixture('edit/browser.pdf');
    final old = (await pdfEditor.readPageItems(before, 0)).lines.singleWhere(isTitle);
    await expectSameOutside(before, file, 0, [line.area, old.box]);
    final gone = result(await pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]));
    final never = result(await pdfEditor.editPages(before, [PageEdit(page: 0, removed: old.ids)]));
    expect((await draw(gone)).sameAs(await draw(never)), isTrue);
  });

  testFile('on turned pages', () async {
    var file = fixture('edit/turned.pdf');
    for (var page = 0; page < 4; page++) {
      final line = (await pdfEditor.readPageItems(file, page)).lines.firstWhere((line) => line.isLevel);
      file = await type(file, (other) => other.text == line.text && other.isLevel, boat, page: page);
      final again = await lastLine(file, page: page);
      expect((again.text, again.isLevel), (boat, true));
      expect(again.baseline, closeTo(line.baseline, 0.05));
      // The letters here are a little wider than those of the file.
      expect(again.size, closeTo(line.size, line.size * 0.03));
      expect((await texts(file))[page], contains(boat));
    }
  });

  testFile('on a page that is turned or cropped afterwards', () async {
    final file = await type(fixture('edit/browser.pdf'), isTitle, boat);
    final line = await lastLine(file);
    final turned = result(
      await pdfEditor.arrange(sources: [file], pages: [const PagePick(source: 0, page: 0, quarterTurns: 1)]),
    );
    final now = await lastLine(turned);
    expect((now.text, now.isLevel, now.ids.length), (boat, false, 2));
    expect(now.box.height, greaterThan(now.box.width));
    final [size] = await sizes(file);
    final area = Rect.fromLTRB(5, 5, size.width, size.height);
    final cropped = result(await pdfEditor.crop(file, {0: area}));
    final there = await lastLine(cropped);
    expect(there.box.left, closeTo(line.box.left - 5, 0.05));
    expect(there.baseline, closeTo(line.baseline - 5, 0.05));
  });

  testFile('after another tool has put something on the page', () async {
    final file = await type(fixture('edit/browser.pdf'), isTitle, both);
    final signed = result(
      await pdfEditor.fill(
        file,
        stamps: [PictureStamp(page: 0, rect: const Rect.fromLTWH(200, 300, 40, 40), picture: quarters())],
      ),
    );
    final line = (await pdfEditor.readPageItems(
      signed,
      0,
    )).lines.singleWhere((line) => line.ids.length == 2 && line.text == both);
    expectSameLine(line, await lastLine(file));
  });

  for (final name in ['locked', 'locked_old', 'limited']) {
    testFile('in the file $name', () async {
      final password = name == 'limited' ? null : 'secret';
      var file = fixture('edit/$name.pdf', password: password);
      file = await type(file, (_) => true, both);
      expect((await lastLine(file)).text, both);
      file = await type(file, (_) => true, boat);
      expect((await lastLine(file)).text, boat);
      expect((await texts(file)).first, allOf(contains(boat), isNot(contains('Tax'))));
      expect((await pdfEditor.inspect(file)).isEncrypted, isTrue);
    });
  }

  testFile('a line longer than one font has codes', () async {
    final text = ('one two three ' * 30).trim();
    final file = await type(fixture('edit/browser.pdf'), isTitle, text);
    expect((await lastLine(file)).ids, hasLength(3));
    expect((await lastLine(file)).text, text);
    expect((await texts(file)).single, contains(text));
    final again = await type(file, (line) => line.text == text, boat);
    expect('/Type3'.allMatches(everythingIn(again)), hasLength(1));
  });

  testFile('deleting a picture below a changed line leaves the line whole', () async {
    final before = fixture('edit/browser.pdf');
    final picture = (await pdfEditor.readPageItems(before, 0)).pictures.single;
    final line = (await pdfEditor.readPageItems(before, 0)).lines.singleWhere(isTitle);
    // On the picture, as if it stood there already.
    final written = PageLine(
      ids: const {},
      text: 'On it',
      box: Rect.fromCenter(center: picture.box.center, width: 30, height: 10),
      baseline: picture.box.center.dy + 4,
      size: 10,
    );
    final file = result(
      await pdfEditor.editPages(before, [
        PageEdit(
          page: 0,
          removed: line.ids,
          added: [
            PictureStamp(
              page: 0,
              rect: written.box.inflate(2),
              picture: quarters(),
              line: written,
              letters: [
                (text: 'On it', left: written.box.left, right: written.box.right, isRightToLeft: false),
              ],
            ),
          ],
        ),
      ]),
    );
    final items = await pdfEditor.readPageItems(file, 0);
    final after = result(
      await pdfEditor.editPages(file, [
        PageEdit(page: 0, removed: {items.pictures.single.id}),
      ]),
    );
    expectSameLine(await lastLine(after), items.lines.last);
    expect((await texts(after)).single, contains('On it'));
  });

  testFile('signs that nobody sees are left out, and the words still go when the line does', () async {
    final file = await type(fixture('edit/browser.pdf'), isTitle, 'Secret\u0007 word\u001b');
    final line = await lastLine(file);
    expect(line.text, 'Secret word');
    final without = result(await pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]));
    expect(everythingIn(without), isNot(contains('/Type3')));
  });

  testFile('a line stays on its side when its words go the other way', () async {
    final session = EditSession(
      file: await type(fixture('edit/browser.pdf'), isTitle, 'ފެރީ'),
      pageSizes: await sizes(fixture('edit/browser.pdf')),
      onProblem: (problem) => fail('$problem'),
    );
    final line = await lastLine(session.file);
    expect((line.isRightToLeft, line.isRightAligned), (true, false));
    session
      ..edit(0, line)
      ..type('އައިޝަތު ނަސީމް މިއަދު މާލެއަށް', 0);
    expect(session.editing!.shownSize, closeTo(15.75, 0.01));
    expect(session.editing!.textBox.left, closeTo(line.box.left, 0.01));
    session.dispose();
  });

  testFile('a line that was too long gets its size back when it is short again', () async {
    final file = await type(fixture('edit/browser.pdf'), isTitle, 'one two three ' * 6);
    final again = await type(file, (line) => line.text.startsWith('one two'), 'short');
    expect((await lastLine(again)).size, closeTo(15.75, 0.01));
    expect((await lastLine(again)).box.height, closeTo(18, 0.5));
  });

  testFile('emoji between words from right to left leave the words whole', () async {
    const text = 'ފެރީ 👍🏽 ރޭގަނޑު';
    final file = await type(fixture('edit/browser.pdf'), isTitle, text);
    expect((await lastLine(file)).text, text);
    final found = (await texts(file)).single;
    expect(found, allOf(contains('ފެރީ'), contains('ރޭގަނޑު')));
    expect(found.runes.where((unicode) => unicode >= 0xd800 && unicode <= 0xdfff), isEmpty);
  });

  /// A line as this app writes it, with its [facts].
  String part(String facts, {String around = ''}) =>
      '/EditedLine <<$facts>> BDC q 100 0 0 20 30 300 cm BI /W 1 /H 1 /BPC 8 /CS /G ID x EI Q '
      'q BT 3 Tr /F1 10 Tf 30 305 Td (Hi) Tj ET Q EMC $around';
  String facts({
    String text = '72 105',
    String box = '0.1 0.1 0.8 0.8',
    String baseline = '0.7',
    String size = '0.5',
    String color = '1090453504',
    String look = '0 1 0 0 0',
  }) => '/Text [$text] /Box [$box] /Baseline $baseline /Size $size /Color $color /Look [$look]';

  testFile('keeps a see-through colour', () async {
    final line = await lastLine(page(part(facts())));
    expect((line.text, line.color, line.isBold, line.size), ('Hi', 0x40ff0000, true, 10.0));
  });

  testFile('takes a line for a picture when what it says cannot be right', () async {
    for (final wrong in [
      facts(box: '0 0 10000000 1'),
      facts(box: '0 0 1${'0' * 400} 1'),
      facts(box: '0 0 -NaN 1'),
      facts(box: '0 0 0 1'),
      facts(baseline: '-NaN'),
      facts(baseline: '900'),
      facts(size: '1${'0' * 400}'),
      facts(size: '0'),
      facts(color: '1${'0' * 400}'),
      facts(color: '-1'),
      facts(text: '65 55296 66'),
      facts(text: '65 8232 66'),
      facts(text: '65 7'),
      facts(text: ''),
      facts(look: '7 0 0 0 0'),
      facts(look: '0 0 0'),
      '',
      '/Text (Hi)',
    ]) {
      final file = page(part(wrong));
      final items = await pdfEditor.readPageItems(file, 0);
      expect(
        (items.lines.length, items.pictures.length),
        (0, 1),
        reason: wrong.substring(0, wrong.length.clamp(0, 60)),
      );
      final after = await pdfEditor.editPages(file, [
        PageEdit(page: 0, removed: {items.pictures.single.id}),
      ]);
      expect((await texts(PdfFile(name: 'x', bytes: after))).single, isNot(contains('Hi')));
    }
  });

  testFile('a picture far larger than the page cannot be typed in', () async {
    final file = page(part(facts()).replaceFirst('100 0 0 20 30 300', '90000000 0 0 20 -30 300'));
    final line = await lastLine(file);
    expect((line.isLevel, line.box.width <= 300), (false, true));
  });

  testFile('very many changed lines are read quickly', () async {
    final watch = Stopwatch()..start();
    final items = await pdfEditor.readPageItems(page(part(facts()) * 3000), 0);
    expect(items.lines, hasLength(3000));
    expect(watch.elapsed, lessThan(const Duration(seconds: 5)));
  });

  testFile('what another program says about a line goes with it', () async {
    final file = page(
      '/Span <</ActualText (Secret)>> BDC ${part(facts())} EMC BT /F1 9 Tf 9 9 Td (Stays) Tj ET',
    );
    final line = (await pdfEditor.readPageItems(file, 0)).lines.singleWhere((line) => line.text == 'Hi');
    final after = result(await pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]));
    expect(everythingIn(after), allOf(isNot(contains('Secret')), contains('Stays')));
  });

  testFile('the letters go too when another page has the same lists', () async {
    final file = await type(fixture('edit/turned.pdf'), (line) => line.isLevel, 'Secret');
    final saved = SavedFile(file.bytes);
    final [first, second, ...] = pageNumbers(saved);
    final lists = (saved[first]! as Map)['Resources'];
    final count = 'begincmap'.allMatches(everythingIn(file)).length;
    for (final isUsed in [false, true]) {
      final shared = PdfFile(
        name: 'shared.pdf',
        bytes:
            (FileWriter()..addAll(saved, {
                  second: {
                    ...saved[second]! as Map<String, Object?>,
                    'Resources': lists,
                    if (isUsed) 'Contents': (saved[first]! as Map)['Contents'],
                  },
                }))
                .write(saved.trailer),
      );
      final after = result(
        await pdfEditor.editPages(shared, [PageEdit(page: 0, removed: (await lastLine(shared)).ids)]),
      );
      expect('begincmap'.allMatches(everythingIn(after)), hasLength(isUsed ? count : count - 1));
      expect((await texts(after))[1].contains('Secret'), isUsed);
    }
  });

  testFile('texts in the fonts of a locked file stay readable', () async {
    // Other programs do not know this collection of letters.
    isSound = false;
    addTearDown(() => isSound = true);
    const font =
        '<< /Type /Font /Subtype /Type0 /BaseFont /Some /Encoding /Identity-H /DescendantFonts [<< /Type /Font '
        '/Subtype /CIDFontType2 /BaseFont /Some /CIDSystemInfo << /Registry (Some) /Ordering (Readable) '
        '/Supplement 0 >> >>] >>';
    final open = page('${part(facts())} BT /F1 9 Tf 9 9 Td (Stay) Tj ET', font: font);
    final locked = PdfFile(name: 'x', bytes: await pdfEditor.setPassword(open, 'secret'), password: 'secret');
    final changed = await type(locked, (line) => line.text == 'Hi', 'Hello');
    expect((await lastLine(changed)).text, 'Hello');
    final now = PdfFile(name: 'x', bytes: await pdfEditor.setPassword(changed, null));
    expect(everythingIn(now), contains('(Readable)'));
  });
}

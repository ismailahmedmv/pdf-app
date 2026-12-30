import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';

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
      expect(again.size, closeTo(line.size, 0.01));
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
}

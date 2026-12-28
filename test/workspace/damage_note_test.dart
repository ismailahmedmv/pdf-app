import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/damage.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/save_note.dart';

import '../app_tester.dart';
import '../engine/damaged_files.dart';

const _onePage = 'Page 2 of this file is damaged and may look empty. The rest can be read.';
const _incomplete =
    'Part of this file is missing. Pages 5 and 6 cannot be read, and others may look wrong. '
    'If you can, get the file again.';

PdfFacts _facts(List<int> pages, {bool isIncomplete = false}) => PdfFacts(
  pageCount: 500,
  isEncrypted: false,
  certificateSignatures: 0,
  allowsArranging: true,
  allowsFilling: true,
  damagedPages: pages,
  isIncomplete: isIncomplete,
);

void main() {
  setUpAll(AppTester.prepare);

  final question = find.text('This file is damaged');

  Future<AppTester> start(
    WidgetTester tester,
    Uint8List Function(Uint8List pdf) damage, {
    String file = 'form.pdf',
    Size size = phone,
    double text = 1,
    bool isDark = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.openFile(
      PdfFile(name: 'lease.pdf', bytes: damage(AppTester.read('test/fixtures/$file').bytes)),
    );
    return app;
  }

  testWidgets('says once which page is damaged', (tester) async {
    final handle = tester.ensureSemantics();
    final app = await start(tester, (pdf) => withBrokenPage(pdf, 1));
    expect(find.text(_onePage), findsOneWidget);
    expect(tester.getSemantics(find.text(_onePage)), matchesSemantics(label: _onePage, isLiveRegion: true));
    await app.picture('damage one page');
    // The rest can be read.
    for (final page in [2, 3]) {
      app.controller.reader!.pages.goToPage(page);
      await app.settle();
      expect(app.controller.file.reading.page, page);
      await app.picture('damage at page $page');
    }
    await app.tapButton('Close this message');
    expect(find.text(_onePage), findsNothing);
    app.controller.open(cropTool).ignore();
    await app.settle();
    await app.tapText('Go back');
    expect(find.text(_onePage), findsNothing);
    handle.dispose();
  });

  testWidgets('asks before the first change', (tester) async {
    final app = await start(tester, (pdf) => withBrokenPage(pdf, 1));
    Future<void> open(DocumentTool tool) async {
      app.controller.open(tool).ignore();
      await app.settle();
    }

    await open(cropTool);
    expect(question, findsOneWidget);
    await app.picture('damage question');
    await app.tapText('Go back');
    expect(app.controller.tool, isNull);
    expect(find.text(_onePage), findsOneWidget);

    await open(cropTool);
    await app.tapText('Continue');
    expect(app.controller.tool, cropTool);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle(2);
    await app.tapText('Done');
    expect(find.byType(SaveNote), findsOneWidget);
    expect(find.text(_onePage), findsNothing);
    // The other pages are cropped.
    final pages = app.controller.file.document.pages;
    expect([pages.first.height, pages.last.height], everyElement(lessThan(700)));
    expect(app.controller.file.facts!.damagedPages, [1]);
    await open(cropTool);
    expect(question, findsNothing);
    expect(app.controller.tool, cropTool);
  });

  testWidgets('a file whose first page is damaged can be read', (tester) async {
    final app = await start(tester, (pdf) => withBrokenPage(pdf, 0));
    expect(find.textContaining('Page 1 of this file is damaged'), findsOneWidget);
    app.controller.reader!.pages.goToPage(2);
    await app.settle();
    expect(app.controller.file.reading.page, 2);
    expect(tester.takeException(), isNull);
  });

  testWidgets('nothing is said about a whole file', (tester) async {
    final app = await start(tester, (pdf) => pdf);
    expect(find.textContaining('damaged'), findsNothing);
    app.controller.open(cropTool).ignore();
    await app.settle();
    expect(question, findsNothing);
    expect(app.controller.tool, cropTool);
  });

  for (final (name, size, text, isDark) in [
    ('small', smallPhone, 2.0, true),
    ('tablet', tablet, 1.0, false),
    ('computer', computer, 1.0, true),
  ]) {
    testWidgets('fits on $name', (tester) async {
      final app = await start(
        tester,
        (pdf) => cutOff(pdf, 0.6),
        file: 'engine/linear.pdf',
        size: size,
        text: text,
        isDark: isDark,
      );
      expect(find.text(_incomplete), findsOneWidget);
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await app.picture('damage $name');
      app.controller.open(cropTool).ignore();
      await app.settle();
      expect(question, findsOneWidget);
      await app.picture('damage question $name');
      expect(tester.takeException(), isNull);
    });
  }

  test('names the pages in few words', () {
    expect(describeDamage(englishWords, _facts([])), isNull);
    expect(describeDamage(englishWords, null), isNull);
    expect(describeDamage(englishWords, _facts([2])), startsWith('Page 3 of this file is damaged'));
    expect(
      describeDamage(englishWords, _facts([2, 7, 8, 9])),
      startsWith('Pages 3 and 8-10 of this file are damaged'),
    );
    expect(
      describeDamage(englishWords, _facts([for (var i = 0; i < 90; i += 2) i])),
      startsWith('45 pages of this file are'),
    );
    expect(
      describeDamage(englishWords, _facts([for (var i = 0; i < 500; i++) i])),
      'The pages of this file are damaged and may look empty.',
    );
    expect(
      describeDamage(englishWords, _facts([], isIncomplete: true)),
      'Part of this file is missing. Pages may look empty or wrong. If you can, get the file again.',
    );
  });
}

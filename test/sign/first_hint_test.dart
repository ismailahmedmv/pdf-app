import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import 'fakes.dart';

/// What somebody reads who has never filled in or signed a file.
void main() {
  final realEditor = pdfEditor;
  setUpAll(AppTester.prepare);
  tearDown(() => pdfEditor = realEditor);

  const first = 'Choose what to add, then tap the page';
  const withFields = 'Tap a field to fill it in, or choose what to add';

  Future<void> tapPage(AppTester app, Offset point) async {
    final page = find.byType(PageOverlay).first;
    await app.tester.tapAt(app.tester.getTopLeft(page) + point * app.tester.widget<PageOverlay>(page).scale);
    await app.settle();
  }

  testWidgets('comes until the person has put something on a page', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('beta.pdf', tool: signTool);
    expect(find.text(first), findsOneWidget);
    // Who cannot see the page does not tap a place on it.
    expect(find.bySemanticsLabel(RegExp('^Choose what to add. It goes in the middle')), findsOneWidget);
    // A tool has a hint of its own.
    await app.tapText('Tick');
    expect(find.text(first), findsNothing);
    expect(find.text('Tap the page to add ticks'), findsOneWidget);
    await app.tapText('Tick');
    expect(find.text(first), findsOneWidget);
    expect(readingMemory.current.value.knowsSigning, isFalse);

    await app.tapText('Tick');
    await tapPage(app, const Offset(150, 200));
    await app.tapText('Tick');
    expect(find.text(first), findsNothing);
    app.controller.undo();
    await app.settle();
    expect(find.text(first), findsNothing);
    await app.controller.dropTool();
    await app.settle();

    // Not in the next file either, nor the next time that the app starts.
    await app.open('beta.pdf', tool: signTool);
    expect(find.text(first), findsNothing);
    expect((await tester.runAsync(readingMemory.settings))!.knowsSigning, isTrue);
  });

  for (final (what, size, text, system) in [
    ('a phone', phone, 1.0, TargetPlatform.android),
    ('a phone with large text', smallPhone, 2.0, TargetPlatform.android),
    ('a phone on its side', const Size(640, 360), 1.0, TargetPlatform.android),
    ('a small window with large text', const Size(720, 620), 2.0, TargetPlatform.linux),
  ]) {
    testWidgets('hides nothing of the pages: $what', variant: TargetPlatformVariant.only(system), (
      tester,
    ) async {
      await AppTester.loadFonts(tester);
      final app = await AppTester.start(tester, size: size, text: text);
      await app.open('beta.pdf', tool: signTool);
      final pages = tester.getRect(find.byType(PdfViewer)), hint = tester.getRect(find.text(first));
      expect(hint.top, greaterThanOrEqualTo(pages.bottom));
      expect(pages.height, greaterThan(hint.height));
      expect(app.cutOff, isEmpty);
      await app.picture('first hint on $what');
      // The hint of a tool is always there: without it a tap on the page is a guess.
      await app.tapText('Tick');
      expect(find.text('Tap the page to add ticks'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('leaves the room to the pages where it would take most of it', (tester) async {
    await AppTester.loadFonts(tester);
    final app = await AppTester.start(tester, size: smallPhone, text: 2, inDhivehi: true);
    await app.open('form.pdf', tool: signTool);
    expect(find.text(app.words.signHintFields), findsNothing);
    expect(tester.getRect(find.byType(PdfViewer)).height, greaterThan(250));
  });

  testWidgets('speaks of the fields of a form, and is not there while one is filled in', (tester) async {
    pdfEditor = FakeEditor(fields: formFields);
    final app = await AppTester.start(tester);
    await app.open('form.pdf', tool: signTool);
    expect(find.text(withFields), findsOneWidget);
    await tapPage(app, const Offset(150, 148));
    expect(find.text(withFields), findsNothing);
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    await app.settle();
    expect(readingMemory.current.value.knowsSigning, isTrue);
  });
}

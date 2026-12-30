import 'dart:typed_data';

import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/page_grid.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../engine/damaged_files.dart';
import '../engine/engine_test_tools.dart' show titles;
import 'arrange_tools.dart';

PdfFile fixture(String name) => AppTester.read('test/fixtures/$name');

late WatchedEditor editor;

/// Chooses 'Join files' on the first screen, and then [names].
Future<AppTester> combine(
  WidgetTester tester,
  List<String> names, {
  Size size = phone,
  double text = 1,
  bool isDark = false,
}) async {
  final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
  app.files.chosen = [for (final name in names) fixture(name)];
  await app.tapText('Join files');
  // They are opened one after the other.
  await app.settle(names.length * 6);
  return app;
}

/// The names in the list, from top to bottom.
List<String> listed(WidgetTester tester) => [
  for (final text in tester.widgetList<Text>(
    find.descendant(of: find.byType(ReorderableListView), matching: find.byType(Text)),
  ))
    if (RegExp(r'\.(pdf|jpg)$').hasMatch(text.data ?? '')) text.data!,
];

Finder button(String label) =>
    find.ancestor(of: find.text(label), matching: find.bySubtype<ButtonStyleButton>());

bool isEnabled(WidgetTester tester, String label) =>
    tester.widget<ButtonStyleButton>(button(label)).onPressed != null;

void main() {
  setUpAll(AppTester.prepare);
  setUp(() => editor = WatchedEditor.install());

  testWidgets('joins files into a new one that is not saved yet', (tester) async {
    final app = await combine(tester, ['form.pdf', 'beta.pdf']);
    expect(listed(tester), ['form.pdf', 'beta.pdf']);
    expect(find.text('3 pages'), findsOneWidget);
    expect(find.text('One file, 5 pages'), findsOneWidget);
    await app.press('Combine');
    final file = app.controller.file;
    expect((file.file.name, file.isChanged), ('Combined.pdf', true));
    expect(await tester.runAsync(() => titles(file.file)), [
      'Alpha page 1',
      'Alpha page 2',
      'Alpha page 3',
      'Beta page 1',
      'Beta page 2',
    ]);
    // The form of the first file can still be filled in.
    expect(await tester.runAsync(() => editor.readFields(file.file)), isNotEmpty);
    expect(app.controller.tool, isNull);
    expect(app.files.done, isEmpty);
    await app.tap(find.text('Save').first);
    expect(app.files.done, ['save Combined.pdf']);
  });

  testWidgets('leaves out damaged pages, and says so', (tester) async {
    final app = await combine(tester, ['beta.pdf']);
    PdfFile damaged(String name, Uint8List bytes) => PdfFile(name: name, bytes: bytes);
    final form = AppTester.read('test/fixtures/form.pdf').bytes;
    final linear = AppTester.read('test/fixtures/engine/linear.pdf').bytes;
    app.files.chosen = [
      damaged('lease.pdf', withBrokenPage(form, 1)),
      damaged('report.pdf', cutOff(linear, 0.6)),
    ];
    await app.press('Add PDF');
    await app.settle();
    expect(find.text('Page 2 of lease.pdf is damaged and was left out.'), findsOneWidget);
    expect(find.textContaining('Part of report.pdf is missing'), findsOneWidget);
    expect(find.text('Pages 5 and 6 of report.pdf are damaged and were left out.'), findsOneWidget);
    await app.picture('combine damaged');
    await app.tapText('OK');
    await app.press('Combine');
    final file = app.controller.file;
    expect((file.file.name, file.facts!.pageCount, file.facts!.isDamaged), ('Combined.pdf', 8, false));
    expect(await tester.runAsync(() => titles(file.file)), [
      'Beta page 1',
      'Beta page 2',
      'Alpha page 1',
      'Alpha page 3',
      for (var page = 1; page < 4; page++) 'Linear page $page, line 1',
      // It was cut off here.
      '',
    ]);
  });

  testWidgets('opens the joined file with the arrange tool when asked to', (tester) async {
    final app = await combine(tester, ['form.pdf', 'beta.pdf']);
    await app.press('Arrange its pages');
    expect(app.controller.tool, arrangeTool);
    expect(tile(5), findsOneWidget);
    expect(app.controller.file.isChanged, isTrue);
  });

  testWidgets('a phone moves files by dragging, and takes them away', (tester) async {
    final app = await combine(tester, ['form.pdf', 'beta.pdf', 'engine/turned.pdf']);
    // The handle moves at once.
    await tester.timedDrag(
      find.byIcon(Icons.drag_indicator).first,
      const Offset(0, 220),
      const Duration(milliseconds: 400),
    );
    await app.settle();
    expect(listed(tester), ['beta.pdf', 'turned.pdf', 'form.pdf']);
    // A row moves after resting on it.
    final row = tester.getCenter(find.text('turned.pdf'));
    await tester.timedDragFrom(row, const Offset(0, -110), const Duration(milliseconds: 400));
    await app.settle();
    expect(listed(tester), ['beta.pdf', 'turned.pdf', 'form.pdf']);
    final gesture = await tester.startGesture(tester.getCenter(find.text('turned.pdf')));
    await tester.pump(const Duration(milliseconds: 600));
    await gesture.moveBy(const Offset(0, -60));
    await tester.pump(const Duration(milliseconds: 300));
    await gesture.moveBy(const Offset(0, -60));
    await tester.pump(const Duration(milliseconds: 300));
    await gesture.up();
    await app.settle();
    expect(listed(tester), ['turned.pdf', 'beta.pdf', 'form.pdf']);

    await app.press('Remove form.pdf');
    await app.press('Combine');
    expect(editor.calls.single.sources.map((file) => file.name), ['turned.pdf', 'beta.pdf']);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a computer has arrows, and a mouse drags at once', variant: onComputer, (tester) async {
    final app = await combine(tester, ['form.pdf', 'beta.pdf', 'engine/turned.pdf'], size: computer);
    await app.press('Move turned.pdf up');
    await app.press('Move form.pdf down');
    expect(listed(tester), ['turned.pdf', 'form.pdf', 'beta.pdf']);
    final gesture = await tester.startGesture(
      tester.getCenter(find.text('beta.pdf')),
      kind: PointerDeviceKind.mouse,
    );
    for (var i = 0; i < 10; i++) {
      await gesture.moveBy(const Offset(0, -24));
      await tester.pump(const Duration(milliseconds: 100));
    }
    await gesture.up();
    await app.settle();
    expect(listed(tester), ['beta.pdf', 'turned.pdf', 'form.pdf']);
    await app.press('Combine');
    await app.until(() => app.workspace.tabs.isNotEmpty);
    expect(editor.lastOrder, startsWith('0:0 0:1 1:0'));
    expect(app.workspace.tabs.single.file.file.name, 'Combined.pdf');
  });

  testWidgets('a screen reader can move files too', (tester) async {
    final semantics = tester.ensureSemantics();
    await combine(tester, ['form.pdf', 'beta.pdf']);
    expect(
      find.semantics.byAction(SemanticsAction.customAction),
      isNot(findsNothing),
      reason: 'move up and move down',
    );
    semantics.dispose();
  });

  testWidgets('adds PDF files and pictures', (tester) async {
    final app = await combine(tester, ['form.pdf']);
    expect(find.text('Add another file to join.'), findsOneWidget);
    expect((isEnabled(tester, 'Combine'), isEnabled(tester, 'Arrange its pages')), (false, false));
    app.files.chosen = [
      AppTester.read('test/arrange/sideways.jpg'),
      PdfFile(name: 'notes.txt', bytes: Uint8List.fromList([1, 2, 3])),
    ];
    await app.press('Add pictures');
    await app.press('Cancel');
    expect(find.text('Add another file to join.'), findsOneWidget);
    await app.press('Add pictures');
    await app.press('Same shape as the photo');
    expect(find.textContaining('notes.txt could not be added'), findsOneWidget);
    await app.press('OK');
    expect(find.text('One file, 4 pages'), findsOneWidget);
    app.files.chosen = [fixture('beta.pdf')];
    await app.press('Add PDF');
    expect(listed(tester), ['form.pdf', 'sideways.jpg', 'beta.pdf']);
    // A picture in front does not cost the form and the contents list of the first PDF.
    await tester.timedDrag(
      find.byIcon(Icons.drag_indicator).at(1),
      const Offset(0, -110),
      const Duration(milliseconds: 400),
    );
    await app.settle();
    expect(listed(tester).first, 'sideways.jpg');
    await app.press('Combine');
    expect(editor.calls.single.sources.first.name, 'form.pdf');
    expect(editor.lastOrder, '1:0 0:0 0:1 0:2 2:0 2:1');
    final file = app.controller.file;
    final contents = await tester.runAsync(file.document.loadOutline);
    expect(contents!.map((entry) => entry.dest?.pageNumber), [2, 3, 4]);
    expect(await tester.runAsync(() => editor.readFields(file.file)), isNotEmpty);
  });

  testWidgets('starts with the open file', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    app.files.chosen = [fixture('beta.pdf')];
    app.controller.openFileTool(combineTool).ignore();
    await app.settle();
    expect(listed(tester), ['form.pdf', 'beta.pdf']);
    await app.press('Close');
    expect(app.controller.file.file.name, 'form.pdf');
  });

  testWidgets('choosing nothing, or closing the list, makes nothing', (tester) async {
    final app = await combine(tester, []);
    expect(find.text('One file, 5 pages'), findsNothing);
    app.files.chosen = [fixture('form.pdf'), fixture('beta.pdf')];
    await app.tapText('Join files');
    await app.press('Close');
    expect(app.workspace.tabs, isEmpty);
    expect(editor.calls, isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a list that took work is not left without a question', (tester) async {
    final app = await combine(tester, ['form.pdf', 'beta.pdf']);
    app.files.chosen = [fixture('beta.pdf')];
    await app.press('Add PDF');
    await app.press('Close');
    await app.tapText('Go back to the list');
    expect(listed(tester), hasLength(3));
    await tester.binding.handlePopRoute();
    await app.settle();
    await app.tapText('Leave');
    expect(find.byType(ReorderableListView), findsNothing);
    expect(app.workspace.tabs, isEmpty);
  });

  testWidgets('leaves out files that cannot be joined, and says why', (tester) async {
    final app = await combine(tester, [
      'broken.pdf',
      'engine/restricted.pdf',
      'form.pdf',
      'engine/limited.pdf',
      'locked.pdf',
      'beta.pdf',
    ]);
    for (final name in ['restricted.pdf', 'limited.pdf']) {
      expect(find.textContaining('The owner of $name limits what others may do with it'), findsOneWidget);
      await app.press('Go back');
    }
    // The question for the password of the locked file.
    await app.press('Cancel');
    expect(find.textContaining('broken.pdf could not be opened'), findsOneWidget);
    await app.press('OK');
    expect(find.byType(AlertDialog), findsNothing);
    expect(listed(tester), ['form.pdf', 'beta.pdf']);
  });

  for (final name in limitedFiles) {
    testWidgets('joins $name only for its owner', (tester) async {
      final app = await combine(tester, ['beta.pdf', name]);
      await app.picture('combine limited');
      await app.press('Go back');
      expect(find.byType(AlertDialog), findsNothing);
      expect(listed(tester), ['beta.pdf']);
      app.files.chosen = [fixture(name)];
      await app.press('Add PDF');
      await app.typeAsOwner();
      expect(listed(tester), ['beta.pdf', name.split('/').last]);
      expect(find.textContaining('has a password, but the new file will not be protected'), findsOneWidget);
      await app.press('Combine');
      final file = app.controller.file;
      expect((file.facts!.pageCount, file.facts!.isEncrypted), (4, false));
    });
  }

  testWidgets('a file that starts with a limited one keeps its limits', (tester) async {
    final app = await combine(tester, ['limits/no_comments.pdf', 'beta.pdf']);
    await app.typeAsOwner();
    expect(find.text('The new file will be locked in the same way as no_comments.pdf.'), findsOneWidget);
    await app.press('Combine');
    final file = app.controller.file.file;
    final facts = await tester.runAsync(() => editor.inspect(file.withPassword(null)));
    expect((facts!.pageCount, facts.allowsCommenting, facts.allowsPrinting), (4, false, true));
  });

  testWidgets('asks for passwords, and tells what becomes of them', variant: onComputer, (tester) async {
    final app = await combine(tester, ['form.pdf', 'locked.pdf', 'engine/signed.pdf'], size: computer);
    await tester.enterText(find.byType(TextField), 'secret');
    await app.press('Open');
    expect(find.textContaining('signed.pdf is signed with a certificate'), findsOneWidget);
    await app.press('OK');
    expect(find.textContaining('locked.pdf has a password'), findsOneWidget);
    // The first file decides.
    await app.press('Move locked.pdf up');
    expect(find.text('The new file will be locked in the same way as locked.pdf.'), findsOneWidget);
    await app.press('Combine');
    final file = app.controller.file;
    expect((file.file.password, file.facts!.isEncrypted), ('secret', true));
  });

  testWidgets('says when the files cannot be joined, and keeps the list', (tester) async {
    final app = await combine(tester, ['form.pdf', 'beta.pdf']);
    editor.error = const PdfEditException(PdfEditReason.pageDamaged, page: 2);
    await app.press('Combine');
    expect(find.text('Page 2 is damaged. Your files are still here.'), findsOneWidget);
    editor.error = null;
    await app.press('Combine');
    expect(app.controller.file.file.name, 'Combined.pdf');
  });

  for (final (name, size, isComputer) in [
    ('small phone', smallPhone, false),
    ('low phone', const Size(700, 360), false),
    ('low tablet', const Size(740, 400), false),
    ('computer', computer, true),
  ]) {
    testWidgets(
      'fits a $name at double text size',
      variant: isComputer ? onComputer : const DefaultTestVariant(),
      (tester) async {
        final app = await combine(tester, ['form.pdf', 'beta.pdf'], size: size, text: 2);
        expect(tester.takeException(), isNull);
        await app.press('Combine');
        expect(tester.takeException(), isNull);
        expect(app.controller.file.document.pages, hasLength(5));
      },
    );
  }

  for (final (name, size, isComputer) in [('phone', phone, false), ('computer', computer, true)]) {
    testWidgets(
      'meets the guidelines for touch size, labels and contrast on a $name',
      variant: isComputer ? onComputer : const DefaultTestVariant(),
      (tester) async {
        final semantics = tester.ensureSemantics();
        await combine(tester, ['form.pdf', 'beta.pdf'], size: size);
        await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
        await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
        expect(find.byType(PagePicture), findsNWidgets(2));
        semantics.dispose();
      },
    );
  }
}

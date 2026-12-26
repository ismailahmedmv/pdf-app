import 'dart:io';

import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/arrange_page.dart';
import 'package:pdf_app/arrange/page_grid.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdfrx/pdfrx.dart';

import 'fake_editor.dart';

PdfFile fixture(String name) => PdfFile(name: name, bytes: File('test/fixtures/$name').readAsBytesSync());

late FakePdfEditor editor;
late FakeFileService files;

/// PDFium answers outside the test's clock, so real time has to pass too.
Future<void> settle(WidgetTester tester) async {
  for (var i = 0; i < 8; i++) {
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 25)));
    await tester.pump(const Duration(milliseconds: 100));
  }
}

Future<void> open(
  WidgetTester tester,
  List<PdfFile> pdfs, {
  Size size = const Size(390, 844),
  double text = 1,
}) async {
  tester.view
    ..physicalSize = size
    ..devicePixelRatio = 1;
  tester.platformDispatcher.textScaleFactorTestValue = text;
  addTearDown(tester.view.reset);
  addTearDown(tester.platformDispatcher.clearAllTestValues);
  await tester.pumpWidget(
    MaterialApp(
      theme: buildTheme(Brightness.light),
      home: Builder(
        builder: (context) => TextButton(
          onPressed: () =>
              Navigator.push(context, MaterialPageRoute<void>(builder: (_) => ArrangePage(files: pdfs))),
          child: const Text('Start'),
        ),
      ),
    ),
  );
  await tester.tap(find.text('Start'));
  await settle(tester);
}

Finder tile(int number, [String? name]) =>
    find.bySemanticsLabel(name == null ? 'Page $number' : 'Page $number, from $name');

/// Presses the button with this label, in a dialog if there is one.
Future<void> press(WidgetTester tester, String name) async {
  final inDialog = find.descendant(of: find.byType(AlertDialog), matching: find.text(name));
  final finder = [
    inDialog,
    find.byTooltip(name),
    find.text(name),
    find.bySemanticsLabel(name),
  ].firstWhere((finder) => finder.evaluate().isNotEmpty);
  await tester.ensureVisible(finder.last);
  await tester.pump();
  await tester.tap(finder.last);
  await settle(tester);
}

/// The order in the last saved file, such as `0:2 0:0+1` for page 3, then
/// page 1 turned right.
String savedOrder() => [
  for (final pick in editor.calls.last.pages)
    '${pick.source}:${pick.page}${pick.quarterTurns == 0 ? '' : '+${pick.quarterTurns}'}',
].join(' ');

void main() {
  setUpAll(() {
    Pdfrx.cacheDirectoryPath = Directory.systemTemp.path;
    return pdfrxFlutterInitialize();
  });
  setUp(() {
    editor = FakePdfEditor(Uint8List.fromList([1, 2, 3]));
    files = FakeFileService();
    pdfEditor = editor;
    fileService = files;
  });

  testWidgets('moves, turns and deletes pages, then saves them in the new order', (tester) async {
    await open(tester, [fixture('form.pdf')]);
    expect(tile(3), findsOneWidget);
    await tester.tap(tile(1));
    await tester.pump();
    expect(find.text('1 selected'), findsOneWidget);
    await press(tester, 'Move later');
    await press(tester, 'Turn left');
    await press(tester, 'Clear selection');
    await tester.tap(tile(3));
    await tester.pump();
    await press(tester, 'Delete');
    expect(tile(3), findsNothing);
    await press(tester, 'Save a copy');
    expect(savedOrder(), '0:1 0:0+3');
    expect(editor.calls.single.keepDocument, isTrue);
    expect(files.saved.single.name, 'form arranged.pdf');
    expect(find.text('Copy saved.'), findsOneWidget);
    await press(tester, 'Back');
    expect(find.text('Start'), findsOneWidget);
  });

  testWidgets('undo and redo work from the buttons and the keyboard', (tester) async {
    await open(tester, [fixture('form.pdf')]);
    await tester.tap(tile(1));
    await tester.pump();
    await press(tester, 'Delete');
    expect(tile(3), findsNothing);
    await press(tester, 'Undo');
    expect(tile(3), findsOneWidget);
    await press(tester, 'Redo');
    expect(tile(3), findsNothing);
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyA);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await tester.pump();
    expect(find.text('3 selected'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.delete);
    await tester.pump();
    expect(find.textContaining('at least one page'), findsOneWidget);
    expect(tile(3), findsOneWidget);
  });

  testWidgets('a mouse drags at once', (tester) async {
    await open(tester, [fixture('form.pdf')], size: const Size(1280, 800));
    final gesture = await tester.startGesture(tester.getCenter(tile(1)), kind: PointerDeviceKind.mouse);
    await gesture.moveBy(const Offset(20, 0));
    await tester.pump();
    expect(find.byKey(const ValueKey('drop marker')), findsOneWidget);
    await gesture.moveTo(tester.getCenter(tile(3)) + const Offset(60, 0));
    await tester.pump();
    await gesture.up();
    await tester.pump();
    expect(find.byKey(const ValueKey('drop marker')), findsNothing);
    await press(tester, 'Save a copy');
    expect(savedOrder(), '0:1 0:2 0:0');
  });

  testWidgets('a finger scrolls, and drags selected pages together after resting', (tester) async {
    await open(tester, [PdfFile(name: 'long.pdf', bytes: emptyPdf(200, 300, pageCount: 40))]);
    final scrollable = tester.state<ScrollableState>(find.byType(Scrollable).first);
    await tester.drag(tile(5), const Offset(0, -300));
    await settle(tester);
    expect(scrollable.position.pixels, greaterThan(100));
    await tester.fling(tile(8), const Offset(0, 600), 2000);
    await settle(tester);
    await settle(tester);
    expect(scrollable.position.pixels, 0);

    await tester.tap(tile(1));
    await tester.tap(tile(3));
    await tester.pump();
    final gesture = await tester.startGesture(tester.getCenter(tile(1)));
    await tester.pump(const Duration(milliseconds: 600));
    await gesture.moveTo(tester.getCenter(tile(5)) + const Offset(30, 0));
    await tester.pump();
    await gesture.up();
    await tester.pump();
    await press(tester, 'Save a copy');
    expect(savedOrder(), startsWith('0:1 0:3 0:4 0:0 0:2 0:5'));
  });

  testWidgets('dragging near the edge scrolls on, even past the dragged page', (tester) async {
    await open(tester, [PdfFile(name: 'long.pdf', bytes: emptyPdf(200, 300, pageCount: 200))]);
    // Pictures are only made for pages near the screen.
    expect(find.byType(PagePicture).evaluate().length, lessThan(40));
    final gesture = await tester.startGesture(tester.getCenter(tile(1)));
    await tester.pump(const Duration(milliseconds: 600));
    await gesture.moveTo(tester.getBottomLeft(find.byType(PageGrid)) + const Offset(20, -4));
    for (var i = 0; i < 300; i++) {
      await tester.pump(const Duration(milliseconds: 100));
    }
    expect(tile(1), findsNothing);
    await gesture.moveBy(const Offset(0, -10));
    await gesture.up();
    await settle(tester);
    await press(tester, 'Save a copy');
    final moved = editor.calls.single.pages.indexWhere((pick) => pick.page == 0);
    expect(moved, greaterThan(190));
  });

  testWidgets('a cancelled drag changes nothing', (tester) async {
    await open(tester, [fixture('form.pdf')]);
    final gesture = await tester.startGesture(tester.getCenter(tile(1)));
    await tester.pump(const Duration(milliseconds: 600));
    await gesture.moveTo(tester.getCenter(tile(3)));
    await gesture.cancel();
    await tester.pump();
    expect(find.byKey(const ValueKey('drop marker')), findsNothing);
    await press(tester, 'Save a copy');
    expect(savedOrder(), '0:0 0:1 0:2');
  });

  testWidgets('combines files and shares the result', (tester) async {
    await open(tester, [fixture('form.pdf'), fixture('beta.pdf')]);
    expect(tile(4, 'beta.pdf'), findsOneWidget);
    await press(tester, 'Share');
    expect(savedOrder(), '0:0 0:1 0:2 1:0 1:1');
    expect(files.shared.single.name, 'Combined.pdf');
  });

  testWidgets('extracts only the selected pages into a new file', (tester) async {
    await open(tester, [fixture('form.pdf'), fixture('beta.pdf')]);
    await tester.tap(tile(5, 'beta.pdf'));
    await tester.pump();
    await press(tester, 'Extract');
    await press(tester, 'Save a copy');
    expect(editor.calls.single.keepDocument, isFalse);
    expect(editor.calls.single.sources.single.name, 'beta.pdf');
    expect(savedOrder(), '0:1');
    expect(files.saved.single.name, 'beta extracted.pdf');
    expect(find.text('New file with 1 page saved.'), findsOneWidget);
  });

  testWidgets('adds pictures and PDFs, and undo takes them away', (tester) async {
    await open(tester, [fixture('form.pdf')]);
    files.picked = [
      PdfFile(name: 'photo.jpg', bytes: File('test/arrange/sideways.jpg').readAsBytesSync()),
      PdfFile(name: 'notes.txt', bytes: Uint8List.fromList([1, 2, 3])),
    ];
    await press(tester, 'Add pictures');
    expect(find.textContaining('notes.txt could not be added'), findsOneWidget);
    await press(tester, 'OK');
    expect(tile(4, 'photo.jpg'), findsOneWidget);
    files.picked = [fixture('beta.pdf')];
    await press(tester, 'Add pages');
    await press(tester, 'Add PDF files');
    expect(tile(6, 'beta.pdf'), findsOneWidget);
    await press(tester, 'Undo');
    await press(tester, 'Undo');
    expect(tile(3), findsOneWidget);
    expect(tile(4), findsNothing);
    await press(tester, 'Redo');
    await press(tester, 'Save a copy');
    expect(savedOrder(), '0:0 0:1 0:2 1:0');
    expect(files.saved.single.name, 'form arranged.pdf');
  });

  testWidgets('asks before leaving with unsaved changes', (tester) async {
    await open(tester, [fixture('form.pdf')]);
    await tester.tap(tile(1));
    await tester.pump();
    await press(tester, 'Turn right');
    files.cancelsSaving = true;
    await press(tester, 'Save a copy');
    expect(find.text('Copy saved.'), findsNothing);
    await press(tester, 'Clear selection');
    await press(tester, 'Back');
    await press(tester, 'Keep arranging');
    expect(tile(1), findsOneWidget);
    await press(tester, 'Back');
    await press(tester, 'Leave');
    expect(find.text('Start'), findsOneWidget);
  });

  testWidgets('says when a copy cannot be made, and keeps the changes', (tester) async {
    await open(tester, [fixture('form.pdf')]);
    editor.error = const PdfEditException('Page 2 is damaged.');
    await press(tester, 'Save a copy');
    expect(find.text('Page 2 is damaged. Your pages are still here.'), findsOneWidget);
    editor.error = null;
    await press(tester, 'Save a copy');
    expect(files.saved, hasLength(1));
  });

  testWidgets('leaves out files whose author does not allow changes', (tester) async {
    editor.locked.add('form.pdf');
    await open(tester, [fixture('form.pdf')]);
    expect(find.textContaining('does not allow its pages to be changed'), findsOneWidget);
    await press(tester, 'OK');
    expect(find.textContaining('No pages yet'), findsOneWidget);
  });

  testWidgets('warns once about certificate signatures', (tester) async {
    editor.signed.add('form.pdf');
    await open(tester, [fixture('form.pdf')]);
    expect(find.textContaining('no longer count as signed'), findsOneWidget);
    await press(tester, 'OK');
    await press(tester, 'Save a copy');
    expect(find.textContaining('no longer count as signed'), findsNothing);
    expect(files.saved, hasLength(1));
  });

  testWidgets('a password on the first file is kept', (tester) async {
    await open(tester, [fixture('locked.pdf')]);
    await tester.enterText(find.byType(TextField), 'secret');
    await press(tester, 'Open');
    await press(tester, 'Save a copy');
    expect(editor.calls.single.sources.single.password, 'secret');
    expect(find.textContaining('same password as locked.pdf'), findsOneWidget);
  });

  testWidgets('says when only a later file has a password', (tester) async {
    await open(tester, [fixture('form.pdf'), fixture('locked.pdf')]);
    await tester.enterText(find.byType(TextField), 'secret');
    await press(tester, 'Open');
    expect(find.textContaining('locked.pdf has a password'), findsOneWidget);
    await press(tester, 'OK');
  });

  testWidgets('a cancelled password and a damaged file leave the rest', (tester) async {
    await open(tester, [fixture('broken.pdf'), fixture('locked.pdf'), fixture('beta.pdf')]);
    await press(tester, 'Cancel');
    expect(find.textContaining('broken.pdf could not be opened'), findsOneWidget);
    await press(tester, 'OK');
    expect(tile(2), findsOneWidget);
    expect(tile(3), findsNothing);
  });

  testWidgets('a file that may not be copied stays in its own file', (tester) async {
    editor.limited.add('beta.pdf');
    await open(tester, [fixture('beta.pdf')]);
    await tester.tap(tile(1));
    await settle(tester);
    await press(tester, 'Extract');
    expect(find.textContaining('does not allow it to be copied or printed'), findsOneWidget);
    expect(find.text('Extract 1 page'), findsNothing);
    await press(tester, 'Save a copy');
    expect(editor.calls.single.keepDocument, isTrue);
  });

  testWidgets('a file that may not be copied does not go into another', (tester) async {
    editor.limited.add('beta.pdf');
    await open(tester, [fixture('form.pdf'), fixture('beta.pdf')]);
    expect(find.textContaining('its pages cannot go into another file'), findsOneWidget);
    await press(tester, 'OK');
    expect(tile(3), findsOneWidget);
    expect(tile(4), findsNothing);
  });

  testWidgets('the copy is made from a file that still has pages in it', (tester) async {
    await open(tester, [fixture('form.pdf'), fixture('beta.pdf')]);
    for (var page = 1; page <= 3; page++) {
      await tester.tap(tile(page, 'form.pdf'));
      await settle(tester);
    }
    await press(tester, 'Delete');
    await press(tester, 'Save a copy');
    final call = editor.calls.single;
    expect((call.sources.single.name, call.keepDocument), ('beta.pdf', true));
    expect(files.saved.single.name, 'beta arranged.pdf');
  });

  testWidgets('asks what to do with answers on deleted pages', (tester) async {
    PdfField field(String name, int page, String value) => PdfField(
      id: '$page:$name',
      name: name,
      kind: PdfFieldKind.text,
      page: page,
      rect: Rect.zero,
      value: value,
    );
    editor.fields = [field('both', 0, 'x'), field('both', 1, 'x'), field('empty', 1, '')];
    await open(tester, [fixture('form.pdf')]);
    await tester.tap(tile(2));
    await settle(tester);
    await press(tester, 'Delete');
    await press(tester, 'Save a copy');
    expect(editor.calls.single.keepDocument, isTrue);

    editor.fields = [...editor.fields, field('gone', 1, 'secret')];
    await press(tester, 'Save a copy');
    expect(find.text('Deleted pages had answers'), findsOneWidget);
    await press(tester, 'Cancel');
    expect(editor.calls, hasLength(1));
    await press(tester, 'Save a copy');
    await press(tester, 'Leave answers out');
    expect(editor.calls.last.keepDocument, isFalse);
  });

  for (final size in const [Size(320, 568), Size(844, 390), Size(1280, 800)]) {
    testWidgets('fits $size at double text size', (tester) async {
      await open(tester, [fixture('form.pdf'), fixture('beta.pdf')], size: size, text: 2);
      await tester.tap(tile(1, 'form.pdf'));
      await settle(tester);
      expect(tester.takeException(), isNull);
      await press(tester, 'Turn right');
      await press(tester, 'Extract');
      expect(find.text('Extract 1 page'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('meets the guidelines for touch size, labels and contrast', (tester) async {
    final semantics = tester.ensureSemantics();
    await open(tester, [fixture('form.pdf')]);
    for (var i = 0; i < 2; i++) {
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await tester.tap(tile(1));
      await settle(tester);
    }
    semantics.dispose();
  });
}

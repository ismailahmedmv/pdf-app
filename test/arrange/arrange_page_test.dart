import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/page_grid.dart';
import 'package:pdf_app/arrange/picture_page.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/reader/reading_session.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import 'arrange_tools.dart';

PdfFile fixture(String name) => AppTester.read('test/fixtures/$name');

late WatchedEditor editor;

Future<AppTester> arrange(
  WidgetTester tester,
  String fixture, {
  Size size = phone,
  double text = 1,
  bool isDark = false,
}) async {
  final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
  await app.open(fixture, tool: arrangeTool);
  return app;
}

/// Puts [file] into the open one, the way a person does.
Future<void> add(AppTester app, PdfFile file) async {
  app.files.chosen = [file];
  await app.press('Add PDF files');
}

Future<void> select(AppTester app, List<int> pages, [String? name]) async {
  for (final page in pages) {
    await app.tap(tile(page, name));
  }
}

void main() {
  setUpAll(AppTester.prepare);
  setUp(() => editor = WatchedEditor.install());

  testWidgets('moves, turns and deletes pages, and Done puts that into the file', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    expect(tile(3), findsOneWidget);
    await select(app, [1]);
    expect(find.text('1 selected'), findsOneWidget);
    await app.press('Move later');
    await app.press('Turn left');
    await app.press('Select none');
    await select(app, [3]);
    await app.press('Delete');
    expect(tile(3), findsNothing);
    await app.press('Done');
    expect(editor.lastOrder, '0:1 0:0+3');
    expect(editor.calls.single.keepDocument, isTrue);
    expect(app.controller.tool, isNull);
    final pages = app.controller.file.document.pages;
    expect([for (final page in pages) page.rotation.index], [0, 3]);
    await app.saveCopy();
    expect(app.files.done, ['save form arranged.pdf']);
  });

  testWidgets('undo and redo work from the buttons and the keyboard', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    await select(app, [1]);
    await app.press('Delete');
    expect(tile(3), findsNothing);
    await app.press('Undo');
    expect(tile(3), findsOneWidget);
    await app.press('Redo');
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
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await tester.pump();
    expect(find.text('Arrange pages'), findsOneWidget);
  });

  testWidgets('a mouse drags at once, and saving takes the work along', variant: onComputer, (tester) async {
    final app = await arrange(tester, 'form.pdf', size: computer);
    final gesture = await tester.startGesture(tester.getCenter(tile(1)), kind: PointerDeviceKind.mouse);
    await gesture.moveBy(const Offset(20, 0));
    await tester.pump();
    expect(find.byKey(const ValueKey('drop marker')), findsOneWidget);
    await gesture.moveTo(tester.getCenter(tile(3)) + const Offset(60, 0));
    await tester.pump();
    await gesture.up();
    await tester.pump();
    expect(find.byKey(const ValueKey('drop marker')), findsNothing);
    await app.press('Save a copy');
    expect(editor.lastOrder, '0:1 0:2 0:0');
    expect(app.files.done, ['save form arranged.pdf']);
  });

  testWidgets('on a computer, closing the panel keeps the work', variant: onComputer, (tester) async {
    final app = await arrange(tester, 'form.pdf', size: computer);
    expect(find.text('No pages selected'), findsOneWidget);
    await select(app, [1, 2]);
    expect(find.text('2 selected'), findsOneWidget);
    await app.press('Delete');
    await app.press('Close Arrange pages');
    expect(app.controller.tool, isNull);
    expect(app.controller.file.document.pages, hasLength(1));
    app.controller.undo();
    await app.settle();
    expect(app.controller.file.document.pages, hasLength(3));
  });

  testWidgets('a small window shows that its panel scrolls', variant: onComputer, (tester) async {
    final app = await arrange(tester, 'form.pdf', size: const Size(800, 600));
    await select(app, [1]);
    final delete = find.text('Delete');
    expect(delete.hitTestable(), findsNothing);
    final bar = tester.widget<Scrollbar>(find.byType(Scrollbar).first);
    expect(bar.thumbVisibility, isTrue);
    expect(bar.controller!.position.maxScrollExtent, greaterThan(0));
    await tester.drag(find.text('Turn left'), const Offset(0, -300), kind: PointerDeviceKind.trackpad);
    await app.settle();
    await tester.tap(delete);
    await app.settle();
    expect(tile(3), findsNothing);
    await app.picture('arrange small window');
  });

  testWidgets('a finger scrolls, and drags selected pages together after resting', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(emptyPdf('long.pdf', pageCount: 40));
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    final scrollable = tester.state<ScrollableState>(
      find.descendant(of: find.byType(PageGrid), matching: find.byType(Scrollable)),
    );
    await tester.drag(tile(5), const Offset(0, -300));
    await app.settle();
    expect(scrollable.position.pixels, greaterThan(100));
    await tester.fling(tile(8), const Offset(0, 600), 2000);
    await app.settle(20);
    expect(scrollable.position.pixels, 0);

    await select(app, [1, 3]);
    final gesture = await tester.startGesture(tester.getCenter(tile(1)));
    await tester.pump(const Duration(milliseconds: 600));
    await gesture.moveTo(tester.getCenter(tile(5)) + const Offset(30, 0));
    await tester.pump();
    await gesture.up();
    await tester.pump();
    await app.press('Done');
    expect(editor.lastOrder, startsWith('0:1 0:3 0:4 0:0 0:2 0:5'));
  });

  testWidgets('dragging near the edge scrolls on, even past the dragged page', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(emptyPdf('long.pdf', pageCount: 200));
    app.controller.open(arrangeTool).ignore();
    await app.settle();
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
    await app.settle();
    await app.press('Done');
    final moved = editor.calls.single.pages.indexWhere((pick) => pick.page == 0);
    expect(moved, greaterThan(190));
  });

  testWidgets('a cancelled drag changes nothing', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    final gesture = await tester.startGesture(tester.getCenter(tile(1)));
    await tester.pump(const Duration(milliseconds: 600));
    await gesture.moveTo(tester.getCenter(tile(3)));
    await gesture.cancel();
    await tester.pump();
    expect(find.byKey(const ValueKey('drop marker')), findsNothing);
    await app.press('Done');
    expect(editor.calls, isEmpty);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('saves only the selected pages as a new file, and stays open', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    await add(app, fixture('beta.pdf'));
    await app.press('Select none');
    await select(app, [5], 'beta');
    await app.press('New file');
    expect(find.text('New file with 1 page'), findsOneWidget);
    await app.press('Save');
    final call = editor.calls.single;
    expect((call.keepDocument, call.sources.single.name), (false, 'beta.pdf'));
    expect(editor.lastOrder, '0:1');
    expect(app.files.done, ['save beta pages.pdf']);
    expect(find.text('Your new file is saved. This one is still open.'), findsOneWidget);
    // Nothing happened to the open file.
    expect(app.controller.tool, arrangeTool);
    expect(app.controller.file.file.name, 'form.pdf');
    expect(tile(5, 'beta'), findsOneWidget);

    await app.press('New file');
    await app.press('Share');
    expect(app.files.done.last, 'share beta pages.pdf');
    expect(app.controller.tool, arrangeTool);
  });

  testWidgets('the last answer about the pages of photos comes first the next time', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    app.files.chosen = [AppTester.read('test/arrange/sideways.jpg')];
    List<String> answers() {
      double top(String text) => tester.getTopLeft(find.text(text)).dy;
      return ['Same shape as the photo', 'Full A4 page', 'Full US Letter page']
        ..sort((a, b) => top(a).compareTo(top(b)));
    }

    await app.press('Add pictures');
    expect(answers(), ['Same shape as the photo', 'Full A4 page', 'Full US Letter page']);
    await app.press('Full US Letter page');
    expect(tile(4, 'sideways.jpg'), findsOneWidget);
    await app.press('Select none');
    await app.press('Add pictures');
    expect(answers(), ['Full US Letter page', 'Same shape as the photo', 'Full A4 page']);
    // Turning back is no answer.
    await app.press('Cancel');
    expect(readingMemory.current.value.photoPages, PhotoPages.letter);
    await app.press('Done');
    expect(app.controller.file.document.pages.last.height, closeTo(792, 0.1));
  });

  testWidgets('adds pictures and PDFs, and undo takes them away', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    app.files.chosen = [
      AppTester.read('test/arrange/sideways.jpg'),
      PdfFile(name: 'notes.txt', bytes: Uint8List.fromList([1, 2, 3])),
    ];
    await app.press('Add pictures');
    await app.press('Cancel');
    expect(tile(4), findsNothing);
    await app.press('Add pictures');
    await app.press('Full A4 page');
    expect(find.textContaining('notes.txt could not be added'), findsOneWidget);
    await app.press('OK');
    expect(tile(4, 'sideways.jpg'), findsOneWidget);
    await app.press('Select none');
    await add(app, fixture('beta.pdf'));
    expect(tile(6, 'beta'), findsOneWidget);
    await app.press('Undo');
    await app.press('Undo');
    expect(tile(3), findsOneWidget);
    expect(tile(4), findsNothing);
    await app.press('Redo');
    await app.press('Done');
    expect(editor.lastOrder, '0:0 0:1 0:2 1:0');
    expect(app.controller.file.document.pages, hasLength(4));
    expect(app.controller.file.document.pages.last.height, closeTo(841.89, 0.1));
    expect(app.controller.file.copy.name, 'form arranged.pdf');
  });

  testWidgets('a tablet puts added pages after the selected ones', (tester) async {
    final app = await arrange(tester, 'form.pdf', size: tablet);
    await select(app, [1]);
    expect(find.text('Arrange pages, 1 selected'), findsOneWidget);
    await add(app, fixture('beta.pdf'));
    expect(tile(2, 'beta'), findsOneWidget);
    expect(tile(4, 'form'), findsOneWidget);
  });

  testWidgets('closing without keeping asks first', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    await select(app, [1]);
    await app.press('Turn right');
    await app.press('Close without keeping');
    await app.press('Keep working');
    expect(find.text('1 selected'), findsOneWidget);
    await app.press('Close without keeping');
    await app.press('Throw away');
    expect(app.controller.tool, isNull);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('says when the file cannot be made, and keeps the changes', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    await select(app, [1]);
    await app.press('Turn right');
    editor.error = const PdfEditException(PdfEditReason.pageDamaged, page: 2);
    await app.press('Done');
    expect(find.text('Page 2 is damaged. Your pages are still here.'), findsOneWidget);
    expect(app.controller.tool, arrangeTool);
    editor.error = null;
    await app.press('Done');
    expect(editor.lastOrder, '0:0+1 0:1 0:2');
    expect(app.controller.tool, isNull);
  });

  testWidgets('leaves out files that cannot be added, and says why', (tester) async {
    final app = await arrange(tester, 'beta.pdf');
    for (final (name, reason) in [
      ('engine/dynamic_form.pdf', 'an old kind of form'),
      ('broken.pdf', 'could not be opened'),
    ]) {
      await add(app, fixture(name));
      expect(find.textContaining(reason), findsOneWidget, reason: name);
      await app.press('OK');
      expect(tile(3), findsNothing);
    }
    // Nothing came of it, so there is nothing to undo.
    expect(app.controller.canUndo, isFalse);
  });

  testWidgets('tells what adding a signed or locked file means', (tester) async {
    final app = await arrange(tester, 'beta.pdf');
    await add(app, fixture('engine/signed.pdf'));
    expect(find.textContaining('will not count as signed'), findsOneWidget);
    await app.press('OK');
    await app.press('Select none');
    await add(app, fixture('locked.pdf'));
    await tester.enterText(find.byType(TextField), 'secret');
    await app.press('Open');
    expect(find.textContaining('locked.pdf has a password'), findsOneWidget);
    await app.press('OK');
    await app.press('Done');
    expect(app.controller.file.facts!.isEncrypted, isFalse);
  });

  testWidgets('a cancelled password adds nothing', (tester) async {
    final app = await arrange(tester, 'beta.pdf');
    await add(app, fixture('locked.pdf'));
    await app.press('Cancel');
    expect(find.byType(AlertDialog), findsNothing);
    expect(tile(3), findsNothing);
  });

  testWidgets('a file keeps its password', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/locked.pdf', password: 'secret'));
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    await select(app, [1]);
    await app.press('Move later');
    await app.press('New file');
    expect(find.textContaining('not be protected with a password'), findsOneWidget);
    await app.press('Cancel');
    await app.press('Done');
    final file = app.controller.file;
    expect((file.file.password, file.facts!.isEncrypted), ('secret', true));
  });

  for (final name in limitedFiles) {
    testWidgets('the pages of $name stay in it without its owner', (tester) async {
      final app = await arrange(tester, name);
      await select(app, [1]);
      await app.press('New file');
      expect(find.textContaining('its pages cannot go into another file'), findsOneWidget);
      expect(find.textContaining('Its owner has a password that lifts the limits.'), findsOneWidget);
      await app.press('Go back');
      expect(find.byType(AlertDialog), findsNothing);
      expect(editor.calls, isEmpty);
      await app.press('Move later');
      await app.press('Done');
      expect(editor.calls.single.keepDocument, isTrue);
      final facts = app.controller.file.facts!;
      expect((facts.limitsReaders, facts.allowsNewPassword), (true, false));
    });

    testWidgets('the pages of $name go into another file only for its owner', (tester) async {
      final app = await arrange(tester, 'beta.pdf');
      await add(app, fixture(name));
      await app.press('Go back');
      expect(find.byType(AlertDialog), findsNothing);
      expect(tile(3), findsNothing);
      expect(app.controller.canUndo, isFalse);
      await add(app, fixture(name));
      await app.typeAsOwner();
      expect(find.textContaining('has a password, but the new file will not be protected'), findsOneWidget);
      await app.press('OK');
      await app.press('Done');
      expect(app.controller.file.facts!.pageCount, 4);
    });
  }

  testWidgets('the owner may copy them, and what was moved before stays', (tester) async {
    final app = await arrange(tester, 'engine/limited.pdf');
    await select(app, [1]);
    await app.press('Move later');
    await app.press('New file');
    await app.typeAsOwner();
    expect(find.textContaining('The new file will have no password and no limits.'), findsOneWidget);
    await app.press('Save');
    expect(app.files.saved!.password, isNull);
    final facts = (await tester.runAsync(() => editor.inspect(app.files.saved!)))!;
    expect((facts.pageCount, facts.isEncrypted), (1, false));
    await app.press('Done');
    expect(editor.lastOrder, '0:1 0:0');
    final file = app.controller.file;
    expect((file.facts!.limitsReaders, file.facts!.allowsCopying), (true, true));
  });

  testWidgets('answers on deleted pages stay in a limited file, and its limits too', (tester) async {
    editor.fields = [
      const PdfField(
        id: '0:gone',
        name: 'gone',
        kind: PdfFieldKind.text,
        page: 0,
        rect: Rect.zero,
        value: 'secret',
      ),
    ];
    final app = await arrange(tester, 'limits/no_comments.pdf');
    await select(app, [1]);
    await app.press('Delete');
    await app.press('Done');
    expect(find.text('Deleted pages had answers'), findsOneWidget);
    expect(find.text('Leave answers out'), findsNothing);
    await app.press('Keep the form');
    final facts = app.controller.file.facts!;
    expect((facts.pageCount, facts.limitsReaders), (1, true));
  });

  testWidgets('the result is made from a file that still has pages in it', (tester) async {
    final app = await arrange(tester, 'form.pdf');
    await add(app, fixture('beta.pdf'));
    await app.press('Select none');
    await select(app, [1, 2, 3], 'form');
    await app.press('Delete');
    await app.press('Done');
    final call = editor.calls.single;
    expect((call.sources.single.name, call.keepDocument), ('beta.pdf', true));
    expect(app.controller.file.document.pages, hasLength(2));
    expect(app.controller.file.copy.name, 'form arranged.pdf');
  });

  testWidgets('bookmarks and the place go with their pages, and come back with undo', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    ReadingSession reading() => app.controller.file.reading;
    String shown() =>
        '${reading().page}: ${[for (final mark in reading().bookmarks) '${mark.page} ${mark.name}']}';
    await reading().setBookmark(const Bookmark(1, 'Start'));
    await reading().setBookmark(const Bookmark(3, 'End'));
    app.controller.reader!.pages.goToPage(3);
    await app.settle();
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    await select(app, [1]);
    await app.press('Delete');
    await app.press('Done');
    expect(shown(), '2: [2 End]');
    app.controller.undo();
    await app.settle();
    expect(shown(), endsWith('[1 Start, 3 End]'));
    app.controller.redo();
    await app.settle();
    expect(shown(), endsWith('[2 End]'));
    app.controller.reader!.pages.goToPage(2);
    await app.settle();
    // The saved copy has them too.
    final copy = app.controller.file.copy;
    await app.saveCopy();
    await app.tapButton('Back');
    await app.openFile(copy);
    expect(shown(), '2: [2 End]');
    expect(tester.takeException(), isNull);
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
    final app = await arrange(tester, 'form.pdf');
    await select(app, [2]);
    await app.press('Delete');
    await app.press('Done');
    expect(editor.calls.single.keepDocument, isTrue);
    app.controller.undo();
    await app.settle();

    editor.fields = [...?editor.fields, field('gone', 1, 'secret')];
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    await select(app, [2]);
    await app.press('Delete');
    await app.press('Done');
    expect(find.text('Deleted pages had answers'), findsOneWidget);
    await app.press('Cancel');
    expect(editor.calls, hasLength(1));
    expect(app.controller.tool, arrangeTool);
    await app.press('Done');
    await app.press('Leave answers out');
    expect(editor.calls.last.keepDocument, isFalse);
    expect(app.controller.tool, isNull);
  });

  for (final (name, size, isComputer) in [
    ('small phone', smallPhone, false),
    ('low phone', const Size(700, 360), false),
    ('small tablet', const Size(720, 1000), false),
    ('computer', computer, true),
  ]) {
    testWidgets(
      'fits a $name at double text size',
      variant: isComputer ? onComputer : const DefaultTestVariant(),
      (tester) async {
        final app = await arrange(tester, 'form.pdf', size: size, text: 2);
        await add(app, fixture('beta.pdf'));
        expect(tester.takeException(), isNull);
        await app.press('Turn right');
        await app.press('New file');
        expect(find.text('New file with 2 pages'), findsOneWidget);
        expect(tester.takeException(), isNull);
        await app.press('Cancel');
        await app.press('Select none');
        expect(tester.takeException(), isNull);
      },
    );
  }

  for (final (name, size, isComputer) in [
    ('phone', phone, false),
    ('tablet', tablet, false),
    ('computer', computer, true),
  ]) {
    testWidgets(
      'meets the guidelines for touch size, labels and contrast on a $name',
      variant: isComputer ? onComputer : const DefaultTestVariant(),
      (tester) async {
        final semantics = tester.ensureSemantics();
        final app = await arrange(tester, 'form.pdf', size: size);
        for (var i = 0; i < 2; i++) {
          await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
          await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
          await app.tap(tile(1));
        }
        semantics.dispose();
      },
    );
  }
}

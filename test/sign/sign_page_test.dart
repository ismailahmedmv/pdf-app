import 'dart:async';
import 'dart:io';

import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdf_app/sign/signature_page.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdfrx/pdfrx.dart';

import 'fakes.dart';

const phone = Size(390, 844);
const desktop = Size(1280, 800);

void main() {
  late FakeFiles files;
  late Directory folder;

  setUpAll(() async {
    TestWidgetsFlutterBinding.ensureInitialized().defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (_) async => Directory.systemTemp.path,
    );
    await pdfrxFlutterInitialize();
  });
  setUp(() {
    files = FakeFiles();
    fileService = files;
    folder = Directory.systemTemp.createTempSync('sign_page');
    signatureStore = SignatureStore(folder: () async => folder);
  });
  tearDown(() => folder.deleteSync(recursive: true));

  /// Lets work outside the test's own clock finish, such as PDFium's.
  Future<void> settle(WidgetTester tester) async {
    for (var i = 0; i < 8; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 40)));
      await tester.pump(const Duration(milliseconds: 120));
    }
  }

  Future<void> open(
    WidgetTester tester,
    FakeEditor editor, {
    String fixture = 'form.pdf',
    Size size = phone,
    double textScale = 1,
    Widget? onTop,
  }) async {
    tester.view
      ..physicalSize = size
      ..devicePixelRatio = 1;
    tester.platformDispatcher.textScaleFactorTestValue = textScale;
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearAllTestValues);
    pdfEditor = editor;
    final bytes = File('test/fixtures/$fixture').readAsBytesSync();
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(Brightness.light),
        home: Scaffold(
          body: Builder(
            builder: (context) => TextButton(
              onPressed: () => Navigator.push(
                context,
                MaterialPageRoute<void>(
                  builder: (_) => SignPage(
                    file: PdfFile(name: fixture, bytes: bytes),
                  ),
                ),
              ),
              child: const Text('open it'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('open it'));
    if (onTop != null) {
      final navigator = tester.state<NavigatorState>(find.byType(Navigator));
      unawaited(navigator.push(MaterialPageRoute<void>(builder: (_) => Scaffold(body: onTop))));
    }
    await settle(tester);
  }

  /// Where a point of the first page is on screen.
  Offset onPage(WidgetTester tester, Offset point) {
    final overlay = find.byType(PageOverlay).first;
    return tester.getTopLeft(overlay) + point * tester.widget<PageOverlay>(overlay).scale;
  }

  Future<void> tapPage(WidgetTester tester, Offset point) async {
    await tester.tapAt(onPage(tester, point));
    await settle(tester);
  }

  Future<void> tapTool(WidgetTester tester, String tooltip) async {
    await tester.tap(find.byTooltip(tooltip));
    await settle(tester);
  }

  Future<void> save(WidgetTester tester) async {
    await tester.tap(find.text('Save'));
    await settle(tester);
    await tester.tap(find.text('Save a copy'));
    await settle(tester);
  }

  testWidgets('fills in real fields and saves them', (tester) async {
    final editor = FakeEditor(fields: formFields);
    await open(tester, editor);

    await tapPage(tester, const Offset(150, 148));
    expect(find.text('1 of 6'), findsOneWidget);
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    await settle(tester);

    await tester.tap(find.byTooltip('Next field'));
    await settle(tester);
    expect(find.text('2 of 6'), findsOneWidget);
    await tapPage(tester, const Offset(82, 192));
    await tapPage(tester, const Offset(80, 248));
    await tapPage(tester, const Offset(150, 291));
    await tester.tap(find.text('Addu').last);
    await settle(tester);

    await save(tester);
    expect(files.saved!.name, 'form signed.pdf');
    expect(find.text('Saved form signed.pdf.'), findsOneWidget);
    expect(
      [for (final v in editor.values) '${v.fieldId}=${v.text ?? v.isChecked}'],
      ['name=Aishath', 'island=Addu', 'no=false', 'ok=true', 'yes=true'],
    );
    expect(editor.stamps, isEmpty);
    await tester.pump(const Duration(seconds: 5));
  });

  testWidgets('a field takes no more than its longest length, and undo reaches it', (tester) async {
    await open(tester, FakeEditor(fields: formFields), size: desktop);
    await tapPage(tester, const Offset(150, 148));
    await tester.enterText(find.byType(EditableText).first, 'x' * 30);
    await settle(tester);
    EditableText box() => tester.widget(find.byType(EditableText).first);
    expect(box().controller.text.length, 20);
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await settle(tester);
    expect(box().controller.text, '');
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await settle(tester);
    expect(find.text('2 of 6'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await settle(tester);
    expect(find.byTooltip('Undo'), findsOneWidget);
    expect(tester.widget<IconButton>(find.widgetWithIcon(IconButton, Icons.undo)).onPressed, isNotNull);
  });

  testWidgets('placed text is saved exactly where it is shown', (tester) async {
    final editor = FakeEditor();
    await open(tester, editor, fixture: 'beta.pdf');
    await tapTool(tester, 'Add text');
    expect(find.text('Tap the page where the text goes'), findsOneWidget);
    await tapPage(tester, const Offset(100, 200));
    await tester.enterText(find.byType(EditableText), 'Hello');
    await settle(tester);
    await tester.tap(find.byTooltip('Finish typing'));
    await settle(tester);
    // Another tap on the selected text goes back to typing.
    final shown = tester.getRect(find.byKey(const ValueKey('item 1')));
    await tester.tapAt(shown.center);
    await settle(tester);
    expect(find.byType(EditableText), findsOneWidget);
    await save(tester);

    final stamp = editor.stamps.single;
    final overlay = find.byType(PageOverlay).first;
    final scale = tester.widget<PageOverlay>(overlay).scale;
    final now = tester.getRect(find.byKey(const ValueKey('item 1')));
    final shownInPoints = (now.topLeft - tester.getTopLeft(overlay)) / scale & now.size / scale;
    expect(stamp.rect.left, closeTo(shownInPoints.left, 0.01));
    expect(stamp.rect.top, closeTo(shownInPoints.top, 0.01));
    expect(stamp.rect.width, closeTo(shownInPoints.width, 0.01));
    expect(stamp.rect.left, closeTo(98, 1));
    expect(stamp.rect.center.dy, closeTo(200, 1));
    await tester.pump(const Duration(seconds: 5));
  });

  testWidgets('text does not shift when typing ends', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: desktop);
    await tester.tap(find.text('Text'));
    await settle(tester);
    await tapPage(tester, const Offset(100, 200));
    await tester.enterText(find.byType(EditableText), 'Hello\nthere');
    await settle(tester);
    final typed = tester.getRect(find.byType(EditableText));
    final box = tester.getRect(find.byType(TextBox));
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await settle(tester);
    final shown = tester.getRect(find.byKey(const ValueKey('item 1')));
    expect((box.topLeft - shown.topLeft).distance, lessThan(0.01));
    expect(box.height, closeTo(shown.height, 0.5));
    final padding = 2 * tester.widget<PageOverlay>(find.byType(PageOverlay).first).scale;
    expect((typed.topLeft - shown.topLeft - Offset(padding, padding)).distance, lessThan(0.01));
  }, variant: const TargetPlatformVariant({TargetPlatform.android, TargetPlatform.windows}));

  testWidgets('items move, resize, follow the page when it scrolls, and delete', (tester) async {
    final editor = FakeEditor();
    await open(tester, editor, fixture: 'beta.pdf', size: desktop);
    await tester.tap(find.text('Tick'));
    await settle(tester);
    await tapPage(tester, const Offset(300, 200));
    await tester.tap(find.text('Done'));
    await settle(tester);
    await tapPage(tester, const Offset(300, 200));
    expect(find.byKey(const Key('move')), findsOneWidget);

    final item = find.byKey(const ValueKey('item 1'));
    final before = tester.getRect(item);
    await tester.drag(find.byKey(const Key('move')), const Offset(60, 30));
    await settle(tester);
    expect((tester.getRect(item).topLeft - before.topLeft - const Offset(60, 30)).distance, lessThan(1));
    await tester.drag(find.byKey(const Key('resize')), const Offset(40, 40));
    await settle(tester);
    expect(tester.getRect(item).width, closeTo(before.width + 40, 1));

    final inPage = tester.getTopLeft(item) - tester.getTopLeft(find.byType(PageOverlay).first);
    final pageTop = tester.getTopLeft(find.byType(PageOverlay).first).dy;
    final mouse = TestPointer(1, PointerDeviceKind.mouse)..hover(tester.getCenter(item));
    await tester.sendEventToBinding(mouse.scroll(const Offset(0, 300)));
    await settle(tester);
    expect(tester.getTopLeft(find.byType(PageOverlay).first).dy, lessThan(pageTop - 20));
    final inPageAfter = tester.getTopLeft(item) - tester.getTopLeft(find.byType(PageOverlay).first);
    expect((inPageAfter - inPage).distance, lessThan(0.5));

    await tester.sendKeyEvent(LogicalKeyboardKey.delete);
    await settle(tester);
    expect(item, findsNothing);
    await tester.tap(find.byTooltip('Undo'));
    await settle(tester);
    expect(item, findsOneWidget);
  });

  testWidgets('a finger dragged across a field scrolls the page', (tester) async {
    await open(tester, FakeEditor(fields: formFields), size: const Size(700, 700));
    final before = onPage(tester, Offset.zero).dy;
    await tester.dragFrom(onPage(tester, const Offset(150, 360)), const Offset(0, -150));
    await settle(tester);
    expect(onPage(tester, Offset.zero).dy, lessThan(before - 60));
  });

  testWidgets('draws, remembers, places and deletes a signature', (tester) async {
    final editor = FakeEditor();
    await open(tester, editor, fixture: 'beta.pdf');
    await tapTool(tester, 'Add a signature');
    expect(find.text('This is a picture of a signature, not a certificate signature.'), findsOneWidget);
    final use = find.widgetWithText(FilledButton, 'Use this signature');
    expect(tester.widget<FilledButton>(use).onPressed, isNull);

    final pad = tester.getRect(find.byType(SignaturePad));
    await tester.dragFrom(pad.center, const Offset(80, 30));
    await tester.dragFrom(pad.center, const Offset(-60, 50));
    await tester.pump();
    await tester.tap(find.byTooltip('Undo stroke'));
    await tester.pump();
    await tester.tap(find.text('Remember on this device'));
    await tester.pump();
    await tester.tap(use);
    await settle(tester);
    expect(File('${folder.path}/signature.json').existsSync(), isTrue);

    await tapPage(tester, const Offset(300, 400));
    await save(tester);
    expect(editor.stamps.single.rect.center.dx, closeTo(300, 1));
    expect(editor.stamps.single.rect.center.dy, closeTo(400, 1));
    await tester.pump(const Duration(seconds: 5));
    await settle(tester);

    await tapTool(tester, 'Add a signature');
    expect(find.text('Remembered on this device'), findsOneWidget);
    await tester.tap(find.text('Delete from this device'));
    await settle(tester);
    expect(File('${folder.path}/signature.json').existsSync(), isFalse);
    expect(find.text('Used just now'), findsOneWidget);
    await tester.pump(const Duration(seconds: 5));
  });

  testWidgets('nothing is stored unless asked', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await tapTool(tester, 'Add a signature');
    await tester.tap(find.text('Type'));
    await tester.pump();
    await tester.enterText(find.byType(TextField), 'Ali');
    await tester.pump();
    final use = find.widgetWithText(FilledButton, 'Use this signature');
    await tester.tap(use);
    await settle(tester);
    expect(folder.listSync(), isEmpty);
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
  });

  testWidgets('a typed signature can be used while the keyboard is open', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: const Size(375, 667));
    await tapTool(tester, 'Add a signature');
    tester.view.viewInsets = const FakeViewPadding(bottom: 260);
    await tester.tap(find.text('Type'));
    await settle(tester);
    await tester.enterText(find.byType(TextField), 'Ali');
    await settle(tester);
    await tester.tap(find.text('Use this signature').hitTestable());
    tester.view.viewInsets = FakeViewPadding.zero;
    await settle(tester);
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
  });

  testWidgets('leaving asks first when there are changes', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await tapTool(tester, 'Add ticks');
    await tapPage(tester, const Offset(100, 100));
    await tester.pageBack();
    await settle(tester);
    expect(find.text('Leave without saving?'), findsOneWidget);
    await tester.tap(find.text('Keep editing'));
    await settle(tester);
    expect(find.byType(SignPage), findsOneWidget);
    await tester.pageBack();
    await settle(tester);
    await tester.tap(find.text('Leave'));
    await settle(tester);
    expect(find.byType(SignPage), findsNothing);
  });

  testWidgets('leaving with nothing changed does not ask', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await tester.pageBack();
    await settle(tester);
    expect(find.byType(SignPage), findsNothing);
  });

  testWidgets('a failed or cancelled save keeps the work', (tester) async {
    final editor = FakeEditor()..fails = true;
    await open(tester, editor, fixture: 'beta.pdf');
    await tapTool(tester, 'Add ticks');
    await tapPage(tester, const Offset(100, 100));
    await save(tester);
    expect(find.text('That does not fit.'), findsOneWidget);
    await tester.pump(const Duration(seconds: 5));
    await settle(tester);
    editor.fails = false;
    files.cancels = true;
    await save(tester);
    expect(find.byType(SnackBar), findsNothing);
    await tester.pageBack();
    await settle(tester);
    expect(find.text('Leave without saving?'), findsOneWidget);
  });

  testWidgets('saving stays in sight in a small window', (tester) async {
    for (final (size, textScale) in [(const Size(800, 600), 1.0), (const Size(844, 390), 2.0)]) {
      files.saved = null;
      await open(
        tester,
        FakeEditor(fields: formFields),
        size: size,
        textScale: textScale,
      );
      expect(find.text('Share').hitTestable(), findsOneWidget);
      await tester.tap(find.text('Save a copy').hitTestable());
      await settle(tester);
      expect(files.saved, isNotNull);
      expect(tester.takeException(), isNull);
      await tester.pump(const Duration(seconds: 5));
      await tester.pumpWidget(const SizedBox());
    }
  });

  testWidgets('goes to the field that is in the way of a save', (tester) async {
    final editor = FakeEditor(fields: formFields)
      ..fails = true
      ..failingField = 'name';
    await open(tester, editor);
    await tapTool(tester, 'Add ticks');
    await tapPage(tester, const Offset(100, 500));
    await save(tester);
    expect(find.text('That does not fit.'), findsOneWidget);
    expect(find.text('1 of 6'), findsOneWidget);
  });

  testWidgets('offers to put text on the page that fields cannot show', (tester) async {
    final editor = FakeEditor(fields: formFields);
    await open(tester, editor);
    for (final (at, text) in [(const Offset(150, 148), 'ދިވެހި'), (const Offset(150, 360), 'عربي')]) {
      await tapPage(tester, at);
      final field = find.descendant(
        of: find.byKey(ValueKey('field ${text == 'عربي' ? 'notes' : 'name'}')),
        matching: find.byType(EditableText),
      );
      await tester.enterText(field, text);
      await settle(tester);
    }
    await save(tester);
    expect(find.text('Put the text on the page?'), findsOneWidget);
    await tester.tap(find.text('Go back'));
    await settle(tester);
    expect(find.text('1 of 6'), findsOneWidget);
    expect(files.saved, isNull);
    expect(find.text('ދިވެހި'), findsOneWidget);

    await save(tester);
    await tester.tap(find.text('Put it on the page'));
    await settle(tester);
    expect(find.text('Saved form signed.pdf.'), findsOneWidget);
    expect(editor.values, isEmpty);
    expect(editor.stamps, hasLength(2));
    for (final (index, id) in ['name', 'notes'].indexed) {
      final box = formFields.firstWhere((field) => field.id == id).rect;
      expect(box.expandToInclude(editor.stamps[index].rect), box);
    }
    expect(find.bySemanticsLabel('Text: ދިވެހި'), findsOneWidget);
    await tester.tap(find.byTooltip('Undo'));
    await settle(tester);
    expect(find.text('ދިވެހި'), findsOneWidget);
    expect(find.text('عربي'), findsOneWidget);
    expect(find.bySemanticsLabel('Text: ދިވެހި'), findsNothing);
    await tester.pump(const Duration(seconds: 5));
  });

  testWidgets('shows a text that is too long for its field before saving it', (tester) async {
    const small = PdfField(
      id: 'small',
      name: 'small',
      kind: PdfFieldKind.text,
      page: 0,
      rect: Rect.fromLTWH(72, 700, 40, 14),
    );
    await open(tester, FakeEditor(fields: const [small]), size: const Size(320, 640), textScale: 2);
    await tapPage(tester, const Offset(90, 707));
    await tester.enterText(find.byType(EditableText), 'ދިވެހިރާއްޖެ' * 2);
    await settle(tester);
    await save(tester);
    expect(tester.takeException(), isNull);
    await tester.ensureVisible(find.text('Put it on the page'));
    await tester.tap(find.text('Put it on the page').hitTestable());
    await settle(tester);
    expect(find.textContaining('too long for its field'), findsOneWidget);
    expect(files.saved, isNull);
    expect(find.byKey(const Key('move')), findsOneWidget);
    await tester.pump(const Duration(seconds: 5));
    await settle(tester);
    await save(tester);
    expect(files.saved, isNotNull);
    await tester.pump(const Duration(seconds: 5));
  });

  testWidgets('takes no typing while the copy is made', (tester) async {
    final editor = FakeEditor(fields: formFields)..waits = Completer();
    await open(tester, editor);
    await tapPage(tester, const Offset(150, 148));
    await tester.enterText(find.byType(EditableText).first, 'Ali');
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyS);
    await tester.pump();
    await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await tester.pump();
    expect(find.text('1 of 6'), findsNothing);
    expect(tester.testTextInput.hasAnyClients, isFalse);
    editor.waits!.complete();
    await settle(tester);
    expect(editor.values.single.text, 'Ali');
    await tester.pageBack();
    await settle(tester);
    expect(find.byType(SignPage), findsNothing);
  });

  testWidgets('a damaged file closes only its own screen', (tester) async {
    await open(tester, FakeEditor(), fixture: 'broken.pdf', onTop: const Text('Another screen'));
    expect(find.text('Another screen'), findsOneWidget);
    tester.state<NavigatorState>(find.byType(Navigator)).pop();
    await settle(tester);
    expect(find.byType(SignPage, skipOffstage: false), findsNothing);
  });

  testWidgets('shares a copy', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: desktop);
    await tester.tap(find.text('Share'));
    await settle(tester);
    expect(files.shared!.name, 'beta signed.pdf');
  });

  testWidgets('says so and goes back when filling in is not allowed', (tester) async {
    await open(tester, FakeEditor(allowsFilling: false));
    expect(find.text('This is not allowed'), findsOneWidget);
    await tester.tap(find.text('Go back'));
    await settle(tester);
    expect(find.byType(SignPage), findsNothing);
  });

  testWidgets('warns once about certificate signatures', (tester) async {
    await open(tester, FakeEditor(certificateSignatures: 1));
    expect(find.text('This file is already signed'), findsOneWidget);
    await tester.tap(find.text('Continue'));
    await settle(tester);
    expect(find.byType(PageOverlay), findsWidgets);
  });

  testWidgets('hands the password on to the editor', (tester) async {
    final editor = FakeEditor();
    await open(tester, editor, fixture: 'locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await tester.tap(find.text('Open'));
    await settle(tester);
    await tapTool(tester, 'Add ticks');
    await tapPage(tester, const Offset(100, 100));
    await save(tester);
    expect(editor.filledFile!.password, 'secret');
    expect(files.saved!.password, 'secret');
    await tester.pump(const Duration(seconds: 5));
  });

  testWidgets('the field being typed in stays above the keyboard', (tester) async {
    const low = PdfField(
      id: 'low',
      name: 'low',
      kind: PdfFieldKind.text,
      page: 0,
      rect: Rect.fromLTWH(72, 700, 200, 20),
    );
    await open(tester, FakeEditor(fields: const [low]));
    await tapPage(tester, const Offset(100, 710));
    tester.view.viewInsets = const FakeViewPadding(bottom: 336);
    for (var i = 0; i < 4; i++) {
      await settle(tester);
    }
    final field = tester.getRect(find.byKey(const ValueKey('field low')));
    final bar = tester.getRect(find.byTooltip('Next field'));
    expect(field.bottom, lessThanOrEqualTo(bar.top));
    expect(bar.bottom, lessThanOrEqualTo(844 - 336));
    expect(field.top, greaterThan(56));
  });

  for (final scale in [1.0, 2.0]) {
    testWidgets('fits a 320 wide screen at text size $scale', (tester) async {
      await open(
        tester,
        FakeEditor(fields: formFields),
        size: const Size(320, 640),
        textScale: scale,
      );
      expect(tester.takeException(), isNull);
      await tapPage(tester, const Offset(150, 148));
      expect(tester.takeException(), isNull);
      for (final tool in ['Add text', 'Add ticks', 'Add the date']) {
        await tapTool(tester, tool);
        expect(tester.takeException(), isNull);
        await tapPage(tester, const Offset(300, 500));
        expect(tester.takeException(), isNull);
      }
      await tapTool(tester, 'Add a signature');
      for (final way in ['Type', 'Picture', 'Draw']) {
        await tester.ensureVisible(find.text(way));
        await tester.pump();
        await tester.tap(find.text(way));
        await settle(tester);
        expect(tester.takeException(), isNull);
      }
    });
  }

  testWidgets('controls have labels and are large enough to touch', (tester) async {
    final semantics = tester.ensureSemantics();
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await tapTool(tester, 'Add ticks');
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    semantics.dispose();
  });
}

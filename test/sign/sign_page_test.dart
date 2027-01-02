import 'dart:async';
import 'dart:io';

import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_page.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/quick_bar.dart';

import '../app_tester.dart';
import '../arrange/picture_page_test.dart' show hugePng;
import 'fakes.dart';

void main() {
  final realEditor = pdfEditor;
  late AppTester app;
  late Directory folder;

  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('sign_page');
    signatureStore = SignatureStore(folder: () async => folder);
  });
  tearDown(() {
    pdfEditor = realEditor;
    folder.deleteSync(recursive: true);
  });

  Future<void> open(
    WidgetTester tester,
    PdfEditor editor, {
    String fixture = 'form.pdf',
    Size size = phone,
    double text = 1,
    QuickTool? start,
  }) async {
    pdfEditor = editor;
    app = await AppTester.start(tester, size: size, text: text);
    await app.open(fixture, tool: signTool, start: start);
  }

  /// Where a point of the first page is on screen.
  Offset onPage(WidgetTester tester, Offset point) {
    final overlay = find.byType(PageOverlay).first;
    return tester.getTopLeft(overlay) + point * tester.widget<PageOverlay>(overlay).scale;
  }

  Future<void> tapPage(WidgetTester tester, Offset point) async {
    await tester.tapAt(onPage(tester, point));
    await app.settle();
  }

  Future<void> done() async {
    await app.tapText('Done');
    await waitForReader(app);
  }

  Finder fieldBox(String id) =>
      find.descendant(of: find.byKey(ValueKey('field $id')), matching: find.byType(EditableText));
  final use = find.widgetWithText(FilledButton, 'Add to the page');

  testWidgets('fills in real fields', (tester) async {
    final editor = FakeEditor(fields: formFields);
    await open(tester, editor);
    expect(find.text('Fill in and sign'), findsOneWidget);
    expect(find.textContaining('1 of 6'), findsNothing);

    await tapPage(tester, const Offset(150, 148));
    expect(find.textContaining('1 of 6'), findsOneWidget);
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    await app.settle();

    await app.tapButton('Next field');
    expect(find.textContaining('2 of 6'), findsOneWidget);
    await tapPage(tester, const Offset(82, 192));
    await tapPage(tester, const Offset(80, 248));
    await tapPage(tester, const Offset(150, 291));
    await app.tap(find.text('Addu').last);

    await done();
    expect(find.byType(SignPage), findsNothing);
    expect(
      [for (final v in editor.values) '${v.fieldId}=${v.text ?? v.isChecked}'],
      ['name=Aishath', 'island=Addu', 'no=false', 'ok=true', 'yes=true'],
    );
    expect(editor.stamps, isEmpty);
    await app.saveForm();
    expect(app.files.done, ['save form filled in.pdf']);
  });

  testWidgets('puts the work into the file with the real engine', (tester) async {
    await open(tester, realEditor, start: QuickTool.fill);
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    await app.settle();
    await app.tapButton('Hide the keyboard');
    await app.tapButton('Add ticks');
    await tapPage(tester, const Offset(300, 400));
    await done();
    final file = app.controller.file;
    expect(file.isChanged, isTrue);
    final fields = await tester.runAsync(() => realEditor.readFields(file.file));
    expect(fields!.first.value, 'Aishath');

    // The work is one step to undo in the file.
    app.controller.undo();
    await app.settle();
    expect(file.isChanged, isFalse);
  });

  testWidgets('a field takes no more than its longest length, and undo reaches it', variant: onComputer, (
    tester,
  ) async {
    await open(tester, FakeEditor(fields: formFields), size: computer);
    await tapPage(tester, const Offset(150, 148));
    await tester.enterText(find.byType(EditableText).first, 'x' * 30);
    await app.settle();
    EditableText box() => tester.widget(fieldBox('name'));
    expect(box().controller.text.length, 20);
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await app.settle();
    expect(box().controller.text, '');
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await app.settle();
    expect(find.textContaining('2 of 6'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await app.settle();
    expect(app.controller.canUndo, isTrue);
  });

  testWidgets('placed text is saved exactly where it is shown', (tester) async {
    final editor = FakeEditor();
    await open(tester, editor, fixture: 'beta.pdf');
    await app.tapButton('Add text');
    expect(find.text('Tap the page where the text goes'), findsOneWidget);
    await tapPage(tester, const Offset(100, 200));
    await tester.enterText(find.byType(EditableText), 'Hello');
    await app.settle();
    await app.tapButton('Finish typing');
    final overlay = find.byType(PageOverlay).first;
    final scale = tester.widget<PageOverlay>(overlay).scale;
    final shown = tester.getRect(find.byKey(const ValueKey('item 1')));
    final inPoints = (shown.topLeft - tester.getTopLeft(overlay)) / scale & shown.size / scale;
    // Another tap on the selected text goes back to typing.
    await tester.tapAt(shown.center);
    await app.settle();
    expect(find.byType(EditableText), findsOneWidget);
    await done();

    final stamp = editor.stamps.single;
    expect(stamp.rect.left, closeTo(inPoints.left, 0.01));
    expect(stamp.rect.top, closeTo(inPoints.top, 0.01));
    expect(stamp.rect.width, closeTo(inPoints.width, 0.01));
    expect(stamp.rect.left, closeTo(98, 1));
    expect(stamp.rect.center.dy, closeTo(200, 1));
  });

  testWidgets('text does not shift when typing ends', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: computer, start: QuickTool.text);
    await tapPage(tester, const Offset(100, 200));
    await tester.enterText(find.byType(EditableText), 'Hello\nthere');
    await app.settle();
    final typed = tester.getRect(find.byType(EditableText));
    final box = tester.getRect(find.byType(TextBox));
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await app.settle();
    final shown = tester.getRect(find.byKey(const ValueKey('item 1')));
    expect((box.topLeft - shown.topLeft).distance, lessThan(0.01));
    expect(box.height, closeTo(shown.height, 0.5));
    final padding = 2 * tester.widget<PageOverlay>(find.byType(PageOverlay).first).scale;
    expect((typed.topLeft - shown.topLeft - Offset(padding, padding)).distance, lessThan(0.01));
  }, variant: const TargetPlatformVariant({TargetPlatform.android, TargetPlatform.windows}));

  testWidgets('items move, resize, follow the page when it scrolls, and delete', variant: onComputer, (
    tester,
  ) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: computer);
    await app.tapText('Tick');
    await tapPage(tester, const Offset(300, 200));
    await app.tapButton('Stop adding');
    await tapPage(tester, const Offset(300, 200));
    expect(find.byKey(const Key('move')), findsOneWidget);

    final item = find.byKey(const ValueKey('item 1'));
    final before = tester.getRect(item);
    await tester.drag(find.byKey(const Key('move')), const Offset(60, 30));
    await app.settle();
    expect((tester.getRect(item).topLeft - before.topLeft - const Offset(60, 30)).distance, lessThan(1));
    await tester.drag(find.byKey(const Key('resize')), const Offset(40, 40));
    await app.settle();
    expect(tester.getRect(item).width, closeTo(before.width + 40, 1));

    final inPage = tester.getTopLeft(item) - tester.getTopLeft(find.byType(PageOverlay).first);
    final pageTop = tester.getTopLeft(find.byType(PageOverlay).first).dy;
    final mouse = TestPointer(1, PointerDeviceKind.mouse)..hover(tester.getCenter(item));
    await tester.sendEventToBinding(mouse.scroll(const Offset(0, 300)));
    await app.settle();
    expect(tester.getTopLeft(find.byType(PageOverlay).first).dy, lessThan(pageTop - 20));
    final inPageAfter = tester.getTopLeft(item) - tester.getTopLeft(find.byType(PageOverlay).first);
    expect((inPageAfter - inPage).distance, lessThan(0.5));

    final left = tester.getTopLeft(item).dx;
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    await app.settle(2);
    expect(tester.getTopLeft(item).dx, greaterThan(left));
    await tester.sendKeyEvent(LogicalKeyboardKey.delete);
    await app.settle();
    expect(item, findsNothing);
    await app.tapButton('Undo');
    expect(item, findsOneWidget);
  });

  testWidgets('a finger on the middle of a small tick moves it', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: smallPhone);
    await app.tapText('Tick');
    await tapPage(tester, const Offset(300, 200));
    await app.tapButton('Stop adding');
    await tapPage(tester, const Offset(300, 200));
    final item = find.byKey(const ValueKey('item 1'));
    final before = tester.getRect(item);
    expect(before.width, lessThan(20));
    await tester.dragFrom(before.center, const Offset(40, 50));
    await app.settle();
    final after = tester.getRect(item);
    expect((after.center - before.center - const Offset(40, 50)).distance, lessThan(1));
    expect(after.width, closeTo(before.width, 0.1));
  });

  testWidgets('a finger dragged across a field scrolls the page', (tester) async {
    await open(tester, FakeEditor(fields: formFields), size: const Size(700, 700));
    final before = onPage(tester, Offset.zero).dy;
    await tester.dragFrom(onPage(tester, const Offset(150, 360)), const Offset(0, -150));
    await app.settle();
    expect(onPage(tester, Offset.zero).dy, lessThan(before - 60));
  });

  testWidgets('draws, remembers, places, changes and deletes a signature', (tester) async {
    final editor = FakeEditor();
    await open(tester, editor, fixture: 'beta.pdf');
    await app.tapButton('Add a signature');
    expect(
      find.text('This adds a picture of your signature. It is not a certificate signature.'),
      findsOneWidget,
    );
    expect(tester.widget<FilledButton>(use).onPressed, isNull);

    final pad = tester.getRect(find.byType(SignaturePad));
    await tester.dragFrom(pad.center, const Offset(80, 30));
    await tester.dragFrom(pad.center, const Offset(-60, 50));
    await tester.pump();
    await tester.tap(find.byTooltip('Undo stroke'));
    await tester.pump();
    await app.tapText('Remember on this device');
    await app.tap(use);
    await waitForSignature(app);
    expect(File('${folder.path}/signature.json').existsSync(), isTrue);

    await tapPage(tester, const Offset(300, 400));
    await app.tapButton('Change the signature');
    expect(find.text('Your signature'), findsOneWidget);
    await app.tapText('Or make a new one');
    // Back to the signature there is, and not off the screen.
    await tester.pageBack();
    await app.settle();
    await app.tapText('Or make a new one');
    await app.tapText('Type');
    await tester.enterText(find.byType(TextField), 'Ali');
    await app.settle();
    await app.tap(use);
    expect(find.byKey(const Key('move')), findsOneWidget);

    await app.tapButton('Add a signature');
    await app.tapText('Delete from this device');
    expect(File('${folder.path}/signature.json').existsSync(), isFalse);
    expect(find.text('Used just now. It is not kept.'), findsOneWidget);
    await tester.pageBack();
    await app.settle();

    await done();
    expect(editor.stamps.single.rect.center.dx, closeTo(300, 1));
    expect(editor.stamps.single.rect.center.dy, closeTo(400, 1));
    expect(app.controller.file.copy.name, 'beta signed.pdf');
  });

  testWidgets('signs after typing in a field', variant: onComputer, (tester) async {
    await open(tester, FakeEditor(fields: formFields), size: computer);
    await tapPage(tester, const Offset(150, 148));
    await tester.enterText(fieldBox('name'), 'Ali');
    await app.tapText('Sign');
    await app.tapText('Type');
    await tester.enterText(find.byType(TextField).last, 'Ali');
    await app.settle();
    await app.tap(use);
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
    await tapPage(tester, const Offset(300, 60));
    expect(find.byKey(const Key('move')), findsOneWidget);
  });

  testWidgets('nothing is stored unless asked', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await app.tapButton('Add a signature');
    await app.tapText('Type');
    await tester.enterText(find.byType(TextField), 'Ali');
    await app.settle();
    await app.tap(use);
    expect(folder.listSync(), isEmpty);
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
  });

  testWidgets('a second tap while a signature is stored does nothing', (tester) async {
    signatureStore = SlowSignatureStore(folder);
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await app.tapButton('Add a signature');
    await tester.dragFrom(tester.getCenter(find.byType(SignaturePad)), const Offset(80, 30));
    await tester.pump();
    await app.tapText('Remember on this device');
    await tester.tap(use);
    await tester.pump(const Duration(milliseconds: 100));
    await tester.tap(use, warnIfMissed: false);
    await waitForSignature(app);
    await app.settle();
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
    expect(app.workspace.tabs, hasLength(1));
  });

  testWidgets('a drawn signature is not lost by a slip', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: tablet);
    await app.tapButton('Add a signature');
    await tester.dragFrom(tester.getCenter(find.byType(SignaturePad)), const Offset(80, 30));
    await tester.pump();
    // Beside the window.
    await tester.tapAt(const Offset(20, 600));
    await app.settle();
    expect(tester.widget<FilledButton>(use).onPressed, isNotNull);
    await tester.binding.handlePopRoute();
    await app.settle();
    await app.tapText('Go back to it');
    expect(tester.widget<FilledButton>(use).onPressed, isNotNull);
    await tester.binding.handlePopRoute();
    await app.settle();
    await app.tapText('Throw away');
    expect(find.byType(SignaturePad), findsNothing);
  });

  testWidgets('a small mark beside the one in use can be tapped', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await app.tapButton('Add ticks');
    await tapPage(tester, const Offset(200, 300));
    await tapPage(tester, const Offset(200, 330));
    await app.tapButton('Stop adding');
    SignSession session() => app.controller.work! as SignSession;
    for (final mark in session().items) {
      await tapPage(tester, mark.rect.center);
      expect(session().selected?.id, mark.id);
    }
    expect(session().items, hasLength(2));
  });

  testWidgets('a typed signature can be used while the keyboard is open', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', size: const Size(375, 667));
    await app.tapButton('Add a signature');
    tester.view.viewInsets = const FakeViewPadding(bottom: 260);
    await app.tapText('Type');
    await tester.enterText(find.byType(TextField), 'Ali');
    await app.settle();
    await tester.tap(use.hitTestable());
    tester.view.viewInsets = FakeViewPadding.zero;
    await app.settle();
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
  });

  testWidgets('a picture that is too large for a signature is named', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await app.tapButton('Add a signature');
    await app.tapText('Picture');
    app.files.chosen = [PdfFile(name: 'huge.png', bytes: hugePng)];
    await app.tapText('Choose a picture');
    await app.until(() => find.byType(SnackBar).evaluate().isNotEmpty);
    expect(find.textContaining('huge.png is too large for the memory of this device'), findsWidgets);
    // Another one can be used.
    app.files.chosen = [AppTester.read('test/arrange/sideways.jpg')];
    await app.tapText('Choose a picture');
    await app.until(() => find.text('Choose another picture').evaluate().isNotEmpty);
    await tester.tap(use.hitTestable());
    await app.settle();
    expect(find.text('Tap the page where the signature goes'), findsOneWidget);
  });

  testWidgets('leaving asks only when there is something to lose', (tester) async {
    await open(tester, FakeEditor(), fixture: 'beta.pdf', start: QuickTool.text);
    // A text without words is nothing.
    await tapPage(tester, const Offset(100, 100));
    await app.tapButton('Close without keeping');
    expect(find.byType(SignPage), findsNothing);

    await app.tapText('Fill in');
    await app.tapButton('Add ticks');
    await tapPage(tester, const Offset(100, 100));
    await app.tapButton('Close without keeping');
    expect(find.text('Throw away your changes?'), findsOneWidget);
    await app.tapText('Keep working');
    expect(find.byType(SignPage), findsOneWidget);
  });

  testWidgets('a problem keeps the work', (tester) async {
    final editor = FakeEditor()..fails = true;
    await open(tester, editor, fixture: 'beta.pdf');
    await app.tapButton('Add ticks');
    await tapPage(tester, const Offset(100, 100));
    await app.tapText('Done');
    expect(find.text('The text does not fit in the field "Name".'), findsOneWidget);
    expect(find.byKey(const ValueKey('item 1')), findsOneWidget);
    editor.fails = false;
    await done();
    expect(find.byType(SignPage), findsNothing);
    expect(editor.stamps, hasLength(1));
  });

  testWidgets('works in a small window', variant: onComputer, (tester) async {
    for (final (size, text) in [(const Size(800, 600), 1.0), (const Size(844, 390), 2.0)]) {
      await open(
        tester,
        FakeEditor(fields: formFields),
        size: size,
        text: text,
        start: QuickTool.fill,
      );
      await tester.enterText(find.byType(EditableText).first, 'ދިވެހި');
      await app.settle();
      await app.tapText('Place it');
      await app.tap(find.byTooltip('Larger text'));
      await app.saveForm();
      expect(app.files.done, ['save form filled in.pdf']);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
    }
  });

  testWidgets('goes to the field that is in the way', (tester) async {
    final editor = FakeEditor(fields: formFields)
      ..fails = true
      ..failingField = 'name';
    await open(tester, editor);
    await app.tapButton('Add ticks');
    await tapPage(tester, const Offset(100, 500));
    await app.tapText('Done');
    expect(find.text('The text does not fit in the field "Name".'), findsOneWidget);
    expect(find.textContaining('1 of 6'), findsOneWidget);
  });

  testWidgets('offers to put text on the page that fields cannot show', (tester) async {
    final editor = FakeEditor(fields: formFields);
    await open(tester, editor);
    for (final (at, id, text) in [
      (const Offset(150, 148), 'name', 'ދިވެހި'),
      (const Offset(150, 360), 'notes', 'عربي'),
    ]) {
      await tapPage(tester, at);
      await tester.enterText(fieldBox(id), text);
      await app.settle();
    }
    expect(find.text('Arabic goes on top of this field'), findsOneWidget);
    await app.tapText('Done');
    expect(find.text('Put the text on the page?'), findsOneWidget);
    await app.tapText('Go back');
    // The first of them is chosen, and says what can be done.
    expect(find.textContaining('1 of 6'), findsOneWidget);
    expect(find.text('Dhivehi goes on top of this field'), findsOneWidget);
    expect(app.controller.file.isChanged, isFalse);

    await app.tapText('Done');
    await app.tapText('Put it on the page');
    await waitForReader(app);
    expect(find.byType(SignPage), findsNothing);
    expect(app.controller.file.copy.name, 'form filled in.pdf');
    expect(editor.values, isEmpty);
    expect(editor.stamps, hasLength(2));
    for (final (index, id) in ['name', 'notes'].indexed) {
      final box = formFields.firstWhere((field) => field.id == id).rect;
      expect(box.expandToInclude(editor.stamps[index].rect), box);
    }
  });

  testWidgets('puts text on the page while filling in, and takes it back', (tester) async {
    final editor = FakeEditor(fields: formFields);
    await open(tester, editor, start: QuickTool.fill);
    await tester.enterText(fieldBox('name'), 'ދިވެހި');
    await app.settle();
    // Above the keyboard there is only room for one row.
    tester.view.viewInsets = const FakeViewPadding(bottom: 336);
    await app.settle();
    expect(find.textContaining('The field under them stays empty.'), findsNothing);
    await app.tapText('Place it');
    tester.view.viewInsets = FakeViewPadding.zero;
    await app.settle();
    expect(find.bySemanticsLabel(RegExp('^Text: ދިވެހި on page 1,')), findsOneWidget);
    expect(find.byKey(const Key('move')), findsOneWidget);
    expect(tester.widget<EditableText>(fieldBox('name')).controller.text, '');
    await app.tapButton('Undo');
    expect(tester.widget<EditableText>(fieldBox('name')).controller.text, 'ދިވެހި');
    expect(find.bySemanticsLabel(RegExp('^Text: ދިވެހި on page 1,')), findsNothing);
  });

  testWidgets('shows a text that is too long for its field before it is in the file', (tester) async {
    const small = PdfField(
      id: 'small',
      name: 'small',
      kind: PdfFieldKind.text,
      page: 0,
      rect: Rect.fromLTWH(72, 700, 40, 14),
    );
    await open(tester, FakeEditor(fields: const [small]), size: smallPhone, text: 2);
    await tapPage(tester, const Offset(90, 707));
    await tester.enterText(find.byType(EditableText), 'ދިވެހިރާއްޖެ' * 2);
    await app.settle();
    await app.tapText('Done');
    expect(tester.takeException(), isNull);
    await app.tapText('Put it on the page');
    expect(find.textContaining('Too long for its field'), findsOneWidget);
    expect(app.controller.file.isChanged, isFalse);
    expect(find.byKey(const Key('move')), findsOneWidget);
    await done();
    expect(app.controller.file.isChanged, isTrue);
  });

  testWidgets('takes no typing while the file is made', variant: onComputer, (tester) async {
    final editor = FakeEditor(fields: formFields)..waits = Completer();
    await open(tester, editor, size: computer);
    await tapPage(tester, const Offset(150, 148));
    await tester.enterText(find.byType(EditableText).first, 'Ali');
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyS);
    await app.until(() => find.textContaining('1 of 6').evaluate().isEmpty);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await tester.pump();
    expect(find.textContaining('1 of 6'), findsNothing);
    expect(tester.testTextInput.hasAnyClients, isFalse);
    editor.waits!.complete();
    await app.chooseLock();
    expect(editor.values.single.text, 'Ali');
    expect(app.files.done, ['save form filled in.pdf']);
  });

  testWidgets('says so when the owner does not allow filling in', (tester) async {
    await open(tester, FakeEditor(allowsFilling: false));
    expect(find.text('The owner has limited this file'), findsOneWidget);
    await app.tapText('Go back');
    expect(find.byType(SignPage), findsNothing);
  });

  testWidgets('warns about certificate signatures', (tester) async {
    await open(tester, FakeEditor(certificateSignatures: 1));
    expect(find.text('This file is already signed'), findsOneWidget);
    await app.tapText('Continue');
    expect(find.byType(PageOverlay), findsWidgets);
  });

  testWidgets('hands the password on to the editor', (tester) async {
    final editor = pdfEditor = FakeEditor();
    app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/locked.pdf', password: 'secret'));
    await app.tapText('Fill in');
    await app.tapButton('Add ticks');
    await tapPage(tester, const Offset(100, 100));
    await done();
    expect(editor.filledFile!.password, 'secret');
    expect(app.controller.file.file.password, 'secret');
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
    await app.settle(24);
    final field = tester.getRect(find.byKey(const ValueKey('field low')));
    final bar = tester.getRect(find.byTooltip('Next field'));
    expect(field.bottom, lessThanOrEqualTo(bar.top));
    expect(bar.bottom, lessThanOrEqualTo(844 - 336));
    expect(field.top, greaterThan(56));
  });

  testWidgets('starts the way the person asked for', (tester) async {
    final editor = FakeEditor(fields: formFields);
    pdfEditor = editor;
    app = await AppTester.start(tester);
    await app.open('form.pdf');
    await app.tapText('Text');
    expect(find.widgetWithText(AppBar, 'Text'), findsOneWidget);
    expect(find.text('Tap the page where the text goes'), findsOneWidget);
    await app.tapButton('Close without keeping');

    // Not the button in the note about the form.
    await app.tap(find.descendant(of: find.byType(QuickBar), matching: find.text('Fill in')));
    expect(find.widgetWithText(AppBar, 'Fill in and sign'), findsOneWidget);
    expect(find.textContaining('1 of 6'), findsOneWidget);
    expect(tester.testTextInput.hasAnyClients, isTrue);
    expect(editor.timesRead, 1);
  });

  testWidgets('follows the quick bar, and tells it what is on', variant: onComputer, (tester) async {
    await open(tester, FakeEditor(fields: formFields), size: computer);
    bool isOn(QuickTool tool) => app.controller.quickTool == tool;
    expect(isOn(QuickTool.fill), isTrue);
    for (final top in [215.0, 430.0]) {
      await app.tapButton('Text');
      expect(isOn(QuickTool.text), isTrue);
      expect(find.text('Tap the page where the text goes'), findsOneWidget);
      await tapPage(tester, Offset(100, top));
      expect(isOn(QuickTool.fill), isTrue);
      await tester.enterText(find.byType(EditableText).last, 'Hello');
      await app.settle();
    }
    expect(find.bySemanticsLabel(RegExp('^Text: Hello on page 1,')), findsOneWidget);
    await app.tapButton('Text');
    await app.tap(
      find.descendant(of: find.byType(FloatingQuickBar), matching: find.byTooltip('Fill in and sign')),
    );
    expect(isOn(QuickTool.fill), isTrue);
    expect(find.text('Tap the page where the text goes'), findsNothing);
    expect(find.bySemanticsLabel(RegExp('^Text: Hello on page 1,')), findsNWidgets(2));
  });

  for (final text in [1.0, 2.0]) {
    testWidgets('fits a 320 wide screen at text size $text', (tester) async {
      await open(
        tester,
        FakeEditor(fields: formFields),
        size: smallPhone,
        text: text,
      );
      expect(tester.takeException(), isNull);
      await tapPage(tester, const Offset(150, 148));
      // Without room for the name of the field, there is no comma after it either.
      expect(tester.widget<Text>(find.textContaining('1 of 6')).data, text == 1 ? ', 1 of 6' : '1 of 6');
      expect(find.bySemanticsLabel(RegExp(r'^name\n?, 1 of 6$')), findsOneWidget);
      await tester.enterText(fieldBox('name'), 'ދިވެހި');
      await app.settle();
      expect(tester.takeException(), isNull);
      tester.view.viewInsets = const FakeViewPadding(bottom: 250);
      await app.settle();
      expect(find.text('Place it').hitTestable(), findsOneWidget);
      expect(tester.takeException(), isNull);
      tester.view.viewInsets = FakeViewPadding.zero;
      await app.settle();
      for (final tool in ['Add text', 'Add ticks', 'Add the date']) {
        await app.tapButton(tool);
        expect(tester.takeException(), isNull);
        await tapPage(tester, const Offset(300, 200));
        expect(tester.takeException(), isNull);
      }
      await app.tapButton('Add a signature');
      for (final way in ['Type', 'Picture', 'Draw']) {
        await app.tapText(way);
        expect(tester.takeException(), isNull);
      }
    });
  }

  testWidgets('controls have labels and are large enough to touch', (tester) async {
    final semantics = tester.ensureSemantics();
    Future<void> check() async {
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    }

    await open(tester, FakeEditor(), fixture: 'beta.pdf');
    await app.tapButton('Add the date');
    await check();
    await tapPage(tester, const Offset(100, 100));
    await check();
    await app.tapButton('Add a signature');
    await check();
    semantics.dispose();
  });
}

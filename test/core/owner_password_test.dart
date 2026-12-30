import 'dart:async';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';

const _question = 'The owner has limited this file';
const _hasIt = 'I have the password';

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(
    WidgetTester tester,
    String file, {
    String? password,
    Size size = phone,
    double text = 1,
    bool isDark = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.openFile(AppTester.read('test/fixtures/$file', password: password));
    return app;
  }

  Future<void> openTool(AppTester app, DocumentTool tool) async {
    app.controller.open(tool).ignore();
    await app.settle();
  }

  Future<void> type(AppTester app, String password) async {
    await app.tester.enterText(find.byType(TextField), password);
    await app.tapText('Continue');
  }

  Future<PdfFacts> factsOf(WidgetTester tester, PdfFile file) async =>
      (await tester.runAsync(() => pdfEditor.inspect(file)))!;

  Future<void> control(AppTester app, LogicalKeyboardKey key) async {
    await app.tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await app.tester.sendKeyEvent(key);
    await app.tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await app.settle();
  }

  testWidgets('the owner may use any tool, and the copy keeps its limits', (tester) async {
    final app = await start(tester, 'limits/aes_256.pdf', password: 'open');
    await openTool(app, cropTool);
    expect(find.text(_question), findsOneWidget);
    await app.picture('owner question');
    await app.tapText(_hasIt);
    await app.picture('owner password');
    await type(app, 'other');
    expect(find.text('That password did not work. Try again.'), findsOneWidget);
    await type(app, 'open');
    expect(find.text('This password only opens the file. The owner has another one.'), findsOneWidget);
    expect(app.controller.tool, isNull);
    await type(app, 'owner');
    expect(app.controller.tool, cropTool);

    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle(2);
    await app.tapText('Done');
    await app.saveCopy();
    final saved = app.files.saved!;
    final forReaders = await factsOf(tester, saved.withPassword('open'));
    expect((forReaders.allowsPrinting, forReaders.allowsNewPassword), (false, false));
    expect((await factsOf(tester, saved.withPassword('owner'))).allowsNewPassword, isTrue);
    // It is not asked for again while the file is open.
    await openTool(app, protectTool);
    expect(app.controller.tool, protectTool);
  });

  testWidgets('shows that it is at work while it checks the password', (tester) async {
    final editor = WatchedEditor.install();
    final app = await start(tester, 'engine/restricted.pdf');
    await openTool(app, cropTool);
    await app.tapText(_hasIt);
    for (final (password, answer) in [('wrong', 'not'), ('owner', '')]) {
      final looks = editor.looks = Completer();
      await tester.enterText(find.byType(TextField), password);
      await tester.tap(find.text('Continue'));
      await app.settle();
      expect(find.text('One moment…'), findsOneWidget);
      editor.looks = null;
      looks.complete();
      await app.settle();
      expect(find.text('One moment…'), findsNothing);
      expect(find.byType(TextField), answer.isEmpty ? findsNothing : findsOneWidget);
    }
    expect(app.controller.tool, cropTool);
  });

  testWidgets('turning back leaves everything as it was', (tester) async {
    final app = await start(tester, 'engine/restricted.pdf');
    await openTool(app, signTool);
    await app.tapText('Go back');
    expect(app.controller.tool, isNull);
    await openTool(app, signTool);
    await app.tapText(_hasIt);
    await app.tapText('Cancel');
    expect(find.byType(AlertDialog), findsNothing);
    expect((app.controller.tool, app.controller.file.facts!.allowsFilling), (null, false));
  });

  testWidgets('limits are back when the file is opened again', (tester) async {
    final folder = Directory.systemTemp.createTempSync('owner_test');
    addTearDown(() => folder.deleteSync(recursive: true));
    const channel = MethodChannel('plugins.flutter.io/path_provider');
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(channel, (_) async => folder.path);
    addTearDown(() => tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(channel, null));
    final app = await start(tester, 'engine/restricted.pdf');
    await openTool(app, signTool);
    await app.tapText(_hasIt);
    await type(app, 'owner');
    expect(app.controller.tool, signTool);
    await app.controller.dropTool();
    await app.settle(40);
    await app.tapButton('Back');
    expect(app.workspace.tabs, isEmpty);
    // The app writes the password nowhere.
    for (final file in folder.listSync(recursive: true).whereType<File>()) {
      expect(String.fromCharCodes(file.readAsBytesSync()), isNot(contains('owner')));
    }
    final listed = app.workspace.recentFiles.files.single;
    final kept = await tester.runAsync(() => app.workspace.recentFiles.open(listed));
    await app.openFile(kept!);
    expect(app.controller.file.file.password, isNull);
    expect(app.controller.file.facts!.allowsFilling, isFalse);
  });

  testWidgets('printing goes on with the password, and undo does not bring the limits back', (tester) async {
    final app = await start(tester, 'engine/limited.pdf');
    await openTool(app, arrangeTool);
    await app.tap(tile(1));
    await app.press('Turn right');
    // What was done in the tool is not lost.
    app.controller.print().ignore();
    await app.settle();
    expect(find.textContaining('does not allow printing'), findsOneWidget);
    expect(app.controller.file.canUndo, isTrue);
    await app.tapText('Go back');
    expect(app.files.done, isEmpty);

    await app.tapButton('More');
    await app.tapText('Print');
    await app.tapText(_hasIt);
    await type(app, 'owner');
    expect(app.files.done, ['print limited.pdf']);
    expect((await factsOf(tester, app.files.printed!)).isEncrypted, isFalse);
    for (final step in [app.controller.undo, app.controller.redo]) {
      step();
      await app.settle();
      final file = app.controller.file;
      expect((file.facts!.allowsPrinting, file.file.password), (true, 'owner'));
    }
    expect(app.controller.file.document.pages.first.rotation.index, 1);
  });

  testWidgets('prints that the owner allows need no password, but those of low quality do', (tester) async {
    final app = await start(tester, 'limits/no_comments.pdf');
    app.controller.print().ignore();
    await app.until(() => app.files.done.isNotEmpty);
    expect(app.files.done, ['print no_comments.pdf']);
    final printed = await factsOf(tester, app.files.printed!);
    expect((printed.isEncrypted, printed.pageCount), (false, 2));
    await app.openFile(AppTester.read('test/fixtures/limits/low_printing.pdf'));
    app.controller.print().ignore();
    await app.settle();
    expect(find.textContaining('does not allow printing, or only in low quality'), findsOneWidget);
    await app.tapText(_hasIt);
    await type(app, 'owner');
    await app.until(() => app.files.done.length == 2);
    expect(app.files.done.last, 'print low_printing.pdf');
  });

  testWidgets('a version made of pages of another locked file keeps the password of that file', (
    tester,
  ) async {
    final app = await start(tester, 'engine/limited.pdf', size: tablet);
    final file = app.controller.file;
    await openTool(app, arrangeTool);
    final own = file.facts!.pageCount;
    app.files.chosen = [AppTester.read('test/fixtures/locked.pdf', password: 'secret')];
    await app.press('Add PDF files');
    await app.press('OK');
    await app.press('Select none');
    for (var page = 1; page <= own; page++) {
      await app.tap(tile(page, 'limited'));
    }
    await app.press('Delete');
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
    expect((file.file.password, file.facts!.limitsReaders), ('secret', false));

    app.controller.undo();
    await app.until(() => file.canRedo);
    app.controller.print().ignore();
    await app.settle();
    await app.tapText(_hasIt);
    await type(app, 'owner');
    expect((file.file.password, file.facts!.allowsPrinting), ('owner', true));
    app.controller.redo();
    await app.until(() => !file.canRedo);
    expect((file.file.password, file.canRedo), ('secret', false));
    app.controller.undo();
    await app.until(() => file.canRedo);
    expect((file.file.password, file.facts!.allowsPrinting), ('owner', true));
  });

  testWidgets('words can be copied with the password', variant: onComputer, (tester) async {
    final app = await start(tester, 'engine/limited.pdf', size: computer);
    expect(app.controller.file.document.permissions!.allowsCopying, isFalse);
    app.controller.reader!.takeFocus();
    await app.settle(2);
    await control(app, LogicalKeyboardKey.keyC);
    await control(app, LogicalKeyboardKey.keyC);
    expect(find.textContaining('does not allow copying'), findsOneWidget);
    await app.tapText(_hasIt);
    await type(app, 'owner');
    expect(find.text('You can copy now. Select the words again.'), findsOneWidget);
    expect(app.controller.file.document.permissions!.allowsCopying, isTrue);
    await control(app, LogicalKeyboardKey.keyC);
    expect(find.byType(AlertDialog), findsNothing);
  });

  testWidgets('pages can be saved as pictures with the password', (tester) async {
    final app = await start(tester, 'engine/limited.pdf');
    await openTool(app, exportTool);
    expect(find.text('Pictures'), findsNothing);
    await app.picture('owner export');
    await app.tapText(_hasIt);
    await type(app, 'owner');
    expect(app.controller.tool, exportTool);
    expect(find.text('Pictures'), findsOneWidget);
  });

  testWidgets('lines can be edited with the password, because they could be copied there', (tester) async {
    final app = await start(tester, 'engine/limited.pdf');
    expect(app.controller.file.facts!.allowsChanging, isTrue);
    await openTool(app, editTool);
    expect(app.controller.tool, isNull);
    expect(find.textContaining('does not allow this change'), findsNothing);
    expect(
      find.textContaining('does not allow copying. In Edit, its words could be copied.'),
      findsOneWidget,
    );
    await app.picture('owner edit');
    await app.tapText('Go back');
    await openTool(app, editTool);
    await app.tapText(_hasIt);
    await type(app, 'owner');
    expect(app.controller.tool, editTool);
    // This author says no to the change itself.
    await app.controller.closeFile();
    await app.openFile(AppTester.read('test/fixtures/engine/restricted.pdf'));
    await openTool(app, editTool);
    expect(find.textContaining('does not allow this change'), findsOneWidget);
  });

  group('the password tool for the owner', () {
    Finder field(String label) => find.widgetWithText(TextField, label);

    testWidgets('changes the password and keeps the limits', (tester) async {
      final app = await start(tester, 'limits/aes_128.pdf', password: 'owner');
      await openTool(app, protectTool);
      expect(find.text('Locked with a password, and limited'), findsOneWidget);
      await app.picture('owner protect');
      await app.tapText('Change the password');
      await tester.enterText(field('New password'), 'owner');
      await tester.enterText(field('Type it again'), 'owner');
      await app.tapText('Save a copy');
      expect(find.textContaining('This is the owner password.'), findsOneWidget);
      await tester.enterText(field('New password'), 'new');
      await tester.enterText(field('Type it again'), 'new');
      await app.picture('owner protect change');
      await app.tapText('Save a copy');
      expect(app.files.done, ['save aes_128 locked.pdf']);
      final saved = app.files.saved!;
      expect((await factsOf(tester, saved.withPassword('new'))).allowsPrinting, isFalse);
      // The person goes on as the owner.
      final file = app.controller.file;
      expect((file.isChanged, file.facts!.allowsPrinting, file.file.password), (false, true, 'owner'));
      // The new pages may just have come.
      await app.settle();
    });

    testWidgets('adds one to a file that is only limited, or removes the limits', (tester) async {
      final app = await start(tester, 'engine/limited.pdf');
      await openTool(app, protectTool);
      await app.tapText(_hasIt);
      await type(app, 'owner');
      expect(find.text('Limited, but opens without a password'), findsOneWidget);
      await app.tapText('Add a password');
      await tester.enterText(field('New password'), 'new');
      await tester.enterText(field('Type it again'), 'new');
      await app.tapText('Share');
      final locked = await factsOf(tester, app.files.shared!.withPassword('new'));
      expect((locked.needsPassword, locked.allowsCopying, locked.allowsArranging), (true, false, true));

      await app.tapText('Remove the limits');
      await app.tapText('Save a copy');
      expect((await factsOf(tester, app.files.saved!)).isEncrypted, isFalse);
      expect(app.controller.file.file.password, isNull);
    });
  });

  for (final (name, size, text, system) in [
    ('small', smallPhone, 2.0, TargetPlatform.android),
    ('tablet', tablet, 1.0, TargetPlatform.android),
    ('computer', computer, 1.0, TargetPlatform.linux),
  ]) {
    testWidgets('fits on a $name screen', variant: TargetPlatformVariant.only(system), (tester) async {
      final semantics = tester.ensureSemantics();
      final app = await start(tester, 'limits/unlocked_rc4_128.pdf', size: size, text: text, isDark: true);
      await openTool(app, protectTool);
      await app.picture('owner question $name');
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await app.tapText(_hasIt);
      await type(app, 'other');
      await app.picture('owner password $name');
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await type(app, 'owner');
      expect(app.controller.tool, protectTool);
      await app.picture('owner protect $name');
      await app.tapText('Add a password');
      await app.picture('owner protect add $name');
      expect(tester.takeException(), isNull);
      semantics.dispose();
    });
  }
}

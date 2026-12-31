import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/free_memory.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';

void main() {
  setUpAll(AppTester.prepare);

  void setFree(int? bytes) {
    final last = freeMemory;
    addTearDown(() => freeMemory = last);
    freeMemory = () => bytes;
  }

  test('the system says how much memory is free', () {
    expect(freeMemory(), inInclusiveRange(1 << 20, 1 << 46));
  }, testOn: 'linux');

  test('what is free is enough for as much, and nobody knows counts as enough', () {
    setFree(100);
    expect([hasFreeMemory(100), hasFreeMemory(101)], [true, false]);
    setFree(null);
    expect(hasFreeMemory(1 << 40), isTrue);
  });

  test(
    'a change takes five times the size of the file, or seven for its pages, of two thirds of what is free',
    () {
      setFree(1500);
      expect([mayLackMemory(200), mayLackMemory(201)], [false, true]);
      expect([mayLackMemory(142, arranges: true), mayLackMemory(143, arranges: true)], [false, true]);
      setFree(null);
      expect(mayLackMemory(1 << 40), isFalse);
    },
  );

  test('changing text takes six times the size of the file, and a locked file two more for each change', () {
    setFree(1500);
    expect([mayLackMemory(166, edits: true), mayLackMemory(167, edits: true)], [false, true]);
    expect([mayLackMemory(142, isLocked: true), mayLackMemory(143, isLocked: true)], [false, true]);
    bool lacks(int size, {bool edits = false}) =>
        mayLackMemory(size, edits: edits, arranges: !edits, isLocked: true);
    expect([lacks(125, edits: true), lacks(126, edits: true)], [false, true]);
    expect([lacks(111), lacks(112)], [false, true]);
  });

  testWidgets('asks before a tool opens that may need more memory than is free', (tester) async {
    setFree(1000);
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));
    final question = find.text('This may need too much memory');
    expect(question, findsNothing, reason: 'reading goes on as long as it works');
    app.controller.open(cropTool).ignore();
    await app.settle();
    expect(question, findsOneWidget);
    await app.tapText('Go back');
    expect(app.controller.tool, isNull);

    app.controller.open(cropTool).ignore();
    await app.settle();
    await app.tapText('Continue');
    expect(app.controller.tool, cropTool);
    await app.tapButton('Close without keeping');

    setFree(1 << 30);
    app.controller.open(cropTool).ignore();
    await app.settle();
    expect(question, findsNothing);
    expect(app.controller.tool, cropTool);
  });

  group('the question about memory', () {
    final question = find.text('This may need too much memory');

    /// Opens [tool], and says whether the question came first. Goes on after it.
    Future<bool> asks(AppTester app, DocumentTool tool) async {
      app.controller.open(tool).ignore();
      await app.settle();
      final isAsked = question.evaluate().isNotEmpty;
      if (isAsked) await app.tapText('Continue');
      expect(app.controller.tool, tool);
      return isAsked;
    }

    testWidgets('comes once for each open file', variant: onComputer, (tester) async {
      setFree(1000);
      final app = await AppTester.start(tester, size: computer);
      await app.open('form.pdf');
      expect(await asks(app, cropTool), isTrue);
      await app.controller.dropTool();
      await app.settle();
      expect(await asks(app, arrangeTool), isFalse);
      await app.open('beta.pdf');
      // This one changes nothing.
      expect(await asks(app, exportTool), isFalse);
      expect(await asks(app, cropTool), isTrue);
    });

    testWidgets('comes before a later change when that is the first to need it', (tester) async {
      setFree(1 << 30);
      final app = await AppTester.start(tester);
      await app.open('form.pdf');
      expect(await asks(app, cropTool), isFalse);
      (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
      await app.settle(2);
      app.controller.finishTool().ignore();
      await app.until(() => app.controller.tool == null);
      expect(app.controller.file.isChanged, isTrue);
      setFree(1000);
      expect(await asks(app, cropTool), isTrue);
    });

    testWidgets('comes at Done when there is less than before, and leaves the work open', (tester) async {
      setFree(1 << 30);
      final app = await AppTester.start(tester);
      await app.open('form.pdf');
      expect(await asks(app, cropTool), isFalse);
      (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
      await app.settle(2);
      setFree(1000);
      await app.tapText('Done');
      expect(question, findsOneWidget);
      await app.tapText('Go back');
      expect((app.controller.tool, app.controller.work!.hasChanges), (cropTool, true));
      expect(app.controller.file.isChanged, isFalse);
      await app.tapText('Done');
      await app.tapText('Continue');
      await app.until(() => app.controller.tool == null);
      expect(app.controller.file.isChanged, isTrue);
      // The person knows by now.
      expect(await asks(app, cropTool), isFalse);
    });

    testWidgets('comes before a locked file is printed, which takes an open copy', (tester) async {
      setFree(1000);
      final app = await AppTester.start(tester);
      await app.open('beta.pdf');
      app.controller.print().ignore();
      await app.settle();
      expect(question, findsNothing);
      expect(app.files.done, ['print beta.pdf']);

      await app.open('locked.pdf');
      await tester.enterText(find.byType(TextField), 'secret');
      await app.tapText('Open');
      app.controller.print().ignore();
      await app.settle();
      expect(question, findsOneWidget);
      await app.tapText('Go back');
      expect(app.files.done, hasLength(1));
      app.controller.print().ignore();
      await app.settle();
      await app.tapText('Continue');
      await app.until(() => app.files.done.length == 2);
      expect(app.files.done.last, 'print locked.pdf');
    });

    testWidgets('counts the files that were added', (tester) async {
      setFree(1 << 30);
      final app = await AppTester.start(tester);
      await app.open('beta.pdf');
      expect(await asks(app, arrangeTool), isFalse);
      final added = AppTester.read('test/fixtures/engine/pictures.pdf');
      app.files.chosen = [added];
      await app.press('Add PDF files');
      await app.until(() => app.controller.work?.hasChanges ?? false);
      // Enough for the open file alone.
      setFree(added.bytes.length * 7);
      expect(mayLackMemory(app.controller.file.file.bytes.length, arranges: true), isFalse);
      app.controller.finishTool().ignore();
      await app.until(() => question.evaluate().isNotEmpty);
      await app.settle();
      await app.tapText('Continue');
      await app.until(() => app.controller.tool == null);
      expect(app.controller.file.isChanged, isTrue);
    });

    testWidgets('comes for a new file, and for one that could not be looked at', (tester) async {
      setFree(1000);
      final editor = WatchedEditor.install();
      final app = await AppTester.start(tester);
      await app.openFile(AppTester.read('test/fixtures/beta.pdf'), isNew: true);
      expect((app.controller.file.isNew, await asks(app, arrangeTool)), (true, true));
      await app.controller.dropTool();
      await app.settle();

      editor.canInspect = false;
      await app.open('form.pdf');
      expect((app.controller.file.facts, await asks(app, cropTool)), (null, true));
    });
  });

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('the question fits on a $name in both languages', variant: variant, (tester) async {
      setFree(1000);
      for (final inDhivehi in [false, true]) {
        final app = await AppTester.start(
          tester,
          size: size,
          text: text,
          inDhivehi: inDhivehi,
          isDark: inDhivehi,
        );
        await app.openFile(AppTester.read('test/fixtures/form.pdf'));
        app.controller.open(cropTool).ignore();
        await app.settle();
        expect(find.text(app.words.memoryMayLackText), findsOneWidget);
        await app.picture('memory $name${inDhivehi ? ' dhivehi' : ''}');
        expect(tester.takeException(), isNull);
        await app.tapText(app.words.goBack);
        await tester.pumpWidget(const SizedBox());
      }
    });
  }
}

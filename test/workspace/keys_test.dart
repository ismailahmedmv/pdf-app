import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

const _computers = TargetPlatformVariant({TargetPlatform.macOS, TargetPlatform.windows});

/// Presses [key] with the keys that belong to it. True when the app has used it. The Mac gives it to the menu otherwise,
/// so that no command runs twice.
Future<bool> _press(
  AppTester app,
  LogicalKeyboardKey key, {
  bool command = false,
  bool control = false,
  bool shift = false,
}) async {
  final isMac = defaultTargetPlatform == TargetPlatform.macOS;
  final held = [
    if (command) isMac ? LogicalKeyboardKey.metaLeft : LogicalKeyboardKey.controlLeft,
    if (control) LogicalKeyboardKey.controlLeft,
    if (shift) LogicalKeyboardKey.shiftLeft,
  ];
  for (final key in held) {
    await app.tester.sendKeyDownEvent(key);
  }
  final isUsed = await app.tester.sendKeyDownEvent(key);
  await app.tester.sendKeyUpEvent(key);
  for (final key in held) {
    await app.tester.sendKeyUpEvent(key);
  }
  await app.settle();
  return isUsed;
}

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('keys go from file to file, and to the settings', variant: _computers, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.open('form.pdf');
    String? shown() => app.workspace.active?.file.file.name;
    Future<void> next({bool back = false}) async =>
        expect(await _press(app, LogicalKeyboardKey.tab, control: true, shift: back), isTrue);
    final places = <String?>[];
    for (var i = 0; i < 3; i++) {
      await next();
      places.add(shown());
    }
    expect(places, [null, 'beta.pdf', 'form.pdf']);
    await next(back: true);
    expect(shown(), 'beta.pdf');
    // Also while the person types.
    await _press(app, LogicalKeyboardKey.keyF, command: true);
    expect(find.byType(EditableText), findsOneWidget);
    await next(back: true);
    expect(shown(), isNull);
    await next(back: true);
    expect(shown(), 'form.pdf');
    expect(await _press(app, LogicalKeyboardKey.comma, command: true), isTrue);
    expect(shown(), isNull);
    expect(find.text('Licences'), findsOneWidget);
  });

  testWidgets('keys zoom the pages, also those of a tool', variant: _computers, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    double zoom() => app.controller.pages!.viewer.currentZoom;
    for (final tool in [null, commentTool]) {
      if (tool != null) {
        app.controller.open(tool).ignore();
        await app.settle();
        expect(app.controller.reader, isNull);
      }
      final before = zoom();
      expect(await _press(app, LogicalKeyboardKey.equal, command: true), isTrue);
      expect(zoom(), greaterThan(before));
      for (var i = 0; i < 2; i++) {
        expect(await _press(app, LogicalKeyboardKey.minus, command: true), isTrue);
      }
      expect(zoom(), lessThan(before));
      expect(await _press(app, LogicalKeyboardKey.digit0, command: true), isTrue);
      expect(zoom(), closeTo(app.controller.pages!.widthZoom, 0.001));
    }
  });

  testWidgets('a key selects all words on the pages, or in the field', variant: _computers, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    expect(await _press(app, LogicalKeyboardKey.keyA, command: true), isTrue);
    final reader = app.controller.reader!;
    expect(reader.hasSelection.value, isTrue);
    await reader.pages.viewer.textSelectionDelegate.clearTextSelection();
    await app.settle();
    expect(reader.hasSelection.value, isFalse);
    await _press(app, LogicalKeyboardKey.keyF, command: true);
    await tester.enterText(find.byType(EditableText), 'page');
    await app.settle();
    expect(await _press(app, LogicalKeyboardKey.keyA, command: true), isTrue);
    final field = tester.widget<EditableText>(find.byType(EditableText)).controller;
    expect(field.selection, const TextSelection(baseOffset: 0, extentOffset: 4));
    expect(reader.hasSelection.value, isFalse);
  });

  for (final (name, size, variant) in [
    ('phone', phone, onAndroid),
    ('tablet', tablet, onAndroid),
    ('computer', computer, onComputer),
  ]) {
    testWidgets('the keys of the pages turn them from any button on a $name', variant: variant, (
      tester,
    ) async {
      final app = await AppTester.start(tester, size: size);
      await app.open('form.pdf');
      int page() => app.controller.pages!.page.value;
      double top() => app.controller.pages!.viewer.visibleRect.top;
      for (final tool in [null, signTool]) {
        if (tool != null) {
          app.controller.open(tool).ignore();
          await app.settle();
        }
        // Beside, above or below the pages.
        final button = Focus.of(tester.element(find.byIcon(tool == null ? Icons.search : Icons.check).first));
        final pages = <int>[];
        for (final key in [
          ...[LogicalKeyboardKey.pageDown, LogicalKeyboardKey.pageUp],
          ...[LogicalKeyboardKey.end, LogicalKeyboardKey.home],
        ]) {
          button.requestFocus();
          await app.settle(1);
          expect(button.hasPrimaryFocus, isTrue);
          await _press(app, key);
          pages.add(page());
          expect(button.hasPrimaryFocus, isTrue);
        }
        expect(pages, [2, 1, 3, 1]);
        // Not further than there are pages.
        await _press(app, LogicalKeyboardKey.pageUp);
        expect((page(), top()), (1, 0));
      }
      // In a field these keys are for the text.
      await app.controller.search();
      await app.settle();
      await tester.enterText(find.byType(EditableText), 'page');
      await app.settle();
      final before = top();
      await _press(app, LogicalKeyboardKey.end);
      await _press(app, LogicalKeyboardKey.home);
      expect(top(), before);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('quick presses on a button go on by as many pages', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    Focus.of(tester.element(find.byIcon(Icons.keyboard_arrow_down))).requestFocus();
    await app.settle(1);
    Future<void> press(LogicalKeyboardKey key, int times) async {
      for (var i = 0; i < times; i++) {
        await tester.sendKeyEvent(key);
        await tester.pump(const Duration(milliseconds: 30));
      }
      await app.settle();
    }

    final page = app.controller.pages!.page;
    await press(LogicalKeyboardKey.pageDown, 4);
    expect(page.value, 5);
    await press(LogicalKeyboardKey.pageUp, 2);
    expect(page.value, 3);
    // What was pressed before does not count any more after going somewhere else.
    app.controller.pages!.goToPage(8);
    await app.settle();
    await press(LogicalKeyboardKey.pageDown, 1);
    expect(page.value, 9);
  });

  testWidgets('a list that can scroll keeps these keys for itself', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: const Size(1280, 500));
    await app.open('form.pdf');
    app.controller.toggleAllTools();
    await app.settle();
    final inList = tester.element(find.text('Crop pages'));
    Focus.of(inList).requestFocus();
    await app.settle(1);
    final list = Scrollable.of(inList).position;
    await _press(app, LogicalKeyboardKey.pageDown);
    expect(list.pixels, greaterThan(0));
    expect(app.controller.pages!.page.value, 1);
  });

  testWidgets('a key prints, saves and closes once', variant: _computers, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.open('form.pdf');
    expect(await _press(app, LogicalKeyboardKey.keyP, command: true), isTrue);
    expect(await _press(app, LogicalKeyboardKey.keyS, command: true), isTrue);
    expect(app.files.done, ['print form.pdf', 'save form.pdf']);
    expect(await _press(app, LogicalKeyboardKey.keyW, command: true), isTrue);
    expect([for (final tab in app.workspace.tabs) tab.file.file.name], ['beta.pdf']);
  });
}

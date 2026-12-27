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

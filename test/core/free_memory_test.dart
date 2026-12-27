import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/free_memory.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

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

  test('a change takes five times the size of the file', () {
    setFree(1000);
    expect([mayLackMemory(200), mayLackMemory(201)], [false, true]);
    setFree(null);
    expect(mayLackMemory(1 << 40), isFalse);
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

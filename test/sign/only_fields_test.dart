import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/sign_tools.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../drafts/draft_tester.dart';
import 'drawing_test.dart' show pngOf;
import 'fakes.dart';

const _question = 'The owner has limited this file';

/// Files whose owner allows to fill in the fields, but not to put anything on the pages.
void main() {
  setUpAll(AppTester.prepare);

  final question = find.text(_question);
  final name = find.byType(EditableText);

  Future<void> typeAsOwner(AppTester app) async {
    await app.tapText('I have the password');
    final password = find.descendant(of: find.byType(AlertDialog), matching: find.byType(TextField));
    await app.tester.enterText(password, 'owner');
    await app.tapText('Continue');
    await app.settle();
  }

  SignSession session(AppTester app) => app.controller.work! as SignSession;

  Future<void> choose(AppTester app, SignTool tool) => app.tap(find.byTooltip(tool.tooltip(englishWords)));

  testWidgets('the fields can be filled in without a question', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('limits/only_fields.pdf', tool: signTool, start: QuickTool.fill);
    expect(question, findsNothing);
    await tester.enterText(name.first, 'Aishath');
    await app.settle();
    await app.tapText('Done');
    await waitForReader(app);
    final file = app.controller.file;
    expect((file.isChanged, file.file.password, file.facts!.allowsOnlyFields), (true, null, true));
  });

  testWidgets('everything that goes on the page asks for the owner password', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('limits/only_fields.pdf', tool: signTool, start: QuickTool.fill);
    await tester.enterText(name.first, 'Aishath');
    await app.settle();
    for (final tool in SignTool.values) {
      await choose(app, tool);
      expect(question, findsOneWidget, reason: tool.name);
      expect(find.textContaining('does not allow this change'), findsOneWidget);
      await app.tapText('Go back');
      expect((session(app).tool, app.controller.tool), (null, signTool), reason: tool.name);
    }
    // Then it goes on with what was chosen, and does not ask again.
    await choose(app, SignTool.tick);
    await typeAsOwner(app);
    expect((question.evaluate().length, session(app).tool), (0, SignTool.tick));
    session(app).placeAt(0, const Offset(300, 300));
    await choose(app, SignTool.text);
    expect((question.evaluate().length, session(app).tool), (0, SignTool.text));
    session(app)
      ..placeAt(0, const Offset(300, 400))
      ..editText('Mine');
    await app.settle();
    expect(session(app).content.texts.values, ['Aishath']);
    await app.tapText('Done');
    await waitForReader(app);
    // The copy has the limits still.
    await app.saveCopy();
    final saved = app.files.saved!;
    final (limited, owned, fields) = (await tester.runAsync(
      () async => (
        await pdfEditor.inspect(saved.withPassword(null)),
        await pdfEditor.inspect(saved),
        await pdfEditor.readFields(saved),
      ),
    ))!;
    expect((limited.allowsOnlyFields, owned.allowsChanging, fields.first.value), (true, true, 'Aishath'));
  });

  testWidgets('a text that a field cannot show asks too', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('limits/only_fields.pdf', tool: signTool, start: QuickTool.fill);
    await tester.enterText(name.first, 'ދިވެހި');
    await app.settle();
    await app.tapText('Place it');
    expect(question, findsOneWidget);
    await app.tapText('Go back');
    expect(session(app).items, isEmpty);
    await app.tapText('Done');
    await app.tapText('Put it on the page');
    expect(question, findsOneWidget);
    await app.tapText('Go back');
    expect((app.controller.file.isChanged, session(app).content.texts.values.single), (false, 'ދިވެހި'));
    await app.tapText('Done');
    await app.tapText('Put it on the page');
    await typeAsOwner(app);
    await waitForReader(app);
    expect((app.controller.file.isChanged, app.controller.file.file.password), (true, 'owner'));
  });

  testWidgets('the button for a text in the quick bar asks before the tool opens', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('limits/only_fields.pdf', tool: signTool, start: QuickTool.text);
    expect((question.evaluate().length, app.controller.tool), (1, null));
    await typeAsOwner(app);
    expect((app.controller.tool, session(app).tool), (signTool, SignTool.text));
  });

  testWidgets('and also while the tool is open', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('limits/only_fields.pdf', tool: signTool, start: QuickTool.fill);
    for (var i = 0; i < 2; i++) {
      app.controller.open(signTool, start: QuickTool.text).ignore();
      await app.settle();
      expect((question.evaluate().length, session(app).tool), (1, null));
      if (i == 0) await app.tapText('Go back');
    }
    await typeAsOwner(app);
    expect(session(app).tool, SignTool.text);
  });

  testWidgets('a file without any fields asks as the tool opens', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('limits/only_fields_empty.pdf', tool: signTool);
    expect((question.evaluate().length, app.controller.tool), (1, null));
    await app.tapText('Go back');
    expect(app.controller.tool, isNull);
    app.controller.open(signTool).ignore();
    await app.settle();
    await typeAsOwner(app);
    expect(app.controller.tool, signTool);
    await choose(app, SignTool.cross);
    expect((question.evaluate().length, session(app).tool), (0, SignTool.cross));
  });

  testWidgets('unfinished work asks again when something is on the pages', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('limits/only_fields.pdf', tool: signTool, start: QuickTool.fill);
    await tester.enterText(name.first, 'Aishath');
    await device.wait(const Duration(seconds: 3));
    app = await device.stopAndStart();
    await device.goOn();
    expect(question, findsNothing, reason: 'the answers in the fields need no password');
    expect(session(app).content.texts.values, ['Aishath']);

    final picture = (await tester.runAsync(() async => PictureSignature.decode(await pngOf(400, 100))))!;
    await choose(app, SignTool.tick);
    await typeAsOwner(app);
    session(app)
      ..placeAt(0, const Offset(300, 200))
      ..chooseSignature(picture)
      ..placeAt(0, const Offset(300, 400));
    await device.wait(const Duration(seconds: 3));
    app = await device.stopAndStart();
    await device.goOn();
    expect(find.textContaining('Your unfinished work needs the owner password again'), findsOneWidget);
    // Turning back loses nothing.
    await app.tapText('Go back');
    await device.rest();
    expect([app.names, device.drafts], [isEmpty, 1]);
    await device.goOn();
    await typeAsOwner(app);
    await device.rest();
    expect((session(app).content.texts.values.single, session(app).items.length), ('Aishath', 2));
    await app.tapText('Done');
    await waitForReader(app);
    expect(app.controller.file.copy.name, 'only_fields signed.pdf');
  });
}

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    String file = 'beta.pdf',
    String? password,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.openFile(AppTester.read('test/fixtures/$file', password: password));
    app.controller.open(protectTool).ignore();
    await app.settle();
    return app;
  }

  Finder field(String label) => find.widgetWithText(TextField, label);

  Future<void> type(AppTester app, String password, [String? again]) async {
    await app.tester.enterText(field('New password'), password);
    await app.tester.enterText(field('Type it again'), again ?? password);
    await app.settle(2);
  }

  /// How the file opens for someone else.
  Future<int> pagesOf(WidgetTester tester, PdfFile file, {String? password}) async {
    await tester.pumpWidget(const SizedBox());
    final app = await AppTester.start(tester);
    await app.openFile(file.withPassword(null));
    if (password != null) {
      await tester.enterText(find.byType(TextField), password);
      await app.tapText('Open');
      await app.until(
        () => app.workspace.tabs.isNotEmpty || find.textContaining('did not work').evaluate().isNotEmpty,
      );
    }
    return app.workspace.tabs.isEmpty ? 0 : app.controller.file.document.pages.length;
  }

  testWidgets('a new password locks the copy, which opens again without asking', (tester) async {
    final app = await start(tester);
    expect(find.text('No password yet'), findsOneWidget);
    await app.picture('protect phone');
    await type(app, 'Open sesame');
    await app.tapText('Save a copy');
    await app.until(() => app.controller.tool == null);
    expect(app.files.done, ['save beta locked.pdf']);
    expect(find.text('This file has a password'), findsNothing);
    final file = app.controller.file;
    expect((app.controller.tool, file.isChanged, file.file.password), (null, false, 'Open sesame'));
    expect(file.facts!.isEncrypted, isTrue);
    expect(file.document.pages, hasLength(2));

    final saved = app.files.saved!;
    expect(await pagesOf(tester, saved), 0);
    expect(find.text('This file has a password'), findsOneWidget);
    expect(await pagesOf(tester, saved, password: 'Open sesame'), 2);
  });

  testWidgets('both fields have to be the same, and can be shown', (tester) async {
    final app = await start(tester);
    await app.tapText('Save a copy');
    expect(find.text('Type a password first.'), findsOneWidget);
    await type(app, 'one', 'two');
    expect(find.text('Type a password first.'), findsNothing);
    await app.tapText('Save a copy');
    expect(find.text('This is not the same password. Type it again.'), findsOneWidget);
    await app.picture('protect phone different');

    expect(tester.widgetList<TextField>(find.byType(TextField)).map((field) => field.obscureText), [
      true,
      true,
    ]);
    await app.tapButton('Show password');
    expect(tester.widgetList<TextField>(find.byType(TextField)).map((field) => field.obscureText), [
      false,
      false,
    ]);
    await app.picture('protect phone shown');
    expect(app.files.done, isEmpty);
  });

  testWidgets('says which passwords cannot be used', (tester) async {
    final app = await start(tester);
    await type(app, 'ދިވެހި');
    await app.tapText('Save a copy');
    expect(find.textContaining('Use letters from A to Z'), findsOneWidget);
    expect(app.files.done, isEmpty);
    await app.picture('protect phone refused');
    await type(app, 'dhivehi');
    expect(find.textContaining('Use letters from A to Z'), findsNothing);
    await app.tapText('Share');
    await app.until(() => app.files.done.isNotEmpty);
    // Sharing leaves the open file as it was.
    expect(app.files.done, ['share beta locked.pdf']);
    expect(app.controller.tool, protectTool);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('takes a password away', (tester) async {
    final app = await start(tester, file: 'locked.pdf', password: 'secret');
    expect(find.text('Locked with a password'), findsOneWidget);
    expect(find.byType(TextField), findsNothing);
    await app.picture('protect phone locked');
    await app.tapText('Save a copy');
    await app.until(() => app.controller.tool == null);
    expect(app.files.done, ['save locked unlocked.pdf']);
    expect(app.controller.file.facts!.isEncrypted, isFalse);
    expect(await pagesOf(tester, app.files.saved!), 2);
  });

  testWidgets('changes a password', (tester) async {
    final app = await start(tester, file: 'locked.pdf', password: 'secret');
    await app.tapText('Change the password');
    await type(app, 'other');
    await app.picture('protect phone change');
    // Enter in the last field saves too.
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await app.until(() => app.controller.tool == null);
    expect(app.controller.file.file.password, 'other');
    final saved = app.files.saved!;
    expect(await pagesOf(tester, saved, password: 'secret'), 0);
    expect(find.text('That password did not work. Try again.'), findsOneWidget);
    expect(await pagesOf(tester, saved, password: 'other'), 2);
  });

  testWidgets('keeps what was done to the file before', (tester) async {
    final app = await start(tester);
    final other = AppTester.read('test/fixtures/form.pdf');
    await app.controller.dropTool();
    app.controller.keep(other, 'filled').ignore();
    await app.settle();
    app.controller.open(protectTool).ignore();
    await app.settle();
    await type(app, 'x');
    await app.tapText('Save a copy');
    await app.until(() => app.controller.tool == null);
    expect(app.files.done, ['save beta changed.pdf']);
    expect(app.controller.file.document.pages, hasLength(3));
  });

  testWidgets('does not lift the limits of an owner', (tester) async {
    await start(tester, file: 'engine/limited.pdf');
    expect(find.text('The owner has limited this file'), findsOneWidget);
  });

  testWidgets('stays open when the copy cannot be saved', (tester) async {
    final app = await start(tester);
    app.files.fails = true;
    await type(app, 'x');
    await app.tapText('Save a copy');
    await app.until(() => find.textContaining('could not be saved').evaluate().isNotEmpty);
    expect(find.textContaining('could not be saved'), findsOneWidget);
    expect(app.controller.tool, protectTool);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('a computer never saves or shares without the password', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await type(app, 'x');
    final save = find.widgetWithIcon(OutlinedButton, Icons.save_alt);
    expect(tester.widget<OutlinedButton>(save).onPressed, isNull);
    expect(find.descendant(of: save, matching: find.text('Save a copy')), findsOneWidget);
    expect(
      tester.widget<IconButton>(find.widgetWithIcon(IconButton, Icons.share_outlined)).onPressed,
      isNull,
    );
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyS);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await app.settle();
    expect(app.files.done, isEmpty);
    expect(app.controller.tool, protectTool);
  });

  testWidgets('works in the panel of a computer', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await type(app, 'x');
    await app.picture('protect computer');
    await app.tapText('Save a locked copy');
    await app.until(() => app.controller.tool == null);
    expect(app.files.done, ['save beta locked.pdf']);
  });

  for (final (name, size, text) in [('tablet', tablet, 1.0), ('small', smallPhone, 2.0)]) {
    testWidgets('fits on a $name screen', (tester) async {
      final app = await start(
        tester,
        size: size,
        text: text,
        isDark: true,
        file: 'locked.pdf',
        password: 'secret',
      );
      await app.picture('protect $name');
      await app.tapText('Change the password');
      await type(app, 'ދިވެހި');
      await app.tapText('Save a copy');
      await app.picture('protect $name refused');
      expect(tester.takeException(), isNull);
    });

    testWidgets('the question for a password fits on a $name screen', (tester) async {
      final app = await AppTester.start(tester, size: size, text: text, isDark: name == 'small');
      await app.open('locked.pdf');
      await app.picture('password $name');
      await tester.enterText(find.byType(TextField), 'wrong');
      await app.tapText('Open');
      expect(find.text('That password did not work. Try again.'), findsOneWidget);
      await app.picture('password $name wrong');
      await app.tapText('Cancel');
      expect(find.byType(AlertDialog), findsNothing);
      expect(app.workspace.tabs, isEmpty);
      expect(tester.takeException(), isNull);
    });
  }
}

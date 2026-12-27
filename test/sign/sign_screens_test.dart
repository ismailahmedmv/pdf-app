import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import 'fakes.dart';

/// Walks through the tool on every kind of screen, and takes pictures to look at.
void main() {
  // Other colours only matter in the pictures.
  const withDark = bool.fromEnvironment('screens');
  late Directory folder;

  setUpAll(() async {
    await AppTester.prepare();
    for (final (family, file) in [
      ('Dancing Script', 'DancingScript-Regular.otf'),
      ('Noto Sans Thaana', 'NotoSansThaana-Regular.ttf'),
    ]) {
      await (FontLoader(family)..addFont(rootBundle.load('assets/fonts/$file'))).load();
    }
  });
  setUp(() {
    folder = Directory.systemTemp.createTempSync('sign_screens');
    signatureStore = SignatureStore(folder: () async => folder);
  });
  tearDown(() => folder.deleteSync(recursive: true));

  Future<void> walk(AppTester app, String name) async {
    final tester = app.tester;
    Future<void> picture(String screen) async {
      await app.picture('sign $name $screen');
      expect(tester.takeException(), isNull);
    }

    Future<void> tapPage(Offset point) async {
      final page = find.byType(PageOverlay).first;
      await tester.tapAt(tester.getTopLeft(page) + point * tester.widget<PageOverlay>(page).scale);
      await app.settle();
    }

    Future<void> choose(String tooltip, String label) =>
        app.tap(find.byTooltip(tooltip).evaluate().isEmpty ? find.text(label) : find.byTooltip(tooltip));

    await app.open('form.pdf', tool: signTool);
    await picture('start');
    await tapPage(const Offset(150, 148));
    final typing = find.byType(EditableText).first;
    await tester.enterText(typing, 'Aishath');
    await app.settle();
    await picture('field');
    await tester.enterText(typing, 'އައިޝަތު');
    await app.settle();
    await picture('dhivehi');
    tester.view.viewInsets = FakeViewPadding(bottom: tester.view.physicalSize.height * 0.42);
    await app.settle();
    await picture('keyboard');
    tester.view.viewInsets = FakeViewPadding.zero;
    await app.settle();
    await app.tapText('Place it');
    await picture('placed');
    await choose('Add ticks', 'Tick');
    await tapPage(const Offset(300, 192));
    await picture('tick');
    await choose('Add a signature', 'Sign');
    await picture('signature');
    await app.tapText('Type');
    await tester.enterText(find.byType(TextField).last, 'Aishath');
    await app.settle();
    await app.tapButton('Blue ink');
    await app.tapText('Remember on this device');
    await picture('typed signature');
    await app.tapText('Add to the page');
    await waitForSignature(app);
    await tapPage(const Offset(200, 235));
    await picture('signed');
    await app.tapButton('Change the signature');
    await picture('saved signature');
    await tester.pageBack();
    await app.settle();
    await tapPage(const Offset(200, 148));
    await tester.enterText(find.byType(EditableText).first, 'އައިޝަތު');
    await app.settle();
    // On a computer, going back to reading does the same as Done.
    app.controller.finishTool().ignore();
    await app.settle();
    await picture('question');
    await app.tapText('Put it on the page');
    await waitForReader(app);
    expect(app.controller.tool, isNull);
    await picture('done');
  }

  for (final (name, size, text, isDark) in [
    ('phone', phone, 1.0, false),
    if (withDark) ('dark phone', phone, 1.0, true),
    ('small phone', smallPhone, 2.0, false),
    ('turned phone', const Size(844, 390), 1.0, false),
    ('tablet', tablet, 1.0, false),
  ]) {
    testWidgets('a $name', (tester) async {
      await walk(await AppTester.start(tester, size: size, text: text, isDark: isDark), name);
    });
  }

  for (final (name, size, text, isDark) in [
    ('computer', computer, 1.0, false),
    if (withDark) ('dark computer', computer, 1.0, true),
    ('small window', const Size(760, 600), 2.0, false),
  ]) {
    testWidgets('a $name', variant: onComputer, (tester) async {
      await walk(await AppTester.start(tester, size: size, text: text, isDark: isDark), name);
    });
  }
}

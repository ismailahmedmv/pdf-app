import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/files/app_storage_native.dart';
import 'package:pdf_app/sign/details_button.dart';
import 'package:pdf_app/sign/details_store.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import 'fakes.dart';

/// The name and the like that the person uses again in the next form.
void main() {
  final realEditor = pdfEditor;
  late Directory folder;
  late AppTester app;

  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('details');
    detailsStore = DetailsStore(storage: FolderStorage(() async => folder));
  });
  tearDown(() {
    pdfEditor = realEditor;
    detailsStore = DetailsStore();
    folder.deleteSync(recursive: true);
  });

  File file() => File(p.join(folder.path, 'details.json'));

  Future<FakeEditor> open(WidgetTester tester, {Size size = phone, double text = 1}) async {
    final editor = pdfEditor = FakeEditor(fields: formFields);
    app = await AppTester.start(tester, size: size, text: text);
    await app.open('form.pdf', tool: signTool);
    return editor;
  }

  Future<void> tapPage(WidgetTester tester, Offset point) async {
    final overlay = find.byType(PageOverlay).first;
    final scale = tester.widget<PageOverlay>(overlay).scale;
    await tester.tapAt(tester.getTopLeft(overlay) + point * scale);
    await app.settle();
  }

  String typed(WidgetTester tester) =>
      tester.widget<EditableText>(find.byType(EditableText).first).controller.text;

  test('keeps what it is asked to keep, the newest first, and no more than it says', () async {
    final store = detailsStore;
    expect(await store.load(), isEmpty);
    expect(await store.size(), 0);
    await store.add(' Mariyam Ali ');
    await store.add('12 Palm Road\nMalé');
    await store.add('Mariyam Ali');
    expect(await DetailsStore(storage: FolderStorage(() async => folder)).load(), [
      'Mariyam Ali',
      '12 Palm Road\nMalé',
    ]);
    expect(await store.size(), file().lengthSync());
    expect(
      [
        for (final text in ['', '  ', 'Mariyam Ali ', 'a' * 501, 'new']) store.takes(text),
      ],
      [
        ...[false, false, false, false],
        true,
      ],
    );
    await store.remove('Mariyam Ali');
    expect(store.texts.value, ['12 Palm Road\nMalé']);
    for (var i = 0; i < 25; i++) {
      await store.add('$i');
    }
    expect(store.texts.value, hasLength(DetailsStore.mostTexts));
    expect(store.texts.value.first, '24');
    await store.clear();
    expect(await store.load(), isEmpty);
    expect(await store.size(), 0);
  });

  test('a damaged file counts as something to delete', () async {
    for (final text in ['{', '{}', '[1]', 'null']) {
      file().writeAsStringSync(text);
      expect(await detailsStore.load(), isEmpty, reason: text);
      expect(await detailsStore.size(), greaterThan(0), reason: text);
    }
    await detailsStore.clear();
    expect(await detailsStore.size(), 0);
  });

  testWidgets('a name from one form is in the next one with two taps', (tester) async {
    var editor = await open(tester);
    await tapPage(tester, const Offset(150, 148));
    await app.tapButton('Your details');
    expect(find.textContaining('Type your name or address first.'), findsOneWidget);
    await tester.tapAt(const Offset(5, 300));
    await app.settle();
    await tester.enterText(find.byType(EditableText).first, 'Mariyam Ali');
    await app.settle();
    expect(file().existsSync(), isFalse, reason: 'nobody has asked for it');
    await app.tapButton('Your details');
    await app.picture('phone details remember');
    await app.tap(find.textContaining('Remember '));
    await app.until(file().existsSync);
    expect(find.textContaining('is kept only inside this app'), findsOneWidget);

    await tester.pumpWidget(const SizedBox());
    await app.settle();
    editor = await open(tester);
    await tapPage(tester, const Offset(150, 148));
    expect(typed(tester), isEmpty);
    await app.tapButton('Your details');
    await app.tap(find.textContaining('Mariyam Ali').last);
    expect(typed(tester), 'Mariyam Ali');
    // One step to undo, without what was typed before.
    await app.tapButton('Undo');
    expect(typed(tester), isEmpty);
    await app.tapButton('Redo');
    await app.tapText('Done');
    await app.until(() => editor.values.isNotEmpty);
    expect(editor.values.first.text, 'Mariyam Ali');
  });

  for (final (name, size, text) in [('phone', phone, 1.0), ('small phone', smallPhone, 2.0)]) {
    testWidgets('the menu is above the keyboard of a $name', variant: onAndroid, (tester) async {
      const kept = ['Mariyam Ali', '12 Palm Road, Malé', 'Teacher'];
      await tester.runAsync(() async {
        for (final text in kept) {
          await detailsStore.add(text);
        }
      });
      await open(tester, size: size, text: text);
      await tapPage(tester, const Offset(150, 148));
      tester.view.viewInsets = const FakeViewPadding(bottom: 300);
      await app.settle();
      await tester.enterText(find.byType(EditableText).first, 'Aishath');
      await app.settle();
      await app.tapButton('Your details');
      await app.picture('$name details above the keyboard');
      final menu = find.ancestor(of: find.textContaining('Teacher'), matching: find.byType(Scrollable)).first;
      expect(tester.getRect(menu).top, greaterThanOrEqualTo(0));
      expect(tester.getRect(menu).bottom, lessThanOrEqualTo(size.height - 300));
      expect(tester.testTextInput.isVisible, isTrue, reason: 'the keyboard stays');
      for (final entry in [...kept, 'Remember ']) {
        final row = find.ancestor(of: find.textContaining(entry), matching: find.byType(InkWell)).last;
        // A small screen has to scroll to the last ones.
        await tester.ensureVisible(row);
        await app.settle(2);
        expect(tester.getRect(row).bottom, lessThanOrEqualTo(size.height - 300), reason: entry);
        expect(row.hitTestable(), findsOneWidget, reason: entry);
      }
      expect(tester.takeException(), isNull);
      // So much keyboard leaves a small screen no room for the message that follows.
      if (size == smallPhone) return;
      await tester.tap(find.textContaining('Remember '));
      await app.until(() => detailsStore.texts.value.contains('Aishath'));
      expect(detailsStore.texts.value, contains('Aishath'));
      expect(tester.takeException(), isNull);
    });
  }

  for (final (name, size, text) in [('phone', phone, 1.0), ('small phone', smallPhone, 2.0)]) {
    testWidgets('the colours are above the keyboard of a $name', variant: onAndroid, (tester) async {
      await open(tester, size: size, text: text);
      final session = app.controller.work! as SignSession
        ..chooseTool(SignTool.text)
        ..placeAt(0, const Offset(150, 148));
      await app.settle();
      tester.view.viewInsets = const FakeViewPadding(bottom: 300);
      await app.settle();
      await app.tapButton('Ink colour');
      await app.picture('$name colours above the keyboard');
      for (final ink in InkColor.values) {
        final entry = find.text(app.words.colourName(ink.name));
        final row = find.ancestor(of: entry, matching: find.byType(InkWell)).first;
        await tester.ensureVisible(row);
        await app.settle(2);
        expect(tester.getRect(row).bottom, lessThanOrEqualTo(size.height - 300), reason: ink.name);
        expect(row.hitTestable(), findsOneWidget, reason: ink.name);
      }
      expect(tester.testTextInput.isVisible, isTrue, reason: 'the keyboard stays');
      await tester.tap(find.text(app.words.colourName(InkColor.values.last.name)));
      await app.settle();
      expect((session.ink, session.editing != null), (InkColor.values.last, true));
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('a text that is placed on the page takes it too', variant: onComputer, (tester) async {
    await tester.runAsync(() => detailsStore.add('އައިޝަތު'));
    final editor = await open(tester, size: computer);
    (app.controller.work! as SignSession)
      ..chooseTool(SignTool.text)
      ..placeAt(0, const Offset(300, 400));
    await app.settle();
    await app.tap(find.byType(DetailsButton));
    await app.picture('computer details');
    await app.tap(find.textContaining('އައިޝަތު').last);
    expect((app.controller.work! as SignSession).typedText, 'އައިޝަތު');
    app.controller.finishTool().ignore();
    await app.until(() => editor.stamps.isNotEmpty);
    expect(editor.stamps, hasLength(1));
  });

  testWidgets('says so when there is no room for all of it', variant: onComputer, (tester) async {
    await tester.runAsync(() => detailsStore.add('Road\n' * 90));
    await open(tester, size: computer);
    final session = app.controller.work! as SignSession
      ..chooseTool(SignTool.text)
      ..placeAt(0, const Offset(300, 400));
    await app.settle();
    session.editText('Malé');
    await app.tap(find.byType(DetailsButton));
    await app.tap(find.textContaining('Road').last);
    expect(find.textContaining('has no room for all of that text'), findsOneWidget);
    expect(session.typedText, 'Malé');
  });

  testWidgets('fits a small phone with large letters', variant: onAndroid, (tester) async {
    await tester.runAsync(() => detailsStore.add('Mariyam Ali, 12 Palm Road, Malé, Maldives ' * 3));
    await open(tester, size: smallPhone, text: 2);
    await tapPage(tester, const Offset(150, 148));
    await app.tapButton('Your details');
    expect(find.textContaining('12 Palm Road'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await app.picture('small phone details');
  });
}

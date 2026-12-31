import 'dart:async';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../edit/frames.dart';

/// What moves while somebody types in the tool to fill in and sign, frame by frame.
void main() {
  setUpAll(AppTester.prepare);
  late AppTester app;

  Offset onScreen(Offset point) {
    final page = find.byWidgetPredicate((widget) => widget is PageOverlay && widget.page == 0);
    return app.tester.getTopLeft(page) + point * app.tester.widget<PageOverlay>(page).scale;
  }

  SignSession session() => app.controller.work! as SignSession;

  /// Places a text on the first page.
  Future<Frames> type(
    WidgetTester tester,
    Offset at, {
    Size size = const Size(360, 800),
    double keyboard = 300,
  }) async {
    await AppTester.loadFonts(tester);
    app = await AppTester.start(tester, size: size);
    await app.openFile(a4Pages('tttttt'));
    app.controller.open(signTool, start: QuickTool.text).ignore();
    await app.until(() => find.byType(PageOverlay).evaluate().isNotEmpty);
    await app.settle();
    await tester.tapAt(onScreen(at));
    final frames = Frames(app, keyboard: keyboard);
    await frames.pass(60);
    await tester.enterText(find.byType(TextField), 'Aishath');
    await frames.pass(20);
    return frames;
  }

  testWidgets('the person can look at pages further on, and come back', (tester) async {
    final frames = await type(tester, const Offset(200, 260));
    expect(tester.testTextInput.isVisible, isTrue);
    final before = frames.top;
    var top = before;
    await frames.drag(
      1500,
      step: 12,
      look: () {
        expect(frames.top, greaterThanOrEqualTo(top - 0.5));
        top = frames.top;
      },
    );
    expect(top, greaterThan(before + 1000));
    await frames.drag(
      -1000,
      step: 12,
      look: () {
        expect(frames.top, lessThanOrEqualTo(top + 0.5));
        top = frames.top;
        expect(tester.testTextInput.isVisible, isFalse);
      },
    );
    await frames.drag(-400, step: 12);
    await tester.tap(find.byType(TextField));
    await frames.pass(40);
    expect(tester.testTextInput.isVisible, isTrue);
    expect(session().editing?.text, 'Aishath');
  });

  testWidgets('Done goes back to the whole width when nobody has zoomed', (tester) async {
    final frames = await type(tester, const Offset(200, 260));
    final near = frames.viewer.currentZoom;
    await tester.tap(find.text('Done'));
    await app.until(() => app.controller.tool == null);
    await frames.pass(60);
    expect(frames.viewer.currentZoom, lessThan(near * 0.6));
    expect(frames.viewer.visibleRect.width, moreOrLessEquals(frames.viewer.documentSize.width, epsilon: 1));
  });

  testWidgets('Done keeps the zoom that the person has chosen, also a near one', (tester) async {
    final frames = await type(tester, const Offset(200, 260));
    final near = frames.viewer.currentZoom;
    await frames.pinch(160);
    final chosen = frames.viewer.currentZoom;
    expect(chosen, greaterThan(near * 1.5));
    await tester.tap(find.text('Done'));
    await app.until(() => app.controller.tool == null);
    await frames.pass(60);
    expect(frames.viewer.currentZoom, moreOrLessEquals(chosen, epsilon: 0.01));
  });

  testWidgets('the pages glide on when the hint for beginners comes', (tester) async {
    final ends = <double>[];
    for (final isSlow in [false, true]) {
      final editor = SlowEditor.install();
      if (isSlow) editor.waitsForFields = Completer();
      app = await AppTester.start(tester, size: const Size(360, 800));
      await app.openFile(a4Pages('tttttt'));
      app.controller.open(signTool).ignore();
      await app.until(() => find.byType(PageOverlay).evaluate().isNotEmpty);
      await app.settle();
      final frames = Frames(app), height = Frames(app).pages.height;
      final hint = find.text('Choose what to add, then tap the page');
      expect(hint, isSlow ? findsNothing : findsOneWidget);
      await tester.flingFrom(frames.pages.center, const Offset(0, -200), 1500);
      await frames.pass(5);
      final top = frames.top;
      editor.waitsForFields?.complete();
      await frames.pass(120, () => expect(frames.pages.height, height));
      expect(frames.top, greaterThan(top + 100));
      expect(hint, findsOneWidget);
      ends.add(frames.top);
      await app.controller.dropTool();
      await tester.pumpWidget(const SizedBox());
    }
    expect(ends.last, moreOrLessEquals(ends.first, epsilon: 1));
  });

  group('who zooms out to see more of the page keeps that', () {
    for (final (what, act) in <(String, Future<void> Function(WidgetTester, Frames))>[
      ('with a new line', (tester, _) => tester.enterText(find.byType(TextField), 'Aishath\nMalé')),
      ('without the keyboard', (_, frames) async => frames.isKeyboardAway = true),
      ('when the phone turns', (tester, _) async => tester.view.physicalSize = const Size(800, 360)),
    ]) {
      testWidgets(what, (tester) async {
        final frames = await type(tester, const Offset(200, 260));
        final near = frames.viewer.currentZoom;
        await frames.pinch(-120);
        final chosen = frames.viewer.currentZoom;
        expect(chosen, lessThan(near * 0.8));
        await act(tester, frames);
        await frames.pass(60, () => expect(frames.viewer.currentZoom, lessThan(near * 0.8)));
        expect(session().editing, isNotNull);
      });
    }
  });

  for (final (size, keyboard) in [
    (const Size(640, 360), 210.0),
    (const Size(915, 412), 250.0),
    (const Size(640, 360), 180.0),
  ]) {
    final on = 'on its side, ${size.width.round()} wide, below $keyboard of keyboard';

    void expectInSight(WidgetTester tester, Frames frames, Finder finder) {
      final field = tester.getRect(finder), pages = frames.pages;
      expect(field.top, greaterThanOrEqualTo(pages.top - 0.5));
      expect(field.bottom, lessThanOrEqualTo(pages.bottom + 0.5));
      expect(tester.takeException(), isNull);
    }

    testWidgets('$on, the text is in sight', (tester) async {
      tester.view.padding = const FakeViewPadding(top: 24);
      tester.view.viewPadding = const FakeViewPadding(top: 24);
      final frames = await type(tester, const Offset(200, 100), size: size, keyboard: keyboard);
      await app.picture('sign on its side ${size.width.round()} $keyboard');
      expectInSight(tester, frames, find.byType(EditableText));
    });

    testWidgets('$on, the field is in sight', (tester) async {
      tester.view.padding = const FakeViewPadding(top: 24);
      tester.view.viewPadding = const FakeViewPadding(top: 24);
      await AppTester.loadFonts(tester);
      app = await AppTester.start(tester, size: size);
      await app.open('form.pdf', tool: signTool);
      await app.until(() => find.byType(EditableText).evaluate().isNotEmpty);
      final frames = Frames(app, keyboard: keyboard);
      await tester.tapAt(onScreen(const Offset(150, 148)));
      await frames.pass(60);
      await app.picture('sign field on its side ${size.width.round()} $keyboard');
      expect(session().activeField, isNotNull);
      expectInSight(tester, frames, find.byKey(ValueKey('field ${session().activeField!.id}')));
    });
  }
}

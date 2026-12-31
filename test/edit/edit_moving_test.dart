import 'dart:async';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/edit/edit_bar.dart';
import 'package:pdf_app/edit/edit_layer.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import 'edit_tester.dart';
import 'frames.dart';

const lowPhone = Size(360, 800);

/// What moves in the Edit tool, frame by frame.
void main() {
  setUpAll(AppTester.prepare);

  Future<Frames> start(
    WidgetTester tester, {
    String pages = 'tttttt',
    Size size = lowPhone,
    double text = 1,
    double keyboard = 300,
  }) async {
    await AppTester.loadFonts(tester);
    app = await AppTester.start(tester, size: size, text: text);
    await app.openFile(a4Pages(pages));
    app.controller.open(editTool).ignore();
    await app.until(() => find.byType(EditLayer).evaluate().isNotEmpty && session().itemsOn(0) != null);
    return Frames(app, keyboard: keyboard);
  }

  Finder patch(int page, String words) => find.byKey(
    ValueKey(
      'patch ${session().itemsOn(page)!.lines.firstWhere((line) => line.text.startsWith(words)).ids.first}',
    ),
  );

  group('the pages keep their size while others come into view', () {
    for (final (size, text) in [
      (lowPhone, 1.0),
      (const Size(412, 900), 1.0),
      (lowPhone, 1.3),
      (smallPhone, 2.0),
      (tablet, 1.0),
    ]) {
      testWidgets('on ${size.width.round()} with letters x$text', (tester) async {
        final frames = await start(tester, pages: 'tstet', size: size, text: text);
        final heights = <double>{};
        var notices = 0;
        await frames.drag(
          size.width * 1.42 * 3.5,
          step: 4,
          look: () {
            heights.add(frames.pages.height);
            notices += find.textContaining('This page is a scan').evaluate().length;
          },
        );
        expect(heights, hasLength(1));
        expect(notices, greaterThan(10));
        expect(find.text('Add text'), findsOneWidget);
        expect(tester.takeException(), isNull);
      });
    }
  });

  testWidgets('a scan that comes into view does not stop the pages', (tester) async {
    final tops = <double>[];
    for (final pages in ['tttttt', 'tstttt']) {
      final frames = await start(tester, pages: pages);
      await tester.fling(find.byType(EditLayer).first, const Offset(0, -300), 2500);
      await frames.pass(200);
      tops.add(frames.top);
      await tester.pumpWidget(const SizedBox());
    }
    expect(tops.first, greaterThan(600));
    expect(tops.last, moreOrLessEquals(tops.first, epsilon: 1));
  });

  testWidgets('the notice leaves most of a small phone with large letters to the page', (tester) async {
    await start(tester, pages: 's', size: smallPhone, text: 2);
    await app.picture('edit small phone scan');
    final notice = find.textContaining('This page is a scan');
    final box = tester.getRect(find.ancestor(of: notice, matching: find.byType(SingleChildScrollView)));
    final pages = tester.getRect(find.byType(EditLayer));
    expect(box.top - tester.getRect(find.byType(AppBar)).bottom, greaterThan(150));
    expect(pages.top, lessThan(box.top));
    // The rest of it is there too.
    await tester.dragFrom(box.center, const Offset(0, -600));
    await app.settle();
    expect(tester.getRect(notice).bottom, lessThanOrEqualTo(box.bottom));
    expect(find.text('Add text').hitTestable(), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  group('while typing', () {
    testWidgets('the person can look at pages further on, and come back', (tester) async {
      final frames = await start(tester);
      await tester.tapAt(onScreen(line('Line 9').box.center));
      await frames.pass(40);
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
      expect(session().editing, isNotNull);
      // The keyboard does not come up below the finger, and the pages stay where the person has put them.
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
      expect(session().editing!.text, startsWith('Line 9'));
      expect(frames.pages.contains(tester.getRect(find.byType(TextField)).centerLeft), isTrue);
    });

    testWidgets('the pages stay when the person puts the keyboard away', (tester) async {
      final frames = await start(tester);
      await tester.tapAt(onScreen(line('Line 13').box.center));
      await frames.pass(40);
      await frames.drag(300);
      final top = frames.top;
      frames.isKeyboardAway = true;
      await frames.pass(40, () => expect(frames.top, moreOrLessEquals(top, epsilon: 0.5)));
      // It comes back with a tap in the line, which it would cover.
      await frames.drag(-600);
      Rect field() => tester.getRect(find.byType(TextField));
      expect(field().bottom, greaterThan(tester.view.physicalSize.height - frames.keyboard - 60));
      await tester.tap(find.byType(TextField));
      frames.isKeyboardAway = false;
      await frames.pass(40);
      expect(field().top, greaterThanOrEqualTo(frames.pages.top));
      expect(field().bottom, lessThanOrEqualTo(frames.pages.bottom));
    });

    for (final (size, keyboard) in [
      (const Size(640, 360), 210.0),
      (const Size(800, 360), 210.0),
      (const Size(915, 412), 250.0),
      (const Size(640, 360), 180.0),
      (const Size(915, 412), 210.0),
    ]) {
      testWidgets(
        'on its side, ${size.width.round()} wide, below $keyboard of keyboard, the line is in sight',
        (tester) async {
          tester.view.padding = const FakeViewPadding(top: 24);
          tester.view.viewPadding = const FakeViewPadding(top: 24);
          final frames = await start(tester, size: size, keyboard: keyboard);
          await tester.tapAt(onScreen(line('Line 5').box.center));
          await frames.pass(60);
          await app.picture('edit on its side ${size.width.round()} $keyboard');
          final field = tester.getRect(find.byType(TextField)), pages = frames.pages;
          expect(field.top, greaterThanOrEqualTo(pages.top - 0.5));
          expect(field.bottom, lessThanOrEqualTo(pages.bottom + 0.5));
          expect(pages.top, greaterThanOrEqualTo(24));
          await tester.enterText(find.byType(TextField), 'New words');
          await frames.pass(20);
          // The bar at the top is there again without the keyboard.
          await tester.tap(find.byTooltip('Finish typing'));
          await frames.pass(40);
          expect(find.text('Done').hitTestable(), findsOneWidget);
          expect(tester.takeException(), isNull);
        },
      );
    }

    testWidgets('the bar at the top goes and comes without a jump', (tester) async {
      tester.view.padding = const FakeViewPadding(top: 24);
      tester.view.viewPadding = const FakeViewPadding(top: 24);
      final frames = await start(tester, size: const Size(800, 360), keyboard: 250);
      var top = frames.pages.top, line5 = onScreen(line('Line 5').box.topLeft).dy;
      final tops = <double>{};
      void look() {
        final (oldTop, old5) = (top, line5);
        tops.add(top = frames.pages.top);
        line5 = onScreen(line('Line 5').box.topLeft).dy;
        expect((top - oldTop).abs(), lessThan(12));
        // It moves faster when the line is brought into view.
        expect((line5 - old5).abs(), lessThan(30));
        // About as much as is left in the end.
        expect(frames.pages.height, greaterThan(18));
      }

      await tester.tapAt(onScreen(line('Line 5').box.center));
      await frames.pass(50, look);
      expect((tops.first, tops.last), (80, 24));
      tops.clear();
      await tester.tap(find.byTooltip('Finish typing'));
      await frames.pass(50, look);
      expect((tops.first, tops.last), (24, 80));
    });

    testWidgets('small letters are enlarged once, and Done goes back to the whole width', (tester) async {
      final frames = await start(tester);
      final whole = frames.viewer.currentZoom;
      await tester.tapAt(onScreen(line('Line 9').box.center));
      await frames.pass(60);
      final near = frames.viewer.currentZoom;
      expect(near, greaterThan(whole * 1.5));
      // Two fingers show more of the page.
      await frames.pinch(-120);
      final chosen = frames.viewer.currentZoom;
      expect(chosen, lessThan(near * 0.8));
      await tester.enterText(find.byType(TextField), 'New words');
      await frames.pass(40);
      expect(frames.viewer.currentZoom, moreOrLessEquals(chosen, epsilon: 0.001));
      await tester.tap(find.byTooltip('Finish typing'));
      await frames.pass(40);
      // The next line gets larger again.
      await tester.tapAt(onScreen(line('Line 12').box.centerLeft + const Offset(5, 0)));
      await frames.pass(60);
      expect(frames.viewer.currentZoom, moreOrLessEquals(near, epsilon: 0.001));
      await tester.tap(find.text('Done'));
      await app.until(() => app.controller.tool == null);
      await frames.pass(60);
      expect(frames.viewer.currentZoom, moreOrLessEquals(chosen, epsilon: 0.01));
    });

    testWidgets('Done goes back to the whole width when nobody has zoomed', (tester) async {
      final frames = await start(tester);
      final whole = frames.viewer.currentZoom;
      await tester.tapAt(onScreen(line('Line 9').box.center));
      await frames.pass(60);
      await tester.enterText(find.byType(TextField), 'New words');
      await frames.pass(10);
      await tester.tap(find.text('Done'));
      await app.until(() => app.controller.tool == null);
      await frames.pass(60);
      expect(frames.viewer.currentZoom, moreOrLessEquals(whole, epsilon: 0.001));
    });

    testWidgets('Done keeps the zoom that the person has chosen, also a near one', (tester) async {
      final frames = await start(tester);
      await tester.tapAt(onScreen(line('Line 9').box.center));
      await frames.pass(60);
      await tester.enterText(find.byType(TextField), 'New words');
      await frames.pass(20);
      final near = frames.viewer.currentZoom;
      await frames.pinch(160);
      final chosen = frames.viewer.currentZoom;
      expect(chosen, greaterThan(near * 1.5));
      await tester.tap(find.text('Done'));
      await app.until(() => app.controller.tool == null);
      await frames.pass(60);
      expect(frames.viewer.currentZoom, moreOrLessEquals(chosen, epsilon: 0.01));
    });
  });

  testWidgets('the old words do not come back with their page', (tester) async {
    final frames = await start(tester);
    await tester.tapAt(onScreen(line('Line 9').box.center));
    await frames.pass(40);
    await tester.enterText(find.byType(TextField), 'New words');
    await frames.pass(20);
    await tester.tap(find.byTooltip('Finish typing'));
    await frames.pass(40);
    expect(patch(0, 'Line 9'), findsOneWidget);
    await frames.drag(2600, step: 20);
    final first = find.byWidgetPredicate((widget) => widget is EditLayer && widget.page == 0);
    expect(first, findsNothing);
    var seen = 0;
    await frames.drag(
      -2600,
      step: 20,
      look: () {
        if (first.evaluate().isEmpty) return;
        seen++;
        expect(patch(0, 'Line 9'), findsOneWidget);
      },
    );
    expect(seen, greaterThan(10));
  });

  for (final (size, text) in [
    (lowPhone, 1.0),
    (lowPhone, 1.6),
    (smallPhone, 1.0),
    (smallPhone, 2.0),
    (const Size(800, 360), 1.0),
    (tablet, 1.0),
  ]) {
    testWidgets('all of the last page can be seen above what the app says about it, on ${size.width.round()} '
        'x ${size.height.round()} with letters x$text', (tester) async {
      final frames = await start(tester, pages: 'ts', size: size, text: text);
      final says = find.textContaining('This page is a scan');
      await frames.drag(size.width * 3, step: 20);
      expect(says, findsOneWidget);
      double end() =>
          tester.getRect(find.byWidgetPredicate((widget) => widget is EditLayer && widget.page == 1)).bottom;
      expect(end(), lessThanOrEqualTo(tester.getRect(find.byType(EditNoticeBox)).top + 0.5));
      await app.picture('edit end ${size.width.round()} x$text');
      // A finger on it moves the pages, unless there is more to read in it. A tap reaches nothing behind it.
      if (text == 1) {
        await frames.drag(-150);
        final top = frames.top, middle = tester.getCenter(says);
        final finger = await tester.startGesture(middle);
        for (var i = 0; i < 20; i++) {
          await finger.moveBy(const Offset(0, -5));
          await frames.pass(1);
        }
        await finger.up();
        await frames.pass(30);
        expect(frames.top, greaterThan(top + 20));
        await tester.tapAt(middle);
        await frames.pass(20);
        expect(session().selected, isNull);
        await tester.tapAt(tester.getRect(find.byType(EditNoticeBox)).topCenter - const Offset(0, 40));
        await frames.pass(20);
        expect(session().selected, isNotNull);
      }
    });
  }

  group('on a page that takes long to draw', () {
    testWidgets('a deleted line goes at once', (tester) async {
      final editor = SlowEditor.install()..waits = Completer();
      final frames = await start(tester);
      final old = line('Line 9');
      Rect at() => Rect.fromPoints(onScreen(old.box.topLeft), onScreen(old.box.bottomRight));
      await tester.tapAt(onScreen(old.box.center));
      await frames.pass(40);
      expect(await frames.ink(at()), greaterThan(20));
      await tester.tap(find.byTooltip('Delete line'));
      await frames.pass(1);
      expect(await frames.ink(at()), 0);
      editor.waits!.complete();
      await frames.pass(40);
      expect(await frames.ink(at()), 0);
    });

    testWidgets('new letters are in sight at once, and stay', (tester) async {
      final editor = SlowEditor.install()..waits = Completer();
      final frames = await start(tester);
      final old = line('Line 9');
      await tester.tapAt(onScreen(old.box.center));
      await frames.pass(40);
      Color letters() => tester.widget<TextField>(find.byType(TextField)).style!.color!;
      // The old words are in sight themselves until then.
      expect(letters().a, 0);
      await tester.enterText(find.byType(TextField), 'l');
      await frames.pass(1);
      expect(letters().a, 1);
      // Nothing is left of the old words beside the new one.
      Rect at(Rect box) => Rect.fromPoints(onScreen(box.topLeft), onScreen(box.bottomRight));
      final beside = Rect.fromLTRB(old.box.left + 12, old.box.top, old.box.left + 100, old.box.bottom);
      expect(await frames.ink(at(beside)), 0);
      await tester.enterText(find.byType(TextField), 'New words');
      await tester.tap(find.byTooltip('Finish typing'));
      await frames.pass(1);
      expect(await frames.ink(at(old.box)), greaterThan(20));
      editor.waits!.complete();
      await frames.pass(40);
      expect(patch(0, 'Line 9'), findsOneWidget);
      expect(await frames.ink(at(old.box)), greaterThan(20));
    });

    testWidgets('a line that was only looked at stays in sight', (tester) async {
      final editor = SlowEditor.install();
      final frames = await start(tester);
      final old = line('Line 9');
      await tester.tapAt(onScreen(old.box.center));
      // The first picture is there, and a sharper one for the new zoom is on its way.
      for (var i = 0; i < 60 && patch(0, 'Line 9').evaluate().isEmpty; i++) {
        await frames.pass(1);
      }
      editor.waits = Completer();
      await frames.pass(40);
      await tester.tap(find.byTooltip('Finish typing'));
      await frames.pass(1);
      for (var i = 0; i < 3; i++) {
        final box = Rect.fromPoints(onScreen(old.box.topLeft), onScreen(old.box.bottomRight));
        expect(await frames.ink(box), greaterThan(20));
        await frames.pass(2);
      }
      editor.waits!.complete();
      await frames.pass(20);
    });
  });

  testWidgets('a zoom builds no line again, and a screen reader finds each where it is', (tester) async {
    final handle = tester.ensureSemantics();
    final frames = await start(tester);
    Iterable<Semantics> targets() => tester
        .widgetList<Semantics>(
          find.descendant(of: find.byType(EditLayer).first, matching: find.byType(Semantics)),
        )
        .where((widget) => widget.properties.hintOverrides?.onTapHint == 'edit');
    final before = targets().toList();
    expect(before.length, session().itemsOn(0)!.lines.length);
    frames.viewer.zoomUp().ignore();
    await frames.pass(30);
    final after = targets().toList();
    expect([for (final (i, widget) in after.indexed) identical(widget, before[i])], everyElement(isTrue));
    // Those out of sight are left out by the system.
    final height = frames.pages.center.dy;
    final seen = session().itemsOn(0)!.lines.lastWhere((line) => onScreen(line.box.bottomLeft).dy < height);
    final node = find.semantics.byPredicate(
      (node) => node.label == seen.text && node.flagsCollection.isButton,
    );
    final box = seen.box;
    var rect = node.evaluate().single.rect;
    for (var up = node.evaluate().single; up.parent != null; up = up.parent!) {
      if (up.transform case final transform?) rect = MatrixUtils.transformRect(transform, rect);
    }
    expect(rect.top, moreOrLessEquals(onScreen(box.topLeft).dy, epsilon: 1));
    expect(rect.bottom, moreOrLessEquals(onScreen(box.bottomLeft).dy, epsilon: 1));
    handle.dispose();
  });
}

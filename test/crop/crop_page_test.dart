import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/crop/crop_frame.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

/// A sheet of A4, which most pages of the guide are. Its fifth page lies on its side.
const _sheet = Size(595, 842);

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    int page = 1,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    app.controller.reader!.pages.goToPage(page);
    await app.settle();
    app.controller.open(cropTool).ignore();
    await app.settle();
    return app;
  }

  Rect frameOf(WidgetTester tester, int page) =>
      tester.getRect(find.byWidgetPredicate((widget) => widget is CropFrame && widget.page == page));

  /// Drags a corner of the page in view by a part of the page.
  Future<void> drag(AppTester app, String corner, Offset by, {int page = 1}) async {
    final frame = frameOf(app.tester, page).size;
    await app.tester.drag(find.bySemanticsLabel(corner), Offset(by.dx * frame.width, by.dy * frame.height));
    await app.settle(4);
  }

  List<Size> sizes(AppTester app) => [for (final page in app.controller.file.document.pages) page.size];

  void expectSize(Size size, Size expected) {
    expect(size.width, moreOrLessEquals(expected.width, epsilon: 1.5));
    expect(size.height, moreOrLessEquals(expected.height, epsilon: 1.5));
  }

  testWidgets('a quick tap on the arrow does no harm while the pages come', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    app.controller.open(cropTool).ignore();
    var taps = 0;
    for (var i = 0; i < 60; i++) {
      await tester.pump(const Duration(milliseconds: 16));
      final next = find.byTooltip('Next page').hitTestable();
      if (next.evaluate().isEmpty) {
        await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 5)));
        continue;
      }
      await tester.tap(next);
      if (++taps == 5) break;
    }
    expect((taps, tester.takeException()), (5, null));
    await app.settle();
  });

  testWidgets('dragging the corners crops all pages, each by the same part', (tester) async {
    final app = await start(tester);
    // The whole page is in sight, and so are its corners.
    expect(tester.getRect(find.bySemanticsLabel('Bottom right corner')).bottom, lessThan(600));
    await drag(app, 'Top left corner', const Offset(0.2, 0.1));
    await drag(app, 'Bottom right corner', const Offset(-0.1, -0.3));
    await app.picture('crop phone');
    await app.tapText('Done');
    final changed = sizes(app);
    expect(changed, hasLength(12));
    expectSize(changed.first, Size(_sheet.width * 0.7, _sheet.height * 0.6));
    expectSize(changed[4], Size(_sheet.height * 0.7, _sheet.width * 0.6));
    expectSize(changed.last, changed.first);
    expect(app.controller.tool, isNull);
    await app.picture('crop phone done');
    await app.saveCopy();
    expect(app.files.done, ['save guide cropped.pdf']);
  });

  testWidgets('a drag is one step back, and nothing is left to keep then', (tester) async {
    final app = await start(tester);
    final work = app.controller.work!;
    expect((work.canUndo, work.hasChanges), (false, false));
    final gesture = await tester.startGesture(tester.getCenter(find.bySemanticsLabel('Top left corner')));
    for (var i = 0; i < 5; i++) {
      await gesture.moveBy(const Offset(10, 10));
      await tester.pump();
    }
    await gesture.up();
    expect((work.canUndo, work.hasChanges), (true, true));
    await app.tapButton('Undo');
    expect((work.canUndo, work.canRedo, work.hasChanges), (false, true, false));
    await app.tapButton('Redo');
    expect(work.hasChanges, isTrue);
    await app.tapButton('Undo');
    await app.tapButton('Close without keeping');
    expect(app.controller.tool, isNull);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('a drag ends at its last place when the phone is turned', (tester) async {
    final app = await start(tester);
    final work = app.controller.work! as CropWork;
    final corner = await tester.startGesture(tester.getCenter(find.bySemanticsLabel('Top left corner')));
    await corner.moveBy(const Offset(50, 80));
    await tester.pump();
    final part = work.partOf(1);
    expect(part.topLeft, isNot(Offset.zero));
    tester.view.physicalSize = phone.flipped;
    await app.settle();
    await corner.moveBy(const Offset(40, 40));
    await corner.up();
    await app.settle(2);
    expect(work.partOf(1), part);
    // The next one works again.
    await drag(app, 'Bottom right corner', const Offset(-0.1, -0.1));
    expect(work.partOf(1).topLeft, part.topLeft);
    expect(work.partOf(1).bottomRight, isNot(const Offset(1, 1)));
  });

  testWidgets('a touchpad on a corner scrolls the pages', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    final work = app.controller.work! as CropWork;
    double top() => app.controller.pages!.viewer.visibleRect.top;
    final before = top();
    final at = tester.getCenter(find.bySemanticsLabel('Bottom left corner'));
    final touchpad = await tester.createGesture(kind: PointerDeviceKind.trackpad);
    await touchpad.panZoomStart(at);
    for (var i = 1; i <= 5; i++) {
      await touchpad.panZoomUpdate(at, pan: Offset(0, -10.0 * i));
      await tester.pump();
    }
    await touchpad.panZoomEnd();
    await app.settle();
    expect(top(), greaterThan(before + 20));
    expect(work.partOf(1), CropWork.wholePage);
    final after = top();
    final mouse = TestPointer(1, PointerDeviceKind.mouse)
      ..hover(tester.getCenter(find.bySemanticsLabel('Bottom left corner')));
    await tester.sendEventToBinding(mouse.scroll(const Offset(0, 50)));
    await app.settle();
    expect(top(), greaterThan(after + 5));
  });

  testWidgets('one page at a time can have its own frame', (tester) async {
    final app = await start(tester, page: 3);
    expect(find.text('Page 3 of 12'), findsOneWidget);
    await app.tap(find.bySemanticsLabel('This page'));
    await drag(app, 'Top left corner', const Offset(0.5, 0), page: 3);
    await app.tapButton('Next page');
    expect(find.text('Page 4 of 12'), findsOneWidget);
    await drag(app, 'Bottom left corner', const Offset(0, -0.5), page: 4);
    await app.picture('crop phone two frames');
    await app.tapText('Done');
    final changed = sizes(app);
    expectSize(changed[1], _sheet);
    expectSize(changed[2], Size(_sheet.width / 2, _sheet.height));
    expectSize(changed[3], Size(_sheet.width, _sheet.height / 2));
  });

  testWidgets('some pages can be typed or tapped, and get the frame that is there', (tester) async {
    final app = await start(tester);
    await drag(app, 'Top left corner', const Offset(0.5, 0));
    await app.tap(find.bySemanticsLabel('Some pages'));
    expect(tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Choose pages')).enabled, isFalse);
    await tester.enterText(find.byType(TextField), '1-20');
    await app.settle(2);
    expect(find.text('This file has pages 1 to 12.'), findsOneWidget);
    await tester.enterText(find.byType(TextField), '2-4');
    await app.settle(2);
    await app.tap(find.bySemanticsLabel('Page 3'));
    await app.tap(find.bySemanticsLabel('Page 8'));
    expect(find.text('2, 4, 8'), findsOneWidget);
    await app.picture('crop phone some');
    await app.tapText('Use 3 pages');
    expect(find.text('Pages 2, 4, 8'), findsOneWidget);
    expect(find.text('Page 1 is not one of them and stays as it is.'), findsOneWidget);
    expect(find.bySemanticsLabel('Top left corner'), findsNothing);
    await app.picture('crop phone some chosen');

    // Turning back changes nothing.
    await app.tapText('Change');
    await app.tapButton('Close');
    expect(find.text('Pages 2, 4, 8'), findsOneWidget);
    await app.tapText('Done');
    expect(
      [
        for (final (index, size) in sizes(app).indexed)
          if (size.width < 400) index + 1,
      ],
      [2, 4, 8],
    );
  });

  testWidgets('works with buttons instead of dragging', (tester) async {
    final app = await start(tester);
    await app.tapText('Use buttons instead');
    expect(find.text('0%'), findsNWidgets(4));
    for (var i = 0; i < 5; i++) {
      await app.tapButton('Cut more off at the bottom');
    }
    await app.tapButton('Cut less off at the bottom');
    expect(find.text('8%'), findsOneWidget);
    await app.picture('crop phone buttons');
    // Taps in a row are one step.
    app.controller.undo();
    await app.settle(2);
    expect(find.text('0%'), findsNWidgets(4));
    app.controller.redo();
    await app.tapText('Done');
    expectSize(sizes(app).first, Size(_sheet.width, _sheet.height * 0.92));
  });

  testWidgets('on a computer it works with the keyboard', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    expect(find.widgetWithText(FilledButton, 'Crop pages'), findsOneWidget);
    Focus.of(
      tester.element(
        find.descendant(of: find.bySemanticsLabel('Bottom right corner'), matching: find.byType(MouseRegion)),
      ),
    ).requestFocus();
    await app.settle(2);
    for (var i = 0; i < 10; i++) {
      await tester.sendKeyEvent(LogicalKeyboardKey.arrowLeft);
    }
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowUp);
    await app.settle(2);
    await app.picture('crop computer');
    await app.tapText('Start again');
    expect(find.widgetWithText(FilledButton, 'Crop pages'), findsOneWidget);
    app.controller.undo();
    await app.settle(2);
    await app.tapText('Crop 12 pages');
    expectSize(sizes(app).first, Size(_sheet.width * 0.9, _sheet.height * 0.99));
    expect(app.controller.tool, isNull);
  });

  testWidgets('a frame cannot become too small, or leave the page', (tester) async {
    final app = await start(tester);
    await drag(app, 'Top left corner', const Offset(2, 2));
    await app.tapText('Done');
    expectSize(sizes(app).first, _sheet * 0.05);
    expect(tester.takeException(), isNull);
  });

  testWidgets('reading goes on at the page that was cropped, in full width', (tester) async {
    final app = await start(tester, page: 7);
    await drag(app, 'Top left corner', const Offset(0.1, 0.1), page: 7);
    await app.tapText('Done');
    final pages = app.controller.reader!.pages;
    expect(pages.page.value, 7);
    expect(
      pages.viewer.currentZoom * pages.viewer.documentSize.width,
      moreOrLessEquals(phone.width, epsilon: 1),
    );
  });

  testWidgets('a file with one page has no pages to choose', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('engine/clipped.pdf', tool: cropTool);
    expect(find.text('All pages'), findsNothing);
    expect(find.byTooltip('Next page'), findsNothing);
    await drag(app, 'Top left corner', const Offset(0.5, 0.5));
    await app.tapText('Done');
    expectSize(sizes(app).single, const Size(150, 200));
  });

  testWidgets('a phone on its side has the choices beside the page', (tester) async {
    final app = await start(tester, size: phone.flipped);
    final page = tester.getRect(find.byType(CropFrame).first);
    expect(page.height, greaterThan(250));
    expect(tester.getRect(find.text('Use buttons instead')).left, greaterThan(page.right));
    await app.picture('crop side');
    await drag(app, 'Top left corner', const Offset(0.1, 0.1));
    await app.tapText('Done');
    expect(app.controller.file.isChanged, isTrue);
    expect(tester.takeException(), isNull);
  });

  for (final (name, size, text) in [('tablet', tablet, 1.0), ('small', smallPhone, 2.0)]) {
    testWidgets('fits on a $name screen', (tester) async {
      final app = await start(tester, size: size, text: text, isDark: true);
      await drag(app, 'Top left corner', const Offset(0.1, 0.1));
      await app.picture('crop $name');
      await app.tapText('Use buttons instead');
      await app.picture('crop $name buttons');
      await app.tap(find.bySemanticsLabel('Some pages'));
      await app.picture('crop $name some');
      expect(tester.takeException(), isNull);
    });
  }
}

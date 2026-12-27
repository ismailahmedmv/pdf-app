import 'dart:math';

import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/same_place.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';
import 'fakes.dart';

const a4 = Size(595, 842);
const a4Sideways = Size(842, 595);
const letter = Size(612, 792);
const a6 = Size(298, 420);

const drawing = DrawnSignature(
  size: Size(200, 50),
  ink: InkColor.blue,
  strokes: [
    [Offset(5, 40), Offset(60, 8), Offset(100, 40), Offset(195, 10)],
  ],
);

void main() {
  setUpAll(() async {
    await AppTester.prepare();
    await (FontLoader(
      'Noto Sans Thaana',
    )..addFont(rootBundle.load('assets/fonts/NotoSansThaana-Regular.ttf'))).load();
  });

  group('the same place', () {
    Rect on(Size to, Rect rect, {Size from = a4}) => samePlace(rect, from, rect.size, to) & rect.size;

    test('of a signature at the bottom right keeps the margins, upright, sideways and on Letter', () {
      final signature = Rect.fromLTWH(a4.width - 150 - 50, a4.height - 40 - 60, 150, 40);
      for (final page in [a4, a4Sideways, letter]) {
        final there = on(page, signature);
        expect((page.width - there.right, page.height - there.bottom), (50, 60));
      }
      // And back.
      expect(on(a4, on(a4Sideways, signature), from: a4Sideways), signature);
    });

    test('keeps the distance to the nearest corner, and what is centred in the middle', () {
      const corner = Rect.fromLTWH(30, 20, 100, 20);
      expect(on(a4Sideways, corner), corner);
      final centred = Rect.fromCenter(center: a4.center(Offset.zero), width: 200, height: 40);
      for (final page in [a4Sideways, letter, a6]) {
        expect((on(page, centred).center - page.center(Offset.zero)).distance, lessThan(0.01));
      }
      // Centred at the bottom.
      final below = on(a4Sideways, Rect.fromLTWH(222.5, 790, 150, 40));
      expect((below.center.dx, a4Sideways.height - below.bottom), (421, 12));
    });

    test('is always on the page', () {
      for (final rect in [
        const Rect.fromLTWH(140, 400, 298, 20),
        const Rect.fromLTWH(5, 200, 50, 50),
        const Rect.fromLTWH(540, 640, 50, 200),
      ]) {
        final there = on(a6, rect);
        expect((Offset.zero & a6).expandToInclude(there), Offset.zero & a6);
      }
    });
  });

  group('the session', () {
    SignSession session([List<Size> pages = const [a4, a4Sideways, letter, a6]]) =>
        SignSession(pageSize: (page) => pages[page], fields: const []);

    test('repeats a signature on other pages, as one step to undo', () {
      final s = session()
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(470, 780));
      final first = s.selected!;
      expect(s.repeatSelected([0, 1, 2, 3]), 3);
      expect([for (final item in s.items) item.page], [0, 1, 2, 3]);
      expect({for (final item in s.items) item.id}, hasLength(4));
      expect({for (final item in s.items) item.look}, hasLength(1));
      expect(s.selected?.id, first.id);
      expect(s.items[1].rect.right, closeTo(a4Sideways.width - (a4.width - first.rect.right), 0.01));

      // Each can be moved and deleted by itself.
      s
        ..select(s.items[1].id)
        ..moveSelectedTo(const Offset(10, 10))
        ..select(s.items[2].id)
        ..deleteSelected();
      expect([for (final item in s.items) item.page], [0, 1, 3]);
      expect(s.items.first.rect, first.rect);
      s
        ..undo()
        ..undo();
      expect(s.items, hasLength(4));
      s.undo();
      expect(s.items.single.id, first.id);
      s.redo();
      expect(s.items, hasLength(4));
    });

    test('puts no second one where it is already', () {
      final s = session()
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(470, 780))
        ..repeatSelected([1]);
      expect(s.repeatSelected([1, 2]), 1);
      final steps = s.canUndo;
      expect((s.repeatSelected([0, 1, 2]), steps), (0, true));
      expect(s.items, hasLength(3));
      // Another colour makes no difference, but another place does.
      s
        ..setInk(InkColor.red)
        ..repeatSelected([1]);
      expect(s.items, hasLength(3));
      s
        ..select(s.items[1].id)
        ..moveSelectedTo(const Offset(10, 10))
        ..select(s.items.first.id);
      expect(s.repeatSelected([1]), 1);
      // Another text at the same place is not the same.
      s
        ..chooseTool(SignTool.date)
        ..placeAt(0, const Offset(100, 100), today: '26/12/2026')
        ..repeatSelected([1])
        ..chooseTool(SignTool.date)
        ..placeAt(0, const Offset(100, 100), today: '27/12/2026');
      expect(s.repeatSelected([1]), 1);
    });

    test('makes an item smaller only for a page that has too little room', () {
      final s = session()
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(300, 400))
        ..resizeSelectedTo(const Size(400, 0))
        ..repeatSelected([1, 3]);
      expect(s.items[1].size, s.items[0].size);
      expect(s.items[2].size.width, a6.width);
      s
        ..chooseTool(SignTool.text)
        ..placeAt(0, const Offset(20, 100))
        ..editText('A line that is much too long for a small page. ' * 2)
        ..finishEditing()
        ..repeatSelected([3])
        ..moveSelectedToPage(2);
      for (final item in s.items) {
        final page = Offset.zero & [a4, a4Sideways, letter, a6][item.page];
        expect(
          page.inflate(0.02).expandToInclude(item.rect),
          page.inflate(0.02),
          reason: item.label(englishWords),
        );
      }
      expect((s.selected!.page, (s.selected! as TextItem).fontSize), (2, 12));
    });

    test('does so on thousands of pages without delay', () {
      final s = session([for (var i = 0; i < 5000; i++) i.isEven ? a4 : letter])
        ..chooseTool(SignTool.text)
        ..placeAt(0, const Offset(400, 800))
        ..editText('ދިވެހި')
        ..finishEditing();
      final watch = Stopwatch()..start();
      expect(s.repeatSelected([for (var page = 0; page < 5000; page++) page]), 4999);
      expect(s.repeatSelected([for (var page = 0; page < 5000; page++) page]), 0);
      expect(watch.elapsed, lessThan(const Duration(seconds: 3)));
    });

    test('moves an item to the same place on another page, on top and as one step', () {
      final s = session()
        ..chooseTool(SignTool.tick)
        ..placeAt(0, const Offset(560, 800))
        ..placeAt(1, const Offset(20, 30))
        ..chooseTool(null);
      s
        ..select(s.items.first.id)
        ..moveSelectedToPage(1);
      expect([for (final item in s.items) item.page], [1, 1]);
      expect(s.items.last.id, s.selected!.id);
      expect(s.items.last.rect.center, const Offset(842 - 35, 595 - 42));
      s.moveSelectedToPage(1);
      s.undo();
      expect([for (final item in s.items) item.page], [0, 1]);
    });
  });

  // Upright, sideways, Letter, small and turned by the file, which makes it sideways too.
  PdfFile mixed() => pdfWithPages('mixed.pdf', [
    '/MediaBox[0 0 595 842]',
    '/MediaBox[0 0 842 595]',
    '/MediaBox[0 0 612 792]',
    '/MediaBox[0 0 298 420]',
    '/MediaBox[0 0 595 842]/Rotate 90',
    '/MediaBox[0 0 595 842]',
  ]);

  Future<AppTester> open(
    WidgetTester tester, {
    PdfFile? file,
    Size size = phone,
    double text = 1,
    bool isDark = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.openFile(file ?? mixed());
    app.controller.open(signTool).ignore();
    await app.settle();
    return app;
  }

  group('dragging', () {
    late AppTester app;
    SignSession session() => app.controller.work! as SignSession;
    PdfViewerController viewer() => app.tester.widget<PdfViewer>(find.byType(PdfViewer).last).controller!;
    Offset onScreen(int page, Offset point) {
      final place = viewer().layout.pageLayouts[page];
      return viewer().documentToGlobal(
        place.topLeft + point * (place.width / viewer().document.pages[page].width),
      )!;
    }

    Rect frame() => app.tester.getRect(find.byKey(const Key('move')));

    testWidgets('over the edge puts the item on the next page', variant: onComputer, (tester) async {
      app = await open(tester, size: computer);
      viewer().goToPage(pageNumber: 2, anchor: PdfPageAnchor.center).ignore();
      await app.settle();
      session()
        ..chooseSignature(drawing)
        ..placeAt(1, const Offset(400, 540));
      await app.settle(2);
      final item = session().selected!;
      final start = onScreen(1, item.rect.center);
      final hold = await tester.startGesture(start, kind: PointerDeviceKind.mouse);
      // It follows over the gap between the pages, where it is on none of them.
      final gap = Offset(start.dx, onScreen(1, const Offset(0, 595)).dy + 4);
      await hold.moveTo(gap);
      await tester.pump();
      expect((frame().center - gap).distance, lessThan(1));
      expect(find.byKey(ValueKey('item ${item.id}')), findsNothing);
      await app.picture('sign other pages gap');
      final target = onScreen(2, const Offset(300, 60));
      await hold.moveTo(target);
      await tester.pump();
      expect((frame().center - target).distance, lessThan(1));
      // As large as it is on that page.
      final scale = viewer().layout.pageLayouts[2].width / 612 * viewer().currentZoom;
      expect(frame().width, closeTo(item.size.width * scale, 0.1));
      await hold.up();
      await app.settle(2);
      final moved = session().selected!;
      expect((moved.id, moved.page, moved.size), (item.id, 2, item.size));
      expect((moved.rect.center - const Offset(300, 60)).distance, lessThan(0.5));
      expect(find.byKey(ValueKey('item ${item.id}')), findsOneWidget);

      // The keys still move and delete it.
      await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
      expect(session().selected!.rect.left, closeTo(moved.rect.left + 0.2 * 72 / 2.54, 0.01));
      await tester.sendKeyEvent(LogicalKeyboardKey.delete);
      expect(session().items, isEmpty);
      session()
        ..undo()
        ..undo();
      expect(session().items.single.page, 2);
      // One drag was one step.
      session().undo();
      expect(session().items.single.rect, item.rect);
      expect(tester.takeException(), isNull);
    });

    testWidgets('keeps the item inside the page where it is put down', (tester) async {
      app = await open(tester);
      session()
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(300, 300));
      await app.settle(2);
      await tester.dragFrom(onScreen(0, const Offset(300, 300)), const Offset(-400, 0));
      await app.settle(2);
      expect((session().selected!.page, session().selected!.rect.left), (0, 0));
      expect(session().selected!.rect.center.dy, closeTo(300, 0.5));
    });

    testWidgets('ends at its last place when the phone is turned', (tester) async {
      app = await open(tester);
      session()
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(300, 300));
      await app.settle(2);
      final hold = await tester.startGesture(onScreen(0, const Offset(300, 300)));
      for (var i = 0; i < 3; i++) {
        await hold.moveBy(const Offset(0, 40));
        await tester.pump();
      }
      final point = frame().center;
      tester.view.physicalSize = phone.flipped;
      await app.settle();
      final item = session().selected!;
      expect(item.rect.center.dx, closeTo(300, 0.5));
      expect(item.rect.center.dy, greaterThan(400));
      // The finger is somewhere else on the page now, and carries nothing.
      await hold.moveTo(point + const Offset(60, -200));
      await tester.pump();
      await hold.up();
      await app.settle(2);
      expect(session().selected!.rect, item.rect);
      expect(find.byKey(ValueKey('item ${item.id}')), findsOneWidget);

      viewer().goToPage(pageNumber: 1, anchor: PdfPageAnchor.bottom).ignore();
      await app.settle();
      final corner = await tester.startGesture(tester.getCenter(find.byKey(const Key('resize'))));
      await corner.moveBy(const Offset(30, 0));
      await tester.pump();
      final larger = session().selected!.rect;
      expect(larger.width, greaterThan(item.rect.width));
      tester.view.physicalSize = phone;
      await app.settle();
      await corner.moveBy(const Offset(-40, 0));
      await corner.up();
      await app.settle(2);
      expect(session().selected!.rect, larger);
      // Each was one step.
      session().undo();
      expect(session().selected!.rect, item.rect);
      session().undo();
      expect(session().selected!.rect.center.dy, closeTo(300, 0.5));
      expect(tester.takeException(), isNull);
    });

    testWidgets('with a touchpad scrolls the pages instead', variant: onComputer, (tester) async {
      app = await open(tester, size: computer);
      session()
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(300, 300));
      await app.settle(2);
      final rect = session().selected!.rect;
      for (final part in ['move', 'resize']) {
        final top = viewer().visibleRect.top;
        final at = tester.getCenter(find.byKey(Key(part)));
        final touchpad = await tester.createGesture(kind: PointerDeviceKind.trackpad);
        await touchpad.panZoomStart(at);
        for (var i = 1; i <= 5; i++) {
          await touchpad.panZoomUpdate(at, pan: Offset(0, -10.0 * i));
          await tester.pump();
        }
        await touchpad.panZoomEnd();
        await app.settle();
        expect(viewer().visibleRect.top, closeTo(top + 50 / viewer().currentZoom, 1), reason: part);
        expect(session().selected!.rect, rect);
      }
    });

    testWidgets('near the edge of the screen scrolls, down and back up', (tester) async {
      app = await open(tester);
      session()
        ..chooseTool(SignTool.text)
        ..placeAt(0, const Offset(300, 300))
        ..editText('ދިވެހި')
        ..finishEditing();
      await app.settle(2);
      final view = tester.getRect(find.byType(PdfViewer).last);
      final start = frame().center;
      final hold = await tester.startGesture(start);
      Future<void> stay(Offset point, int frames) async {
        await hold.moveTo(point);
        for (var i = 0; i < frames; i++) {
          await tester.pump(const Duration(milliseconds: 16));
        }
      }

      // Nothing scrolls in the middle.
      final top = viewer().visibleRect.top;
      await stay(start + const Offset(0, 40), 20);
      expect(viewer().visibleRect.top, top);
      final low = Offset(start.dx, view.bottom - 10);
      await stay(low, 120);
      expect(viewer().visibleRect.top, greaterThan(top + 400));
      expect((frame().center - low).distance, lessThan(1));
      await app.picture('sign other pages scrolling');
      // It ends with the finger back in the middle.
      await stay(view.center, 2);
      final far = viewer().visibleRect.top;
      await stay(view.center, 20);
      expect(viewer().visibleRect.top, far);
      final high = Offset(start.dx, view.top + 5);
      await stay(high, 20);
      expect(viewer().visibleRect.top, lessThan(far - 50));
      await stay(view.center, 1);
      await hold.up();
      await app.settle(2);
      final moved = session().selected!;
      expect(moved.page, greaterThan(0));
      expect((onScreen(moved.page, moved.rect.center) - view.center).distance, lessThan(2));
      session().undo();
      expect((session().items.single.page, session().items.single.label(englishWords)), (0, 'Text: ދިވެހި'));
      // The page is kept a moment after the scrolling.
      await tester.pump(const Duration(seconds: 1));
    });

    testWidgets('at the end of the file stops there', (tester) async {
      app = await open(tester, file: emptyPdf('one.pdf'));
      session()
        ..chooseTool(SignTool.tick)
        ..placeAt(0, const Offset(100, 150))
        ..chooseTool(null)
        ..select(session().items.single.id);
      await app.settle(2);
      // There is no other page to go to.
      expect(find.byTooltip('More for this item'), findsNothing);
      final hold = await tester.startGesture(frame().center);
      await hold.moveTo(Offset(200, tester.getRect(find.byType(PdfViewer).last).bottom + 40));
      for (var i = 0; i < 60; i++) {
        await tester.pump(const Duration(milliseconds: 16));
      }
      await hold.up();
      await app.settle(2);
      expect((session().items.single.page, session().items.single.rect.bottom), (0, 300));
    });
  });

  group('without dragging', () {
    testWidgets('an item moves to a page by its number', (tester) async {
      final app = await open(tester);
      final session = app.controller.work! as SignSession
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(470, 780));
      await app.settle(2);
      await app.tapButton('More for this item');
      await app.picture('sign other pages menu');
      await app.tapText('Move to another page…');
      await app.picture('sign other pages number');
      await tester.enterText(find.byType(TextField), '9');
      await app.tapText('Move');
      expect(find.text('Enter a number from 1 to 6.'), findsOneWidget);
      await tester.enterText(find.byType(TextField), '5');
      await app.tapText('Move');
      expect(find.text('It is on page 5 now.'), findsOneWidget);
      expect((session.selected!.page, session.items.length), (4, 1));
      // It is in sight.
      expect(find.byKey(const Key('move')).hitTestable(), findsOneWidget);
      await app.picture('sign other pages moved');
      await app.tapButton('Undo');
      expect(session.items.single.page, 0);
    });

    testWidgets('a signature is repeated on all pages, and is in the file on each', (tester) async {
      final app = await open(tester);
      final session = app.controller.work! as SignSession
        ..chooseSignature(drawing)
        ..placeAt(0, const Offset(470, 780));
      await app.settle(2);
      await app.tapButton('More for this item');
      await app.tapText('Repeat on other pages…');
      await app.picture('sign other pages repeat');
      await app.tapText('Repeat on 5 pages');
      expect(find.text('Added to 5 pages.'), findsOneWidget);
      expect(session.items, hasLength(6));
      final rects = {for (final item in session.items) item.page: item.rect};
      app.controller.finishTool().ignore();
      await waitForReader(app);
      final file = app.controller.file;
      expect(file.copy.name, 'mixed signed.pdf');
      for (final MapEntry(key: page, value: rect) in rects.entries) {
        final ink = (await tester.runAsync(() => _inkOn(file.document.pages[page])))!;
        expect(rect.inflate(1).expandToInclude(ink), rect.inflate(1), reason: 'page $page');
        expect(ink.width, greaterThan(rect.width * 0.8), reason: 'page $page');
      }
      // Beside the picture itself, a page more takes next to no room.
      expect(file.file.bytes.length, lessThan(mixed().bytes.length + 40000));
    });

    testWidgets('some pages are chosen by number, and a second time says what is there', (tester) async {
      final app = await open(tester);
      final session = app.controller.work! as SignSession
        ..chooseTool(SignTool.date)
        ..placeAt(0, const Offset(300, 780), today: '27/12/2026');
      await app.settle(2);
      Future<void> repeatOn(String pages, String button) async {
        await app.tapButton('More for this item');
        await app.tapText('Repeat on other pages…');
        // The letters of tests are so wide that it is only 'Some'.
        await app.tap(find.textContaining('Some'));
        await tester.enterText(find.byType(TextField), pages);
        await app.settle(2);
        await app.tap(find.textContaining('Use '));
        await app.tapText(button);
      }

      await repeatOn('1-3', 'Repeat on 2 pages');
      expect(find.text('Added to 2 pages.'), findsOneWidget);
      await repeatOn('2-4', 'Repeat on 3 pages');
      expect(find.text('Added to 1 page. 2 pages had it there already.'), findsOneWidget);
      await repeatOn('4', 'Repeat on 1 page');
      expect(find.text('Those pages have it there already.'), findsOneWidget);
      expect([for (final item in session.items) item.page], [0, 1, 2, 3]);
    });
  });

  group('looks right', () {
    for (final (name, size, text, isDark) in [
      ('phone', phone, 1.0, false),
      ('small phone', smallPhone, 2.0, false),
      ('narrow phone', smallPhone, 1.0, true),
      ('tablet', tablet, 1.0, false),
    ]) {
      testWidgets('on a $name', (tester) async {
        final app = await open(tester, size: size, text: text, isDark: isDark);
        await _walk(app, name);
      });
    }
    for (final (name, size, text, isDark) in [
      ('computer', computer, 1.0, false),
      ('dark computer', computer, 1.5, true),
    ]) {
      testWidgets('on a $name', variant: onComputer, (tester) async {
        final app = await open(tester, size: size, text: text, isDark: isDark);
        await _walk(app, name);
      });
    }
  });
}

/// Shows the choices for a right-to-left text.
Future<void> _walk(AppTester app, String name) async {
  final tester = app.tester;
  final semantics = tester.ensureSemantics();
  (app.controller.work! as SignSession)
    ..chooseTool(SignTool.text)
    ..placeAt(0, const Offset(400, 200))
    ..editText('ދިވެހި ބަސް')
    ..finishEditing()
    ..setFontSize(20);
  await app.settle(3);
  expect(tester.takeException(), isNull);
  await app.picture('sign other pages $name');
  await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
  await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  final more = find.byTooltip('More for this item');
  if (more.evaluate().isNotEmpty) {
    await app.tap(more);
    await app.picture('sign other pages $name menu');
  }
  await app.tapText('Repeat on other pages…');
  expect(tester.takeException(), isNull);
  await app.picture('sign other pages $name repeat');
  await app.tapText('Repeat on 5 pages');
  await app.picture('sign other pages $name repeated');
  expect(find.text('Added to 5 pages.'), findsOneWidget);
  expect(tester.takeException(), isNull);
  semantics.dispose();
}

/// The box around what is dark on a page, in points.
Future<Rect> _inkOn(PdfPage page) async {
  const scale = 2;
  final image = (await page.render(
    fullWidth: page.width * scale,
    fullHeight: page.height * scale,
    backgroundColor: 0xffffffff,
  ))!;
  var (left, top, right, bottom) = (image.width, image.height, 0, 0);
  for (var y = 0; y < image.height; y++) {
    for (var x = 0; x < image.width; x++) {
      if (image.pixels[(y * image.width + x) * 4 + 1] > 200) continue;
      (left, top, right, bottom) = (min(left, x), min(top, y), max(right, x + 1), max(bottom, y + 1));
    }
  }
  image.dispose();
  return Rect.fromLTRB(left / scale, top / scale, right / scale, bottom / scale);
}

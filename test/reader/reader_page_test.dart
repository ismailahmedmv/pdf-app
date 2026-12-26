import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/arrange_page.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/reader/bookmark_list.dart';
import 'package:pdf_app/reader/reader_page.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdfrx/pdfrx.dart';

import 'memory_storage.dart';

const _phone = Size(390, 844);
const _desktop = Size(1280, 800);

class _FakeFileService extends FileService {
  @override
  bool canShare = true;
  Rect? shareOrigin;
  final done = <String>[];
  bool fails = false;
  PdfFile? printed;

  void _do(String action) {
    if (fails) throw StateError('failed');
    done.add(action);
  }

  @override
  Future<void> share(PdfFile file, {Rect? origin}) async {
    shareOrigin = origin;
    _do('share');
  }

  @override
  Future<bool> saveCopy(PdfFile file) async {
    _do('save');
    return true;
  }

  @override
  Future<void> printPdf(PdfFile file) async {
    _do('print');
    printed = file;
  }
}

void main() {
  late _FakeFileService files;

  setUpAll(() async {
    Pdfrx.cacheDirectoryPath = Directory.systemTemp.createTempSync('reader_test').path;
    await pdfrxFlutterInitialize();
  });

  setUp(() {
    fileService = files = _FakeFileService();
    readingMemory = ReadingMemory(storage: MemoryStorage());
  });
  tearDown(() => fileService = const FileService());

  /// Lets PDFium's worker answer and the screen follow.
  Future<void> settle(WidgetTester tester, [int rounds = 12]) async {
    for (var i = 0; i < rounds; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> openFile(WidgetTester tester, PdfFile file, {Size size = _phone, double textScale = 1}) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    tester.platformDispatcher.textScaleFactorTestValue = textScale;
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearAllTestValues);
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(Brightness.light),
        home: Builder(
          builder: (context) => Scaffold(
            body: TextButton(
              onPressed: () => Navigator.push(
                context,
                MaterialPageRoute<void>(builder: (context) => ReaderPage(file: file)),
              ),
              child: const Text('Start'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('Start'));
    await settle(tester);
  }

  Future<void> open(WidgetTester tester, String path, {Size size = _phone, double textScale = 1}) => openFile(
    tester,
    PdfFile(name: path.split('/').last, bytes: File(path).readAsBytesSync()),
    size: size,
    textScale: textScale,
  );

  /// Scrolls to [finder], as large text needs. A [list] makes its rows only when they come in sight.
  Future<void> show(WidgetTester tester, Finder finder, {Finder? list}) async {
    for (var i = 0; list != null && i < 20 && finder.evaluate().isEmpty; i++) {
      await tester.drag(list, const Offset(0, -80));
      await tester.pump();
    }
    await tester.ensureVisible(finder);
    await settle(tester, 4);
  }

  Future<void> choose(WidgetTester tester, String item) async {
    await tester.tap(find.byTooltip('More'));
    await settle(tester, 4);
    await show(tester, find.text(item));
    await tester.tap(find.text(item));
    await settle(tester);
  }

  /// Takes a picture of the screen. The result gives the colour at a part of a page, such as (0.5, 0.5) for its middle.
  Future<Color Function(int, double, double)> look(WidgetTester tester) async {
    final controller = tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
    final view = tester.binding.renderViews.first;
    final pixels = (await tester.runAsync(() async {
      final image = await (view.debugLayer! as OffsetLayer).toImage(view.paintBounds);
      return image.toByteData(format: ui.ImageByteFormat.rawRgba);
    }))!;
    return (int page, double x, double y) {
      final rect = controller.layout.pageLayouts[page - 1];
      final at = controller.documentToGlobal(rect.topLeft + Offset(rect.width * x, rect.height * y))!;
      final i = (at.dy.floor() * view.paintBounds.width.toInt() + at.dx.floor()) * 4;
      return Color.fromARGB(255, pixels.getUint8(i), pixels.getUint8(i + 1), pixels.getUint8(i + 2));
    };
  }

  Future<void> search(WidgetTester tester, String text) async {
    await tester.tap(find.byTooltip('Search'));
    await settle(tester, 3);
    await tester.enterText(find.byType(TextField), text);
    await settle(tester);
  }

  Future<void> press(WidgetTester tester, LogicalKeyboardKey key) async {
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(key);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await settle(tester, 5);
  }

  PdfViewerController viewer(WidgetTester tester) =>
      tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;

  double widthZoom(WidgetTester tester) => viewer(tester).viewSize.width / viewer(tester).documentSize.width;

  const form = 'test/fixtures/form.pdf';
  const guide = 'test/reader/guide.pdf';

  testWidgets('opens at full width and shows the page number', (tester) async {
    await open(tester, form);
    expect(find.text('1 / 3'), findsOneWidget);
    expect(viewer(tester).currentZoom, closeTo(widthZoom(tester), 0.001));
  });

  testWidgets('a damaged file goes back with a message', (tester) async {
    await open(tester, 'test/fixtures/broken.pdf');
    expect(find.text('Start'), findsOneWidget);
    expect(find.textContaining('broken.pdf could not be opened'), findsOneWidget);
  });

  testWidgets('a protected file asks for its password and passes it on', (tester) async {
    await open(tester, 'test/fixtures/locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await tester.tap(find.text('Open'));
    await settle(tester);
    expect(find.text('1 / 2'), findsOneWidget);
    await tester.tap(find.text('Arrange pages'));
    await settle(tester, 5);
    expect(tester.widget<ArrangePage>(find.byType(ArrangePage)).files.single.password, 'secret');
  });

  testWidgets('cancelling the password goes back', (tester) async {
    await open(tester, 'test/fixtures/locked.pdf');
    await tester.tap(find.text('Cancel'));
    await settle(tester);
    expect(find.byType(ReaderPage), findsNothing);
    expect(find.byType(SnackBar), findsNothing);
  });

  testWidgets('search counts, steps, wraps round and says when nothing matches', (tester) async {
    await open(tester, form);
    await search(tester, 'Alpha  page');
    expect(find.text('1 of 3'), findsOneWidget);
    await tester.tap(find.byTooltip('Next match'));
    await settle(tester, 5);
    expect(find.text('2 of 3'), findsOneWidget);
    await tester.tap(find.byTooltip('Previous match'));
    await settle(tester, 5);
    await tester.tap(find.byTooltip('Previous match'));
    await settle(tester, 5);
    expect(find.text('3 of 3'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'walrus');
    await settle(tester);
    expect(find.text('No matches'), findsOneWidget);
  });

  testWidgets('a match on a small screen stays in view at the same zoom', (tester) async {
    await open(tester, guide, size: const Size(320, 568), textScale: 2);
    await search(tester, 'page 7.');
    await settle(tester);
    expect(find.text('7 / 12'), findsOneWidget);
    final zoom = viewer(tester).currentZoom;
    expect(zoom, closeTo(widthZoom(tester), 0.001));
    final page = viewer(tester).layout.pageLayouts[6];
    expect(viewer(tester).visibleRect.overlaps(page), isTrue);
  });

  testWidgets('back closes search before leaving', (tester) async {
    await open(tester, form);
    await search(tester, 'alpha');
    await tester.binding.handlePopRoute();
    await settle(tester, 5);
    expect(find.byType(TextField), findsNothing);
    expect(find.byType(ReaderPage), findsOneWidget);
  });

  testWidgets('goes to a page that was asked for', (tester) async {
    await open(tester, guide);
    await tester.tap(find.text('1 / 12'));
    await settle(tester, 3);
    await tester.enterText(find.byType(TextField), '40');
    await tester.tap(find.text('Go'));
    await settle(tester, 3);
    expect(find.text('Enter a number from 1 to 12.'), findsOneWidget);
    await tester.enterText(find.byType(TextField), '9');
    await tester.tap(find.text('Go'));
    await settle(tester);
    expect(find.text('9 / 12'), findsOneWidget);
  });

  testWidgets('contents open in a sheet on phones', (tester) async {
    await open(tester, guide);
    await tester.tap(find.byTooltip('Contents, pages and bookmarks'));
    await settle(tester, 6);
    expect(find.textContaining('Section 2'), findsNothing);
    await tester.tap(find.byTooltip('Show parts').first);
    await settle(tester, 2);
    expect(find.textContaining('Section 2'), findsOneWidget);
    await tester.tap(find.text('Part 2'));
    await settle(tester);
    expect(find.text('5 / 12'), findsOneWidget);
    expect(find.text('Part 2'), findsNothing);
  });

  testWidgets('says so when there is no contents list', (tester) async {
    await open(tester, 'test/fixtures/beta.pdf', size: _desktop);
    await tester.tap(find.text('Contents'));
    await settle(tester, 5);
    expect(find.text('This file has no contents list.'), findsOneWidget);
  });

  testWidgets('thumbnails sit at the side on wide screens and keep the page at full width', (tester) async {
    await open(tester, guide, size: _desktop);
    await tester.tap(find.text('Pages'));
    await settle(tester, 6);
    expect(viewer(tester).currentZoom, closeTo(widthZoom(tester), 0.001));
    // Lazy: not every page has a thumbnail.
    expect(find.byType(PdfPageView).evaluate().length, lessThan(12));
    await tester.tap(find.bySemanticsLabel('Page 4'));
    await settle(tester);
    expect(find.text('4 / 12'), findsOneWidget);
  });

  testWidgets('tools open their pages', (tester) async {
    await open(tester, form, size: _desktop);
    await tester.tap(find.text('Fill in and sign'));
    await settle(tester, 5);
    expect(tester.widget<SignPage>(find.byType(SignPage)).file.name, 'form.pdf');
  });

  testWidgets('menu shares from the button, saves and prints', (tester) async {
    await open(tester, form);
    final button = tester.getRect(find.byTooltip('More'));
    for (final label in ['Share', 'Save a copy', 'Print']) {
      await tester.tap(find.byTooltip('More'));
      await settle(tester, 4);
      await tester.tap(find.text(label));
      await settle(tester, 4);
    }
    expect(files.done, ['share', 'save', 'print']);
    expect(files.shareOrigin!.overlaps(button), isTrue);
    expect(find.text('Copy saved'), findsOneWidget);
  });

  testWidgets('a failed action shows a message', (tester) async {
    await open(tester, form);
    files.fails = true;
    await press(tester, LogicalKeyboardKey.keyP);
    expect(find.text('This file could not be printed.'), findsOneWidget);
  });

  testWidgets('prints a file with a password as an open copy', (tester) async {
    await open(tester, 'test/fixtures/locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await settle(tester);
    await press(tester, LogicalKeyboardKey.keyP);
    await settle(tester);
    final facts = (await tester.runAsync(() => pdfEditor.inspect(files.printed!)))!;
    expect((facts.pageCount, facts.isEncrypted), (2, false));
  });

  testWidgets('respects a file that does not allow printing or copying', (tester) async {
    await open(tester, guide);
    await tester.tap(find.byTooltip('More'));
    await settle(tester, 4);
    expect(find.text('The author of this file does not allow printing.'), findsOneWidget);
    await tester.tap(find.text('Print'));
    await settle(tester, 4);
    expect(files.done, isEmpty);
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await settle(tester, 4);
    viewer(tester).requestFocus();
    await press(tester, LogicalKeyboardKey.keyC);
    expect(find.text('The author of this file does not allow copying.'), findsOneWidget);
  });

  testWidgets('web links offer to copy, links in the file go to their page', (tester) async {
    String? copied;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
      if (call.method == 'Clipboard.setData') copied = (call.arguments as Map)['text'] as String;
      return null;
    });
    await open(tester, guide);
    Offset onPage(double x, double fromTop) {
      final c = viewer(tester);
      final page = c.layout.pageLayouts[0];
      final scale = page.width / 595;
      return c.documentToGlobal(page.topLeft + Offset(x, fromTop) * scale)!;
    }

    await tester.tapAt(onPage(100, 842 - 735));
    await settle(tester, 5);
    expect(find.text('https://example.com/a/long/path?with=words'), findsOneWidget);
    await tester.tap(find.text('Copy link'));
    await settle(tester, 5);
    expect(copied, 'https://example.com/a/long/path?with=words');
    await tester.tapAt(onPage(100, 842 - 705));
    await settle(tester);
    expect(find.text('3 / 12'), findsOneWidget);
  });

  testWidgets('keyboard: find, close, zoom and fit', (tester) async {
    await open(tester, form, size: _desktop);
    await press(tester, LogicalKeyboardKey.keyF);
    expect(tester.widget<TextField>(find.byType(TextField)).focusNode!.hasFocus, isTrue);
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await settle(tester, 3);
    expect(find.byType(TextField), findsNothing);
    final start = viewer(tester).currentZoom;
    await press(tester, LogicalKeyboardKey.equal);
    expect(viewer(tester).currentZoom, greaterThan(start));
    await press(tester, LogicalKeyboardKey.digit0);
    expect(viewer(tester).currentZoom, closeTo(start, 0.001));
    await press(tester, LogicalKeyboardKey.minus);
    expect(viewer(tester).currentZoom, lessThan(start));
  });

  testWidgets('dark pages keep pictures, turn scans round and stay for the next file', (tester) async {
    await openFile(tester, PdfFile(name: 'pictures.pdf', bytes: _pictures()));
    var colour = await look(tester);
    expect(colour(1, 0.8, 0.5), const Color(0xFFFFFFFF));
    expect(colour(1, 0.5, 0.075), const Color(0xFF000000));

    Future<void> expectDark() async {
      final colour = await look(tester);
      expect(colour(1, 0.8, 0.5), const Color(0xFF1A1A1A));
      expect(colour(1, 0.5, 0.075), const Color(0xFFE6E6E6));
      expect(colour(1, 0.25, 0.5), const Color(0xFFC04020));
      expect(colour(2, 0.5, 0.1).computeLuminance(), lessThan(0.05));
      expect(colour(2, 0.5, 0.5).computeLuminance(), greaterThan(0.5));
      // The bars around the pages too.
      expect(Theme.of(tester.element(find.byType(AppBar))).brightness, Brightness.dark);
    }

    await choose(tester, 'Dark pages');
    await expectDark();
    await tester.tap(find.byTooltip('Back'));
    await settle(tester);
    await openFile(tester, PdfFile(name: 'other.pdf', bytes: _pictures()));
    await expectDark();
    await choose(tester, 'Dark pages');
    colour = await look(tester);
    expect(colour(1, 0.8, 0.5), const Color(0xFFFFFFFF));
  });

  testWidgets('search marks, links and selected text are clear on dark pages', (tester) async {
    debugDefaultTargetPlatformOverride = TargetPlatform.linux;
    await open(tester, guide, size: _desktop);
    await choose(tester, 'Dark pages');

    /// The part of the top of the page that has a colour like this.
    Future<double> share(bool Function(Color colour) isLikeThis) async {
      final colour = await look(tester);
      var count = 0;
      for (var x = 0.0; x < 1; x += 0.005) {
        for (var y = 0.0; y < 0.2; y += 0.005) {
          if (isLikeThis(colour(1, x, y))) count++;
        }
      }
      return count / 8000;
    }

    bool isTeal(Color c) => c.g - c.r > 0.06 && c.b - c.r > 0.06;
    bool isOrange(Color c) => c.r - c.b > 0.4;
    final links = await share(isTeal);
    expect(links, greaterThan(0.005));
    expect(await share(isOrange), 0);
    viewer(tester).requestFocus();
    await press(tester, LogicalKeyboardKey.keyA);
    await settle(tester);
    expect(await share(isTeal), greaterThan(links * 1.5));
    await search(tester, 'Guide,');
    await settle(tester);
    expect(await share(isOrange), greaterThan(0));
    debugDefaultTargetPlatformOverride = null;
  });

  for (final platform in [TargetPlatform.android, TargetPlatform.windows]) {
    testWidgets('one page at a time on ${platform.name}', (tester) async {
      debugDefaultTargetPlatformOverride = platform;
      addTearDown(() => debugDefaultTargetPlatformOverride = null);
      final isPhone = platform == TargetPlatform.android;
      await open(tester, guide, size: isPhone ? _phone : _desktop);
      await tester.tap(find.text('1 / 12'));
      await settle(tester, 3);
      await tester.enterText(find.byType(TextField), '3');
      await tester.tap(find.text('Go'));
      await settle(tester);
      await choose(tester, 'One page at a time');

      /// The page is whole, in the middle, clear of the controls and alone.
      void expectOnly(int page) {
        expect(find.text('$page / 12'), findsOneWidget);
        final controller = viewer(tester);
        final view = controller.visibleRect;
        final pages = controller.layout.pageLayouts;
        final inView = [
          for (final (i, rect) in pages.indexed)
            if (rect.overlaps(view)) i + 1,
        ];
        expect(inView, [page]);
        final rect = pages[page - 1];
        expect(
          view.inflate(0.5).contains(rect.topLeft) && view.inflate(0.5).contains(rect.bottomRight),
          isTrue,
        );
        expect((rect.center - view.center).distance, lessThan(1));
        final fill = rect.width / view.width > rect.height / view.height
            ? rect.width / view.width
            : rect.height / view.height;
        expect(fill, greaterThan(0.9));
      }

      expectOnly(3);
      await tester.tap(find.byTooltip('Next page'));
      await settle(tester, 6);
      expectOnly(4);
      await tester.tap(find.byTooltip('Previous page'));
      await settle(tester, 6);
      expectOnly(3);
      for (final (key, page) in [
        (LogicalKeyboardKey.arrowRight, 4),
        (LogicalKeyboardKey.arrowDown, 5),
        (LogicalKeyboardKey.pageDown, 6),
        (LogicalKeyboardKey.arrowLeft, 5),
        (LogicalKeyboardKey.arrowUp, 4),
        (LogicalKeyboardKey.pageUp, 3),
      ]) {
        await tester.sendKeyEvent(key);
        await settle(tester, 6);
        expectOnly(page);
      }
      final swipe = isPhone ? const Offset(-200, 0) : const Offset(0, -250);
      await tester.fling(find.byType(PdfViewer), swipe, 900, deviceKind: PointerDeviceKind.touch);
      await settle(tester, 8);
      expectOnly(4);
      await tester.sendEventToBinding(
        PointerScrollEvent(
          position: tester.getCenter(find.byType(PdfViewer)),
          scrollDelta: const Offset(0, 120),
        ),
      );
      await settle(tester, 8);
      expectOnly(5);
      // A turn or a new window size keeps the page whole.
      tester.view.physicalSize = isPhone ? _phone.flipped : const Size(800, 600);
      await settle(tester, 8);
      expectOnly(5);

      // Zoomed in, the keys move over the page first, and the page fits again afterwards.
      await tester.tap(find.byTooltip('Zoom in'));
      await settle(tester, 6);
      await tester.tap(find.byTooltip('Zoom in'));
      await settle(tester, 6);
      final top = viewer(tester).visibleRect.top;
      expect(viewer(tester).currentZoom, greaterThan(1.5));
      await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
      await settle(tester, 4);
      expect(find.text('5 / 12'), findsOneWidget);
      expect(viewer(tester).visibleRect.top, greaterThan(top));
      final left = viewer(tester).visibleRect.left;
      await tester.drag(find.byType(PdfViewer), const Offset(60, 0), kind: PointerDeviceKind.touch);
      await settle(tester, 8);
      expect(viewer(tester).visibleRect.left, lessThan(left));
      expect(find.text('5 / 12'), findsOneWidget);
      for (var i = 0; i < 20 && find.text('5 / 12').evaluate().isNotEmpty; i++) {
        await tester.sendKeyEvent(LogicalKeyboardKey.arrowDown);
        await settle(tester, 3);
      }
      expect(find.text('6 / 12'), findsOneWidget);
      await choose(tester, 'Fit the page');
      expectOnly(6);

      await search(tester, 'page 9.');
      await settle(tester);
      expectOnly(9);
      await tester.tap(find.byTooltip('Close search'));
      await settle(tester, 4);

      // Remembered for the next file, and back to scrolling from the same page.
      await tester.tap(find.byTooltip('Back'));
      await settle(tester);
      await open(tester, form, size: isPhone ? _phone : _desktop);
      expect(find.byTooltip('Next page'), findsOneWidget);
      await choose(tester, 'One page at a time');
      expect(find.byTooltip('Next page'), findsNothing);
      expect(viewer(tester).currentZoom, closeTo(widthZoom(tester), 0.001));
      expect(find.text('1 / 3'), findsOneWidget);
      debugDefaultTargetPlatformOverride = null;
    });
  }

  testWidgets('opens again where the person stopped, whatever the name', (tester) async {
    await open(tester, guide);
    await tester.tap(find.text('1 / 12'));
    await settle(tester, 3);
    await tester.enterText(find.byType(TextField), '7');
    await tester.tap(find.text('Go'));
    await settle(tester);
    await tester.tap(find.byTooltip('Back'));
    await settle(tester);
    await openFile(tester, PdfFile(name: 'renamed.pdf', bytes: File(guide).readAsBytesSync()));
    expect(find.text('7 / 12'), findsOneWidget);
    expect(viewer(tester).visibleRect.overlaps(viewer(tester).layout.pageLayouts[6]), isTrue);
    expect(viewer(tester).currentZoom, closeTo(widthZoom(tester), 0.001));
  });

  for (final size in [_phone, _desktop]) {
    testWidgets('adds, opens, renames and removes bookmarks at ${size.width.toInt()} wide', (tester) async {
      Future<void> showBookmarks() async {
        if (size == _phone) {
          await tester.tap(find.byTooltip('Contents, pages and bookmarks'));
          await settle(tester, 6);
        }
        await tester.tap(find.text('Bookmarks'));
        await settle(tester, 6);
      }

      await open(tester, guide, size: size);
      await choose(tester, 'Bookmark this page');
      await tester.enterText(find.byType(TextField), ' Rent ');
      await tester.tap(find.text('Add'));
      await settle(tester, 5);
      await tester.tap(find.text('1 / 12'));
      await settle(tester, 3);
      await tester.enterText(find.byType(TextField), '8');
      await tester.tap(find.text('Go'));
      await settle(tester);
      await showBookmarks();
      expect(find.text('Bookmarks are kept in this app, not in the PDF.'), findsOneWidget);
      await tester.tap(find.text('Bookmark page 8'));
      await settle(tester, 5);
      await tester.testTextInput.receiveAction(TextInputAction.done);
      await settle(tester, 5);
      expect(find.text('Page 8'), findsOneWidget);
      await tester.tap(find.text('Rent'));
      await settle(tester);
      expect(find.text('1 / 12'), findsOneWidget);

      await tester.tap(find.byTooltip('Back'));
      await settle(tester);
      await open(tester, guide, size: size);
      await showBookmarks();
      await tester.tap(find.byTooltip('Change bookmark on page 8'));
      await settle(tester, 5);
      await tester.enterText(find.byType(TextField), 'Signatures');
      await tester.tap(find.text('Save'));
      await settle(tester, 5);
      expect(find.text('Signatures'), findsOneWidget);
      await tester.tap(find.byTooltip('Change bookmark on page 1'));
      await settle(tester, 5);
      await tester.tap(find.text('Remove'));
      await settle(tester, 5);
      expect(find.text('Rent'), findsNothing);
    });
  }

  for (final size in [const Size(320, 568), const Size(720, 400), _desktop]) {
    testWidgets('large text fits at ${size.width.toInt()} wide', (tester) async {
      final semantics = tester.ensureSemantics();
      await open(tester, 'test/fixtures/beta.pdf', size: size, textScale: 2);
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await tester.tap(find.byTooltip('More'));
      await settle(tester, 4);
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await tester.tapAt(const Offset(2, 300));
      await settle(tester, 4);
      if (size.width < wideLayoutWidth) {
        await tester.tap(find.byTooltip('Contents, pages and bookmarks'));
        await settle(tester, 5);
        await show(tester, find.text('Pages'));
        await tester.tap(find.text('Pages'));
        await settle(tester, 5);
        await tester.tap(find.bySemanticsLabel('Page 1').last);
        await settle(tester, 5);
      }
      await choose(tester, 'One page at a time');
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await choose(tester, 'Bookmark this page');
      await tester.tap(find.text('Add'));
      await settle(tester, 5);
      if (size.width < wideLayoutWidth) {
        await tester.tap(find.byTooltip('Contents, pages and bookmarks'));
        await settle(tester, 5);
      }
      final rail = size.width < wideLayoutWidth ? null : find.byType(ListView).first;
      await show(tester, find.text('Bookmarks'), list: rail);
      await tester.tap(find.text('Bookmarks'));
      await settle(tester, 5);
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      final change = find.byTooltip('Change bookmark on page 1');
      final rows = find.descendant(of: find.byType(BookmarkList), matching: find.byType(ListView));
      await show(tester, change, list: rows);
      await tester.tap(change);
      await settle(tester, 5);
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await tester.tap(find.text('Cancel'));
      await settle(tester, 5);
      if (size.width < wideLayoutWidth) await tester.tapAt(const Offset(2, 20));
      await settle(tester, 5);
      await search(tester, 'sample');
      expect(find.text('1 of 24'), findsOneWidget);
      semantics.dispose();
    });
  }
}

/// The first page has a black bar as text, and a red-brown picture on the left. The second is a scan: one picture of
/// light paper with a dark bar in the middle.
Uint8List _pictures() {
  String stream(String text, [String keys = '']) => '<<$keys/Length ${text.length}>>stream\n$text\nendstream';
  const picture = '/Type/XObject/Subtype/Image/BitsPerComponent 8/Filter/ASCIIHexDecode';
  final objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Count 2/Kids[3 0 R 4 0 R]/MediaBox[0 0 400 400]>>',
    '<</Type/Page/Parent 2 0 R/Contents 5 0 R/Resources<</XObject<</P 7 0 R>>>>>>',
    '<</Type/Page/Parent 2 0 R/Contents 6 0 R/Resources<</XObject<</S 8 0 R>>>>>>',
    stream('0 g 40 360 320 20 re f q 120 0 0 120 40 140 cm /P Do Q'),
    stream('q 400 0 0 400 0 0 cm /S Do Q'),
    stream('C04020>', '$picture/Width 1/Height 1/ColorSpace/DeviceRGB'),
    stream('F0F020F0F0>', '$picture/Width 1/Height 5/ColorSpace/DeviceGray'),
  ];
  final text = StringBuffer('%PDF-1.7\n');
  final offsets = <int>[];
  for (final (i, object) in objects.indexed) {
    offsets.add(text.length);
    text.write('${i + 1} 0 obj\n$object\nendobj\n');
  }
  final table = text.length;
  text.write('xref\n0 ${objects.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    text.write('${'$offset'.padLeft(10, '0')} 00000 n \n');
  }
  text.write('trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return ascii.encode(text.toString());
}

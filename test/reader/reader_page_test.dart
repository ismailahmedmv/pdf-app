import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/arrange_page.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/reader/reader_page.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdfrx/pdfrx.dart';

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

  setUp(() => fileService = files = _FakeFileService());
  tearDown(() => fileService = const FileService());

  /// Lets PDFium's worker answer and the screen follow.
  Future<void> settle(WidgetTester tester, [int rounds = 12]) async {
    for (var i = 0; i < rounds; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> open(WidgetTester tester, String path, {Size size = _phone, double textScale = 1}) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    tester.platformDispatcher.textScaleFactorTestValue = textScale;
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearAllTestValues);
    final file = PdfFile(name: path.split('/').last, bytes: File(path).readAsBytesSync());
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
    await tester.tap(find.byTooltip('Contents and pages'));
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

  for (final size in [const Size(320, 568), const Size(720, 400), _desktop]) {
    testWidgets('large text fits at ${size.width.toInt()} wide', (tester) async {
      final semantics = tester.ensureSemantics();
      await open(tester, 'test/fixtures/beta.pdf', size: size, textScale: 2);
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await tester.tap(find.byTooltip('More'));
      await settle(tester, 4);
      await tester.tapAt(const Offset(2, 300));
      await settle(tester, 4);
      if (size.width < wideLayoutWidth) {
        await tester.tap(find.byTooltip('Contents and pages'));
        await settle(tester, 5);
        await tester.tap(find.text('Pages'));
        await settle(tester, 5);
        await tester.tap(find.bySemanticsLabel('Page 1').last);
        await settle(tester, 5);
      }
      await search(tester, 'sample');
      expect(find.text('1 of 24'), findsOneWidget);
      semantics.dispose();
    });
  }
}

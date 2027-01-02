import 'dart:convert';
import 'dart:math';
import 'dart:ui' as ui;

import 'package:flutter/gestures.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/arrange_page.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/reader/bookmark_list.dart';
import 'package:pdf_app/reader/page_controls.dart';
import 'package:pdf_app/reader/reader_menu.dart';
import 'package:pdf_app/reader/reader_view.dart';
import 'package:pdf_app/reader/search_results.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdf_app/workspace/pages_handle.dart';
import 'package:pdf_app/workspace/quick_bar.dart';
import 'package:pdf_app/workspace/side_lists.dart';
import 'package:pdf_app/workspace/side_strip.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

extension on AppTester {
  Future<void> openGuide() => openFile(AppTester.read('test/reader/guide.pdf'));

  PdfViewerController get viewer => tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
  PagesHandle get pages => controller.reader!.pages;
  int get page => pages.page.value;

  /// Opens the More menu and chooses [item].
  Future<void> choose(String item) async {
    await tapButton('More');
    await tapText(item);
  }

  /// Changes how pages are shown.
  Future<void> setView(String choice) async {
    await choose('View settings');
    await tapText(choice);
    if (find.byTooltip('Close').evaluate().isNotEmpty) await tapButton('Close');
  }

  /// What a row of the list of matches says.
  int pageOfRow(Finder row) {
    final label = find.descendant(of: row, matching: find.textContaining(RegExp(r'^Page \d+$')));
    return int.parse(tester.widget<Text>(label).data!.split(' ').last);
  }

  Future<void> goToPage(int page) async {
    await tap(find.bySemanticsLabel(RegExp('Go to a page')).last);
    await tester.enterText(find.byType(TextField), '$page');
    await tapText('Go');
  }

  Future<void> search(String text) async {
    await tapButton('Search');
    await tester.enterText(find.byType(TextField), text);
    await settle();
  }

  /// Presses a key together with Ctrl.
  Future<void> press(LogicalKeyboardKey key) async {
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(key);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await settle(5);
  }

  Future<void> key(LogicalKeyboardKey key) async {
    await tester.sendKeyEvent(key);
    await settle(6);
  }

  /// Taps a page at a place from its top left corner, in points.
  Future<void> tapPage(int page, Offset point) async {
    final place = viewer.layout.pageLayouts[page - 1];
    final scale = place.width / pages.document.pages[page - 1].width;
    await tester.tapAt(viewer.documentToGlobal(place.topLeft + point * scale)!);
    await settle();
  }

  /// Takes a picture of the screen. The result gives the colour at a part of a page, such as (0.5, 0.5) for its
  /// middle.
  Future<Color Function(int, double, double)> look() async {
    final view = tester.binding.renderViews.first;
    final pixels = (await tester.runAsync(() async {
      final image = await (view.debugLayer! as OffsetLayer).toImage(view.paintBounds);
      return image.toByteData(format: ui.ImageByteFormat.rawRgba);
    }))!;
    return (int page, double x, double y) {
      final rect = viewer.layout.pageLayouts[page - 1];
      final at = viewer.documentToGlobal(rect.topLeft + Offset(rect.width * x, rect.height * y))!;
      final i = (at.dy.floor() * view.paintBounds.width.toInt() + at.dx.floor()) * 4;
      return Color.fromARGB(255, pixels.getUint8(i), pixels.getUint8(i + 1), pixels.getUint8(i + 2));
    };
  }

  Future<void> meetsGuidelines() async {
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
  }
}

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('opens at full width and shows the page number', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    final number = find.bySemanticsLabel('Page 1 of 3. Go to a page');
    expect(tester.getSize(number).width, lessThan(100), reason: 'a screen reader finds it in its place');
    expect(app.viewer.currentZoom, closeTo(app.viewer.viewSize.width / app.viewer.documentSize.width, 0.001));
  });

  testWidgets('a wide window starts at a good width for reading', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: const Size(1600, 900));
    await app.open('form.pdf');
    double pageWidth() => app.viewer.layout.pageLayouts.first.width * app.viewer.currentZoom;
    expect(pageWidth(), closeTo(900, 1));
    await app.tapButton('Fit to width');
    expect(app.viewer.currentZoom, closeTo(app.pages.widthZoom, 0.001));
    expect(pageWidth(), greaterThan(1200));
  });

  testWidgets('a damaged file says so and does not open', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('broken.pdf');
    expect(app.workspace.tabs, isEmpty);
    expect(find.textContaining('broken.pdf could not be opened'), findsOneWidget);
  });

  testWidgets('a protected file asks for its password and passes it on', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await app.tapText('Open');
    expect(app.pages.pageCount, 2);
    await app.tapText('All tools');
    await app.tapText('Arrange pages');
    expect(tester.widget<ArrangePage>(find.byType(ArrangePage)).file.file.password, 'secret');
  });

  testWidgets('cancelling the password opens nothing', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('locked.pdf');
    await app.tapText('Cancel');
    expect(app.workspace.tabs, isEmpty);
    expect(find.byType(SnackBar), findsNothing);
  });

  testWidgets('search counts, steps, wraps round and says when nothing matches', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    await app.search('Alpha  page');
    expect(find.text('1 of 3'), findsOneWidget);
    expect(tester.getSize(find.bySemanticsLabel('1 of 3')).width, lessThan(200));
    await app.tapButton('Next match');
    expect(find.text('2 of 3'), findsOneWidget);
    await app.tapButton('Previous match');
    await app.tapButton('Previous match');
    expect(find.text('3 of 3'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'walrus');
    await app.settle();
    expect(find.text('No matches'), findsOneWidget);
  });

  testWidgets('a phone lists what a search has found, and goes there', (tester) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    await app.search('Guide,');
    await app.until(() => find.byType(LinearProgressIndicator).evaluate().isEmpty);
    await app.tapButton('Search results');
    expect(tester.testTextInput.isVisible, isFalse);
    expect(find.byType(SearchResults), findsOneWidget);
    await app.picture('search results phone');
    final rows = find.descendant(of: find.byType(SearchResults), matching: find.byType(InkWell));
    final page = app.pageOfRow(rows.at(2));
    expect(page, greaterThan(1));
    await tester.tap(rows.at(2));
    await app.settle();
    expect(find.byType(SearchResults), findsNothing);
    expect(app.page, page);
    expect(find.textContaining('3 of'), findsOneWidget);
  });

  testWidgets('a computer has the list of matches beside the pages', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openGuide();
    await app.search('Guide,');
    await app.until(() => find.byType(LinearProgressIndicator).evaluate().isEmpty);
    await app.tapButton('Search results');
    await app.picture('search results computer');
    final rows = find.descendant(of: find.byType(SearchResults), matching: find.byType(InkWell));
    final page = app.pageOfRow(rows.at(3));
    expect(page, greaterThan(1));
    await tester.tap(rows.at(3));
    await app.settle();
    expect(app.page, page);
    expect(find.byType(SearchResults), findsOneWidget, reason: 'there is room for both');
    // The list follows the buttons, also from the first match to the last.
    for (var i = 0; i < 4; i++) {
      await app.tapButton('Previous match');
    }
    expect(app.page, 12);
    final last = find.descendant(of: rows, matching: find.text('Page 12')).hitTestable();
    expect(last, findsOneWidget);
    await tester.enterText(find.byType(TextField), 'walrus');
    await app.settle();
    expect(
      find.descendant(of: find.byType(SearchResults), matching: find.text('No matches')),
      findsOneWidget,
    );
    await app.tapButton('Close search');
    expect(find.byType(SearchResults), findsNothing);
  });

  for (final (name, size, system, contents) in [
    ('tablet', tablet, onAndroid, 'Contents, pages and bookmarks'),
    ('computer', computer, onComputer, 'Contents'),
  ]) {
    testWidgets('the matches give way to another list on a $name', variant: system, (tester) async {
      final app = await AppTester.start(tester, size: size);
      await app.openGuide();
      await app.search('Guide,');
      await app.until(() => find.byType(LinearProgressIndicator).evaluate().isEmpty);
      expect(find.byIcon(SideList.contents.icon), findsOneWidget, reason: 'the matches have another sign');
      for (final (button, list) in [('Comments', SideList.comments), (contents, SideList.contents)]) {
        await app.tapButton('Search results');
        expect(find.byType(SearchResults), findsOneWidget);
        expect(app.controller.sideList, isNull);
        await app.tapButton(button);
        expect(find.byType(SearchResults), findsNothing);
        expect(app.controller.sideList, list);
        expect(find.byType(SideListView), findsWidgets);
        // The matches can take its place again, and give it back.
        await app.tapButton('Search results');
        expect(find.byType(SearchResults), findsOneWidget);
        expect(find.byType(SideListView), findsNothing);
        await app.tapButton(app.words.closeNamed('Search results'));
        expect(find.byType(SearchResults), findsNothing);
        expect(app.controller.sideList, list);
      }
      await app.tapButton('Search results');
      await app.tapButton('Close search');
      expect(app.controller.sideList, SideList.contents);
      // It is also there again after a tool that took the place of all this.
      await app.search('Guide,');
      await app.tapButton('Search results');
      expect(app.controller.sideList, isNull);
      app.controller.open(arrangeTool).ignore();
      await app.until(() => app.controller.tool == arrangeTool);
      app.controller.finishTool().ignore();
      await app.until(() => app.controller.tool == null);
      expect(app.controller.sideList, SideList.contents);
    });
  }

  testWidgets('the matches are not beside the pages when a tablet gets as narrow as a phone', (tester) async {
    final app = await AppTester.start(tester, size: tablet);
    await app.openGuide();
    await app.search('Guide,');
    await app.until(() => find.byType(LinearProgressIndicator).evaluate().isEmpty);
    await app.tapButton('Search results');
    expect(find.byType(SearchResults), findsOneWidget);
    tester.view.physicalSize = phone;
    await app.settle();
    expect(find.byType(SearchResults), findsNothing);
    await app.tapButton('Search results');
    expect(find.byType(BottomSheet), findsOneWidget);
    await app.tapButton('Close');
    expect(find.byType(SearchResults), findsNothing);
    tester.view.physicalSize = tablet;
    await app.settle();
    await app.tapButton(app.words.closeNamed('Search results'));
    expect(find.byType(SearchResults), findsNothing);
    expect(find.byType(BottomSheet), findsNothing);
    expect(tester.takeException(), isNull);
  });

  test('the words around a match are whole, and in one line', () {
    const text = 'The quick brown fox\r\njumps over the lazy dog';
    final start = text.indexOf('lazy');
    expect(wordsAround(text, start, start + 4), (
      before: '…fox jumps over the ',
      found: 'lazy',
      after: ' dog',
    ));
    expect(wordsAround(text, 0, 3).before, '');
    final long = '${'a' * 300} b';
    final inside = wordsAround(long, 100, 110);
    expect((inside.before, inside.after), ('…${'a' * 24}', '${'a' * 90}…'));
    // A page that reads otherwise the second time.
    expect(wordsAround('ab', 5, 9), (before: 'ab', found: '', after: ''));
  });

  testWidgets('a match on a small screen stays in view at the same zoom', (tester) async {
    final app = await AppTester.start(tester, size: smallPhone, text: 2);
    await app.openGuide();
    await app.search('page 7.');
    await app.settle();
    expect(app.page, 7);
    expect(app.viewer.currentZoom, closeTo(app.pages.widthZoom, 0.001));
    expect(app.viewer.visibleRect.overlaps(app.viewer.layout.pageLayouts[6]), isTrue);
  });

  testWidgets('back closes search before the file', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    await app.search('alpha');
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(find.byType(TextField), findsNothing);
    expect(app.workspace.tabs, hasLength(1));
  });

  testWidgets('goes to a page that was asked for', (tester) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    await app.tapButton('Go to a page');
    await tester.enterText(find.byType(TextField), '40');
    await app.tapText('Go');
    expect(find.text('Enter a number from 1 to 12.'), findsOneWidget);
    await tester.enterText(find.byType(TextField), '9');
    await app.tapText('Go');
    expect(app.page, 9);
    expect(find.bySemanticsLabel('Page 9 of 12. Go to a page'), findsOneWidget);
  });

  testWidgets('contents open in a sheet on phones', (tester) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    await app.choose('Contents, pages and bookmarks');
    expect(find.textContaining('Section 2'), findsNothing);
    await app.tap(find.byTooltip('Show parts').first);
    expect(find.textContaining('Section 2'), findsOneWidget);
    await app.tapText('Part 2');
    expect(app.page, 5);
    expect(find.text('Part 2'), findsNothing);
  });

  testWidgets('the contents show the part in view', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openGuide();
    await app.tapButton('Contents');
    ListTile part(String title) => tester.widget(find.widgetWithText(ListTile, title));
    expect((part('Part 1').selected, part('Part 2').selected), (true, false));
    app.pages.goToPage(6);
    await app.settle();
    expect((part('Part 1').selected, part('Part 2').selected), (false, true));
  });

  testWidgets('says so when there is no contents list', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.tapButton('Contents');
    expect(find.text('This file has no contents list.'), findsOneWidget);
  });

  testWidgets('small pages sit beside the page and keep it at full width', variant: onComputer, (
    tester,
  ) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openGuide();
    await app.tapButton('Pages');
    expect(app.viewer.currentZoom, closeTo(app.pages.startZoom, 0.001));
    // Lazy: not every page has a picture.
    expect(find.byType(PdfPageView).evaluate().length, lessThan(12));
    await app.tap(find.bySemanticsLabel('Page 4'));
    expect(app.page, 4);
    // The list stays open beside the pages, and says so.
    expect(find.byType(PdfPageView), findsWidgets);
    await app.tapButton('Pages');
    expect(find.byType(PdfPageView), findsNothing);
  });

  testWidgets('tools open on the file', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('form.pdf');
    await app.tapInBar('Fill in and sign');
    expect(tester.widget<SignPage>(find.byType(SignPage)).file, app.controller.file);
  });

  testWidgets('shares from the button, saves and prints', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    final button = tester.getRect(find.byTooltip('Share'));
    await app.tapButton('Share');
    await app.choose('Save a copy');
    expect(find.textContaining('Your copy is saved'), findsOneWidget);
    await app.choose('Print');
    expect(app.files.done, ['share form.pdf', 'save form.pdf', 'print form.pdf']);
    expect(app.files.shareOrigin!.overlaps(button), isTrue);
  });

  testWidgets('a failed action shows a message', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    app.files.fails = true;
    await app.press(LogicalKeyboardKey.keyP);
    expect(find.text('This file could not be printed.'), findsOneWidget);
    await app.tapButton('Share');
    expect(find.text('Sharing did not work. You can save a copy instead.'), findsOneWidget);
    await app.press(LogicalKeyboardKey.keyS);
    expect(find.textContaining('The copy could not be saved.'), findsOneWidget);
  });

  testWidgets('prints a file with a password as an open copy', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await app.settle();
    await app.press(LogicalKeyboardKey.keyP);
    await app.settle();
    final facts = (await tester.runAsync(() => pdfEditor.inspect(app.files.printed!)))!;
    expect((facts.pageCount, facts.isEncrypted), (2, false));
  });

  testWidgets('respects a file that does not allow printing or copying', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/limits/guide.pdf'));
    await app.tapButton('More');
    expect(
      find.text('The owner of this file does not allow printing, or only in low quality.'),
      findsOneWidget,
    );
    await app.tapText('Print');
    expect(
      find.textContaining('The owner of this file does not allow printing, or only in low quality.'),
      findsOneWidget,
    );
    await app.tapText('Go back');
    expect(app.files.done, isEmpty);
    app.viewer.requestFocus();
    await app.press(LogicalKeyboardKey.keyC);
    expect(find.textContaining('The owner of this file does not allow copying.'), findsOneWidget);
  });

  testWidgets('web links offer to copy, links in the file go to their page', (tester) async {
    String? copied;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
      if (call.method == 'Clipboard.setData') copied = (call.arguments as Map)['text'] as String;
      return null;
    });
    final app = await AppTester.start(tester);
    await app.openGuide();
    await app.tapPage(1, const Offset(100, 842 - 735));
    expect(find.text('https://example.com/a/long/path?with=words'), findsOneWidget);
    await app.tapText('Copy link');
    expect(copied, 'https://example.com/a/long/path?with=words');
    await app.tapPage(1, const Offset(100, 842 - 705));
    expect(app.page, 3);
    // A link is not a tap on the page.
    expect(find.byType(QuickBar), findsOneWidget);
  });

  testWidgets('keyboard: find, close, zoom and fit', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('form.pdf');
    await app.press(LogicalKeyboardKey.keyF);
    expect(tester.widget<TextField>(find.byType(TextField)).focusNode!.hasFocus, isTrue);
    await app.key(LogicalKeyboardKey.escape);
    expect(find.byType(TextField), findsNothing);
    final start = app.viewer.currentZoom;
    await app.press(LogicalKeyboardKey.equal);
    expect(app.viewer.currentZoom, greaterThan(start));
    await app.press(LogicalKeyboardKey.digit0);
    expect(app.viewer.currentZoom, closeTo(app.pages.widthZoom, 0.001));
    await app.press(LogicalKeyboardKey.minus);
    expect(app.viewer.currentZoom, lessThan(app.pages.widthZoom));
  });

  testWidgets('dark pages keep pictures, turn scans round and stay for the next file', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(PdfFile(name: 'pictures.pdf', bytes: _pictures()));
    var colour = await app.look();
    expect(colour(1, 0.8, 0.5), const Color(0xFFFFFFFF));
    expect(colour(1, 0.5, 0.075), const Color(0xFF000000));

    Future<void> expectDark() async {
      final colour = await app.look();
      expect(colour(1, 0.8, 0.5), const Color(0xFF1A1A1A));
      expect(colour(1, 0.5, 0.075), const Color(0xFFE6E6E6));
      expect(colour(1, 0.25, 0.5), const Color(0xFFC04020));
      expect(colour(2, 0.5, 0.1).computeLuminance(), lessThan(0.05));
      expect(colour(2, 0.5, 0.5).computeLuminance(), greaterThan(0.5));
      // The bars around the pages too.
      for (final bar in [AppBar, QuickBar]) {
        expect(Theme.of(tester.element(find.byType(bar))).brightness, Brightness.dark);
      }
    }

    await app.setView('Dark pages');
    await expectDark();
    await app.tapButton('Back');
    await app.openFile(PdfFile(name: 'other.pdf', bytes: _pictures()));
    await expectDark();
    await app.setView('Dark pages');
    colour = await app.look();
    expect(colour(1, 0.8, 0.5), const Color(0xFFFFFFFF));
  });

  testWidgets('search marks, links and selected text are clear on dark pages', variant: onComputer, (
    tester,
  ) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openGuide();
    await app.setView('Dark pages');

    /// The part of the top of the page that has a colour like this.
    Future<double> share(bool Function(Color colour) isLikeThis) async {
      final colour = await app.look();
      var count = 0;
      for (var x = 0.0; x < 1; x += 0.005) {
        for (var y = 0.0; y < 0.2; y += 0.005) {
          if (isLikeThis(colour(1, x, y))) count++;
        }
      }
      return count / 8000;
    }

    bool isRed(Color c) => c.r - c.g > 0.06 && c.r - c.b > 0.06;
    bool isOrange(Color c) => c.r - c.b > 0.4;
    final links = await share(isRed);
    expect(links, greaterThan(0.005));
    expect(await share(isOrange), 0);
    app.viewer.requestFocus();
    await app.press(LogicalKeyboardKey.keyA);
    await app.settle();
    expect(await share(isRed), greaterThan(links * 1.5));
    await app.search('Guide,');
    await app.settle();
    expect(await share(isOrange), greaterThan(0));
  });

  for (final platform in [TargetPlatform.android, TargetPlatform.windows]) {
    testWidgets('one page at a time', variant: TargetPlatformVariant.only(platform), (tester) async {
      final isPhone = platform == TargetPlatform.android;
      final app = await AppTester.start(tester, size: isPhone ? phone : computer);
      await app.openGuide();
      await app.goToPage(3);
      await app.setView('One page at a time');

      /// The page is whole, in the middle, clear of the controls and alone.
      void expectOnly(int page) {
        expect(app.page, page);
        final view = app.viewer.visibleRect;
        final pages = app.viewer.layout.pageLayouts;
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
      await app.tapButton('Next page');
      expectOnly(4);
      await app.tapButton('Previous page');
      expectOnly(3);
      app.viewer.requestFocus();
      for (final (key, page) in [
        (LogicalKeyboardKey.arrowRight, 4),
        (LogicalKeyboardKey.arrowDown, 5),
        (LogicalKeyboardKey.pageDown, 6),
        (LogicalKeyboardKey.arrowLeft, 5),
        (LogicalKeyboardKey.arrowUp, 4),
        (LogicalKeyboardKey.pageUp, 3),
      ]) {
        await app.key(key);
        expectOnly(page);
      }
      final swipe = isPhone ? const Offset(-200, 0) : const Offset(0, -250);
      await tester.fling(find.byType(PdfViewer), swipe, 900, deviceKind: PointerDeviceKind.touch);
      await app.settle();
      expectOnly(4);
      await tester.sendEventToBinding(
        PointerScrollEvent(
          position: tester.getCenter(find.byType(PdfViewer)),
          scrollDelta: const Offset(0, 120),
        ),
      );
      await app.settle();
      expectOnly(5);
      // A turn or a new window size keeps the page whole.
      tester.view.physicalSize = isPhone ? phone.flipped : const Size(800, 600);
      await app.settle();
      expectOnly(5);

      // Zoomed in, the keys move over the page first, and the page fits again afterwards.
      await app.press(LogicalKeyboardKey.equal);
      await app.press(LogicalKeyboardKey.equal);
      final top = app.viewer.visibleRect.top;
      expect(app.viewer.currentZoom, greaterThan(1.5));
      await app.key(LogicalKeyboardKey.arrowDown);
      expect(app.page, 5);
      expect(app.viewer.visibleRect.top, greaterThan(top));
      final left = app.viewer.visibleRect.left;
      await tester.drag(find.byType(PdfViewer), const Offset(60, 0), kind: PointerDeviceKind.touch);
      await app.settle();
      expect(app.viewer.visibleRect.left, lessThan(left));
      expect(app.page, 5);
      for (var i = 0; i < 20 && app.page == 5; i++) {
        await app.key(LogicalKeyboardKey.arrowDown);
      }
      expect(app.page, 6);
      await app.setView('Fit the page');
      expectOnly(6);

      await app.search('page 9.');
      await app.settle();
      expectOnly(9);
      await app.tapButton('Close search');

      // Remembered for the next file, and back to scrolling from the same page.
      await app.controller.closeFile();
      await app.open('form.pdf');
      expect(find.byTooltip('Next page'), findsOneWidget);
      app.pages.goToPage(2);
      await app.settle();
      await app.setView('Scroll all pages');
      expect(find.byTooltip('Next page'), isPhone ? findsNothing : findsOneWidget);
      expect(app.viewer.currentZoom, closeTo(app.pages.startZoom, 0.001));
      expect(app.page, 2);
    });
  }

  testWidgets('opens again where the person stopped, whatever the name', (tester) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    await app.goToPage(7);
    await app.tapButton('Back');
    await app.openFile(PdfFile(name: 'renamed.pdf', bytes: AppTester.read('test/reader/guide.pdf').bytes));
    expect(app.page, 7);
    expect(app.viewer.visibleRect.overlaps(app.viewer.layout.pageLayouts[6]), isTrue);
    expect(app.viewer.currentZoom, closeTo(app.pages.widthZoom, 0.001));
  });

  for (final size in [phone, tablet, computer]) {
    testWidgets(
      'adds, opens, renames and removes bookmarks at ${size.width.toInt()} wide',
      variant: _systemOf(size),
      (tester) async {
        final app = await AppTester.start(tester, size: size);
        Future<void> showBookmarks() async {
          if (size == phone) await app.tapButton('More');
          if (size == phone) await app.tapText('Contents, pages and bookmarks');
          if (size == tablet) await app.tapButton('Contents, pages and bookmarks');
          size == computer ? await app.tapButton('Bookmarks') : await app.tapText('Bookmarks');
        }

        await app.openGuide();
        await app.choose('Bookmark this page');
        await tester.enterText(find.byType(TextField), ' Rent ');
        await app.tapText('Add');
        await app.goToPage(8);
        await showBookmarks();
        expect(
          find.text('Bookmarks are kept in this app. They do not travel with the file.'),
          findsOneWidget,
        );
        await app.tapText('Bookmark page 8');
        await tester.testTextInput.receiveAction(TextInputAction.done);
        await app.settle();
        expect(find.text('Change this bookmark'), findsOneWidget);
        await app.tapText('Rent');
        expect(app.page, 1);

        await app.controller.closeFile();
        await app.openGuide();
        await showBookmarks();
        await app.tapButton('Change bookmark on page 8');
        await app.tapText('Rename');
        await tester.enterText(find.byType(TextField), 'Signatures');
        await app.tapText('Save');
        expect(find.text('Signatures'), findsOneWidget);
        await app.tapButton('Change bookmark on page 1');
        await app.tapText('Remove');
        expect(find.text('Rent'), findsNothing);
        expect(app.controller.file.reading.bookmarks.single.page, 8);
      },
    );
  }

  testWidgets('a tap on the page hides the bars and brings them back', (tester) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    const place = Offset(300, 600);
    await app.tapPage(1, place);
    expect(find.byType(AppBar), findsNothing);
    expect(find.byType(QuickBar), findsNothing);
    expect(find.bySemanticsLabel(RegExp('Go to a page')), findsNothing);
    expect(find.text('Tap the page to bring the bars back.'), findsOneWidget);
    await app.tapPage(1, place);
    expect(find.byType(AppBar), findsOneWidget);
    expect(find.byType(QuickBar), findsOneWidget);
    // Said once.
    await app.tapPage(1, place);
    expect(find.text('Tap the page to bring the bars back.'), findsNothing);
    // The system's way back brings them back too, before it closes the file.
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(find.byType(AppBar), findsOneWidget);
    expect(app.workspace.tabs, hasLength(1));
  });

  testWidgets('the pages keep their ends when the bars go and are back in the same moment', (tester) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    await tester.tapAt(tester.getCenter(find.byType(PdfViewer)));
    // No picture is drawn in this time.
    await tester.binding.delayed(const Duration(seconds: 1));
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(find.byType(AppBar), findsOneWidget);
    final place = app.viewer.value.clone();
    await tester.drag(find.byType(PdfViewer), const Offset(0, 300));
    await app.settle();
    expect(app.viewer.value, place);
  });

  for (final (name, size) in [('phone', phone), ('tablet', tablet), ('phone on its side', phone.flipped)]) {
    testWidgets('the page stays where it is when the bars come and go on a $name', (tester) async {
      tester.view.padding = const FakeViewPadding(top: 30, bottom: 20);
      final app = await AppTester.start(tester, size: size);
      // The note above the bar of a form goes with it, and beta.pdf is shorter than some screens.
      for (final file in ['test/reader/guide.pdf', 'test/fixtures/form.pdf', 'test/fixtures/beta.pdf']) {
        await app.openFile(AppTester.read(file));
        final viewer = app.viewer;
        for (final (page, anchor, x) in [
          (1, PdfPageAnchor.top, 0.8),
          (2, PdfPageAnchor.center, 0.8),
          (app.pages.pageCount, PdfPageAnchor.bottom, 0.8),
          // With the page larger, on its right side.
          (1, PdfPageAnchor.top, 1.6),
        ]) {
          if (x > 1) await viewer.setZoom(Offset.zero, viewer.currentZoom * 2, duration: Duration.zero);
          viewer.goToPage(pageNumber: page, anchor: anchor, duration: Duration.zero).ignore();
          await app.settle(4);
          // Beside the words, where no link is.
          final finger = tester.getRect(find.byType(PdfViewer)).topLeft + Offset(size.width * 0.87, 150);
          final place = viewer.globalToDocument(finger)!;
          for (final isShown in [false, true]) {
            await tester.tapAt(finger);
            final bar = find.byType(AppBar);
            for (var i = 0; i < 20; i++) {
              await tester.pump(const Duration(milliseconds: 50));
              final now = viewer.documentToGlobal(place)!;
              final reason = '$file, page $page, $x, ${bar.evaluate().length} bars';
              expect((now - finger).distance, lessThan(0.5), reason: reason);
            }
            expect(bar.evaluate().isNotEmpty, isShown);
            // Nothing moves later either.
            await app.settle(2);
            expect((viewer.documentToGlobal(place)! - finger).distance, lessThan(0.5));
          }
          expect(viewer.visibleRect.top, greaterThanOrEqualTo(-0.01));
        }
      }
      expect(tester.takeException(), isNull);
    });
  }

  for (final (name, size) in [
    ('phone', phone),
    ('tablet', tablet),
    ('phone on its side', phone.flipped),
    ('small phone on its side', smallPhone.flipped),
  ]) {
    testWidgets('a single page stays where it is, or only grows, on a $name', (tester) async {
      tester.view.padding = const FakeViewPadding(top: 30, bottom: 20);
      final app = await AppTester.start(tester, size: size);
      for (final file in ['test/reader/guide.pdf', 'test/fixtures/form.pdf']) {
        await app.openFile(AppTester.read(file));
        await app.controller.file.reading.setOnePage(true);
        await app.settle();
        final viewer = app.viewer;
        Rect view() => tester.getRect(find.byType(PdfViewer));
        Rect shown(int page) => MatrixUtils.transformRect(
          viewer.value,
          viewer.layout.pageLayouts[page - 1],
        ).shift(view().topLeft);

        /// Taps beside the words, and gives the places where the page was painted from then on.
        Future<List<Rect>> toggle(int page) async {
          final isShown = find.byType(AppBar).evaluate().isNotEmpty;
          final places = [shown(page)];
          await tester.tapAt(view().centerRight - const Offset(12, 0));
          for (var i = 0; i < 20; i++) {
            var isThisFrame = true;
            tester.binding.addPostFrameCallback((_) {
              if (!isThisFrame) return;
              final now = shown(page);
              if ((now.topLeft - places.last.topLeft).distance >= 0.5) places.add(now);
            });
            await tester.pump(const Duration(milliseconds: 50));
            isThisFrame = false;
          }
          expect(find.byType(AppBar).evaluate().isNotEmpty, !isShown);
          await app.settle(2);
          expect((shown(page).topLeft - places.last.topLeft).distance, lessThan(0.5));
          return places;
        }

        void expectWhole(int page) {
          expect(app.page, page);
          expect(view().inflate(0.5).expandToInclude(shown(page)), view().inflate(0.5));
          expect((shown(page).center.dx - view().center.dx).abs(), lessThan(1));
          expect(tester.getRect(find.byType(PageTurner)).top, greaterThanOrEqualTo(shown(page).bottom));
        }

        for (final page in {1, app.pages.pageCount}) {
          app.pages.goToPage(page);
          await app.settle();
          for (final isShown in [false, true]) {
            final places = await toggle(page);
            final reason = '$file, page $page, bars: $isShown, $places';
            // Once at most, and only for another size.
            expect(places.length, lessThanOrEqualTo(2), reason: reason);
            final change = places.last.width - places.first.width;
            if (places.length == 2) expect(change, isShown ? lessThan(-1) : greaterThan(1), reason: reason);
            expectWhole(page);
          }
        }

        // On a small phone the page grows to more than twice its size.
        final page = app.pages.pageCount;
        final zoom = size == smallPhone.flipped ? 4.0 : 2.0;
        final rect = viewer.layout.pageLayouts[page - 1];
        for (final part in [0.0, 0.5, 1.0]) {
          final right = rect.right + viewer.layout.margin - viewer.viewSize.width / 2 / zoom;
          final centre = Offset(max(right, rect.center.dx), rect.top + rect.height * part);
          await viewer.goTo(viewer.calcMatrixFor(centre, zoom: zoom), duration: Duration.zero);
          await app.settle();
          expect(await toggle(page), hasLength(1), reason: '$file, $part, hides');
          // The ends of the page stay in reach.
          await tester.drag(find.byType(PdfViewer), Offset(0, part < 1 ? 2000 : -2000));
          await app.settle();
          expect(await toggle(page), hasLength(1), reason: '$file, $part, shows');
        }
        app.pages.fit();
        await app.settle();
        expectWhole(page);

        // Without the bars, pages turn as they do with them.
        await toggle(page);
        await tester.fling(find.byType(PdfViewer), const Offset(200, 0), 900);
        await app.settle();
        expectWhole(page - 1);
        viewer.requestFocus();
        await app.key(LogicalKeyboardKey.arrowDown);
        expectWhole(page);
        await toggle(page);
        app.controller.reader!.showOnePage(false);
        await app.settle();
        expect(app.page, page);
        expect(viewer.currentZoom, closeTo(app.pages.startZoom, 0.001));
      }
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('the bars stay for a screen reader', (tester) async {
    final app = await AppTester.start(tester, size: tablet);
    await app.openGuide();
    tester.platformDispatcher.accessibilityFeaturesTestValue = const FakeAccessibilityFeatures(
      accessibleNavigation: true,
    );
    await app.settle(2);
    await app.tapPage(1, const Offset(300, 600));
    expect(find.byType(AppBar), findsOneWidget);
    // It also brings back what was hidden before.
    tester.platformDispatcher.accessibilityFeaturesTestValue = const FakeAccessibilityFeatures();
    await app.settle(2);
    await app.tapPage(1, const Offset(300, 600));
    expect(find.byType(AppBar), findsNothing);
    tester.platformDispatcher.accessibilityFeaturesTestValue = const FakeAccessibilityFeatures(
      accessibleNavigation: true,
    );
    await app.settle(2);
    expect(find.byType(AppBar), findsOneWidget);
  });

  testWidgets('a computer keeps its bars', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openGuide();
    await app.tapPage(1, const Offset(300, 600));
    expect(find.byType(SideStrip), findsOneWidget);
    expect(find.byType(FloatingQuickBar), findsOneWidget);
    expect(find.byType(SnackBar), findsNothing);
  });

  testWidgets('hands over taps on a page that no link has used, and shows a note above the quick bar', (
    tester,
  ) async {
    final app = await AppTester.start(tester);
    await app.openGuide();
    final file = app.controller.file;
    final taps = <(int, Offset)>[];
    var uses = true;
    await tester.pumpWidget(
      MaterialApp(
        home: FileScope(
          controller: app.controller,
          state: file,
          child: ReaderView(
            file: file,
            note: const Text('Something to know'),
            onTapPage: (page, point, scale) {
              expect(scale, moreOrLessEquals(phone.width / 595, epsilon: 0.05));
              taps.add((page, point));
              return uses;
            },
          ),
        ),
      ),
    );
    await app.settle();
    final note = tester.getRect(find.text('Something to know'));
    expect(note.top, greaterThanOrEqualTo(tester.getRect(find.byType(PdfViewer)).bottom));
    expect(note.bottom, lessThanOrEqualTo(tester.getRect(find.byType(QuickBar)).top));

    // Below the first page starts the second.
    await app.tapPage(1, const Offset(300, 600));
    await app.tapPage(2, const Offset(40, 50));
    await app.tapPage(1, const Offset(100, 842 - 705));
    expect(taps, hasLength(2), reason: 'the last one was a link');
    expect(taps[0].$1, 0);
    expect((taps[0].$2 - const Offset(300, 600)).distance, lessThan(1));
    expect(taps[1].$1, 1);
    expect((taps[1].$2 - const Offset(40, 50)).distance, lessThan(1));
    expect(find.byType(QuickBar), findsOneWidget);
    uses = false;
    await app.tapPage(app.page, const Offset(300, 600));
    expect(find.byType(QuickBar), findsNothing);
    expect(find.text('Something to know'), findsNothing);
  });

  testWidgets('"Read aloud" says why it is not there', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('form.pdf');
    await app.tapButton('More');
    expect(find.text('Not on Linux'), findsOneWidget);
    expect(tester.widget<ListTile>(find.widgetWithText(ListTile, 'Read aloud')).enabled, isFalse);
  });

  for (final size in [smallPhone, const Size(720, 400), computer]) {
    testWidgets('large text fits at ${size.width.toInt()} wide', variant: _systemOf(size), (tester) async {
      final semantics = tester.ensureSemantics();
      final app = await AppTester.start(tester, size: size, text: 2);
      final isPhone = size.width < wideLayoutWidth;
      Future<void> showList(String list) async {
        if (size == computer) return app.tapButton(list);
        isPhone
            ? await app.choose('Contents, pages and bookmarks')
            : await app.tapButton('Contents, pages and bookmarks');
        await app.tapText(list);
        await app.meetsGuidelines();
      }

      await app.open('beta.pdf');
      await app.meetsGuidelines();
      await app.tapButton('More');
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await app.key(LogicalKeyboardKey.escape);
      expect(find.byType(MoreButton), findsOneWidget);
      await showList('Pages');
      await app.tap(find.bySemanticsLabel('Page 1').last);
      await app.setView('One page at a time');
      await app.meetsGuidelines();
      await app.choose('Bookmark this page');
      await app.tapText('Add');
      if (!isPhone && size != computer) app.controller.showSideList(null);
      await app.settle(2);
      await showList('Bookmarks');
      final rows = find.descendant(
        of: find.byType(BookmarkList),
        matching: find.byTooltip('Change bookmark on page 1'),
      );
      await app.tap(rows);
      await app.tapText('Rename');
      await app.meetsGuidelines();
      await app.tapText('Cancel');
      if (isPhone) await app.tapButton('Close');
      await app.search('sample');
      expect(find.text('1 of 24'), findsOneWidget);
      await app.meetsGuidelines();
      expect(tester.takeException(), isNull);
      semantics.dispose();
    });
  }
}

TestVariant<Object?> _systemOf(Size size) => size == computer ? onComputer : const DefaultTestVariant();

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

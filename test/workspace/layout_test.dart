import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/read_aloud/speaker.dart';
import 'package:pdf_app/reader/reader_search_bar.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import '../drafts/draft_tester.dart';
import '../read_aloud/fake_speaker.dart';

/// Opens every part of the reader in every layout. Text or a button that does not fit makes the test fail.
void main() {
  setUpAll(AppTester.prepare);
  setUp(() => createSpeaker = () => FakeSpeaker());

  for (final (name, size, text, isDark, system, inDhivehi) in [
    ('phone', phone, 1.0, false, TargetPlatform.android, false),
    ('small phone', smallPhone, 2.0, false, TargetPlatform.android, false),
    ('turned phone', phone.flipped, 1.0, true, TargetPlatform.android, false),
    ('tablet', tablet, 1.0, false, TargetPlatform.android, false),
    ('large text tablet', tablet, 2.0, true, TargetPlatform.android, false),
    ('computer', computer, 1.0, false, TargetPlatform.linux, false),
    ('small window', const Size(720, 480), 2.0, false, TargetPlatform.linux, false),
    ('Dhivehi phone', phone, 1.0, false, TargetPlatform.android, true),
    ('Dhivehi small phone', smallPhone, 2.0, false, TargetPlatform.android, true),
    ('Dhivehi tablet', tablet, 2.0, true, TargetPlatform.android, true),
    ('Dhivehi computer', computer, 1.0, false, TargetPlatform.linux, true),
    ('Dhivehi small window', const Size(720, 480), 2.0, false, TargetPlatform.linux, true),
  ]) {
    testWidgets('everything fits on a $name', variant: TargetPlatformVariant.only(system), (tester) async {
      final app = await AppTester.start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
      final words = app.words;
      Future<void> picture(String part) async {
        await app.picture('layout $name $part');
        expect(app.cutOff, isEmpty, reason: part);
      }

      final isPhone = size.width < wideLayoutWidth;
      final isComputer = system != TargetPlatform.android;
      await picture('home');
      await app.openFile(AppTester.read('test/reader/guide.pdf'));
      final controller = app.controller;
      final reader = controller.reader!;
      final reading = controller.file.reading;
      await reading.setBookmark(const Bookmark(5, 'What the garden needs in winter'));
      await reading.setBookmark(const Bookmark(8));
      reader.pages.goToPage(5);
      await app.settle();
      await picture('reader');

      await app.tapButton(words.more);
      await picture('more');
      await app.tapText(words.viewSettings);
      await picture('view settings');
      await app.tapButton(words.close);
      if (isPhone) {
        await app.tapButton(words.more);
        await app.tapText(words.contentsPagesBookmarks);
        for (final list in [SideList.contents, SideList.pages, SideList.bookmarks]) {
          await app.tapText(list.label(words));
          await picture(list.name);
        }
        await app.tapButton(words.close);
      } else {
        for (final list in SideList.values) {
          controller.showSideList(list);
          await app.settle();
          await picture(list.name);
        }
      }
      controller.toggleAllTools();
      await app.settle();
      await picture('all tools');
      if (isPhone) {
        await app.tap(find.byIcon(Icons.close).last);
      } else {
        controller.toggleAllTools();
        controller.showSideList(null);
      }

      reader.search();
      await app.settle();
      await tester.enterText(find.byType(TextField), 'page');
      await app.settle();
      await app.until(() => find.byType(LinearProgressIndicator).evaluate().isEmpty);
      await picture('search');
      final count = tester.renderObject<RenderParagraph>(
        find.descendant(
          of: find.descendant(of: find.byType(ReaderSearchBar), matching: find.textContaining(RegExp(r'\d'))),
          matching: find.byType(RichText),
        ),
      );
      expect(count.size.height, count.getMaxIntrinsicHeight(double.infinity), reason: 'on one line');
      await app.tapButton(words.searchResults);
      await picture('search results');
      if (isPhone) await app.tapButton(words.close);
      await app.tapButton(words.closeSearch);
      reader.toggleReadAloud();
      await app.settle();
      await picture('read aloud');
      reader.toggleReadAloud();
      await app.settle();
      if (!isComputer) {
        final pages = tester.getRect(find.byType(PdfViewer)).center;
        await tester.tapAt(pages);
        await app.settle();
        await picture('full page');
        await tester.tapAt(pages);
        await app.settle();
      }
      await reading.setDarkPages(true);
      await reading.setOnePage(true);
      await app.settle();
      await picture('one dark page');
      expect(tester.takeException(), isNull);

      await app.open('form.pdf', tool: protectTool);
      await picture('panel');
      expect(tester.takeException(), isNull);
    });
  }

  for (final inDhivehi in [false, true]) {
    final language = inDhivehi ? 'Dhivehi' : 'English';

    for (final (name, size, text) in [
      ('phone', phone, 1.0),
      ('phone', phone, 1.5),
      ('small phone', smallPhone, 2.0),
    ]) {
      testWidgets('the list of files fits on a $name in $language at $text', variant: onAndroid, (
        tester,
      ) async {
        final app = await DraftTester(tester).start(size: size, text: text, inDhivehi: inDhivehi);
        final words = app.words;
        await app.open('form.pdf');
        await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
        await app.controller.closeFile();
        await app.settle();
        await app.tapText(words.filesTab);
        final heading = find.text(words.openedInApp);
        for (final order in [words.byName, words.newestFirst]) {
          // It is below the edge of a small screen.
          final list = find.byKey(const PageStorageKey(HomeView.files));
          await tester.dragUntilVisible(find.text(order), list, const Offset(0, -100));
          await app.settle();
          await app.picture('layout files $name $language $text $order');
          expect(app.cutOff, isEmpty);
          expect(tester.takeException(), isNull);
          expect(tester.getRect(heading).overlaps(tester.getRect(find.text(order))), isFalse);
          await app.tapText(order);
        }
      });
    }

    testWidgets('the bar on a computer fits in $language at every size', variant: onComputer, (tester) async {
      for (final text in [1.0, 1.25, 1.5, 2.0]) {
        for (final width in [720.0, 900.0, 1100.0, 1280.0, 1600.0]) {
          final app = await AppTester.start(tester, size: Size(width, 800), text: text, inDhivehi: inDhivehi);
          await app.open('beta.pdf');
          expect(tester.takeException(), isNull, reason: '$width at $text');
          if (width >= 1280 * text) expect(find.text(app.words.allTools), findsOneWidget);
          await tester.pumpWidget(const SizedBox());
        }
      }
    });
  }
}

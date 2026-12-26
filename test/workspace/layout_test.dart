import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/read_aloud/speaker.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import '../read_aloud/fake_speaker.dart';

/// Opens every part of the reader in every layout. Text or a button that does not fit makes the test fail.
void main() {
  setUpAll(AppTester.prepare);
  setUp(() => createSpeaker = () => FakeSpeaker());

  for (final (name, size, text, isDark, system) in [
    ('phone', phone, 1.0, false, TargetPlatform.android),
    ('small phone', smallPhone, 2.0, false, TargetPlatform.android),
    ('turned phone', phone.flipped, 1.0, true, TargetPlatform.android),
    ('tablet', tablet, 1.0, false, TargetPlatform.android),
    ('large text tablet', tablet, 2.0, true, TargetPlatform.android),
    ('computer', computer, 1.0, false, TargetPlatform.linux),
    ('small window', const Size(720, 480), 2.0, false, TargetPlatform.linux),
  ]) {
    testWidgets('everything fits on a $name', variant: TargetPlatformVariant.only(system), (tester) async {
      final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
      Future<void> picture(String part) => app.picture('$name $part');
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

      await app.tapButton('More');
      await picture('more');
      await app.tapText('View settings');
      await picture('view settings');
      await app.tapButton('Close');
      if (isPhone) {
        await app.tapButton('More');
        await app.tapText('Contents, pages and bookmarks');
        for (final list in ['Contents', 'Pages', 'Bookmarks']) {
          await app.tapText(list);
          await picture(list.toLowerCase());
        }
        await app.tapButton('Close');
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
        await app.tapButton('Close');
      } else {
        controller.toggleAllTools();
        controller.showSideList(null);
      }

      reader.search();
      await app.settle();
      await tester.enterText(find.byType(TextField), 'page');
      await app.settle();
      await picture('search');
      await app.tapButton('Close search');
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
}

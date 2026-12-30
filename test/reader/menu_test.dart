import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/reader/find_place.dart';
import 'package:pdf_app/reader/reader_dialogs.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

/// The menu stays open when the phone is turned or the pages change, and what it was opened from may be gone.
void main() {
  setUpAll(AppTester.prepare);

  for (final (choice, result) in [
    ('Bookmark this page', find.byType(BookmarkDialog)),
    ('View settings', find.text('One page at a time')),
    ('Contents, pages and bookmarks', find.byType(FindPlace)),
    ('Print', null),
  ]) {
    testWidgets('$choice works after the phone was turned', (tester) async {
      final app = await AppTester.start(tester, size: phone);
      await app.open('beta.pdf');
      await app.tapButton('More');
      tester.view.physicalSize = tester.view.physicalSize.flipped;
      await app.settle();
      await tester.ensureVisible(find.text(choice));
      await app.settle();
      await app.tapText(choice);
      expect(tester.takeException(), isNull);
      result == null ? expect(app.files.done, ['print beta.pdf']) : expect(result, findsOneWidget);
    });
  }

  for (final (choice, result) in [
    ('Bookmark this page', find.byType(BookmarkDialog)),
    ('View settings', find.text('One page at a time')),
    ('Contents, pages and bookmarks', find.byType(FindPlace)),
  ]) {
    testWidgets('$choice works when the menu was opened while the pages changed', (tester) async {
      final app = await AppTester.start(tester, size: phone);
      await app.open('beta.pdf', tool: cropTool);
      (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
      await app.tapText('Done');
      await app.until(() => app.controller.tool == null && app.controller.reader != null);
      await app.settle();
      await app.tapButton('More');
      app.controller.undo();
      await app.settle();
      await app.tapText(choice);
      expect(tester.takeException(), isNull);
      expect(result, findsOneWidget);
    });
  }
}

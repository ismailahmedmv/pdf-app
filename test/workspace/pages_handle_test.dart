import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/workspace/pages_handle.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('buttons that are pressed before the pages are there do nothing', (tester) async {
    final document = (await tester.runAsync(
      () => PdfDocument.openData(File('test/fixtures/form.pdf').readAsBytesSync()),
    ))!;
    final pages = PagesHandle(PdfViewerController(), document);
    addTearDown(pages.dispose);
    await tester.pumpWidget(
      MaterialApp(home: PdfViewer(PdfDocumentRefDirect(document), controller: pages.viewer)),
    );
    void pressAll() {
      pages
        ..zoomIn()
        ..zoomOut()
        ..fit()
        ..goToPage(2)
        ..goToDest(const PdfDest(2, PdfDestCommand.fit, null));
    }

    // Nothing is drawn meanwhile, as when the person is faster than the device.
    for (var i = 0; i < 100 && !pages.viewer.isReady; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 5)));
      pressAll();
    }
    expect((pages.viewer.isReady, pages.viewer.pageNumber, pages.percent), (true, null, null));
    pressAll();
    for (var i = 0; i < 20; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 5)));
      await tester.pump(const Duration(milliseconds: 100));
    }
    pages.goToPage(2);
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(pages.viewer.pageNumber, 2);
    await tester.pumpWidget(const SizedBox());
    await tester.pump(const Duration(seconds: 1));
  });
}

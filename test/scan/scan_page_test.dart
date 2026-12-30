import 'dart:async';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/scan/scan_review.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';

class _FilesWithPictures extends FakeFileService {
  _FilesWithPictures(this.pictures);
  final List<PdfFile> pictures;

  @override
  Future<List<PdfFile>> pickPictures() async => pictures;
}

void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() => folder = Directory.systemTemp.createTempSync('scan'));
  tearDown(() => folder.deleteSync(recursive: true));

  /// What the system's scanner answers: so many pages, or a problem.
  void answer({int pages = 0, String? problem}) {
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('paper_scanner'),
      (call) async {
        // No pages are left from a scan that nobody waited for.
        if (call.method != 'scan') return null;
        if (problem != null) throw PlatformException(code: problem);
        return [
          for (var i = 0; i < pages; i++)
            File('test/arrange/sideways.jpg').copySync('${folder.path}/$i.jpg').path,
        ];
      },
    );
  }

  Future<AppTester> scan(WidgetTester tester, {int pages = 3, Size size = phone, double text = 1}) async {
    final app = await AppTester.start(tester, size: size, text: text);
    answer(pages: pages);
    await app.tapText('Scan a paper');
    await app.until(() => find.textContaining('scanned').evaluate().isNotEmpty);
    return app;
  }

  List<int> turns(AppTester app) => [
    for (final page in app.controller.file.document.pages) page.rotation.index,
  ];

  testWidgets('a scan can be put right before it is saved', (tester) async {
    final app = await scan(tester);
    expect(find.text('3 pages scanned'), findsOneWidget);
    expect(app.controller.tool, scanReviewTool);
    await app.picture('phone scan');
    final file = app.controller.file;
    final name = file.file.name;
    final before = turns(app);

    await app.tap(find.bySemanticsLabel('Page 2'));
    await app.tapText('Turn');
    expect(turns(app), [before[0], (before[1] + 1) % 4, before[2]]);
    await app.picture('phone scan turned');
    await app.tapText('Delete');
    expect(find.text('2 pages scanned'), findsOneWidget);
    expect(turns(app), before.take(2));
    await app.tapButton('Undo');
    expect(find.text('3 pages scanned'), findsOneWidget);

    answer(pages: 2);
    await app.tapText('Add a page');
    await app.settle();
    expect(find.text('5 pages scanned'), findsOneWidget);
    expect(file.reading.page, 4, reason: 'the first new page');
    // Turning back in the scanner changes nothing.
    answer();
    await app.tapText('Add a page');
    expect(find.text('5 pages scanned'), findsOneWidget);
    answer(problem: 'failed');
    await app.tapText('Add a page');
    expect(find.text('Scanning did not work. Try again.'), findsOneWidget);

    await app.tapText('Share');
    expect(find.text('5 pages scanned'), findsOneWidget);
    await app.tapText('Save as PDF');
    expect(app.files.done, ['share $name', 'save $name']);
    expect(app.controller.tool, isNull);
    expect(find.text('Your file is saved and open.'), findsOneWidget);
    expect(file.isChanged, isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a scan shows that it is being changed', (tester) async {
    final app = await scan(tester);
    final editor = WatchedEditor.install();
    const changing = 'Making your changes…';
    for (final (button, covers, pages) in [
      ('Turn', [changing], 3),
      ('Delete', [changing], 2),
      ('Add a page', ['Adding…', changing], 4),
    ]) {
      answer(pages: 2);
      final before = editor.calls.length;
      var waits = editor.waits = Completer();
      await tester.tap(find.text(button));
      for (final cover in covers) {
        await app.until(() => find.text(cover).evaluate().isNotEmpty);
        expect(find.text(cover), findsOneWidget);
        if (button == 'Turn') await app.picture('phone scan working');
        // Nothing else can be started, and leaving has to wait.
        await tester.tap(find.text('Delete'), warnIfMissed: false);
        await tester.sendKeyEvent(LogicalKeyboardKey.enter);
        await tester.binding.handlePopRoute();
        await tester.pump();
        expect(find.text('Save this file?'), findsNothing);
        final last = waits;
        waits = editor.waits = Completer();
        last.complete();
      }
      await app.until(() => find.text('$pages pages scanned').evaluate().isNotEmpty);
      await app.settle();
      expect(find.text(changing), findsNothing);
      expect(editor.calls, hasLength(before + covers.length), reason: button);
    }
    // Neither does one that fails leave the cover there.
    editor
      ..waits = null
      ..error = const PdfEditException(PdfEditReason.unexpected);
    await app.tapText('Turn');
    expect(find.text('Making your changes…'), findsNothing);
    expect(find.text('4 pages scanned'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the small pictures follow at once when animations are off', (tester) async {
    final app = await scan(tester, pages: 12);
    expect(find.text('12 pages scanned'), findsOneWidget);
    tester.platformDispatcher.accessibilityFeaturesTestValue = const FakeAccessibilityFeatures(
      disableAnimations: true,
    );
    await tester.pump();
    final row = tester.state<ScrollableState>(
      find.ancestor(of: find.bySemanticsLabel('Page 5'), matching: find.byType(Scrollable)).first,
    );
    final viewer = tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
    expect(row.position.pixels, 0);
    await tester.tap(find.bySemanticsLabel('Page 5'));
    for (var i = 0; i < 20; i++) {
      await tester.pump(const Duration(milliseconds: 20));
      final middle = (viewer.pageNumber! - 0.5) * 64 - row.position.viewportDimension / 2;
      expect(row.position.pixels, moreOrLessEquals(middle.clamp(0, row.position.maxScrollExtent)));
    }
    expect(viewer.pageNumber, 5);
    await app.settle();
  });

  testWidgets('leaving a scan asks first', (tester) async {
    final app = await scan(tester, pages: 1);
    await app.tapText('Delete');
    expect(find.textContaining('This is the only page.'), findsOneWidget);
    for (final leave in [tester.binding.handlePopRoute, () => app.tapButton('Close')]) {
      await leave();
      await app.settle();
      expect(find.text('Save this file?'), findsOneWidget);
      await app.tapText('Cancel');
      expect(find.text('1 page scanned'), findsOneWidget);
    }
    await app.tapButton('Close');
    await app.tapText('Throw away');
    expect(app.workspace.tabs, isEmpty);
  });

  testWidgets('the pages of a scan can be arranged', (tester) async {
    final app = await scan(tester, size: tablet);
    await app.picture('tablet scan');
    await app.tapText('Arrange pages');
    expect(app.controller.tool, arrangeTool);
    expect(app.controller.file.isNew, isTrue);
  });

  testWidgets('without a scanner, pictures can be added instead', (tester) async {
    final app = await AppTester.start(tester);
    fileService = _FilesWithPictures([AppTester.read('test/arrange/sideways.jpg')]);
    answer(problem: 'not_started');
    await app.tapText('Scan a paper');
    expect(find.text('The scanner did not work'), findsOneWidget);
    await app.tapButton('Back');
    answer(problem: 'no_play_services');
    await app.tapText('Scan a paper');
    expect(find.text('This device has no scanner that this app can use'), findsOneWidget);
    expect(find.textContaining('needs Google Play services'), findsOneWidget);
    await app.picture('phone no scanner');
    await app.tapText('Add pictures');
    await app.tapText('Full A4 page');
    await app.settle();
    expect(app.controller.file.file.name, 'sideways.pdf');
    expect(app.controller.file.isNew, isTrue);
  });

  testWidgets('everything fits a small phone with very large letters', (tester) async {
    final semantics = tester.ensureSemantics();
    final app = await scan(tester, size: smallPhone, text: 2);
    expect(find.text('3 pages scanned'), findsOneWidget);
    await app.picture('large scan');
    expect(tester.takeException(), isNull);
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
    semantics.dispose();
  });
}

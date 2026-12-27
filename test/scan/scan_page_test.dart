import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/scan/scan_review.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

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
    await app.tapText(size == tablet ? 'Scan paper' : 'Scan');
    await app.settle(30);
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
    await app.tapText('Scan');
    expect(find.text('The scanner did not work'), findsOneWidget);
    await app.tapButton('Back');
    answer(problem: 'no_play_services');
    await app.tapText('Scan');
    expect(find.text('This device has no scanner that this app can use'), findsOneWidget);
    expect(find.textContaining('needs Google Play services'), findsOneWidget);
    await app.picture('phone no scanner');
    await app.tapText('Add pictures');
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

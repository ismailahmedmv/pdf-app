import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/arrange/arrange_model.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/tools/page_choice.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';
import 'draft_tester.dart';

/// As it is after it was on disk.
Map<String, Object?> _again(Object? content) => jsonDecode(jsonEncode(content)) as Map<String, Object?>;

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('arranged pages, and those of other files and pictures, come back', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start(size: tablet);
    await app.open('form.pdf', tool: arrangeTool);
    await app.tap(tile(1));
    await app.press('Turn right');
    app.files.chosen = [emptyPdf('one.pdf'), emptyPdf('two.pdf', pageCount: 2)];
    await app.press('Select none');
    await app.press('Add PDF files');
    app.files.chosen = [AppTester.read('test/arrange/sideways.jpg')];
    await app.press('Select none');
    await app.press('Add pictures');
    await app.press('Full A4 page');
    await app.press('Select none');
    // Nothing of this file is left, so it need not be kept.
    await app.tap(tile(4, 'one'));
    await app.press('Delete');
    await device.wait();
    expect(device.files.where((file) => file.path.endsWith('.pdf')), hasLength(3));
    // Moving a page writes no PDF again.
    final before = {for (final file in device.files) file.path: file.lastModifiedSync()};
    await app.tap(tile(1, 'form'));
    await app.press('Move later');
    await device.wait();
    for (final file in device.files.where((file) => file.path.endsWith('.pdf'))) {
      expect(file.lastModifiedSync(), before[file.path]);
    }

    app = await device.stopAndStart(size: tablet);
    await device.goOn();
    await app.until(() => app.controller.work?.hasChanges ?? false);
    expect(app.controller.tool, arrangeTool);
    final work = app.controller.work!;
    expect(work.draft!.content, {
      'pages': [
        [0, 1, 0],
        [0, 0, 1],
        [0, 2, 0],
        [1, 0, 0],
        [1, 1, 0],
        [2, 0, 0],
      ],
      'pictures': [false, true],
    });
    expect([for (final file in work.draft!.files) file.name], ['two.pdf', 'sideways.jpg']);
    final watched = WatchedEditor.install();
    await app.press('Done');
    await app.until(() => app.controller.tool == null);
    expect(watched.lastOrder, '0:1 0:0+1 0:2 1:0 1:1 2:0');
    expect((app.controller.tool, app.controller.file.copy.name), (null, 'form arranged.pdf'));
  });

  test('one step back from unfinished work leads to the start', () {
    final model = ArrangeModel()
      ..start([(source: 0, pageCount: 2)])
      ..goOnWith([
        (source: 0, page: 1, quarterTurns: 0),
        (source: 1, page: 0, quarterTurns: 3),
        // The same page twice are two pages.
        (source: 0, page: 1, quarterTurns: 0),
      ]);
    expect(model.pages.map((page) => page.id).toSet(), hasLength(3));
    expect((model.pages.first.id, model.canUndo, model.hasChanges), (1, true, true));
    model.undo();
    expect((model.hasChanges, model.canUndo, model.pages.length), (false, false, 2));
  });

  testWidgets('cropped pages come back', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    app.controller.open(cropTool).ignore();
    await app.settle();
    CropWork work() => app.controller.work! as CropWork;
    const part = Rect.fromLTRB(0.1, 0.2, 0.9, 0.8);
    work()
      ..choose(PageScope.some, {2, 3}, page: 2)
      ..setPart(2, part, step: 1);
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    expect(app.controller.tool, cropTool);
    expect(
      (work().scope, work().count, work().partOf(3), work().partOf(1)),
      (PageScope.some, 2, part, CropWork.wholePage),
    );
    expect(work().somePages, {2, 3});
    expect(tester.takeException(), isNull);
    app.controller.undo();
    expect((work().hasChanges, work().canUndo), (false, false));
    app.controller.redo();
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
    expect(app.controller.file.document.pages[1].width, closeTo(595 * 0.8, 1.5));
  });

  testWidgets('a crop leaves out what makes no sense', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf', tool: cropTool);
    final work = app.controller.work! as CropWork;
    work.goOnWith((
      content: _again({
        'scope': 'unknown',
        'somePages': [2, 9, 'x'],
        'last': [0, 0],
        'parts': {
          '1': [0.1, 0.1, 0.9, 0.9],
          '2': [0.9, 0.1, 0.1, 0.9],
          '9': [0.1, 0.1, 0.9, 0.9],
          'x': null,
        },
      }),
      files: const <PdfFile>[],
    )).ignore();
    await app.settle();
    expect((work.scope, work.count, work.partOf(1).left), (PageScope.all, 1, 0.1));
    expect(work.somePages, {2});
  });
}

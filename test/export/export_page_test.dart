import 'dart:async';
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:image/image.dart' as img;
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../engine/damaged_files.dart';

void main() {
  setUpAll(AppTester.prepare);

  final guide = AppTester.read('test/reader/guide.pdf');

  /// The guide as a file of the person's own, because its author does not allow copying.
  Future<PdfFile> ownGuide(WidgetTester tester) async {
    final bytes = await tester.runAsync(
      () => pdfEditor.arrange(
        sources: [guide],
        pages: [for (var page = 0; page < 12; page++) PagePick(source: 0, page: page)],
        keepDocument: false,
      ),
    );
    return guide.copyWith(bytes: bytes);
  }

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    PdfFile? file,
    int page = 1,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.openFile(file ?? await ownGuide(tester));
    app.controller.reader!.pages.goToPage(page);
    await app.settle();
    app.controller.open(exportTool).ignore();
    await app.settle();
    return app;
  }

  /// Until the work is done, which takes longer than a screen needs to settle.
  Future<void> wait(AppTester app) async {
    for (var i = 0; i < 100 && find.text('Stop').evaluate().isNotEmpty; i++) {
      await app.settle(2);
    }
    await app.settle();
  }

  Future<void> use(AppTester app, String button) async {
    await app.tester.tap(find.text(button));
    await app.tester.pump();
    await wait(app);
  }

  Future<void> choosePages(AppTester app, String pages) async {
    await app.tap(find.bySemanticsLabel('Some pages'));
    await app.tester.enterText(find.byType(TextField), pages);
    await app.settle(2);
    await app.tap(find.textContaining('Use '));
  }

  /// How light the picture is at a place, from 0 to 1.
  num light(img.Image picture, double x, double y) =>
      picture.getPixel((x * picture.width).round(), (y * picture.height).round()).luminanceNormalized;

  testWidgets('saves a picture of each page, one after the other', (tester) async {
    final app = await start(tester);
    expect(find.text('Save 12 pictures'), findsOneWidget);
    await app.picture('export phone');
    await choosePages(app, '4-6');
    await app.picture('export phone some');
    await use(app, 'Save 3 pictures');
    expect(app.files.done, [
      for (final page in ['04', '05', '06']) 'save image/jpeg guide page $page.jpg',
    ]);
    expect(find.text('3 pictures are saved.'), findsOneWidget);
    expect(app.controller.tool, isNull);
    final [upright, sideways, _] = [for (final file in app.files.files) img.decodeJpg(file.bytes)!];
    // 200 dots an inch.
    expect((upright.width, upright.height), (1653, 2339));
    expect((sideways.width, sideways.height), (2339, 1653));
    expect(light(upright, 0.01, 0.01), greaterThan(0.98));
  });

  testWidgets('dark pages do not make dark pictures', (tester) async {
    final app = await start(tester, page: 3);
    unawaited(app.controller.file.reading.setDarkPages(true));
    await app.settle();
    await app.tap(find.bySemanticsLabel('This page'));
    await app.tap(find.bySemanticsLabel('PNG, sharper'));
    await app.picture('export phone dark');
    await use(app, 'Save the picture');
    expect(app.files.done, ['save image/png guide page 03.png']);
    final picture = img.decodePng(app.files.files.single.bytes)!;
    expect((picture.width, picture.height), (1653, 2339));
    expect([light(picture, 0.01, 0.01), light(picture, 0.9, 0.9)], everyElement(greaterThan(0.99)));
    // There is something on it.
    expect(picture.any((pixel) => pixel.luminanceNormalized < 0.2), isTrue);
  });

  testWidgets('leaves out pages that cannot be read, and says so', (tester) async {
    final form = AppTester.read('test/fixtures/form.pdf');
    final file = PdfFile(name: 'lease.pdf', bytes: withBrokenPage(form.bytes, 1));
    const left = 'Page 2 cannot be read and is left out.';
    final app = await start(tester, file: file);
    await use(app, 'Save 3 pictures');
    expect(app.files.done, [
      for (final page in [1, 3]) 'save image/jpeg lease page $page.jpg',
    ]);
    expect(find.text('2 pictures are saved. $left'), findsOneWidget);

    app.controller.open(exportTool).ignore();
    await app.settle();
    await choosePages(app, '2');
    await use(app, 'Save the picture');
    expect(app.files.done, hasLength(2));
    expect(find.text(left), findsOneWidget);
    expect(app.controller.tool, exportTool);
  });

  testWidgets('can be stopped, and says how many are there', (tester) async {
    final app = await start(tester);
    await app.tap(find.bySemanticsLabel('PNG, sharper'));
    await tester.tap(find.text('Save 12 pictures'));
    for (var i = 0; i < 100 && app.files.files.length < 2; i++) {
      await app.settle(1);
    }
    expect(find.textContaining('of 12…'), findsOneWidget);
    await app.picture('export phone making');
    await use(app, 'Stop');
    final saved = app.files.files.length;
    expect(saved, inExclusiveRange(1, 12));
    expect(find.text('Stopped. $saved of 12 pictures are saved.'), findsOneWidget);
    expect(app.controller.tool, exportTool);
    await app.picture('export phone stopped');
    await app.settle();
    expect(app.files.files, hasLength(saved));
  });

  testWidgets('leaving the tool stops the work', (tester) async {
    final app = await start(tester);
    await tester.tap(find.text('Save 12 pictures'));
    await tester.pump();
    await app.tapButton('Close');
    expect(app.controller.tool, isNull);
    final saved = app.files.files.length;
    await app.settle();
    expect(app.files.files, hasLength(saved));
    expect(tester.takeException(), isNull);
  });

  testWidgets('a phone that cannot save several files shares them', (tester) async {
    final app = await start(tester);
    app.files.canSaveFiles = false;
    await choosePages(app, '1 2');
    expect(find.text('Share'), findsNothing);
    expect(find.textContaining('Save 2'), findsNothing);
    await app.picture('export phone share');
    await use(app, 'Share 2 pictures');
    expect(app.files.done, [
      for (final page in ['01', '02']) 'share image/jpeg guide page $page.jpg',
    ]);
    expect(app.files.shareOrigin, isNotNull);
    expect(app.controller.tool, exportTool);
    // One picture can be saved.
    await app.tap(find.bySemanticsLabel('This page'));
    expect(find.text('Save the picture'), findsOneWidget);
  });

  testWidgets('sharing can be stopped, and shares nothing then', (tester) async {
    final app = await start(tester);
    app.files.canSaveFiles = false;
    await app.tap(find.bySemanticsLabel('PNG, sharper'));
    await tester.tap(find.text('Share 12 pictures'));
    for (var i = 0; i < 100 && find.textContaining('of 12…').evaluate().isEmpty; i++) {
      await app.settle(1);
    }
    await use(app, 'Stop');
    expect(app.files.done, isEmpty);
    expect(find.text('Share 12 pictures'), findsOneWidget);
    expect(find.textContaining('did not work'), findsNothing);
  });

  testWidgets('saves the words of all pages in order', (tester) async {
    final app = await start(tester);
    await app.tapText('Plain text');
    await app.picture('export phone text');
    await choosePages(app, '2, 1');
    await use(app, 'Save the text');
    expect(app.files.done, ['save text/plain guide.txt']);
    final lines = const LineSplitter().convert(utf8.decode(app.files.files.single.bytes));
    expect(lines.first, 'Guide, page 1');
    expect(lines, contains('Line 20: the garden is quiet and the path is long, page 1.'));
    expect(lines.indexOf('Guide, page 2'), greaterThan(20));
    expect(lines[lines.indexOf('Guide, page 2') - 1], isEmpty);
    expect(lines.join(), isNot(contains('page 3.')));
  });

  testWidgets('keeps the letters of Dhivehi and Arabic in order', (tester) async {
    final app = await start(tester, file: AppTester.read('test/read_aloud/languages.pdf'));
    await app.tapText('Plain text');
    await use(app, 'Save the text');
    final text = utf8.decode(app.files.files.single.bytes);
    expect(text, contains('ދިވެހި'));
    expect(text, contains('العربية'));
    expect(text, isNot(matches('[\u0002\ufffe]')));
  });

  testWidgets('says when there are no words', (tester) async {
    final app = await start(tester, file: AppTester.read('test/fixtures/engine/pictures.pdf'));
    await app.tapText('Plain text');
    await app.tap(find.bySemanticsLabel('This page'));
    await use(app, 'Save the text');
    expect(find.textContaining('There are no words on these pages.'), findsOneWidget);
    expect(app.files.done, isEmpty);
  });

  testWidgets('says when it did not work', (tester) async {
    final app = await start(tester);
    app.files.fails = true;
    await app.tap(find.bySemanticsLabel('This page'));
    await use(app, 'Save the picture');
    expect(find.textContaining('That could not be saved.'), findsOneWidget);
    expect(app.controller.tool, exportTool);
  });

  testWidgets('does nothing when the owner does not allow copying', (tester) async {
    final app = await start(tester, file: AppTester.read('test/fixtures/limits/guide.pdf'));
    expect(app.controller.file.facts!.allowsCopying, isFalse);
    expect(find.textContaining('does not allow copying'), findsOneWidget);
    expect(find.byType(FilledButton), findsNothing);
    await app.picture('export phone not allowed');
  });

  testWidgets('works in the panel of a computer', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await app.picture('export computer');
    // The pages stay beside it, and this is the one in view.
    app.controller.reader!.pages.goToPage(7);
    await app.settle();
    await app.tap(find.bySemanticsLabel('This page'));
    await use(app, 'Save the picture');
    expect(app.files.done, ['save image/jpeg guide page 07.jpg']);
  });

  for (final (name, size, text) in [('tablet', tablet, 1.0), ('small', smallPhone, 2.0)]) {
    testWidgets('fits on a $name screen', (tester) async {
      final app = await start(tester, size: size, text: text, isDark: true);
      await app.picture('export $name');
      await app.tapText('Plain text');
      await tester.drag(find.byType(SingleChildScrollView).last, const Offset(0, -900));
      await app.settle(2);
      await app.picture('export $name text');
      expect(tester.takeException(), isNull);
    });
  }
}

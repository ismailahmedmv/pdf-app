import 'dart:async';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/shrink/file_size.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

/// Answers when the test wants, with a file that is made of [bytes].
class _SlowEditor implements PdfEditor {
  _SlowEditor(this._real);
  final PdfEditor _real;
  final asked = <PictureQuality>[];
  var answer = Completer<Uint8List>();

  @override
  Future<Uint8List> shrink(PdfFile file, PictureQuality quality) {
    asked.add(quality);
    return answer.future;
  }

  @override
  Future<PdfFacts> inspect(PdfFile file) => _real.inspect(file);

  @override
  Future<List<PdfField>> readFields(PdfFile file) => _real.readFields(file);

  @override
  Future<List<PdfComment>> readComments(PdfFile file) => _real.readComments(file);

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    String file = 'engine/pictures.pdf',
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.open(file, tool: shrinkTool);
    return app;
  }

  /// The button, not the title.
  Future<void> makeSmaller(AppTester app) => app.tap(find.text('Make smaller').last);

  _SlowEditor slowEditor() {
    final slow = _SlowEditor(pdfEditor);
    final real = pdfEditor;
    pdfEditor = slow;
    addTearDown(() => pdfEditor = real);
    return slow;
  }

  testWidgets('shows the sizes and the pages before anything is saved', (tester) async {
    final app = await start(tester);
    final before = app.controller.file.file.bytes.length;
    expect(find.text('5 pages, ${fileSizeText(before)}'), findsOneWidget);
    await app.picture('shrink phone');
    await makeSmaller(app);
    final after = app.controller.file.file.bytes.length;
    expect(after, lessThan(before));
    expect(find.text(fileSizeText(before)), findsOneWidget);
    expect(find.text(fileSizeText(after)), findsOneWidget);
    expect(app.files.done, isEmpty);
    await app.picture('shrink phone done');

    await app.tapText('Look at the pages');
    expect(find.text('Smaller copy, ${fileSizeText(after)}'), findsOneWidget);
    await app.picture('shrink phone look');
    // The system's way back leads to the sizes.
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(find.text('Look at the pages'), findsOneWidget);

    await app.tapText('Share');
    expect(app.files.done, ['share pictures smaller.pdf']);
    await app.tapText('Save a copy');
    expect(app.files.done.last, 'save pictures smaller.pdf');
    expect(app.files.saved!.bytes, hasLength(after));
    expect(app.controller.tool, isNull);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('another size starts from the original again', (tester) async {
    final app = await start(tester);
    final before = app.controller.file.file.bytes.length;
    await makeSmaller(app);
    final balanced = app.controller.file.file.bytes.length;
    await app.tapText('Try another size');
    expect(app.controller.file.file.bytes, hasLength(before));
    await app.tapText('Smallest');
    await makeSmaller(app);
    expect(app.controller.file.file.bytes.length, lessThan(balanced));
    await app.tapButton('Close');
    await app.tapText('Keep them');
    expect((app.controller.tool, app.controller.file.isChanged), (null, true));
    app.controller.undo();
    await app.settle();
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('leaving does not keep softer pictures without a word', (tester) async {
    final app = await start(tester);
    final before = app.controller.file.file.bytes.length;
    await makeSmaller(app);
    await tester.binding.handlePopRoute();
    await app.settle();
    // No answer changes nothing.
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(app.controller.tool, shrinkTool);
    expect(find.text('Try another size'), findsOneWidget);
    await app.tapButton('Close');
    await app.tapText('Go back to the old ones');
    expect((app.controller.tool, app.controller.file.isChanged), (null, false));
    expect(app.controller.file.file.bytes, hasLength(before));
  });

  testWidgets('offers nothing to save when the file does not get smaller', (tester) async {
    final app = await AppTester.start(tester);
    // As this app saves it, so that saving again changes nothing.
    final beta = AppTester.read('test/fixtures/beta.pdf');
    final saved = await tester.runAsync(
      () => pdfEditor.arrange(sources: [beta], pages: const [PagePick(source: 0, page: 0)]),
    );
    await app.openFile(beta.copyWith(bytes: saved));
    app.controller.open(shrinkTool).ignore();
    await app.settle();
    await makeSmaller(app);
    expect(find.textContaining('The file does not get smaller this way.'), findsOneWidget);
    expect(find.text('Save a copy'), findsNothing);
    expect(find.text('Share'), findsNothing);
    expect(app.controller.file.isChanged, isFalse);
    await app.picture('shrink phone nothing');
  });

  testWidgets('says why a file cannot be made smaller', (tester) async {
    final editor = slowEditor();
    final app = await start(tester);
    await makeSmaller(app);
    editor.answer.completeError(const PdfEditException(PdfEditReason.formPicturesFixed));
    await app.settle(2);
    expect(find.text('The pictures in this kind of form cannot be made smaller.'), findsOneWidget);
  });

  testWidgets('the person can stop waiting, or leave, and nothing changes then', (tester) async {
    final editor = slowEditor();
    final app = await start(tester);
    await makeSmaller(app);
    await app.picture('shrink phone making');
    expect(find.textContaining('This can take some minutes'), findsOneWidget);
    await app.tapText('Stop');
    expect(find.text('Balanced'), findsOneWidget);

    // The answer to the first one comes while the second is going on.
    final first = editor.answer;
    editor.answer = Completer();
    await app.tapText('Sharpest');
    await makeSmaller(app);
    first.complete(AppTester.read('test/fixtures/beta.pdf').bytes);
    await app.settle();
    expect(editor.asked, [PictureQuality.medium, PictureQuality.high]);
    expect(find.text('Stop'), findsOneWidget);
    expect(app.controller.file.isChanged, isFalse);

    await app.tapButton('Close');
    expect(app.controller.tool, isNull);
    editor.answer.complete(AppTester.read('test/fixtures/beta.pdf').bytes);
    await app.settle();
    expect(app.controller.file.isChanged, isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('on a computer the smaller copy is beside the sizes', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await app.picture('shrink computer');
    await makeSmaller(app);
    expect(find.text('Look at the pages'), findsNothing);
    expect(find.textContaining('open at the right'), findsOneWidget);
    await app.picture('shrink computer done');
    await app.tap(find.text('Save a copy').last);
    expect(app.files.done, ['save pictures smaller.pdf']);
  });

  for (final (name, size, text) in [('tablet', tablet, 1.0), ('small', smallPhone, 2.0)]) {
    testWidgets('fits on a $name screen', (tester) async {
      final app = await start(tester, size: size, text: text, isDark: true);
      await app.picture('shrink $name');
      await makeSmaller(app);
      await app.picture('shrink $name done');
      await app.tapText('Look at the pages');
      await app.picture('shrink $name look');
      expect(tester.takeException(), isNull);
    });
  }

  test('sizes are short and never nothing', () {
    expect(
      [1, 1024, 75000, 1024 * 1024 - 1, 1024 * 1024, 9122611, 5 * 1024 * 1024 * 1024].map(fileSizeText),
      ['1 KB', '1 KB', '74 KB', '1.0 MB', '1.0 MB', '8.7 MB', '5.0 GB'],
    );
  });
}

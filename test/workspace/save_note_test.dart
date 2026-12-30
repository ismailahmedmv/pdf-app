import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/save_note.dart';

import '../app_tester.dart';

const _text = 'Your changes are not saved yet.';

class _TurnsBack extends FakeFileService {
  @override
  Future<String?> saveCopy(PdfFile file) async => null;
}

void main() {
  setUpAll(AppTester.prepare);

  final note = find.byType(SaveNote);
  Finder inNote(String text) => find.descendant(of: note, matching: find.text(text));

  /// Opens a tool and changes something in it.
  Future<void> change(AppTester app) async {
    app.controller.open(cropTool).ignore();
    await app.settle();
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle(2);
  }

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    String file = 'beta.pdf',
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.open(file);
    return app;
  }

  testWidgets('after Done, the file can be saved at once', (tester) async {
    final app = await start(tester);
    expect(note, findsNothing);
    await change(app);
    expect(note, findsNothing);
    await app.tapText('Done');
    expect(find.text(_text), findsOneWidget);
    await app.picture('save note phone');
    await app.tap(inNote('Save a copy'));
    expect(app.files.done, ['save beta cropped.pdf']);
    expect(note, findsNothing);
  });

  testWidgets('it stays when nothing was saved after all', (tester) async {
    final app = await start(tester);
    fileService = _TurnsBack();
    await change(app);
    await app.tapText('Done');
    await app.tap(inNote('Save a copy'));
    expect(find.text(_text), findsOneWidget);
  });

  testWidgets('sharing, undo, another tool and the cross take it away', (tester) async {
    final app = await start(tester);
    Future<void> changeAndFinish() async {
      await change(app);
      await app.tapText('Done');
      expect(note, findsOneWidget);
    }

    await changeAndFinish();
    await app.tap(inNote('Share'));
    expect(app.files.done, ['share beta cropped.pdf']);
    expect(app.files.shareOrigin!.isEmpty, isFalse);
    expect(note, findsNothing);

    await changeAndFinish();
    app.controller.undo();
    await app.settle();
    expect(app.controller.file.isChanged, isTrue);
    expect(note, findsNothing);
    app.controller.redo();
    await app.settle();
    expect(note, findsNothing);

    await changeAndFinish();
    app.controller.open(signTool).ignore();
    await app.settle();
    await app.tapText('Done');
    expect(note, findsNothing);

    await changeAndFinish();
    await app.tapButton('Close this message');
    expect(note, findsNothing);
    expect(app.controller.file.isChanged, isTrue);
    expect(find.text('Save a copy'), findsOneWidget);
  });

  testWidgets('does not come when the tool did nothing', (tester) async {
    final app = await start(tester);
    app.controller.open(cropTool).ignore();
    await app.settle();
    await app.tapText('Done');
    expect(app.controller.tool, isNull);
    expect(note, findsNothing);
    await change(app);
    await app.tapButton('Close without keeping');
    await app.tapText('Throw away');
    expect(note, findsNothing);
  });

  testWidgets('does not come when the person goes on with something else', (tester) async {
    final app = await start(tester);
    for (final goOn in [app.controller.search, app.controller.print]) {
      await change(app);
      goOn().ignore();
      await app.settle();
      expect(app.controller.tool, isNull);
      expect(note, findsNothing);
      if (find.byTooltip('Close search').evaluate().isNotEmpty) await app.tapButton('Close search');
      expect(note, findsNothing);
    }
    expect(app.files.done, ['print beta.pdf']);
    await change(app);
    app.controller.saveCopy().ignore();
    await app.settle();
    expect(note, findsNothing);
  });

  testWidgets('waits until the last of several tools is closed', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await change(app);
    await app.tapInBar('Fill in and sign');
    expect(app.controller.tool, signTool);
    expect(note, findsNothing);
    await app.tapButton('Close Fill in and sign');
    expect(find.text(_text), findsOneWidget);
    expect(find.text('Save a copy'), findsNWidgets(2));
    await app.picture('save note computer');
    // It does not hinder reading or searching.
    app.controller.search().ignore();
    await app.settle();
    expect(note, findsNothing);
    await app.tapButton('Close search');
    expect(find.text(_text), findsOneWidget);
  });

  testWidgets('without sharing it offers only to save', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    app.files.canShare = false;
    await change(app);
    app.controller.finishTool().ignore();
    await app.settle();
    expect(inNote('Share'), findsNothing);
    expect(inNote('Save a copy'), findsOneWidget);
  });

  testWidgets('a smaller file is asked about first, and then has the same note', (tester) async {
    final app = await start(tester, file: 'engine/pictures.pdf');
    app.controller.open(shrinkTool).ignore();
    await app.settle();
    await app.tap(find.text('Make smaller').last);
    await app.until(() => find.text('Look at the pages').evaluate().isNotEmpty);
    expect(note, findsNothing);
    await app.tapButton('Close');
    expect(find.text('Keep the smaller pictures?'), findsOneWidget);
    expect(note, findsNothing);
    await app.tapText('Keep them');
    expect(find.text(_text), findsOneWidget);
  });

  testWidgets('a locked copy is saved or shared in its panel, and there is nothing to add', (tester) async {
    final app = await start(tester);
    app.controller.open(protectTool).ignore();
    await app.settle();
    for (final field in ['New password', 'Type it again']) {
      await tester.enterText(find.widgetWithText(TextField, field), 'x');
    }
    await app.tapText('Share');
    await app.tapButton('Close');
    expect(app.controller.tool, isNull);
    expect(note, findsNothing);
  });

  testWidgets('a new file has no original to tell it from', (tester) async {
    final app = await AppTester.start(tester);
    final made = AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'Pictures.pdf');
    app.workspace
        .open(tester.element(find.byType(IndexedStack).first), made, tool: arrangeTool, isNew: true)
        .ignore();
    await app.settle();
    expect(note, findsNothing);
    // It is as new as before when nothing was moved.
    await app.tapText('Done');
    expect(find.text('This new file is not saved yet.'), findsOneWidget);
    await app.picture('save note new');
    expect(find.text('Save'), findsNWidgets(2));
    expect(find.text('Save a copy'), findsNothing);
    await app.tap(inNote('Save'));
    expect(app.files.done, ['save Pictures.pdf']);
    expect(note, findsNothing);
  });

  for (final (name, size, text, isDark) in [
    ('small', smallPhone, 2.0, false),
    ('small dark', smallPhone, 1.0, true),
    ('turned', smallPhone.flipped, 2.0, true),
    ('tablet', tablet, 1.0, false),
    ('large tablet', tablet, 2.0, true),
  ]) {
    testWidgets('can be read and used on a $name screen', (tester) async {
      final semantics = tester.ensureSemantics();
      final app = await start(tester, size: size, text: text, isDark: isDark);
      await change(app);
      await app.tapText('Done');
      await app.picture('save note $name');
      // The bar and the strip name it alike, also where the bar has no room for more than an icon.
      final save = find.descendant(of: find.byType(AppBar), matching: find.text('Save a copy'));
      expect(save, size == smallPhone || text == 2 ? findsNothing : findsOneWidget);
      expect(find.byTooltip('Save a copy'), save.evaluate().isEmpty ? findsOneWidget : findsNothing);
      final words = size == smallPhone.flipped || text == 2 && size == smallPhone ? 'Not saved yet.' : _text;
      expect(tester.getSemantics(find.text(words)), matchesSemantics(label: words, isLiveRegion: true));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      // The wide letters of a test leave no room for the title in the bar of a small phone.
      if (size != smallPhone) {
        await expectLater(tester, meetsGuideline(textContrastGuideline));
      }
      await app.tap(inNote('Save a copy'));
      expect(app.files.done, ['save beta cropped.pdf']);
      expect(tester.takeException(), isNull);
      semantics.dispose();
    });
  }

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('fits in Dhivehi on a $name', variant: variant, (tester) async {
      final app = await AppTester.start(tester, size: size, text: text, inDhivehi: true);
      await app.open('beta.pdf');
      await change(app);
      app.controller.dropTool().ignore();
      await app.settle();
      await app.picture('Dhivehi $name throw away');
      expect(app.cutOff, isEmpty);
      await app.tapText(app.words.keepWorking);
      app.controller.finishTool().ignore();
      await app.settle();
      await app.picture('Dhivehi $name save note');
      expect(app.cutOff, isEmpty);
      app.controller.closeFile().ignore();
      await app.settle();
      await app.picture('Dhivehi $name save question');
      expect(app.cutOff, isEmpty);
      await app.tapText(app.words.cancel);
      await app.tap(inNote(app.words.saveCopy));
      await app.picture('Dhivehi $name saved');
      expect(app.cutOff, isEmpty);
      expect(app.files.done, ['save beta cropped.pdf']);
      expect(tester.takeException(), isNull);
    });
  }
}

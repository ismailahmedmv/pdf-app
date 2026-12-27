import 'dart:io';

import 'package:flutter/rendering.dart' show RenderParagraph;
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/home/kept_view.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../engine/damaged_files.dart';

/// Runs the app in Dhivehi. The reader is in `layout_test.dart`.
void main() {
  late Directory dir;
  setUpAll(AppTester.prepare);
  setUp(() {
    dir = Directory.systemTemp.createTempSync('dhivehi');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => dir.path,
    );
  });
  tearDown(() => dir.deleteSync(recursive: true));

  final dhivehi = lookupWords(const Locale('dv'));

  TextDirection directionOf(WidgetTester tester) =>
      Directionality.of(tester.element(find.byType(HomePage, skipOffstage: false)));

  /// Opens [tab] of the home screen, wherever this screen has it.
  Future<void> show(AppTester app, String tab) => app.tap(find.text(tab).hitTestable().first);

  testWidgets('starts in the language of the device', (tester) async {
    final app = await AppTester.start(tester, inDhivehi: true);
    expect((app.words.localeName, currentWords.localeName), ('dv', 'dv'));
    expect(directionOf(tester), TextDirection.rtl);
    expect(find.text(dhivehi.openPdf), findsOneWidget);
    final frame = MaterialLocalizations.of(tester.element(find.byType(HomePage)));
    expect((frame.backButtonTooltip, frame.copyButtonLabel), (dhivehi.back, dhivehi.copy));
    expect(frame.scriptCategory, ScriptCategory.tall);
  });

  testWidgets('English stays as it was, also what the system says', (tester) async {
    final app = await AppTester.start(tester);
    expect((app.words.localeName, currentWords.localeName), ('en', 'en'));
    expect(directionOf(tester), TextDirection.ltr);
    final frame = MaterialLocalizations.of(tester.element(find.byType(HomePage)));
    expect(frame.runtimeType, const DefaultMaterialLocalizations().runtimeType);
  });

  testWidgets('another language takes effect at once, and an open tool keeps its work', variant: onComputer, (
    tester,
  ) async {
    await AppTester.loadFonts(tester);
    final app = await AppTester.start(tester, size: computer);
    await app.openFile(AppTester.read('test/fixtures/engine/pictures.pdf'));
    app.controller.open(cropTool).ignore();
    await app.settle();
    await app.tapText(englishWords.useButtons);
    await app.tapButton(englishWords.cutMore('top'));
    expect(app.controller.work!.canUndo, isTrue);
    Future<void> choose(AppLanguage from, AppLanguage to) async {
      final words = app.words;
      app.workspace.show(null);
      await app.settle();
      await show(app, words.settingsAndAbout);
      await app.tapText(words.language);
      await app.picture('language ${to.name}');
      await app.tap(find.text(to.label(words)).last);
      await app.settle();
    }

    await choose(AppLanguage.device, AppLanguage.dhivehi);
    expect(directionOf(tester), TextDirection.rtl);
    expect(find.text(dhivehi.whatAppKeeps).hitTestable(), findsOneWidget);
    await app.picture('computer Dhivehi settings');

    app.workspace.show(app.workspace.tabs.single);
    await app.settle();
    expect((app.controller.tool, app.controller.work!.canUndo), (cropTool, true));
    expect(find.byTooltip(dhivehi.cutMore('top')), findsOneWidget);
    await app.picture('computer Dhivehi crop');
    app.controller.undo();
    await app.settle();
    expect(app.controller.work!.canUndo, isFalse);

    // It is the choice for next time, whatever the device says.
    expect((await readingMemory.settings()).language, AppLanguage.dhivehi);
    await choose(AppLanguage.dhivehi, AppLanguage.english);
    expect(find.text(englishWords.whatAppKeeps), findsOneWidget);
    expect(directionOf(tester), TextDirection.ltr);
  });

  testWidgets('a name in Latin letters is not scrambled among Dhivehi words', (tester) async {
    final app = await AppTester.start(tester, size: tablet, inDhivehi: true);
    await app.openFile(
      PdfFile(name: '2024 (B) lease.pdf', bytes: File('test/fixtures/beta.pdf').readAsBytesSync()),
    );
    // With a star, the app asks before it takes the file out of the list.
    app.controller.toggleStar().ignore();
    await app.settle(60);
    expect(app.controller.isStarred, isTrue);
    await app.controller.closeFile();
    await app.settle();

    /// Where the parts of [text] are on the line in which they stand.
    List<double> places(String text, List<String> parts) {
      final paragraph = tester.renderObject<RenderParagraph>(find.text(text));
      return [
        for (final part in parts)
          paragraph
              .getBoxesForSelection(
                TextSelection(baseOffset: text.indexOf(part), extentOffset: text.indexOf(part) + part.length),
              )
              .single
              .left,
      ];
    }

    const parts = ['2024', '(', 'B', ')', 'lease', '.pdf'];
    final name = dhivehi.apart('2024 (B) lease.pdf');
    final inList = places(name, parts);
    expect(inList, [...inList]..sort());

    await app.tapButton(dhivehi.moreFor(name));
    await app.tapText(dhivehi.removeFromList);
    final question = dhivehi.removeFileTitle(name);
    final inSentence = places(question, parts);
    expect(inSentence, [...inSentence]..sort());
    // The sentence goes from right to left, and starts with the name.
    final next = question.substring(name.length).trim().split(' ').first;
    expect(places(question, [next]).single, lessThan(inSentence.first));
    await app.picture('name in Dhivehi');
  });

  for (final (name, size, text, system) in [
    ('phone', phone, 1.0, TargetPlatform.android),
    ('small phone', smallPhone, 2.0, TargetPlatform.android),
    ('tablet', tablet, 1.0, TargetPlatform.android),
    ('large text tablet', tablet, 2.0, TargetPlatform.android),
    ('computer', computer, 1.0, TargetPlatform.linux),
    ('small window', const Size(720, 620), 2.0, TargetPlatform.linux),
  ]) {
    final variant = TargetPlatformVariant.only(system);
    final isComputer = system == TargetPlatform.linux;
    Future<AppTester> start(WidgetTester tester) =>
        AppTester.start(tester, size: size, text: text, inDhivehi: true);

    Future<void> look(AppTester app, String part) async {
      await app.picture('Dhivehi $name $part');
      expect(app.cutOff, isEmpty, reason: part);
    }

    testWidgets('the home screen fits on a $name', variant: variant, (tester) async {
      final app = await start(tester);
      Future<void> picture(String part) => look(app, part);
      await picture('first time');
      for (final file in ['reader/guide.pdf', 'fixtures/form.pdf', 'fixtures/engine/pictures.pdf']) {
        await app.openFile(AppTester.read('test/$file'));
        await app.controller.closeFile();
      }
      await app.settle();
      for (final tab in [
        if (isComputer) ...[
          dhivehi.allTools,
          dhivehi.recent,
        ] else ...[
          dhivehi.filesTab,
          dhivehi.toolsTab,
          dhivehi.search,
          dhivehi.homeTab,
        ],
      ]) {
        await show(app, tab);
        await picture(tab);
      }
      final list = find.descendant(of: find.byType(CustomScrollView), matching: find.byType(Scrollable));
      final more = find.byTooltip(dhivehi.moreFor(dhivehi.apart('pictures.pdf')));
      await tester.scrollUntilVisible(more, 100, scrollable: list.first);
      await app.tap(more);
      await picture('file menu');
      await tester.binding.handlePopRoute();
      await app.settle();
      await app.tap(
        isComputer ? find.text(dhivehi.settingsAndAbout) : find.byTooltip(dhivehi.settingsAndAbout),
      );
      await picture('settings');
      await app.tapText(dhivehi.language);
      await picture('language');
      await tester.binding.handlePopRoute();
      await app.settle();
      await app.tapText(dhivehi.whatAppKeeps);
      await picture('kept');
      final kept = find.descendant(of: find.byType(KeptView), matching: find.byType(Scrollable));
      await tester.scrollUntilVisible(find.text(dhivehi.keepRecent), 100, scrollable: kept);
      await app.tapText(dhivehi.keepRecent);
      await picture('question');
      await app.tapText(dhivehi.stopKeeping);
      if (isComputer) {
        await show(app, dhivehi.recent);
      } else {
        await app.tapButton(dhivehi.back);
        await app.tapButton(dhivehi.back);
      }
      await tester.scrollUntilVisible(find.text(dhivehi.listIsOff), 100, scrollable: list.first);
      await app.settle();
      await picture('no list');
      expect(tester.takeException(), isNull);
    });

    testWidgets('the tools fit on a $name', variant: variant, (tester) async {
      final app = await start(tester);
      Future<void> picture(String part) => look(app, part);
      await app.openFile(AppTester.read('test/fixtures/engine/nested.pdf'));
      for (final (tool, part) in [
        (arrangeTool, 'arrange'),
        (cropTool, 'crop'),
        (shrinkTool, 'shrink'),
        (exportTool, 'export'),
        (protectTool, 'protect'),
        (commentTool, 'comment'),
        (signTool, 'sign'),
      ]) {
        app.controller.open(tool).ignore();
        await app.settle();
        await picture(part);
        if (tool == arrangeTool) {
          await app.tap(find.bySemanticsLabel(dhivehi.pageNumber(1)).last);
          await picture('arrange with a page');
        }
        if (tool == cropTool) {
          await app.tapText(dhivehi.useButtons);
          await picture('crop buttons');
        }
        if (tool == exportTool) {
          final long = find.text(dhivehi.somePages).hitTestable();
          await app.tap(long.evaluate().isEmpty ? find.text(dhivehi.somePagesShort) : long);
          await picture('some pages');
          await app.tap(find.byTooltip(dhivehi.close).last);
        }
        app.controller.dropTool().ignore();
        await app.settle();
        expect(app.controller.tool, isNull);
        expect(tester.takeException(), isNull, reason: part);
      }
      app.files.chosen = [AppTester.read('test/fixtures/beta.pdf'), AppTester.read('test/fixtures/form.pdf')];
      app.controller.openFileTool(combineTool).ignore();
      await app.settle();
      await picture('combine');
      expect(tester.takeException(), isNull);
    });
  }

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('what the app asks about a file fits on a $name', variant: variant, (tester) async {
      final app = await AppTester.start(tester, size: size, text: text, inDhivehi: true);
      Future<void> look(String part) async {
        await app.picture('Dhivehi $name $part');
        expect(app.cutOff, isEmpty, reason: part);
        expect(tester.takeException(), isNull, reason: part);
      }

      final form = AppTester.read('test/fixtures/form.pdf').bytes;
      await app.openFile(PdfFile(name: 'lease.pdf', bytes: withBrokenPage(form, 1)));
      expect(find.text(dhivehi.damageSomePages(1, dhivehi.chosenPages(1, '2'))), findsOneWidget);
      await look('damage');
      app.controller.open(signTool).ignore();
      await app.settle();
      await look('damage question');
      await app.tapText(dhivehi.goOn);
      final session = (app.controller.work! as SignSession)
        ..chooseTool(SignTool.date)
        ..placeAt(0, const Offset(200, 200), today: '27/12/2026');
      await app.settle();
      await look('date');
      if (find.byTooltip(dhivehi.itemMore).evaluate().isNotEmpty) {
        await app.tapButton(dhivehi.itemMore);
        await look('date menu');
      }
      await app.tapText('${dhivehi.repeatOnPages}…');
      await look('repeat');
      await app.tapText(dhivehi.repeatOn(2));
      expect(session.items, hasLength(3));
      await look('repeated');
      app.controller.dropTool().ignore();
      await app.settle();
      await app.tapText(dhivehi.throwAway);

      await app.openFile(AppTester.read('test/fixtures/engine/restricted.pdf'));
      app.controller.open(arrangeTool).ignore();
      await app.settle();
      await look('limits');
      await app.tapText(dhivehi.haveOwnerPassword);
      await look('owner password');
    });
  }
}

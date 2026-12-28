import 'dart:io';
import 'dart:ui' show Tristate;

import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/first_screen.dart';
import 'package:pdf_app/home/language_question.dart';
import 'package:pdf_app/home/tool_cards.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/workspace.dart';

import 'app_tester.dart';
import 'drafts/draft_tester.dart';
import 'files/fake_incoming.dart';
import 'reader/memory_storage.dart';

/// A browser that lets pages read what they kept, but keeps nothing new.
class _FullStorage extends MemoryStorage {
  @override
  Future<void> write(String name, String text) async => throw StateError('full');
}

/// The largest letters of Android 14 and later: small ones get twice as large, and those of 100 stay as they are.
class _NewerAndroid extends TextScaler {
  const _NewerAndroid();

  @override
  double scale(double fontSize) => switch (fontSize) {
    <= 14 => fontSize * 2,
    < 100 => 28 + (fontSize - 14) * 72 / 86,
    _ => fontSize,
  };

  @override
  double get textScaleFactor => 2;
}

const _settings = 'reading_settings.json';
const _cards = ['Sign a form', 'Scan a paper', 'Make a file smaller', 'Join files'];

void main() {
  late Directory dir;
  setUpAll(AppTester.prepare);
  setUp(() {
    dir = Directory.systemTemp.createTempSync('first');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => dir.path,
    );
  });
  tearDown(() => dir.deleteSync(recursive: true));

  final dhivehi = lookupWords(const Locale('dv'));
  final question = find.byType(LanguageQuestion);

  group('the first screen', () {
    testWidgets('says what the app does and gives way to the list of files', (tester) async {
      final app = await AppTester.start(tester);
      expect(find.text('Read, fill in and sign your PDFs'), findsOneWidget);
      for (final promise in [
        'Free, with no adverts',
        'Works without the internet',
        'Your original stays as it is',
      ]) {
        expect(find.text(promise), findsOneWidget);
      }
      for (final card in _cards) {
        expect(find.widgetWithText(ToolCard, card), findsOneWidget);
      }
      // The same tools are not there a second time.
      expect(find.byType(ToolShortcuts), findsNothing);
      app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
      await app.tapText('Open a PDF');
      await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
      await app.tapButton('Back');
      expect(find.byType(FirstScreen), findsNothing);
      expect(find.byType(ToolShortcuts), findsOneWidget);
      expect(find.text('beta.pdf'), findsOneWidget);
    });

    testWidgets('a card asks for a file and opens its tool on it', (tester) async {
      final app = await AppTester.start(tester);
      app.files.chosen = [AppTester.read('test/fixtures/form.pdf')];
      for (final (card, tool) in [('Sign a form', signTool), ('Make a file smaller', shrinkTool)]) {
        await app.tapText(card);
        await app.tapText('Browse this device');
        expect(app.controller.tool, tool);
        await app.controller.dropTool();
        await app.controller.closeFile();
        app.workspace.recentFiles.clear().ignore();
        await app.until(() => find.byType(FirstScreen).evaluate().isNotEmpty);
      }
    });

    for (final (system, scans) in [(TargetPlatform.android, true), (TargetPlatform.windows, false)]) {
      testWidgets('is true on ${system.name}', variant: TargetPlatformVariant.only(system), (tester) async {
        await AppTester.start(tester, size: tablet);
        expect(find.text('Scan a paper'), scans ? findsOneWidget : findsNothing);
        final note = find.text('Scanning needs the internet the first time');
        expect(note, scans ? findsOneWidget : findsNothing);
        // Not among the promises.
        if (scans) {
          expect(
            tester.getTopLeft(note).dy,
            greaterThan(tester.getBottomLeft(find.widgetWithText(ToolCard, 'Scan a paper')).dy),
          );
        }
        expect(find.text('Your files stay on this device'), findsOneWidget);
      });
    }

    testWidgets(
      'on a computer it is there once, and all tools are still one click away',
      variant: onComputer,
      (tester) async {
        final app = await AppTester.start(tester, size: computer);
        expect(find.byType(ToolCard), findsNWidgets(3));
        expect(find.text('Tools you may want'), findsNothing);
        await app.picture('computer first screen');
        await app.openFile(AppTester.read('test/fixtures/beta.pdf'));
        await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
        app.workspace.show(null);
        await app.settle();
        expect(find.byType(FirstScreen), findsNothing);
        expect(find.text('Tools you may want'), findsOneWidget);
      },
    );

    testWidgets('does not flash up before the list of files is loaded', (tester) async {
      await AppTester.start(tester);
      await tester.pumpWidget(const SizedBox());
      final recentFiles = RecentFiles(directory: dir, memory: readingMemory);
      await tester.pumpWidget(
        PdfApp(
          workspace: Workspace(recentFiles: recentFiles),
          incomingFiles: IncomingFiles(arguments: const []),
        ),
      );
      // Files are not read while a test only pumps.
      await tester.pump(const Duration(seconds: 1));
      expect(recentFiles.isLoaded, isFalse);
      expect(find.byType(NavigationBar), findsOneWidget);
      expect(find.byType(FirstScreen), findsNothing);
      for (var i = 0; i < 500 && !recentFiles.isLoaded; i++) {
        await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      }
      await tester.pump();
      expect(find.byType(FirstScreen), findsOneWidget);
    });

    testWidgets('comes too when the list cannot be read', (tester) async {
      File('${dir.path}/recent').writeAsStringSync('not a folder');
      final app = await AppTester.start(tester);
      expect(app.workspace.recentFiles.isLoaded, isTrue);
      expect(find.text('Open a PDF'), findsOneWidget);
    });

    testWidgets('unfinished work stays above it', (tester) async {
      final device = DraftTester(tester);
      var app = await device.start();
      await app.open('beta.pdf');
      await device.turnPage();
      app.workspace.recentFiles.clear().ignore();
      await app.until(() => app.workspace.recentFiles.files.isEmpty);
      app = await device.stopAndStart();
      final work = tester.getTopLeft(find.text('Unfinished work'));
      expect(work.dy, lessThan(tester.getTopLeft(find.byType(FirstScreen)).dy));
      await app.picture('phone first screen with unfinished work');
      await device.goOn();
      expect(app.names, ['beta.pdf']);
    });

    for (final inDhivehi in [false, true]) {
      final words = inDhivehi ? dhivehi : englishWords;
      for (final (name, size, text, isDrawn) in [
        ('phone', phone, 1.0, true),
        ('phone', phone, 1.3, true),
        ('phone', phone, 2.0, false),
        ('low phone', const Size(360, 640), 1.0, true),
        ('low phone', const Size(360, 640), 1.5, false),
        ('low phone', const Size(360, 640), 2.0, false),
        ('small phone', smallPhone, 1.0, true),
        ('small phone', smallPhone, 1.3, false),
        ('small phone', smallPhone, 2.0, false),
        ('turned phone', smallPhone.flipped, 1.0, false),
      ]) {
        testWidgets('shows how to open a file at once on a $name, ${words.localeName}, letters $text', (
          tester,
        ) async {
          await AppTester.loadFonts(tester);
          final app = await AppTester.start(tester, size: size, text: text, inDhivehi: inDhivehi);
          final button = tester.getRect(find.widgetWithText(FilledButton, words.openPdf));
          expect(button.bottom, lessThan(tester.getTopLeft(find.byType(NavigationBar)).dy));
          expect(button.top < tester.getTopLeft(find.text(words.freeTitle)).dy, !isDrawn);
          expect(tester.getTopLeft(find.text(words.firstTitle)).dy, lessThan(button.top));
          await app.picture('first $name $text ${words.localeName}');
          expect(tester.takeException(), isNull);
        });
      }
    }

    testWidgets('has one card in a row for the large letters of a newer Android', (tester) async {
      await AppTester.loadFonts(tester);
      Future<void> show(TextScaler scaler) async {
        await tester.pumpWidget(
          MaterialApp(
            home: MediaQuery(
              data: MediaQueryData(size: phone, textScaler: scaler),
              child: Scaffold(
                body: SingleChildScrollView(
                  child: FirstScreen(onOpen: () {}, onUse: (_) {}),
                ),
              ),
            ),
          ),
        );
      }

      tester.view.physicalSize = phone;
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      double top(String card) => tester.getTopLeft(find.widgetWithText(ToolCard, card)).dy;
      await show(TextScaler.noScaling);
      expect(top(_cards[1]), top(_cards[0]));
      await show(const _NewerAndroid());
      expect(top(_cards[1]), greaterThan(top(_cards[0])));
      expect(
        tester.getTopLeft(find.text('Open a PDF')).dy,
        lessThan(tester.getTopLeft(find.text('Free, with no adverts')).dy),
      );
    });

    testWidgets('scrolls to its last card with very large letters', (tester) async {
      final app = await AppTester.start(tester, size: smallPhone, text: 2);
      expect(tester.takeException(), isNull);
      app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
      await app.tapText('Join files');
      expect(find.text('beta.pdf'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  });

  group('the question for the language', () {
    for (final (language, words, inDhivehi) in [
      (AppLanguage.dhivehi, dhivehi, false),
      (AppLanguage.english, englishWords, true),
    ]) {
      testWidgets('comes once, and ${language.name} is taken whatever the device is in', (tester) async {
        final storage = MemoryStorage();
        var app = await AppTester.start(tester, storage: storage, inDhivehi: inDhivehi, asksLanguage: true);
        for (final both in [englishWords, dhivehi]) {
          expect(find.text(both.chooseLanguage), findsOneWidget);
          expect(find.text(both.languageLater), findsOneWidget);
        }
        final buttons = find.bySubtype<ButtonStyleButton>();
        expect(tester.getSize(buttons.first), tester.getSize(buttons.last));
        expect(find.byType(NavigationBar), findsNothing);
        expect(find.byType(FirstScreen), findsNothing);
        await app.tapText(language.label(englishWords));
        expect(question, findsNothing);
        expect(find.text(words.firstTitle), findsOneWidget);
        expect(
          Directionality.of(tester.element(find.byType(FirstScreen))).index,
          words.isRightToLeft ? 0 : 1,
        );

        await tester.pumpWidget(const SizedBox());
        app = await AppTester.start(tester, storage: storage, inDhivehi: inDhivehi, asksLanguage: true);
        expect(question, findsNothing);
        expect(app.words.localeName, words.localeName);
      });
    }

    testWidgets('does not come to somebody who has changed the settings before', (tester) async {
      for (final (kept, locale) in [
        ('{"darkPages":true,"onePage":false,"language":"device","keepsFiles":true}', 'en'),
        ('{"darkPages":true,"onePage":false,"language":"dhivehi"}', 'dv'),
      ]) {
        final storage = MemoryStorage()..texts[_settings] = kept;
        final app = await AppTester.start(tester, storage: storage, asksLanguage: true);
        expect(question, findsNothing);
        expect(app.words.localeName, locale);
        expect(readingMemory.current.value.darkPages, isTrue);
        await tester.pumpWidget(const SizedBox());
      }
    });

    testWidgets('waits behind a file from another app, also when that changes a setting', (tester) async {
      final storage = MemoryStorage();
      final app = await AppTester.start(tester, storage: storage, asksLanguage: true);
      final incoming = FakeIncoming();
      await tester.pumpWidget(const SizedBox());
      await tester.pumpWidget(PdfApp(workspace: app.workspace, incomingFiles: incoming));
      incoming.add(AppTester.read('test/fixtures/beta.pdf'));
      await app.settle();
      expect(app.controller.file.file.name, 'beta.pdf');
      expect(question, findsNothing);
      readingMemory.changeSettings((old) => old.copyWith(darkPages: true)).ignore();
      await app.settle();
      expect(storage.texts[_settings], contains('"darkPages":true'));
      await app.tapButton('Back');
      expect(question, findsOneWidget);
      await app.tapText('ދިވެހި');
      expect(question, findsNothing);
      expect(app.words.localeName, 'dv');
      expect(readingMemory.current.value.darkPages, isTrue);
    });

    for (final (name, storage) in [
      ('at all', MemoryStorage()..isBroken = true),
      ('to write', _FullStorage()),
    ]) {
      testWidgets('is asked once where storage does not work $name', (tester) async {
        final app = await AppTester.start(tester, storage: storage, asksLanguage: true);
        await app.tapText('ދިވެހި');
        expect(question, findsNothing);
        // In the language that was chosen.
        expect(find.text(dhivehi.settingNotKept), findsOneWidget);
        // Whatever looks at the settings later does not bring the question back.
        readingMemory.settings().ignore();
        readingMemory.changeSettings((old) => old.copyWith(onePage: true)).ignore();
        await app.settle();
        await app.openFile(AppTester.read('test/fixtures/beta.pdf'));
        await app.tapButton(dhivehi.back);
        expect(question, findsNothing);
        expect(app.words.localeName, 'dv');
      });
    }

    testWidgets('a later choice stays until the app is closed, also when it cannot be written', (
      tester,
    ) async {
      final storage = _FullStorage()..texts[_settings] = '{"language":"english"}';
      var app = await AppTester.start(tester, storage: storage);
      await app.tapButton('Settings and about');
      await app.tapText('Language');
      await app.tapText('ދިވެހި');
      expect(app.words.localeName, 'dv');
      expect(find.text(dhivehi.settingNotKept), findsOneWidget);
      await app.tapButton(dhivehi.back);
      // Opening a file reads the settings again.
      await app.openFile(AppTester.read('test/fixtures/beta.pdf'));
      expect(app.words.localeName, 'dv');
      await app.tapButton(dhivehi.back);
      expect(find.text(dhivehi.homeTab), findsOneWidget);

      await tester.pumpWidget(const SizedBox());
      app = await AppTester.start(tester, storage: storage);
      expect(app.words.localeName, 'en');
    });

    for (final (tabs, language) in [(1, AppLanguage.dhivehi), (2, AppLanguage.english)]) {
      testWidgets('the keyboard can choose ${language.name}', variant: onComputer, (tester) async {
        final app = await AppTester.start(tester, size: computer, asksLanguage: true);
        for (var i = 0; i < tabs; i++) {
          await tester.sendKeyEvent(LogicalKeyboardKey.tab);
          await tester.pump();
        }
        await tester.sendKeyEvent(LogicalKeyboardKey.enter);
        await app.settle();
        expect(readingMemory.current.value.language, language);
        expect(find.byType(FirstScreen), findsOneWidget);
      });
    }

    testWidgets('a screen reader gets each part in its own language', (tester) async {
      final semantics = tester.ensureSemantics();
      await AppTester.start(tester, asksLanguage: true);
      final parts = <String, (Locale?, TextDirection?, bool)>{};
      void look(SemanticsNode node) {
        final data = node.getSemanticsData();
        if (data.label.isNotEmpty) {
          parts[data.label] = (data.locale, data.textDirection, data.flagsCollection.isHeader);
        }
        node.visitChildren((child) {
          look(child);
          return true;
        });
      }

      look(tester.getSemantics(find.byType(LanguageQuestion)));
      const english = Locale('en'), inDhivehi = Locale('dv');
      expect(parts, {
        'Choose your language': (english, TextDirection.ltr, true),
        dhivehi.chooseLanguage: (inDhivehi, TextDirection.rtl, true),
        'ދިވެހި': (inDhivehi, TextDirection.rtl, false),
        'English': (english, TextDirection.ltr, false),
        englishWords.languageLater: (english, TextDirection.ltr, false),
        dhivehi.languageLater: (inDhivehi, TextDirection.rtl, false),
      });
      expect(
        tester.getSemantics(find.text('English')).getSemanticsData().flagsCollection.isEnabled,
        Tristate.isTrue,
      );
      semantics.dispose();
    });

    testWidgets('both languages at once do not change the language of the app', (tester) async {
      // A screen reader takes the voice for everything else from this one.
      final app = await AppTester.start(tester, asksLanguage: true);
      expect(tester.platformDispatcher.applicationLocale, const Locale('en'));
      await app.tapText('English');
      expect(tester.platformDispatcher.applicationLocale, const Locale('en'));
    });

    for (final (name, size, text, variant) in dhivehiScreens) {
      testWidgets('fits on a $name', variant: variant, (tester) async {
        // For the letters of a device in Dhivehi.
        final app = await AppTester.start(
          tester,
          size: size,
          text: text,
          inDhivehi: true,
          asksLanguage: true,
        );
        await app.picture('question $name');
        expect(app.cutOff, isEmpty);
        expect(tester.takeException(), isNull);
        await app.tapText('English');
        expect(question, findsNothing);
        await app.picture('first screen $name');
        expect(tester.takeException(), isNull);
      });
    }
  });
}

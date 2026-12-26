import 'dart:async';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/read_aloud/read_aloud_bar.dart';
import 'package:pdf_app/read_aloud/speaker.dart';
import 'package:pdf_app/reader/reader_page.dart';
import 'package:pdfrx/pdfrx.dart';

import '../reader/memory_storage.dart';
import 'fake_speaker.dart';

void main() {
  late FakeSpeaker speaker;
  final realSpeaker = createSpeaker;

  setUpAll(() async {
    Pdfrx.cacheDirectoryPath = Directory.systemTemp.createTempSync('read_aloud_test').path;
    await pdfrxFlutterInitialize();
  });
  setUp(() {
    speaker = FakeSpeaker(['en-US', 'ar-SA', 'fr-FR']);
    createSpeaker = () => speaker;
    readingMemory = ReadingMemory(storage: MemoryStorage());
  });
  tearDown(() => createSpeaker = realSpeaker);

  /// Lets PDFium's worker answer and the screen follow.
  Future<void> settle(WidgetTester tester, [int rounds = 8]) async {
    for (var i = 0; i < rounds; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> open(
    WidgetTester tester,
    String path, {
    Size size = const Size(390, 844),
    double textScale = 1,
    Brightness brightness = Brightness.light,
  }) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    tester.platformDispatcher.textScaleFactorTestValue = textScale;
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearAllTestValues);
    final file = PdfFile(name: 'Bicycle.pdf', bytes: File(path).readAsBytesSync());
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(brightness),
        home: Builder(
          builder: (context) => TextButton(
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute<void>(builder: (context) => ReaderPage(file: file)),
            ),
            child: const Text('Start'),
          ),
        ),
      ),
    );
    await tester.tap(find.text('Start'));
    await settle(tester, 12);
  }

  Future<void> readAloud(WidgetTester tester) async {
    await tester.tap(find.byTooltip('More'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Read aloud'));
    await tester.pumpAndSettle();
    await settle(tester);
  }

  Future<void> finishSentence(WidgetTester tester) async {
    await tester.runAsync(speaker.finishSentence);
    await settle(tester);
  }

  PdfViewerController viewer(WidgetTester tester) =>
      tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
  List<PdfRect> mark(WidgetTester tester) =>
      tester.widget<ReadAloudBar>(find.byType(ReadAloudBar)).mark.lines;

  const languages = 'test/read_aloud/languages.pdf';
  const guide = 'test/reader/guide.pdf';

  testWidgets('starts from the menu, marks each sentence, and turns the page', (tester) async {
    await open(tester, languages);
    await readAloud(tester);
    expect(speaker.spoken.single.text, 'Looking after a bicycle');
    expect(find.text('Page 1 of 4'), findsOneWidget);
    expect(mark(tester), hasLength(1));
    for (var i = 0; i < 8; i++) {
      await finishSentence(tester);
    }
    expect(speaker.spoken.last.language, 'ar-SA');
    expect(find.text('Page 3 of 4'), findsOneWidget);
    expect(find.textContaining('There is no text on page 2'), findsOneWidget);
    expect(viewer(tester).pageNumber, 3, reason: 'the pages follow');
    await finishSentence(tester);
    await finishSentence(tester);
    await finishSentence(tester);
    expect(speaker.spoken.last.language, 'fr-FR');
    await finishSentence(tester);
    await finishSentence(tester);
    expect(find.text('Finished reading'), findsOneWidget);
  });

  testWidgets('starts at the page in view', (tester) async {
    await open(tester, guide);
    unawaited(viewer(tester).goToPage(pageNumber: 3));
    await settle(tester);
    await readAloud(tester);
    expect(speaker.spoken.first.text, 'Guide, page 3');
  });

  testWidgets('says when the page in view is a picture', (tester) async {
    await open(tester, languages);
    unawaited(viewer(tester).goToPage(pageNumber: 2));
    await settle(tester);
    await readAloud(tester);
    expect(speaker.spoken, isEmpty);
    expect(find.textContaining('There is no text on page 2'), findsOneWidget);
    expect(find.byTooltip('Play'), findsOneWidget);
  });

  testWidgets('pause, play, back, forward and speed', (tester) async {
    await open(tester, languages);
    await readAloud(tester);
    await tester.tap(find.byTooltip('Pause'));
    await settle(tester, 2);
    expect(speaker.isSpeaking, isFalse);
    expect(find.text('Page 1 of 4, paused'), findsOneWidget);
    await tester.tap(find.byTooltip('Play'));
    await settle(tester, 2);
    await tester.tap(find.byTooltip('Forward one sentence'));
    await settle(tester, 2);
    expect(speaker.spoken.last.text, 'A bicycle needs little care.');
    await tester.tap(find.byTooltip('Back one sentence'));
    await settle(tester, 2);
    expect(speaker.spoken.last.text, 'Looking after a bicycle');
    await tester.tap(find.byTooltip('Speed'));
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(CheckedPopupMenuItem<double>, 'Fast'));
    await tester.pumpAndSettle();
    expect(speaker.spoken.last, (text: 'Looking after a bicycle', language: 'en-US', speed: 1.5));
  });

  testWidgets('leaves the pages alone after the person scrolls away', (tester) async {
    await open(tester, guide);
    await readAloud(tester);
    unawaited(viewer(tester).goToPage(pageNumber: 4));
    await settle(tester);
    await finishSentence(tester);
    expect(viewer(tester).pageNumber, 4);
    await tester.tap(find.byTooltip('Forward one sentence'));
    await settle(tester);
    expect(viewer(tester).pageNumber, 1, reason: 'a button brings the place back');
  });

  testWidgets('goes on while searching, and stops when it is closed', (tester) async {
    await open(tester, languages);
    await readAloud(tester);
    await tester.tap(find.byTooltip('Search'));
    await settle(tester, 3);
    expect(speaker.isSpeaking, isTrue);
    expect(speaker.spoken, hasLength(1));
    await tester.tap(find.byTooltip('Stop reading aloud'));
    await settle(tester, 2);
    expect(speaker.isSpeaking, isFalse);
    expect(find.byType(ReadAloudBar), findsNothing);
  });

  testWidgets('stops when the reader closes', (tester) async {
    await open(tester, languages);
    await readAloud(tester);
    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(speaker.isSpeaking, isFalse);
  });

  testWidgets('pauses while another screen covers the reader', (tester) async {
    await open(tester, languages);
    await readAloud(tester);
    unawaited(
      Navigator.push(
        tester.element(find.byType(ReadAloudBar)),
        MaterialPageRoute<void>(builder: (context) => const Scaffold(body: Text('Another'))),
      ),
    );
    await tester.pumpAndSettle();
    expect(speaker.isSpeaking, isFalse);
    Navigator.pop(tester.element(find.text('Another')));
    await tester.pumpAndSettle();
    expect(find.byTooltip('Play'), findsOneWidget);
  });

  for (final (size, textScale) in [
    (const Size(320, 640), 1.0),
    (const Size(320, 640), 2.0),
    (const Size(640, 320), 2.0),
    (const Size(1280, 800), 1.0),
  ]) {
    testWidgets('fits ${size.width.round()} by ${size.height.round()} at text size $textScale', (
      tester,
    ) async {
      final handle = tester.ensureSemantics();
      await open(tester, languages, size: size, textScale: textScale);
      unawaited(viewer(tester).goToPage(pageNumber: 2));
      await settle(tester);
      await readAloud(tester);
      expect(tester.takeException(), isNull);
      expect(find.textContaining('There is no text'), findsOneWidget);
      for (final tooltip in [
        'Speed',
        'Back one sentence',
        'Play',
        'Forward one sentence',
        'Stop reading aloud',
      ]) {
        final button = tester.getRect(find.byTooltip(tooltip));
        expect(Offset.zero & size, encloses(button), reason: tooltip);
      }
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      handle.dispose();
    });
  }

  testWidgets('without the voices of the system it says so', (tester) async {
    createSpeaker = realSpeaker;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(const MethodChannel('flutter_tts'), null);
    await open(tester, languages);
    await readAloud(tester);
    expect(find.textContaining('no voice that works without the internet'), findsOneWidget);
    await tester.tap(find.byTooltip('Stop reading aloud'));
    await settle(tester, 2);
    expect(tester.takeException(), isNull);
  });
}

Matcher encloses(Rect inner) =>
    isA<Rect>().having((outer) => outer.intersect(inner) == inner, 'encloses $inner', isTrue);

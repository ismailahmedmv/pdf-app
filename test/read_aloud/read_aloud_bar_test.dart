import 'dart:async';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/read_aloud/read_aloud_bar.dart';
import 'package:pdf_app/read_aloud/speaker.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import 'fake_speaker.dart';

const _languages = 'test/read_aloud/languages.pdf';
const _guide = 'test/reader/guide.pdf';

extension on AppTester {
  PdfViewerController get viewer => tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
  List<PdfRect> get mark => tester.widget<ReadAloudBar>(find.byType(ReadAloudBar)).mark.lines;

  Future<void> goToPage(int page) async {
    unawaited(viewer.goToPage(pageNumber: page));
    await settle();
  }

  Future<void> readAloud() async {
    await tapButton('More');
    await tapText('Read aloud');
  }
}

void main() {
  late FakeSpeaker speaker;
  final realSpeaker = createSpeaker;

  setUpAll(AppTester.prepare);
  setUp(() {
    speaker = FakeSpeaker(['en-US', 'ar-SA', 'fr-FR']);
    createSpeaker = () => speaker;
  });
  tearDown(() => createSpeaker = realSpeaker);

  Future<AppTester> open(WidgetTester tester, String path, {Size size = phone, double text = 1}) async {
    final app = await AppTester.start(tester, size: size, text: text);
    await app.openFile(AppTester.read(path));
    return app;
  }

  testWidgets('starts from the menu, marks each sentence, and turns the page', (tester) async {
    final app = await open(tester, _languages);
    Future<void> finishSentence() async {
      await tester.runAsync(speaker.finishSentence);
      await app.settle();
    }

    await app.readAloud();
    expect(speaker.spoken.single.text, 'Looking after a bicycle');
    expect(find.text('Reading page 1 aloud'), findsOneWidget);
    expect(app.mark, hasLength(1));
    for (var i = 0; i < 8; i++) {
      await finishSentence();
    }
    expect(speaker.spoken.last.language, 'ar-SA');
    expect(find.text('Reading page 3 aloud'), findsOneWidget);
    expect(find.textContaining('There is no text on page 2'), findsOneWidget);
    expect(app.viewer.pageNumber, 3, reason: 'the pages follow');
    await finishSentence();
    await finishSentence();
    await finishSentence();
    expect(speaker.spoken.last.language, 'fr-FR');
    await finishSentence();
    await finishSentence();
    expect(find.text('Finished reading'), findsOneWidget);
  });

  testWidgets('starts at the page in view', (tester) async {
    final app = await open(tester, _guide);
    await app.goToPage(3);
    await app.readAloud();
    expect(speaker.spoken.first.text, 'Guide, page 3');
  });

  testWidgets('says when the page in view is a picture', (tester) async {
    final app = await open(tester, _languages);
    await app.goToPage(2);
    await app.readAloud();
    expect(speaker.spoken, isEmpty);
    expect(find.textContaining('There is no text on page 2'), findsOneWidget);
    expect(find.byTooltip('Play'), findsOneWidget);
  });

  testWidgets('pause, play, back, forward and speed', (tester) async {
    final app = await open(tester, _languages);
    await app.readAloud();
    await app.tapButton('Pause');
    expect(speaker.isSpeaking, isFalse);
    expect(find.text('Paused on page 1'), findsOneWidget);
    await app.tapButton('Play');
    await app.tapButton('Forward one sentence');
    expect(speaker.spoken.last.text, 'A bicycle needs little care.');
    await app.tapButton('Back one sentence');
    expect(speaker.spoken.last.text, 'Looking after a bicycle');
    expect(find.text('1.0×'), findsOneWidget);
    await app.tapButton('Speed');
    await app.tap(find.widgetWithText(CheckedPopupMenuItem<double>, 'Fast'));
    expect(speaker.spoken.last, (text: 'Looking after a bicycle', language: 'en-US', speed: 1.5));
    expect(find.text('1.5×'), findsOneWidget);
  });

  testWidgets('leaves the pages alone after the person scrolls away', (tester) async {
    final app = await open(tester, _guide);
    await app.readAloud();
    await app.goToPage(4);
    await tester.runAsync(speaker.finishSentence);
    await app.settle();
    expect(app.viewer.pageNumber, 4);
    await app.tapButton('Forward one sentence');
    expect(app.viewer.pageNumber, 1, reason: 'a button brings the place back');
  });

  testWidgets('goes on while searching, and stops when it is closed', (tester) async {
    final app = await open(tester, _languages);
    await app.readAloud();
    await app.tapButton('Search');
    expect(speaker.isSpeaking, isTrue);
    expect(speaker.spoken, hasLength(1));
    await app.tapButton('Stop reading aloud');
    expect(speaker.isSpeaking, isFalse);
    expect(find.byType(ReadAloudBar), findsNothing);
  });

  testWidgets('the way back stops it before it leaves the file', (tester) async {
    final app = await open(tester, _guide);
    await app.readAloud();
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(speaker.isSpeaking, isFalse);
    expect(app.workspace.tabs, hasLength(1));
  });

  testWidgets('goes on while the bars are hidden, and when the phone is turned', (tester) async {
    final app = await open(tester, _guide);
    await app.readAloud();
    await tester.tapAt(tester.getRect(find.byType(PdfViewer)).topCenter + const Offset(0, 200));
    await app.settle();
    expect(find.byType(AppBar), findsNothing);
    expect(find.byTooltip('Pause'), findsOneWidget);
    tester.view.physicalSize = phone.flipped;
    await app.settle();
    expect(speaker.isSpeaking, isTrue);
    expect(speaker.spoken, hasLength(1));
  });

  testWidgets('stops when the file closes, and when a tool takes its place', (tester) async {
    final app = await open(tester, _languages);
    await app.readAloud();
    await app.tapButton('Back');
    expect(speaker.isSpeaking, isFalse);
    await app.openFile(AppTester.read(_languages));
    await app.readAloud();
    expect(speaker.isSpeaking, isTrue);
    app.controller.toggleAllTools();
    await app.settle();
    await app.tapText('Arrange pages');
    expect(speaker.isSpeaking, isFalse);
  });

  testWidgets('pauses while another screen covers the reader', (tester) async {
    final app = await open(tester, _languages);
    await app.readAloud();
    unawaited(
      Navigator.push(
        tester.element(find.byType(ReadAloudBar)),
        MaterialPageRoute<void>(builder: (context) => const Scaffold(body: Text('Another'))),
      ),
    );
    await app.settle();
    expect(speaker.isSpeaking, isFalse);
    Navigator.pop(tester.element(find.text('Another')));
    await app.settle();
    expect(find.byTooltip('Play'), findsOneWidget);
  });

  testWidgets(
    'pauses while another file is in sight',
    variant: TargetPlatformVariant.only(TargetPlatform.windows),
    (tester) async {
      final app = await open(tester, _languages, size: computer);
      await app.readAloud();
      await app.openFile(AppTester.read(_guide));
      expect(speaker.isSpeaking, isFalse);
      app.workspace.show(app.workspace.tabs.first);
      await app.settle();
      expect(find.byTooltip('Play'), findsOneWidget);
    },
  );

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
      final app = await open(tester, _languages, size: size, text: textScale);
      await app.goToPage(2);
      await app.readAloud();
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
    final app = await open(tester, _languages);
    await app.readAloud();
    expect(find.textContaining('no voice that works without the internet'), findsOneWidget);
    await app.tapButton('Stop reading aloud');
    expect(tester.takeException(), isNull);
  });
}

Matcher encloses(Rect inner) =>
    isA<Rect>().having((outer) => outer.intersect(inner) == inner, 'encloses $inner', isTrue);

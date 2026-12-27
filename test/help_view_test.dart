import 'dart:ui' show Tristate;

import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/home/help_view.dart';

import 'app_tester.dart';

void main() {
  setUpAll(AppTester.prepare);
  final page = find.byType(HelpView);

  Future<void> open(AppTester app) async {
    final words = app.words;
    final settings = find.byTooltip(words.settingsAndAbout);
    await app.tap(settings.evaluate().isEmpty ? find.text(words.settingsAndAbout) : settings);
    await app.tapText(words.goodToKnow);
    await app.until(() => page.evaluate().isNotEmpty);
  }

  List<String> texts(WidgetTester tester) => [
    for (final text in tester.widgetList<Text>(find.descendant(of: page, matching: find.byType(Text))))
      text.data!,
  ];

  testWidgets('answers open and close with a tap, and several may be open', (tester) async {
    final semantics = tester.ensureSemantics();
    final app = await AppTester.start(tester);
    await open(app);
    SemanticsData question() => tester.getSemantics(find.text('Where are my files?')).getSemanticsData();
    expect(texts(tester), everyElement(endsWith('?')));
    await app.picture('phone help');
    expect(question().flagsCollection.isExpanded, Tristate.isFalse);
    expect(question().flagsCollection.isButton, isTrue);
    expect(question().hasAction(SemanticsAction.expand), isTrue);

    await app.tapText('Where are my files?');
    await app.tapText('Does cropping remove what I cut off?');
    expect(find.textContaining('sends them nowhere unless you share them'), findsOneWidget);
    expect(find.textContaining('it only hides it'), findsOneWidget);
    expect(question().flagsCollection.isExpanded, Tristate.isTrue);
    expect(question().hasAction(SemanticsAction.collapse), isTrue);
    await app.picture('phone help open');
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));

    await app.tapText('Where are my files?');
    expect(find.textContaining('sends them nowhere'), findsNothing);
    expect(find.textContaining('it only hides it'), findsOneWidget);
    await app.tapButton('Back');
    expect(page, findsNothing);
    expect(find.text('Good to know'), findsOneWidget);
    semantics.dispose();
  });

  const voice = 'Why is there no voice for reading aloud?', scan = 'What happens when I scan a paper?';
  const doubleClick = 'How do I open PDFs with a double click?';
  for (final (system, extra) in [
    (TargetPlatform.android, [voice, scan]),
    (TargetPlatform.windows, [voice]),
    (TargetPlatform.macOS, [voice]),
    (TargetPlatform.linux, <String>[]),
  ]) {
    testWidgets(
      'shows on ${system.name} only what is true there',
      variant: TargetPlatformVariant.only(system),
      (tester) async {
        final app = await AppTester.start(tester, size: computer);
        await open(app);
        final questions = texts(tester);
        expect(questions.length, inInclusiveRange(8, 12));
        expect([
          for (final question in [voice, scan, doubleClick])
            if (questions.contains(question)) question,
        ], extra);
        if (!extra.contains(voice)) return;
        await app.tapText(voice);
        final isAndroid = system == TargetPlatform.android;
        // What the settings of Android call it, and no other system.
        expect(find.textContaining('text-to-speech'), isAndroid ? findsOneWidget : findsNothing);
        expect(find.textContaining('in the part about speech'), isAndroid ? findsNothing : findsOneWidget);
      },
    );
  }

  // A package from the store has no switch for it, and Windows opens PDFs with it without one.
  for (final isStorePackage in [false, true]) {
    testWidgets(
      'tells about the double click on Windows ${isStorePackage ? 'not in a package' : 'beside the switch'}',
      variant: const TargetPlatformVariant({TargetPlatform.windows}),
      (tester) async {
        final messenger = tester.binding.defaultBinaryMessenger;
        const channel = MethodChannel('open_with');
        messenger.setMockMethodCallHandler(
          channel,
          (_) async => isStorePackage ? null : {'state': 'off', 'path': ''},
        );
        addTearDown(() => messenger.setMockMethodCallHandler(channel, null));
        final app = await AppTester.start(tester, size: computer);
        await open(app);
        expect(texts(tester).contains(doubleClick), !isStorePackage);
        if (isStorePackage) return;
        await app.tapText(doubleClick);
        expect(find.textContaining('turn on “Open PDFs from File Explorer”'), findsOneWidget);
        await app.picture('help double click');
      },
    );
  }

  for (final inDhivehi in [false, true]) {
    for (final (name, size, text, variant) in dhivehiScreens) {
      testWidgets(
        'all answers can be read on a $name, ${inDhivehi ? 'Dhivehi' : 'English'}',
        variant: variant,
        (tester) async {
          await AppTester.loadFonts(tester);
          final app = await AppTester.start(
            tester,
            size: size,
            text: text,
            inDhivehi: inDhivehi,
            isDark: !inDhivehi,
          );
          await open(app);
          final questions = texts(tester);
          for (final question in questions) {
            await app.tapText(question);
            expect(find.text(question).hitTestable(), findsOneWidget);
          }
          final answers = [
            for (final text in texts(tester))
              if (!questions.contains(text)) text,
          ];
          expect(answers, hasLength(questions.length));
          for (final answer in answers) {
            expect(answer.split(' ').length, lessThanOrEqualTo(45), reason: answer);
          }
          await app.picture('help $name ${app.words.localeName}');
          await tester.drag(page, const Offset(0, -10000));
          await app.settle();
          expect(tester.getBottomLeft(find.text(answers.last)).dy, lessThanOrEqualTo(size.height));
          expect(app.cutOff, isEmpty);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}

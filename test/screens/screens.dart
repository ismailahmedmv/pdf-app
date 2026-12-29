import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';

/// Opens the parts of the home screen that a new person sees, and every tool, light and dark, with normal and with large
/// text. Fails when something does not fit, when a button has no name or is hard to hit, and when text is hard to read
/// against its background.
///
/// One file for each kind of screen, because the files run at the same time.
void testEveryScreen(String name, Size size, TargetPlatform system) {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('screens');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  final parts = <String, Future<void> Function(AppTester app)>{
    'Home': (_) async {},
    'Question for the language': (_) async {},
    'Good to know': (app) async {
      app.tester.widget<HomePage>(find.byType(HomePage)).view.value = HomeView.help;
      await app.settle();
      await app.tapText(englishWords.helpFiles);
    },
    // Without fields and links: a field is as small as its author drew it, and the viewer gives links no name.
    // Edit makes a button of every line of text, which is as small as well. So it gets a page that it cannot edit.
    for (final tool in allTools.whereType<DocumentTool>())
      tool.label(englishWords): (app) =>
          app.open(tool == editTool ? 'edit/unknown.pdf' : 'beta.pdf', tool: tool),
  };

  for (final isDark in [false, true]) {
    for (final text in [1.0, 2.0]) {
      final look = '${isDark ? 'dark' : 'light'}${text > 1 ? ' large text' : ''}';
      for (final MapEntry(key: part, value: open) in parts.entries) {
        testWidgets('$part on a $look $name', variant: TargetPlatformVariant.only(system), (tester) async {
          final semantics = tester.ensureSemantics();
          final app = await AppTester.start(
            tester,
            size: size,
            text: text,
            isDark: isDark,
            asksLanguage: part == 'Question for the language',
          );
          await open(app);
          await app.picture('$name $look $part');
          expect(tester.takeException(), isNull);
          final problems = <String>[];
          for (final rule in [
            labeledTapTargetGuideline,
            if (system == TargetPlatform.android) androidTapTargetGuideline,
            textContrastGuideline,
          ]) {
            final result = await rule.evaluate(tester);
            if (!result.passed) problems.add('${rule.description}\n${result.reason}');
          }
          semantics.dispose();
          expect(problems, isEmpty);
        });
      }
    }
  }
}

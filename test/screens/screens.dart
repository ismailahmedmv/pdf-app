import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

/// Opens home and every tool, light and dark, with normal and with large text. Fails when something does not fit, when a
/// button has no name or is hard to hit, and when text is hard to read against its background.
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

  for (final isDark in [false, true]) {
    for (final text in [1.0, 2.0]) {
      final look = '${isDark ? 'dark' : 'light'}${text > 1 ? ' large text' : ''}';
      for (final tool in <DocumentTool?>[null, ...allTools.whereType<DocumentTool>()]) {
        testWidgets(
          '${tool?.label ?? 'Home'} on a $look $name',
          variant: TargetPlatformVariant.only(system),
          (tester) async {
            final semantics = tester.ensureSemantics();
            final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
            // Without fields and links: a field is as small as its author drew it, and the viewer gives links no name.
            if (tool != null) await app.open('beta.pdf', tool: tool);
            await app.picture('$name $look ${tool?.label ?? 'Home'}');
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
          },
        );
      }
    }
  }
}

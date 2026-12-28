import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';

/// Dhivehi words with large letters are the widest, so every tool and the list of files must fit with them on small phones.
void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('dhivehi');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  final parts = <String, Future<void> Function(AppTester app)>{
    'Files': (app) async {
      await app.open('form.pdf');
      await app.tester.binding.handlePopRoute();
      await app.settle();
      app.tester.widget<HomePage>(find.byType(HomePage)).view.value = HomeView.files;
      await app.settle();
    },
    for (final tool in allTools.whereType<DocumentTool>())
      tool.label(englishWords): (app) => app.open('form.pdf', tool: tool),
  };

  for (final size in [phone, const Size(360, 640), const Size(320, 568)]) {
    for (final text in [1.5, 2.0]) {
      for (final MapEntry(key: part, value: open) in parts.entries) {
        final name = '$part in Dhivehi, ${size.width.round()} wide, text $text';
        testWidgets(name, variant: TargetPlatformVariant.only(TargetPlatform.android), (tester) async {
          final app = await AppTester.start(tester, size: size, text: text, inDhivehi: true);
          await open(app);
          await app.picture(name);
          expect(tester.takeException(), isNull);
        });
      }
    }
  }
}

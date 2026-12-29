import 'dart:async';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/main.dart' as app;
import 'package:pdf_app/words/words.dart';

import 'reader/memory_storage.dart';

/// Answers later, as every real system does when the app asks what it has kept. The one for tests answers at once.
class _LateSystem extends TestRestorationManager {
  @override
  Future<RestorationBucket?> get rootBucket async {
    final bucket = super.rootBucket;
    await Future<void>.delayed(const Duration(milliseconds: 5));
    return bucket;
  }
}

class _Binding extends AutomatedTestWidgetsFlutterBinding {
  @override
  TestRestorationManager createRestorationManager() => _LateSystem();
}

/// The real start of the app.
void main() {
  _Binding();

  testWidgets(
    'Windows gets its texts in the language of the person from the first moment',
    variant: TargetPlatformVariant.only(TargetPlatform.windows),
    (tester) async {
      final folder = Directory.systemTemp.createTempSync('start');
      addTearDown(() => folder.deleteSync(recursive: true));
      final messenger = tester.binding.defaultBinaryMessenger;
      messenger.setMockMethodCallHandler(
        const MethodChannel('plugins.flutter.io/path_provider'),
        (_) async => folder.path,
      );
      final told = <Object?>[];
      messenger.setMockMethodCallHandler(const MethodChannel('open_with'), (call) async {
        if (call.method == 'repair') told.add((call.arguments as Map)['description']);
        return null;
      });
      final storage = MemoryStorage()..texts['reading_settings.json'] = '{"language":"dhivehi"}';
      readingMemory = ReadingMemory(storage: storage);

      var hasStarted = false;
      unawaited(app.main([]).then((_) => hasStarted = true));
      for (var i = 0; i < 200 && !hasStarted; i++) {
        await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 10)));
        await tester.pump(const Duration(milliseconds: 1));
      }
      await tester.pump(const Duration(milliseconds: 50));
      expect(told, [lookupWords(AppLanguage.dhivehi.locale!).openWithDescription]);
    },
  );
}

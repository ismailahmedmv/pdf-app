import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/drafts/draft_store.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_store.dart';

void main() {
  testWidgets(
    'on Windows, all that the app keeps stays on the computer',
    variant: const TargetPlatformVariant({
      TargetPlatform.windows,
      TargetPlatform.linux,
      TargetPlatform.android,
    }),
    (tester) async {
      final device = Directory.systemTemp.createTempSync('app_folder');
      addTearDown(() => device.deleteSync(recursive: true));
      const channel = MethodChannel('plugins.flutter.io/path_provider');
      // Offices copy the support folder of Windows to their server.
      tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
        channel,
        (call) async => Directory('${device.path}/${call.method}').path,
      );
      addTearDown(() => tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(channel, null));

      final file = PdfFile(name: 'lease.pdf', bytes: Uint8List(3));
      await tester.runAsync(() async {
        await RecentFiles().add(file);
        await DraftStore().add(file, tool: 'scan');
        await ReadingMemory().changeSettings((old) => old.copyWith(darkPages: true));
        await const SignatureStore().save(const TypedSignature('Mariyam', InkColor.blue));
      });

      final isWindows = defaultTargetPlatform == TargetPlatform.windows;
      final folder = device.listSync().single;
      expect(
        folder.path,
        endsWith(isWindows ? 'getApplicationCacheDirectory' : 'getApplicationSupportDirectory'),
      );
      final kept = [
        for (final entry in Directory(folder.path).listSync())
          entry.uri.pathSegments.lastWhere((s) => s.isNotEmpty),
      ];
      expect(kept..sort(), ['drafts', 'reading_settings.json', 'recent', 'signature.json']);
    },
  );
}

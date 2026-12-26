import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/scan/scanner.dart';
import 'package:pdfrx/pdfrx.dart';

void main() {
  final binding = TestWidgetsFlutterBinding.ensureInitialized();
  late Directory folder;

  void answer(Future<Object?> Function() scanner) {
    binding.defaultBinaryMessenger.setMockMethodCallHandler(const MethodChannel('paper_scanner'), (call) {
      expect(call.method, 'scan');
      return scanner();
    });
  }

  String picture(int number) => File('test/arrange/sideways.jpg').copySync('${folder.path}/$number.jpg').path;

  setUpAll(() async {
    Pdfrx.cacheDirectoryPath = Directory.systemTemp.createTempSync('scan_cache').path;
    await pdfrxFlutterInitialize();
  });
  setUp(() => folder = Directory.systemTemp.createTempSync('scan'));
  tearDown(() => folder.deleteSync(recursive: true));

  for (final count in [1, 3]) {
    test('makes one PDF of $count pictures, and deletes them', () async {
      answer(() async => [for (var i = 0; i < count; i++) picture(i)]);
      final file = await scanPaper();
      expect(file!.name, matches(r'^Scan \d{4}-\d\d-\d\d \d\d\.\d\d\.\d\d\.pdf$'));
      final document = await PdfDocument.openData(file.bytes);
      expect(document.pages, hasLength(count));
      for (final page in document.pages) {
        expect(page.width, lessThanOrEqualTo(842));
        expect(page.height, lessThanOrEqualTo(842));
        expect(page.width > 594 || page.height > 594, isTrue, reason: 'as large as A4 allows');
      }
      await document.dispose();
      expect(folder.listSync(), isEmpty);
    });
  }

  test('is named with the date and time', () {
    expect(scanName(DateTime(2026, 2, 3, 4, 5, 6)), 'Scan 2026-02-03 04.05.06.pdf');
  });

  test('is null when the person cancels', () async {
    answer(() async => null);
    expect(await scanPaper(), isNull);
    answer(() async => <String>[]);
    expect(await scanPaper(), isNull);
  });

  for (final (code, words) in [
    ('no_play_services', 'needs Google Play services'),
    ('not_started', 'connect and try again'),
    ('no_camera', 'no camera'),
    ('camera_not_allowed', 'may not use the camera'),
    ('failed', 'Try again'),
  ]) {
    test('says it plainly: $code', () async {
      answer(() => throw PlatformException(code: code, message: 'technical'));
      await expectLater(
        scanPaper(),
        throwsA(
          isA<ScanException>()
              .having((e) => e.message, 'message', contains(words))
              .having((e) => e.message, 'message', isNot(contains('technical'))),
        ),
      );
    });
  }

  test('a picture that cannot be read is an error, and is deleted too', () async {
    final broken = File('${folder.path}/broken.jpg')..writeAsStringSync('not a picture');
    answer(() async => [picture(0), broken.path]);
    await expectLater(scanPaper(), throwsA(isA<ScanException>()));
    expect(folder.listSync(), isEmpty);
  });

  testWidgets('is offered on phones and tablets only', (tester) async {
    for (final platform in TargetPlatform.values) {
      debugDefaultTargetPlatformOverride = platform;
      expect(canScan, platform == TargetPlatform.android || platform == TargetPlatform.iOS);
    }
    debugDefaultTargetPlatformOverride = null;
  });

  testWidgets('the start screen shows what went wrong', (tester) async {
    answer(() => throw PlatformException(code: 'no_play_services'));
    await tester.pumpWidget(
      MaterialApp(
        home: HomePage(
          recentFiles: RecentFiles(directory: folder),
          incomingFiles: IncomingFiles(),
        ),
      ),
    );
    await tester.scrollUntilVisible(find.text('Scan paper'), 100);
    await tester.tap(find.text('Scan paper'));
    await tester.pumpAndSettle();
    expect(find.textContaining('needs Google Play services'), findsOneWidget);
  }, variant: TargetPlatformVariant.only(TargetPlatform.android));
}

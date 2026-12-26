import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/home_page.dart';

void main() {
  testWidgets('fits a small phone with very large text', (tester) async {
    tester.view.physicalSize = const Size(320, 640);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    tester.platformDispatcher.textScaleFactorTestValue = 2;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    final dir = Directory.systemTemp.createTempSync('home');
    addTearDown(() => dir.deleteSync(recursive: true));
    await tester.pumpWidget(
      MaterialApp(
        home: HomePage(
          recentFiles: RecentFiles(directory: dir),
          incomingFiles: IncomingFiles(),
        ),
      ),
    );
    expect(tester.takeException(), isNull);
    expect(find.text('Open a PDF'), findsOneWidget);
  });
}

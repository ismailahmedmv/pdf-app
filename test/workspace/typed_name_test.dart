import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

/// The person can change the name in the window for saving. The app goes on with that one.
void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('typed_name');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  List<String> listed(AppTester app) => [for (final file in app.workspace.recentFiles.files) file.name];

  Future<void> crop(AppTester app) async {
    app.controller.open(cropTool).ignore();
    await app.settle();
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle(2);
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
  }

  testWidgets('a copy has the typed name in the app and in the list', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('beta.pdf');
    await app.until(() => listed(app).isNotEmpty);
    await crop(app);
    app.files.typedName = 'My lease.pdf';
    await app.saveCopy();
    await app.until(() => listed(app).length == 2);
    expect(app.files.done, ['save beta cropped.pdf']);
    expect(app.controller.file.file.name, 'My lease.pdf');
    expect(app.controller.file.isChanged, isFalse);
    expect(listed(app), ['My lease.pdf', 'beta.pdf']);
    // The next copy starts from it.
    await crop(app);
    expect(app.controller.file.copy.name, 'My lease cropped.pdf');
  });

  testWidgets('a new file keeps its place in the list under the typed name', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'Combined.pdf'), isNew: true);
    await app.until(() => listed(app).isNotEmpty);
    expect(listed(app), ['Combined.pdf']);
    app.files.typedName = 'Papers for the bank.pdf';
    app.controller.saveCopy().ignore();
    await app.until(() => !app.controller.file.isNew);
    await app.until(() => listed(app).single != 'Combined.pdf');
    expect(listed(app), ['Papers for the bank.pdf']);
    expect(app.controller.file.file.name, 'Papers for the bank.pdf');
  });
}

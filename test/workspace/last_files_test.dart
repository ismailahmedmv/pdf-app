import 'dart:io';
import 'dart:ui' show AppExitResponse;

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/last_files_card.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/workspace.dart';

import '../app_tester.dart';
import '../files/fake_incoming.dart';

/// A computer that starts the app again.
void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('last_files');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  late Workspace workspace;
  List<String> open() => [for (final tab in workspace.tabs) tab.file.file.name];
  List<String> offered() => [for (final file in workspace.lastFiles.offered) file.name];

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = computer,
    double text = 1,
    bool inDhivehi = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, inDhivehi: inDhivehi);
    workspace = app.workspace;
    return app;
  }

  /// The list of recent files takes in what was opened after it is in sight.
  Future<void> openListed(AppTester app, List<String> fixtures) async {
    for (final fixture in fixtures) {
      final file = AppTester.read('test/fixtures/$fixture');
      workspace.open(app.tester.element(find.byType(IndexedStack).first), file).ignore();
      await app.until(() => workspace.recentFiles.find(file) != null && open().contains(file.name));
    }
  }

  /// Lets the app go on until [work] is done. It touches the disk, for which a test has to wait in a way of its own.
  Future<T> done<T>(AppTester app, Future<T> work) async {
    final results = <T>[];
    work.then(results.add).ignore();
    await app.until(() => results.isNotEmpty);
    return results.single;
  }

  /// Ends the app, if wished without a word, and starts it again.
  Future<void> startAgain(AppTester app, {bool isStopped = false}) async {
    final tester = app.tester;
    if (!isStopped) {
      final answer = tester.binding.handleRequestAppExit();
      await app.settle();
      if (find.text('Throw away').evaluate().isNotEmpty) await app.tapText('Throw away');
      expect(await done(app, answer), AppExitResponse.exit);
    }
    await tester.pumpWidget(const SizedBox());
    await app.settle(4);
    workspace = Workspace(recentFiles: RecentFiles(memory: readingMemory));
    await tester.pumpWidget(
      RepaintBoundary(
        key: const ValueKey('screen'),
        child: PdfApp(key: UniqueKey(), workspace: workspace, incomingFiles: FakeIncoming()),
      ),
    );
    await app.until(() => workspace.recentFiles.isLoaded);
  }

  testWidgets('offers the files that were open, and shows the same one', variant: onComputer, (tester) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf', 'beta.pdf', 'engine/turned.pdf']);
    workspace.show(workspace.tabs[1]);
    await app.settle();
    for (final isStopped in [true, false]) {
      await startAgain(app, isStopped: isStopped);
      expect(open(), isEmpty, reason: 'the person has not asked for them yet');
      expect(find.text('The files you had open'), findsOneWidget);
      await app.picture('last files');
      await app.tapText('Open all 3');
      await app.until(() => open().length == 3 && workspace.active == workspace.tabs[1]);
      expect(open(), ['form.pdf', 'beta.pdf', 'turned.pdf']);
      expect(workspace.active, workspace.tabs[1]);
      expect(offered(), isEmpty);
    }
    expect(tester.takeException(), isNull);
  });

  testWidgets('does not bring back what the person has closed or does not want', variant: onComputer, (
    tester,
  ) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf', 'beta.pdf']);
    await workspace.close(workspace.tabs.first);
    await startAgain(app);
    expect(offered(), ['beta.pdf']);
    expect(find.text('Open it again'), findsOneWidget);
    // Nobody has answered, so it is there again.
    await startAgain(app);
    await app.tapText('Not now');
    expect(find.text('Open it again'), findsNothing);
    await startAgain(app);
    expect(offered(), isEmpty);
    expect(workspace.recentFiles.files, hasLength(2));
  });

  testWidgets('a file that is opened by hand is no longer offered', variant: onComputer, (tester) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf', 'beta.pdf']);
    await startAgain(app);
    await openListed(app, ['beta.pdf']);
    expect(offered(), ['form.pdf']);
    // The new ones count from now on.
    await startAgain(app);
    expect(offered(), ['beta.pdf']);
  });

  testWidgets('changes that were thrown away do not cost the place of the file', variant: onComputer, (
    tester,
  ) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf']);
    app.controller.open(cropTool).ignore();
    await app.settle();
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle();
    await startAgain(app);
    expect(workspace.drafts.unfinished, isEmpty);
    expect(offered(), ['form.pdf']);
  });

  testWidgets('files that left the list are not offered, and a missing copy is told', variant: onComputer, (
    tester,
  ) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf', 'beta.pdf', 'engine/turned.pdf']);
    await startAgain(app);
    final recent = workspace.recentFiles;
    await done(app, recent.remove(recent.files.firstWhere((file) => file.name == 'turned.pdf')));
    expect(offered(), ['form.pdf', 'beta.pdf']);
    final copy = await done(app, recent.pathOf(workspace.lastFiles.offered.first));
    File(copy!).deleteSync();
    await app.tapText('Open all 2');
    await app.until(() => open().isNotEmpty);
    expect(open(), ['beta.pdf']);
    expect(find.text('Some of these files are no longer in this app.').hitTestable(), findsOneWidget);
  });

  testWidgets('whoever empties the list of files leaves nothing behind', variant: onComputer, (tester) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf']);
    await startAgain(app);
    final list = File('${folder.path}/recent/open.json');
    expect(list.existsSync(), isTrue);
    await done(app, workspace.recentFiles.clear());
    expect(offered(), isEmpty);
    expect(list.existsSync(), isFalse);
  });

  testWidgets('a damaged note costs nothing else', variant: onComputer, (tester) async {
    final app = await start(tester);
    await openListed(app, ['form.pdf']);
    for (final text in ['{', '[]', '{"open":[1]}', '{"open":null}']) {
      File('${folder.path}/recent/open.json').writeAsStringSync(text);
      await startAgain(app, isStopped: true);
      expect(offered(), isEmpty, reason: text);
      expect(find.text('form.pdf'), findsWidgets);
    }
    expect(tester.takeException(), isNull);
  });

  testWidgets('a phone does without', variant: onAndroid, (tester) async {
    final app = await start(tester, size: phone);
    await openListed(app, ['form.pdf']);
    await startAgain(app, isStopped: true);
    expect(find.text('Open it again'), findsNothing);
    expect(File('${folder.path}/recent/open.json').existsSync(), isFalse);
  });

  for (final (name, size, text, variant) in dhivehiScreens.where((screen) => screen.$4 == onComputer)) {
    testWidgets('all words fit in Dhivehi: $name', variant: variant, (tester) async {
      final app = await start(tester, size: size, text: text, inDhivehi: true);
      const more = ['nested', 'boxes', 'turned', 'linear', 'pictures'];
      await openListed(app, ['form.pdf', for (final name in more) 'engine/$name.pdf']);
      await startAgain(app);
      expect(offered(), hasLength(6));
      await tester.scrollUntilVisible(
        find.text(app.words.notNow),
        100,
        scrollable: find.byType(Scrollable).last,
      );
      expect(find.byType(LastFilesCard), findsOneWidget);
      expect(app.cutOff, isEmpty);
      expect(tester.takeException(), isNull);
      await app.picture('last files dhivehi $name');
    });
  }
}

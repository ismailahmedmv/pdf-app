import 'dart:io';

import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/workspace.dart';

import '../app_tester.dart';
import '../files/fake_incoming.dart';

/// What a phone does with an app that is not in sight: it stops it, and starts it again when the person comes back.
void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('in_sight');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  late Workspace workspace;
  late FakeIncoming incoming;
  List<String> names() => [for (final tab in workspace.tabs) tab.file.file.name];

  /// Stops the app, and starts it anew with what the system has kept. Nothing else is left of it.
  Future<void> comeBack(AppTester app, {bool isKept = true}) async {
    final tester = app.tester;
    final kept = isKept ? await tester.getRestorationData() : TestRestorationData.empty;
    await tester.pumpWidget(const SizedBox());
    await app.settle(2);
    await tester.restoreFrom(kept);
    workspace = Workspace(recentFiles: RecentFiles(memory: readingMemory));
    incoming = FakeIncoming();
    await tester.pumpWidget(
      RepaintBoundary(
        key: const ValueKey('screen'),
        child: PdfApp(key: UniqueKey(), workspace: workspace, incomingFiles: incoming),
      ),
    );
  }

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool inDhivehi = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, inDhivehi: inDhivehi);
    workspace = app.workspace;
    return app;
  }

  /// The list of recent files takes in what was opened after it is in sight.
  Future<void> openListed(AppTester app, String fixture) async {
    final listed = app.workspace.recentFiles.files.length;
    await app.open(fixture);
    await app.until(() => app.workspace.recentFiles.files.length > listed);
  }

  testWidgets('the file in sight is open again', (tester) async {
    final app = await start(tester);
    await openListed(app, 'beta.pdf');
    await openListed(app, 'form.pdf');
    await comeBack(app);
    await app.until(() => workspace.tabs.isNotEmpty);
    expect(names(), ['form.pdf']);
    expect(workspace.active!.file.isNew, isFalse);
    // And once more, although the person did nothing.
    await comeBack(app);
    await app.until(() => workspace.tabs.isNotEmpty);
    expect(names(), ['form.pdf']);
    expect(tester.takeException(), isNull);
  });

  testWidgets('whoever closes the app starts on the home screen', (tester) async {
    final app = await start(tester);
    await openListed(app, 'form.pdf');
    await comeBack(app, isKept: false);
    await app.settle(30);
    expect(names(), isEmpty);
  });

  testWidgets('so does whoever was there before', (tester) async {
    final app = await start(tester);
    await openListed(app, 'form.pdf');
    await workspace.close(workspace.active!);
    await app.settle();
    await comeBack(app);
    await app.settle(30);
    expect(names(), isEmpty);
    expect(workspace.recentFiles.files, hasLength(1));
  });

  testWidgets('unsaved work is on the home screen instead', (tester) async {
    final app = await start(tester);
    await openListed(app, 'form.pdf');
    app.controller.open(cropTool).ignore();
    await app.settle();
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle();
    expect(workspace.active!.hasUnsavedWork!(), isTrue);
    expect(workspace.recentFiles.files, hasLength(1));
    await comeBack(app);
    await app.settle(30);
    expect(names(), isEmpty);
  });

  testWidgets('a file that is no longer in the list is not missed', (tester) async {
    final app = await start(tester);
    await openListed(app, 'form.pdf');
    final kept = await tester.getRestorationData();
    workspace.recentFiles.clear().ignore();
    await app.until(() => workspace.recentFiles.files.isEmpty);
    await tester.pumpWidget(const SizedBox());
    await tester.restoreFrom(kept);
    workspace = Workspace(recentFiles: RecentFiles(memory: readingMemory));
    await tester.pumpWidget(PdfApp(workspace: workspace, incomingFiles: FakeIncoming()));
    await app.settle(30);
    expect(names(), isEmpty);
    expect(find.byType(SnackBar), findsNothing);
    expect(find.byType(Dialog), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a locked file asks for its password again, and Cancel leads home', (tester) async {
    final app = await start(tester);
    await app.open('locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await app.tapText('Open');
    await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
    await comeBack(app);
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
    expect(find.text('This file has a password'), findsOneWidget);
    await app.tapText('Cancel');
    expect(names(), isEmpty);
    expect(find.byType(CircularProgressIndicator), findsNothing);
  });

  testWidgets('it is still remembered when the phone stops the app while it asks for the password', (
    tester,
  ) async {
    final app = await start(tester);
    await app.open('locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await app.tapText('Open');
    await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
    for (var i = 0; i < 2; i++) {
      await comeBack(app);
      await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
      await app.until(() => workspace.recentFiles.files.isNotEmpty);
      await app.settle();
    }
    await tester.enterText(find.byType(TextField), 'secret');
    await app.tapText('Open');
    await app.until(() => workspace.tabs.isNotEmpty);
    expect(names(), ['locked.pdf']);

    // Cancel is an answer, and the next time starts on the home screen.
    await comeBack(app);
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
    await app.tapText('Cancel');
    await app.settle();
    await comeBack(app);
    await app.settle(30);
    expect(find.byType(AlertDialog), findsNothing);
    expect(names(), isEmpty);
  });

  testWidgets('a file from another app comes first', (tester) async {
    final app = await start(tester);
    await app.open('locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await app.tapText('Open');
    await app.until(() => app.workspace.recentFiles.files.isNotEmpty);

    // At once, and while the other file still has a question.
    for (final waits in [false, true]) {
      await comeBack(app);
      if (waits) await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
      incoming.add(AppTester.read('test/fixtures/beta.pdf'));
      await app.until(() => workspace.tabs.isNotEmpty);
      expect(names(), ['beta.pdf']);
      expect(find.byType(AlertDialog), findsNothing);
      expect(find.byType(CircularProgressIndicator), findsNothing);
      // What the system keeps is now this file.
      await app.until(() => workspace.recentFiles.files.first.name == 'beta.pdf');
      await comeBack(app);
      await app.until(() => workspace.tabs.isNotEmpty);
      expect(names(), ['beta.pdf']);
      if (waits) return;
      workspace.show(null);
      await workspace.close(workspace.tabs.single);
      await app.settle();
      await app.openFile(AppTester.read('test/fixtures/locked.pdf'));
    }
  });

  testWidgets('so do photos', (tester) async {
    final app = await start(tester);
    await app.open('locked.pdf');
    await tester.enterText(find.byType(TextField), 'secret');
    await app.tapText('Open');
    await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
    await comeBack(app);
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
    incoming.addTogether([], pictures: [AppTester.read('test/arrange/sideways.jpg')]);
    await app.tapText('Same shape as the photo');
    await app.until(() => workspace.tabs.isNotEmpty);
    expect(names(), ['sideways.pdf']);
    expect(find.byType(AlertDialog), findsNothing);
    expect(find.byType(CircularProgressIndicator), findsNothing);
  });

  for (final (what, size, text, inDhivehi) in [
    ('phone', phone, 1.0, false),
    ('small phone', smallPhone, 2.0, false),
    ('small phone in Dhivehi', smallPhone, 2.0, true),
  ]) {
    testWidgets('a file that was not saved is told over the file in sight on a $what', (tester) async {
      await AppTester.loadFonts(tester);
      final app = await start(tester, size: size, text: text, inDhivehi: inDhivehi);
      await openListed(app, 'form.pdf');
      final messenger = tester.binding.defaultBinaryMessenger;
      var lost = ['Lease.pdf'];
      messenger.setMockMethodCallHandler(savedNameChannel, (call) async {
        final names = lost;
        lost = [];
        return names;
      });
      addTearDown(() => messenger.setMockMethodCallHandler(savedNameChannel, null));
      await comeBack(app);
      final words = app.words;
      final message = find.text(words.lostSaveText(words.apart('Lease.pdf')));
      await app.until(() => message.evaluate().isNotEmpty && workspace.tabs.isNotEmpty);
      await app.settle();
      expect(names(), ['form.pdf']);
      expect(find.text(words.notSaved), findsOneWidget);
      expect(app.cutOff, isEmpty);
      final shown = tester.renderObject<RenderParagraph>(
        find.descendant(of: message, matching: find.byType(RichText)),
      );
      expect(shown.size.height, greaterThanOrEqualTo(shown.getMaxIntrinsicHeight(shown.size.width)));
      await app.picture('not saved $what');
      await app.tap(find.text(words.ok));
      await app.settle();
      expect(message, findsNothing);
      expect(tester.takeException(), isNull);
    }, variant: TargetPlatformVariant.only(TargetPlatform.android));
  }
}

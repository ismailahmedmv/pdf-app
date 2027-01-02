import 'dart:convert';
import 'dart:io';
import 'dart:ui' show AppExitResponse;

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/open_document.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdf_app/workspace/file_tabs.dart';
import 'package:pdf_app/workspace/file_view.dart';
import 'package:pdf_app/workspace/quick_bar.dart';
import 'package:pdf_app/workspace/side_strip.dart';
import 'package:pdf_app/workspace/workspace_page.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import '../files/fake_incoming.dart';
import '../reader/memory_storage.dart';

extension on AppTester {
  /// Turns the first page of the open file, and keeps nothing else.
  Future<void> change() async {
    final file = controller.file.file;
    pdfEditor
        .arrange(sources: [file], pages: [const PagePick(source: 0, page: 0, quarterTurns: 1)])
        .then((bytes) => controller.keep(file.copyWith(bytes: bytes), 'turned'))
        .ignore();
    await settle();
  }

  List<String> get names => [for (final tab in workspace.tabs) tab.file.file.name];
}

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('a double click opens a file once, and an open file is shown again', variant: onComputer, (
    tester,
  ) async {
    final app = await AppTester.start(tester, size: computer);
    final home = tester.element(find.byType(IndexedStack).first);
    app.workspace.open(home, AppTester.read('test/fixtures/form.pdf')).ignore();
    app.workspace.open(home, AppTester.read('test/fixtures/form.pdf')).ignore();
    await app.settle();
    await app.open('beta.pdf');
    expect(app.names, ['form.pdf', 'beta.pdf']);
    await app.open('form.pdf');
    expect(app.names, ['form.pdf', 'beta.pdf']);
    expect(app.workspace.active, app.workspace.tabs.first);
    // A file that has been changed is still the same one, and gets the tool that was asked for.
    await app.change();
    app.workspace.show(null);
    app.workspace.open(home, AppTester.read('test/fixtures/form.pdf'), tool: signTool).ignore();
    await app.settle();
    expect(app.names, ['form.pdf', 'beta.pdf']);
    expect(app.controllerOf('form.pdf').tool, signTool);
    // Another file with the same name is another file.
    await app.openFile(AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'form.pdf'));
    expect(app.names, ['form.pdf', 'beta.pdf', 'form.pdf']);
  });

  testWidgets('two pages can have the same message when another screen opens', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf');
    BuildContext inside(Type page) => tester.element(
      find
          .descendant(
            of: find.byType(page, skipOffstage: false),
            matching: find.byType(Scaffold, skipOffstage: false),
          )
          .first,
    );
    for (final page in [HomePage, FileView]) {
      showMessage(inside(page), 'That file could not be read.');
    }
    await app.settle();
    expect(find.text('That file could not be read.', skipOffstage: false), findsNWidgets(2));
    Navigator.of(inside(HomePage)).push(MaterialPageRoute<void>(builder: (_) => const Scaffold())).ignore();
    await app.settle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('a file that is saved while it is closed leaves its new name on the home screen', (
    tester,
  ) async {
    final app = await AppTester.start(tester);
    for (final answer in ['Save a copy', 'Throw away']) {
      await app.open('form.pdf');
      await app.change();
      app.files.typedName = 'Signed form.pdf';
      await app.tapButton('Back');
      await app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text(answer)));
      await app.until(() => app.workspace.tabs.isEmpty);
      await app.settle();
      final news = find.textContaining('Saved as');
      expect(news, answer == 'Throw away' ? findsNothing : findsOneWidget);
      if (answer == 'Throw away') continue;
      expect(tester.widget<Text>(news).data, contains('Signed form.pdf'));
      expect(news.hitTestable(), findsOneWidget);
      await app.picture('home saved as');
      await tester.pump(const Duration(seconds: 5));
      await app.settle();
    }
  });

  testWidgets('a name from a question before is not told after work was thrown away', variant: onComputer, (
    tester,
  ) async {
    final app = await AppTester.start(tester, size: computer);
    Future<void> answer(String text) =>
        app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text(text)));
    for (final name in ['beta.pdf', 'form.pdf']) {
      await app.open(name);
      await app.change();
    }
    // The window is to be closed, and then not.
    app.workspace.mayClose(app.workspace.tabs).ignore();
    await app.settle();
    await answer('Save a copy');
    await answer('Cancel');
    final first = app.workspace.tabs.first;
    app.workspace.show(first);
    await app.settle();
    await app.change();
    app.workspace.close(first).ignore();
    await app.settle();
    await answer('Throw away');
    await app.until(() => app.workspace.tabs.length == 1);
    expect(find.textContaining('Saved as'), findsNothing);
  });

  testWidgets('it says so over the next file on a computer', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.open('form.pdf');
    await app.change();
    await app.tapButton('Close form.pdf');
    await app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Save a copy')));
    await app.until(() => app.workspace.tabs.length == 1);
    await app.settle();
    expect(find.textContaining('Saved as').hitTestable(), findsOneWidget);
  });

  testWidgets('each open file keeps its place, its tool and its lists', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    app.controller.reader!.pages.goToPage(7);
    await app.settle();
    await app.tapButton('Bookmarks');
    await app.open('form.pdf', tool: signTool);
    await app.tapText('guide.pdf');
    final guide = app.controllerOf('guide.pdf');
    expect((guide.sideList, guide.reader!.pages.page.value), (SideList.bookmarks, 7));
    await app.tapText('form.pdf');
    expect(app.controllerOf('form.pdf').tool, signTool);
    await app.tapText('Home');
    expect(app.workspace.active, isNull);
    // The one before it comes in sight when a file is closed.
    await app.tapText('form.pdf');
    await app.tapButton('Close form.pdf');
    expect(app.workspace.active!.file.file.name, 'guide.pdf');
    await app.tapButton('Close guide.pdf');
    expect(app.workspace.active, isNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('many open files scroll, and the one in sight is in view', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: const Size(800, 600));
    for (var i = 0; i < 6; i++) {
      await app.openFile(
        AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'A file with a name $i.pdf'),
      );
    }
    bool isInView(int i) {
      final tab = tester.getRect(find.text('A file with a name $i.pdf'));
      return tab.left >= 0 && tab.right <= 800;
    }

    expect((isInView(0), isInView(5)), (false, true));
    app.workspace.show(app.workspace.tabs.first);
    await app.settle();
    expect((isInView(0), isInView(5)), (true, false));
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  });

  testWidgets('dark pages are for all open files', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.open('form.pdf');
    await app.controller.file.reading.setDarkPages(true);
    await app.settle();
    Brightness brightness(Type type) => Theme.of(tester.element(find.byType(type))).brightness;
    expect((brightness(FileTabs), brightness(SideStrip)), (Brightness.dark, Brightness.dark));
    app.workspace.show(app.workspace.tabs.first);
    await app.settle();
    expect(brightness(SideStrip), Brightness.dark);
    app.workspace.show(null);
    await app.settle();
    expect(brightness(FileTabs), Brightness.light);
  });

  testWidgets('a file from the system takes the place of the open one, unless that has changes', (
    tester,
  ) async {
    final app = await AppTester.start(tester);
    final incoming = FakeIncoming();
    await tester.pumpWidget(const SizedBox());
    await tester.pumpWidget(PdfApp(workspace: app.workspace, incomingFiles: incoming));
    Future<void> receive(String fixture) async {
      incoming.add(AppTester.read('test/fixtures/$fixture'));
      await app.settle();
    }

    await receive('beta.pdf');
    // Something is open over the file.
    await app.tapButton('More');
    await receive('form.pdf');
    expect(app.names, ['form.pdf']);
    expect(find.text('View settings'), findsNothing);
    await app.change();
    await receive('beta.pdf');
    expect(find.text('Save your changes?'), findsOneWidget);
    await app.tapText('Cancel');
    expect(app.names, ['form.pdf']);
    // Another one while that question is open is asked about too.
    await receive('beta.pdf');
    await receive('broken.pdf');
    expect(find.text('Save your changes?'), findsOneWidget);
    await app.tapText('Throw away');
    // It could not be opened, so nothing is closed for it.
    expect(app.names, ['form.pdf']);
    expect(app.controller.file.isChanged, isTrue);
    await receive('beta.pdf');
    await app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Save a copy')));
    expect(app.files.done, ['save form turned.pdf']);
    expect(app.names, ['beta.pdf']);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a file from the system asks before a list of files to combine is gone', (tester) async {
    final app = await AppTester.start(tester);
    final incoming = FakeIncoming();
    await tester.pumpWidget(const SizedBox());
    await tester.pumpWidget(PdfApp(workspace: app.workspace, incomingFiles: incoming));
    await app.settle();
    app.files.chosen = [
      for (final name in ['form', 'beta']) AppTester.read('test/fixtures/$name.pdf'),
    ];
    await app.tapText('Join files');
    for (final (answer, names) in [
      ('Not now', isEmpty),
      ('Open', ['beta.pdf']),
    ]) {
      incoming.add(AppTester.read('test/fixtures/beta.pdf'));
      await app.settle();
      expect(find.text('Open beta.pdf?'), findsOneWidget);
      await app.tapText(answer);
      expect(app.names, names);
    }
    expect(find.text('Combine files'), findsNothing);
  });

  testWidgets('a narrow window on a computer keeps its files', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.open('form.pdf');
    tester.view.physicalSize = const Size(600, 800);
    await app.settle();
    expect(app.names, ['beta.pdf', 'form.pdf']);
    expect(find.byType(FileTabs), findsOneWidget);
  });

  testWidgets('closing the window asks about changes', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    Future<AppExitResponse> exit(String? answer) async {
      AppExitResponse? response;
      tester.binding.handleRequestAppExit().then((r) => response = r).ignore();
      await app.settle();
      if (answer != null) await app.tapText(answer);
      return response!;
    }

    await app.open('beta.pdf');
    expect(await exit(null), AppExitResponse.exit);
    await app.change();
    await app.open('form.pdf');
    expect(await exit('Cancel'), AppExitResponse.cancel);
    // The person sees which file the question is about.
    expect(app.workspace.active!.file.file.name, 'beta.pdf');
    expect(await exit('Throw away'), AppExitResponse.exit);
  });

  testWidgets('lets go of every document that is no longer in use', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    final documents = <PdfDocument>[];
    final closed = <PdfDocument>{};
    void watch() {
      final document = app.controllerOf('form.pdf').file.document;
      documents.add(document);
      document.events.listen(null, onDone: () => closed.add(document));
    }

    await app.open('form.pdf');
    watch();
    for (final list in SideList.values) {
      app.controller.showSideList(list);
      await app.settle(4);
    }
    await app.change();
    watch();
    app.controller.undo();
    await app.settle();
    watch();
    app.controller.redo();
    await app.settle();
    watch();
    expect(closed, documents.take(3).toSet());
    app.controller.open(shrinkTool).ignore();
    await app.settle();
    app.workspace.close(app.workspace.tabs.single).ignore();
    await app.settle();
    await app.tapText('Throw away');
    expect(app.names, isEmpty);
    expect(closed, documents.toSet());
    expect(find.byType(FileView, skipOffstage: false), findsNothing);
    expect(tester.takeException(), isNull);
  });

  group('the star of the open file', () {
    late Directory folder;
    const channel = MethodChannel('plugins.flutter.io/path_provider');
    setUp(() {
      folder = Directory.systemTemp.createTempSync('star_test');
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
        channel,
        (_) async => folder.path,
      );
    });
    tearDown(() {
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
        channel,
        null,
      );
      folder.deleteSync(recursive: true);
    });

    /// Files on disk take longer than the other parts of the app.
    Future<void> settle(AppTester app) => app.settle(40);

    testWidgets('goes on and off in the menu of a phone', (tester) async {
      final app = await AppTester.start(tester);
      await app.open('beta.pdf');
      await settle(app);
      RecentFile listed() => app.workspace.recentFiles.files.single;
      expect(listed().isStarred, isFalse);
      await app.tapButton('More');
      await app.tapButton('Add star');
      await settle(app);
      expect(listed().isStarred, isTrue);
      // The menu stays open and shows it.
      await app.tapButton('Remove star');
      await settle(app);
      expect(listed().isStarred, isFalse);
      await app.tapButton('Add star');
      await settle(app);
      await app.tapButton('Close');
      // It belongs to the file on disk, not to changes that nobody has saved.
      await app.change();
      expect(app.controller.isStarred, isTrue);
      expect(app.workspace.recentFiles.files, hasLength(1));
    });

    testWidgets('goes along when a new file is changed and saved, and not with a copy', (tester) async {
      final app = await AppTester.start(tester);
      final recent = app.workspace.recentFiles;
      List<(String, bool)> listed() => [for (final file in recent.files) (file.name, file.isStarred)];
      Future<void> save() async {
        app.controller.saveCopy().ignore();
        await app.until(() => !app.controller.file.isChanged);
        await settle(app);
      }

      await app.openFile(AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'scan.pdf'), isNew: true);
      await app.until(() => recent.files.isNotEmpty);
      app.controller.toggleStar().ignore();
      await app.until(() => app.controller.isStarred);
      await app.change();
      expect(app.controller.isStarred, isTrue);
      final first = recent.files.single;
      await save();
      expect(listed(), [('scan.pdf', true)]);
      expect(recent.files.single.content, isNot(first.content));
      expect(app.controller.isStarred, isTrue);
      expect(Directory('${folder.path}/recent').listSync(), hasLength(2), reason: 'the list and one copy');

      // From now on it is a file of the person's own.
      await app.change();
      await save();
      expect(listed(), [('scan turned.pdf', false), ('scan.pdf', true)]);
      expect(app.controller.isStarred, isFalse);
    });

    testWidgets('can be given to a new file that was changed, whether it is still in the list or not', (
      tester,
    ) async {
      final app = await AppTester.start(tester);
      final recent = app.workspace.recentFiles;
      await app.openFile(AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'scan.pdf'), isNew: true);
      await app.until(() => recent.files.isNotEmpty);
      await app.change();
      Future<void> toggle() async {
        final isStarred = app.controller.isStarred;
        app.controller.toggleStar().ignore();
        await app.until(() => app.controller.isStarred != isStarred);
      }

      await toggle();
      expect(recent.files.single.isStarred, isTrue);
      await toggle();
      expect(recent.files.single.isStarred, isFalse);
      recent.remove(recent.files.single).ignore();
      await app.until(() => recent.files.isEmpty);
      await toggle();
      expect(recent.files.single.isStarred, isTrue);
      await app.change();
      app.controller.saveCopy().ignore();
      await app.until(() => !app.controller.file.isChanged);
      await settle(app);
      expect((recent.files.single.isStarred, app.controller.isStarred), (true, true));
    });

    testWidgets('says so when too many files have one', (tester) async {
      File('${folder.path}/recent/index.json')
        ..createSync(recursive: true)
        ..writeAsStringSync(
          jsonEncode([
            for (var i = 0; i < 40; i++)
              RecentFile(id: '$i', name: '$i.pdf', size: i, openedAt: DateTime(2026), isStarred: true),
          ]),
        );
      final app = await AppTester.start(tester, size: tablet);
      await app.open('beta.pdf');
      await settle(app);
      await app.tapButton('More');
      await app.tapText('Add star');
      final message = find.text('40 files have a star, which is the most. Take one off first.');
      for (var i = 0; i < 40 && message.evaluate().isEmpty; i++) {
        await app.settle(1);
      }
      expect(message, findsOneWidget);
      expect(app.controller.isStarred, isFalse);
    });

    for (final isListed in [true, false]) {
      testWidgets('says why when another window has turned the list off, isListed: $isListed', (
        tester,
      ) async {
        final storage = MemoryStorage();
        final app = await AppTester.start(tester, storage: storage);
        await app.open('beta.pdf');
        await settle(app);
        final recent = app.workspace.recentFiles;
        if (!isListed) recent.remove(recent.files.single).ignore();
        await settle(app);
        final other = RecentFiles(memory: ReadingMemory(storage: storage));
        other.keepFiles(false).ignore();
        await settle(app);
        await app.tapButton('More');
        await app.tapButton('Add star');
        final reason = find.textContaining('A star needs the list of recent files.');
        for (var i = 0; i < 20 && reason.evaluate().isEmpty; i++) {
          await app.settle(1);
        }
        expect(reason, findsOneWidget);
        await tester.pump(const Duration(seconds: 5));
        await app.settle();
        // Now this window knows.
        await app.tapButton('More');
        expect(find.byTooltip('Add star'), findsNothing);
        expect(reason, findsOneWidget);
      });
    }
  });

  testWidgets('works from right to left', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(Brightness.light),
        builder: (_, child) => Directionality(textDirection: TextDirection.rtl, child: child!),
        home: WorkspacePage(workspace: app.workspace, incomingFiles: FakeIncoming()),
      ),
    );
    await app.settle();
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    app.controller.showSideList(SideList.contents);
    app.controller.toggleAllTools();
    await app.settle();
    double left(Type type) => tester.getRect(find.byType(type)).left;
    expect(left(SideStrip), 0);
    expect(left(PdfViewer), lessThan(left(FloatingQuickBar)));
    expect(tester.getRect(find.text('Contents')).right, lessThan(tester.getRect(find.text('Comment')).left));
    // Pages follow each other in the same direction as before.
    await app.controller.file.reading.setOnePage(true);
    tester.view.physicalSize = phone;
    await app.settle();
    expect(
      tester.getRect(find.byTooltip('Previous page')).left,
      lessThan(tester.getRect(find.byTooltip('Next page')).left),
    );
    expect(tester.takeException(), isNull);
  });
}

extension on AppTester {
  /// The hidden ones too.
  FileController controllerOf(String name) => tester
      .widgetList<FileScope>(find.byType(FileScope, skipOffstage: false))
      .map((scope) => scope.controller)
      .firstWhere((controller) => controller.file.file.name == name);
}

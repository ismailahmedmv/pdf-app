import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/app_info.dart';
import 'package:pdf_app/core/contact.dart';
import 'package:pdf_app/core/open_link.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/content_key.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/home/file_list.dart';
import 'package:pdf_app/home/file_previews.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/tools/tool_list.dart';
import 'package:pdf_app/words/name_text.dart';

import 'app_tester.dart';

/// Also gives pictures.
class _FilesWithPictures extends FakeFileService {
  List<PdfFile> pictures = const [];

  @override
  Future<List<PdfFile>> pickPictures() async => pictures;
}

/// Takes its time to read what the person chose.
class _SlowFiles extends FakeFileService {
  _SlowFiles(this.file);
  final Future<PdfFile?> file;

  @override
  Future<PdfFile?> pickPdf() => file;
}

extension on AppTester {
  /// Lets files on the device answer, one step at a time, and the screen follow.
  Future<void> rest([int rounds = 60]) async {
    for (var i = 0; i < rounds; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 4)));
      await tester.pump(const Duration(milliseconds: 30));
    }
  }

  Future<void> press(String text) => pressAt(find.text(text));
  Future<void> pressButton(String tooltip) => pressAt(find.byTooltip(tooltip));
  Future<void> pressAt(Finder finder) async {
    await tap(finder);
    await rest();
  }
}

void main() {
  late Directory dir;
  setUpAll(AppTester.prepare);
  setUp(() {
    dir = Directory.systemTemp.createTempSync('home');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => dir.path,
    );
  });
  tearDown(() => dir.deleteSync(recursive: true));

  /// Puts [files] in the list before the app starts, the newest first.
  Future<void> fill(
    WidgetTester tester,
    Map<String, Uint8List> files, {
    Set<String> starred = const {},
  }) async {
    final folder = Directory('${dir.path}/recent')..createSync();
    final list = <Object>[];
    for (final (i, MapEntry(key: name, value: bytes)) in files.entries.indexed) {
      File('${folder.path}/$i.pdf').writeAsBytesSync(bytes);
      list.add({
        'id': '$i',
        'name': name,
        'size': bytes.length,
        'openedAt': DateTime.now().subtract(Duration(days: i * 3)).millisecondsSinceEpoch,
        'starred': starred.contains(name),
        'content': await tester.runAsync(() => contentKey(bytes)),
      });
    }
    File('${folder.path}/index.json').writeAsStringSync(jsonEncode(list));
  }

  final letters = {
    for (final (name, fixture) in [
      ('Garden guide.pdf', 'engine/nested.pdf'),
      ('Pass request.pdf', 'form.pdf'),
      ('Electricity bill.pdf', 'beta.pdf'),
      ('Class photos.pdf', 'engine/pictures.pdf'),
      ('Locked letter.pdf', 'locked.pdf'),
      ('Agreement.pdf', 'engine/turned.pdf'),
    ])
      name: File('test/fixtures/$fixture').readAsBytesSync(),
  };

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.rest();
    return app;
  }

  Uint8List contents(String name) => Uint8List.fromList(name.codeUnits);

  /// Files that are only good for the list, the newest first.
  Future<AppTester> startWith(
    WidgetTester tester,
    List<String> names, {
    Set<String> starred = const {},
  }) async {
    await fill(tester, {for (final name in names) name: contents(name)}, starred: starred);
    return start(tester);
  }

  List<String> shown(WidgetTester tester) => [
    for (final tile in tester.widgetList<ListTile>(find.byType(ListTile)))
      if (tile.title case NameText(:final name) when name.endsWith('.pdf')) name,
  ];

  Future<void> choose(AppTester app, String file, String action) async {
    await app.pressButton('More for $file');
    await app.press(action);
  }

  group('phone', () {
    testWidgets('starts with one way to open a file', (tester) async {
      final app = await start(tester);
      expect(find.text('Read, fill in and sign your PDFs'), findsOneWidget);
      expect(find.text('Open a PDF'), findsOneWidget);
      expect(find.byType(FloatingActionButton), findsNothing);
      expect(find.text('Starred'), findsNothing);
      await app.picture('phone first time');
      app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
      await app.press('Open a PDF');
      expect(app.controller.file.file.name, 'beta.pdf');
      await app.pressButton('Back');
      expect(shown(tester), ['beta.pdf']);
      expect(find.text('Today, ${formatSize(app.files.chosen!.first.bytes.length)}'), findsOneWidget);
      expect(find.widgetWithText(FloatingActionButton, 'Open a PDF'), findsOneWidget);
    });

    testWidgets('shows recent files with a picture of the first page', (tester) async {
      await fill(tester, letters, starred: {'Garden guide.pdf', 'Electricity bill.pdf'});
      final app = await start(tester);
      await app.rest();
      expect(shown(tester), letters.keys);
      expect(find.byType(RawImage), findsNWidgets(5));
      expect(
        find.descendant(of: find.byType(FilePicture), matching: find.byIcon(Icons.description_outlined)),
        findsOneWidget,
        reason: 'the locked one',
      );
      await app.picture('phone main');
      await app.press('Starred');
      expect(shown(tester), ['Garden guide.pdf', 'Electricity bill.pdf']);
      await app.picture('phone starred');
      await app.press('Electricity bill.pdf');
      expect(app.controller.file.file.name, 'Electricity bill.pdf');
    });

    for (final (name, size, text) in [
      ('small phone', smallPhone, 2.0),
      ('turned phone', smallPhone.flipped, 1.0),
    ]) {
      testWidgets('on a $name, the button to open a file covers nothing', (tester) async {
        await fill(tester, letters);
        final app = await start(tester, size: size, text: text);
        expect(find.byType(FloatingActionButton), findsNothing);
        expect(find.text('Open a PDF').hitTestable(), findsOneWidget);
        for (final tool in ['Scan', 'Fill in and sign']) {
          expect(find.text(tool).hitTestable(), findsOneWidget);
        }
        await app.picture('$name home');
        expect(tester.takeException(), isNull);
      });
    }

    testWidgets('the menu of a file shares it, opens tools and says what is known', (tester) async {
      await fill(tester, letters);
      final app = await start(tester);
      final content = app.workspace.recentFiles.files.first.content!;
      readingMemory.changeNotes(content, (old) => old.withPage(2)).ignore();
      await app.pressButton('More for Garden guide.pdf');
      expect(find.textContaining(RegExp(r'^\d+ pages, .*, last read at page 2$')), findsOneWidget);
      await app.picture('phone menu');
      await app.press('Share');
      expect(app.files.done, ['share Garden guide.pdf']);
      expect(app.files.shareOrigin, isNotNull);
      await choose(app, 'Pass request.pdf', 'Arrange pages');
      expect(app.controller.tool, arrangeTool);
      expect(app.controller.file.file.name, 'Pass request.pdf');
    });

    testWidgets('the menu of a file opens Edit', (tester) async {
      await fill(tester, letters);
      final app = await start(tester);
      await choose(app, 'Pass request.pdf', app.words.toolEdit);
      await app.until(() => app.controller.tool == editTool);
      expect(app.controller.file.file.name, 'Pass request.pdf');
    });

    testWidgets('the way back goes home before it leaves the app', (tester) async {
      final app = await start(tester);
      final left = <String>[];
      tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
        if (call.method == 'SystemNavigator.pop') left.add(call.method);
        return null;
      });
      for (final tab in ['Files', 'Tools', 'Search']) {
        await app.press(tab);
        expect(find.widgetWithText(AppBar, tab), findsOneWidget);
        await tester.binding.handlePopRoute();
        await app.rest(8);
        expect(find.widgetWithText(AppBar, appName), findsOneWidget);
      }
      await app.pressButton('Settings and about');
      await tester.binding.handlePopRoute();
      await app.rest(8);
      expect(left, isEmpty);
      expect(find.widgetWithText(AppBar, appName), findsOneWidget);
      await tester.binding.handlePopRoute();
      expect(left, hasLength(1));
    });

    testWidgets('a tool asks for the file first, and opens on it', (tester) async {
      await fill(tester, letters);
      final app = await start(tester);
      await app.press('Make smaller');
      expect(find.text('Choose a file'), findsOneWidget);
      await app.picture('phone pick');
      // Turning back in the system's window leaves the choice open.
      await app.press('Browse this device');
      expect(find.text('Choose a file'), findsOneWidget);
      await app.press('Electricity bill.pdf');
      expect(app.controller.tool, shrinkTool);
      expect(app.controller.file.file.name, 'Electricity bill.pdf');
      await app.controller.dropTool();
      await app.rest();
      await app.pressButton('Back');

      await app.press('Tools');
      await app.picture('phone tools');
      await app.press('Password');
      expect(find.text('Add a password, or remove one from a locked file.'), findsOneWidget);
      app.files.chosen = [AppTester.read('test/fixtures/form.pdf')];
      await app.press('Browse this device');
      expect(app.controller.tool, protectTool);
      expect(app.controller.file.file.name, 'form.pdf');
    });

    testWidgets('a file from another app comes in front of a choice that is still open', (tester) async {
      await fill(tester, letters);
      final app = await start(tester);
      await app.press('Make smaller');
      const channel = MethodChannel('incoming_files');
      final waiting = ['test/fixtures/beta.pdf'];
      final messenger = tester.binding.defaultBinaryMessenger
        ..setMockMethodCallHandler(
          channel,
          (call) async => waiting.isEmpty ? null : {'name': 'beta.pdf', 'path': waiting.removeLast()},
        );
      addTearDown(() => messenger.setMockMethodCallHandler(channel, null));
      messenger
          .handlePlatformMessage(
            channel.name,
            channel.codec.encodeMethodCall(const MethodCall('available')),
            null,
          )
          .ignore();
      await app.rest();
      expect(find.text('Choose a file'), findsNothing);
      expect(app.controller.file.file.name, 'beta.pdf');
    });

    testWidgets('a file that comes when the page is already closing leaves the app open', (tester) async {
      await fill(tester, letters);
      final app = await start(tester);
      final file = Completer<PdfFile?>();
      fileService = _SlowFiles(file.future);
      await app.press('Make smaller');
      await tester.tap(find.text('Browse this device'));
      await tester.pump();
      await tester.tap(find.byTooltip('Close'));
      await tester.pump(const Duration(milliseconds: 50));
      file.complete(AppTester.read('test/fixtures/beta.pdf'));
      await app.rest();
      expect(find.text('Choose a file'), findsNothing);
      expect(find.text('Make smaller'), findsOneWidget);
    });

    testWidgets('a file that is gone is said to be, also when choosing one for a tool', (tester) async {
      await fill(tester, letters);
      final app = await start(tester);
      for (final id in [1, 2]) {
        File('${dir.path}/recent/$id.pdf').deleteSync();
      }
      await app.press('Pass request.pdf');
      expect(find.text('Pass request.pdf is no longer here.'), findsOneWidget);
      expect(shown(tester), hasLength(5));
      await app.press('Make smaller');
      await app.press('Electricity bill.pdf');
      expect(find.text('Electricity bill.pdf is no longer here.'), findsOneWidget);
      expect(find.text('Choose a file'), findsOneWidget);
      expect(app.workspace.tabs, isEmpty);
    });

    testWidgets('all files are in the order of their names, or the newest first', (tester) async {
      await fill(tester, letters);
      // High enough for all of them.
      final app = await start(tester, size: const Size(390, 1100));
      await app.press('Files');
      expect(shown(tester), [...letters.keys]..sort());
      await app.picture('phone files');
      await app.press('By name');
      expect(shown(tester), letters.keys);
    });

    testWidgets('finds files by the words in their names', (tester) async {
      final app = await startWith(tester, ['Lease signed.pdf', 'Lease.pdf', '1.pdf']);
      await app.press('Search');
      expect(shown(tester), isEmpty);
      await tester.enterText(find.byType(TextField), 'lease');
      await app.rest();
      expect(find.text('2 file names match'), findsOneWidget);
      expect(shown(tester), ['Lease signed.pdf', 'Lease.pdf']);
      await tester.enterText(find.byType(TextField), 'pdf SIGN');
      await app.rest();
      expect(find.text('1 file name matches'), findsOneWidget);
      await app.picture('phone find');
      await choose(app, 'Lease signed.pdf', 'Remove from this list');
      expect(find.text('No recent file has this in its name.'), findsOneWidget);
      await app.pressButton('Clear the search');
      expect(find.text('No recent file has this in its name.'), findsNothing);
      expect(app.workspace.recentFiles.files, hasLength(2));
    });

    testWidgets('stars files, also two quickly after each other, and shows only those', (tester) async {
      final app = await startWith(tester, ['c.pdf', 'b.pdf', 'a.pdf']);
      await app.press('Starred');
      expect(shown(tester), isEmpty);
      expect(find.textContaining('No file has a star.'), findsOneWidget);
      await app.press('Recent');
      await tester.tap(find.byTooltip('Star a.pdf'));
      await tester.tap(find.byTooltip('Star c.pdf'));
      await app.rest();
      expect(shown(tester), ['c.pdf', 'b.pdf', 'a.pdf']);
      await app.press('Starred');
      expect(shown(tester), ['c.pdf', 'a.pdf']);
      await app.pressButton('Take the star off a.pdf');
      expect(shown(tester), ['c.pdf']);
      await choose(app, 'c.pdf', 'Remove star');
      expect(shown(tester), isEmpty);
    });

    testWidgets('says when no more files can have a star', (tester) async {
      final starred = {for (var i = 0; i < 40; i++) '$i.pdf'};
      final app = await startWith(tester, [...starred, 'last.pdf'], starred: starred);
      await tester.scrollUntilVisible(
        find.byTooltip('Star last.pdf'),
        200,
        scrollable: find.byType(Scrollable).first,
      );
      // From behind the button to open a file.
      await tester.drag(find.byType(CustomScrollView), const Offset(0, -300));
      await app.rest(8);
      await app.pressButton('Star last.pdf');
      expect(find.textContaining('40 files have a star, which is the most.'), findsOneWidget);
    });

    testWidgets('says what goes with a starred or bookmarked file before removing it', (tester) async {
      final app = await startWith(tester, ['c.pdf', 'b.pdf', 'a.pdf']);
      readingMemory
          .changeNotes(
            app.workspace.recentFiles.files[1].content!,
            (old) => old.withBookmark(const Bookmark(1)).withBookmark(const Bookmark(2)),
          )
          .ignore();
      await choose(app, 'c.pdf', 'Remove from this list');
      expect(shown(tester), ['b.pdf', 'a.pdf']);
      await choose(app, 'b.pdf', 'Remove from this list');
      expect(
        find.text(
          'This removes the copy in this app, the page where you stopped and your 2 bookmarks. '
          'Your own file stays.',
        ),
        findsOneWidget,
      );
      await app.press('Cancel');
      await app.pressButton('Star a.pdf');
      await choose(app, 'a.pdf', 'Remove from this list');
      expect(find.textContaining('its star'), findsOneWidget);
      await app.press('Remove');
      expect(shown(tester), ['b.pdf']);
    });

    testWidgets('a PDF from pictures is a new file, with its pages to put in order', (tester) async {
      final app = await start(tester);
      final picture = File('test/arrange/sideways.jpg').readAsBytesSync();
      final files = _FilesWithPictures()
        ..pictures = [
          for (final name in ['beach.jpg', 'boat.jpg']) PdfFile(name: name, bytes: picture),
          PdfFile(name: 'broken.jpg', bytes: contents('broken')),
        ];
      fileService = files;
      await app.press('Files');
      await app.press('Make a PDF from pictures');
      await app.press('Same shape as the photo');
      await app.rest();
      expect(find.textContaining('cannot read: broken.jpg.'), findsOneWidget);
      await app.press('OK');
      expect(app.controller.tool, arrangeTool);
      final file = app.controller.file;
      expect(file.document.pages, hasLength(2));
      expect(file.file.name, startsWith('Pictures '));
      expect(file.isNew, isTrue);
      expect(file.copy.name, file.file.name);

      // Thrown away, it is not in the list either.
      await app.controller.dropTool();
      await app.rest();
      await app.pressButton('Back');
      expect(find.text('Save this file?'), findsOneWidget);
      await app.press('Throw away');
      expect(app.workspace.recentFiles.files, isEmpty);

      files.pictures = [PdfFile(name: 'beach.jpg', bytes: picture)];
      await app.press('Make a PDF from pictures');
      await app.press('Same shape as the photo');
      await app.rest();
      expect(app.controller.tool, isNull);
      expect(app.controller.file.file.name, 'beach.pdf');
      await app.pressAt(find.text('Save').first);
      expect(files.done, ['save beach.pdf']);
      expect(find.text('Your file is saved and open.'), findsOneWidget);
      await app.pressButton('Back');
      expect(app.workspace.recentFiles.files.single.name, 'beach.pdf');
    });
  });

  testWidgets('a new file that was changed and saved is only once in the list', (tester) async {
    final app = await start(tester);
    final made = AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'Combined.pdf');
    await app.openFile(made, isNew: true);
    await app.until(() => app.workspace.recentFiles.files.isNotEmpty);
    final changed = AppTester.read('test/fixtures/form.pdf').bytes;
    app.controller.keep(made.copyWith(bytes: changed), 'changed').ignore();
    await app.until(() => identical(app.controller.file.file.bytes, changed));
    await app.pressAt(find.text('Save').first);
    expect(app.files.done, ['save Combined.pdf']);
    await app.until(() => app.workspace.recentFiles.files.first.size == changed.length);
    expect(app.workspace.recentFiles.files.single.size, changed.length);

    // Another one with that name does not push it out.
    await app.openFile(AppTester.read('test/fixtures/engine/nested.pdf').copyWith(name: 'Combined.pdf'));
    await app.until(() => app.workspace.recentFiles.files.length > 1);
    expect([for (final file in app.workspace.recentFiles.files) file.name], ['Combined.pdf', 'Combined.pdf']);
  });

  group('settings', () {
    testWidgets('leads to the privacy policy, and to a place to ask', (tester) async {
      final launch = launchLink;
      addTearDown(() => launchLink = launch);
      final opened = <Uri>[];
      launchLink = (link) async {
        opened.add(link);
        return opened.length < 3;
      };
      final app = await start(tester);
      await app.pressButton('Settings and about');
      // This version has no address, see `contact_test.dart`.
      expect(find.textContaining('Opens a public page on GitHub, where you need an account'), findsOneWidget);
      await app.press('Privacy policy');
      await app.press('Contact us');
      expect(opened, [privacyPage, issuesPage]);
      expect(find.byType(SnackBar), findsNothing);
      await app.press('Contact us');
      expect(find.textContaining('No app could open this.'), findsOneWidget);
    });

    testWidgets('shows and deletes the saved signature', (tester) async {
      await tester.runAsync(() => signatureStore.save(const TypedSignature('Mariyam', InkColor.blue)));
      final app = await start(tester);
      await app.pressButton('Settings and about');
      expect(find.text('Version $appVersion'), findsOneWidget);
      expect(find.textContaining('this app does no tracking'), findsOneWidget);
      expect(find.textContaining('Google may count how often it is used'), findsOneWidget);
      await app.picture('phone settings');
      await app.press('What this app keeps');
      await app.press('Show');
      expect(find.bySemanticsLabel('Your signature'), findsWidgets);
      await app.picture('phone settings signature');
      await app.press('Close');
      await app.press('Show');
      await app.press('Delete from this device');
      expect(find.text('Your signature was deleted from this device.'), findsOneWidget);
      expect(find.textContaining('You can keep one when you sign'), findsOneWidget);
      expect(await tester.runAsync(signatureStore.load), isNull);
      await app.pressButton('Back');
      await app.press('Licences');
      expect(find.byType(LicensePage), findsOneWidget);
    });

    testWidgets('clears the whole list or keeps the starred files', (tester) async {
      final app = await startWith(tester, ['c.pdf', 'b.pdf', 'a.pdf']);
      final recent = app.workspace.recentFiles;
      await app.pressButton('Star b.pdf');
      await app.pressButton('Settings and about');
      await app.press('What this app keeps');
      const clear = 'Delete';
      await app.press(clear);
      expect(find.text('One file has a star. You can keep it, with its bookmarks.'), findsOneWidget);
      await app.picture('phone clear');
      await app.press('Cancel');
      expect(recent.files, hasLength(3));
      await app.press(clear);
      await app.press('Keep starred');
      expect(recent.files.single.name, 'b.pdf');
      await app.press(clear);
      await app.press('Delete all');
      expect(recent.files, isEmpty);
      expect(find.text('Deleted: Recent files'), findsOneWidget);
      await app.pressButton('Back');
      await app.pressButton('Back');
      expect(find.text('Read, fill in and sign your PDFs'), findsOneWidget);
    });

    testWidgets('keeps no list of recent files when the person does not want one', (tester) async {
      await fill(tester, letters, starred: {'Garden guide.pdf'});
      final app = await start(tester);
      final recent = app.workspace.recentFiles;
      const keep = 'Keep a list of recent files';
      await app.pressButton('Settings and about');
      await app.press('What this app keeps');
      await app.press(keep);
      expect(find.textContaining('takes out the file with a star too'), findsOneWidget);
      await app.picture('phone no list');
      await app.press('Cancel');
      expect((recent.files.length, readingMemory.current.value.keepsFiles), (6, true));
      await app.press(keep);
      await app.press('Empty the list');
      expect(recent.files, isEmpty);
      expect(
        find.textContaining('no copies, pages or bookmarks of your files, only unfinished work'),
        findsOneWidget,
      );
      expect(find.textContaining('do not touch for 30 days is deleted'), findsOneWidget);
      expect(find.text('Delete'), findsNothing);
      await app.picture('phone kept without a list');
      await app.pressButton('Back');
      await app.pressButton('Back');
      expect(find.text('The app keeps no list of recent files'), findsOneWidget);
      await app.picture('phone home without a list');

      // The file that is open now cannot have a star.
      await app.openFile(AppTester.read('test/fixtures/beta.pdf'));
      expect(recent.files, isEmpty);
      await app.pressButton('More');
      expect(find.byTooltip('Add star'), findsNothing);
      expect(find.textContaining('in the settings of the app, under “What this app keeps”.'), findsOneWidget);
      await app.picture('phone no star');
      await app.press('Bookmark this page');
      expect(find.textContaining('bookmarks last only until you close the file'), findsOneWidget);
      await app.press('Add');
      await app.pressButton('Back');

      // On again, without a question. The home screen leads there.
      await app.press('What this app keeps');
      await app.press(keep);
      await app.pressButton('Back');
      await app.pressButton('Back');
      expect(find.text('Read, fill in and sign your PDFs'), findsOneWidget);
      await app.openFile(AppTester.read('test/fixtures/beta.pdf'));
      await app.pressButton('More');
      await app.pressButton('Add star');
      expect(recent.files.single.isStarred, isTrue);
    });

    test('the version is that of the build', () {
      final version = RegExp(r'^version: ([\d.]+)', multiLine: true);
      expect(version.firstMatch(File('pubspec.yaml').readAsStringSync())![1], appVersion);
    });
  });

  testWidgets('a tablet shows files in two columns and tools as cards', (tester) async {
    await fill(tester, letters, starred: {'Garden guide.pdf'});
    const wide = Size(1024, 768);
    final app = await start(tester, size: wide);
    await app.rest();
    Offset place(String name) => tester.getTopLeft(find.text(name));
    expect(place('Garden guide.pdf').dy, place('Pass request.pdf').dy);
    await app.picture('tablet home');
    for (final tab in ['Files', 'Tools', 'Search']) {
      await app.press(tab);
      if (tab == 'Search') await tester.enterText(find.byType(TextField), 'a');
      await app.rest();
      await app.picture('tablet ${tab.toLowerCase()}');
    }
    await app.press('Tools');
    expect(find.byType(ToolList), findsNothing);
    await app.press('Crop pages');
    await app.picture('tablet pick');
    await app.press('Class photos.pdf');
    expect(app.controller.tool, cropTool);
  });

  group('computer', () {
    testWidgets('shows files in a table that can be searched', variant: onComputer, (tester) async {
      final semantics = tester.ensureSemantics();
      await fill(tester, letters, starred: {'Garden guide.pdf', 'Electricity bill.pdf'});
      final app = await start(tester, size: computer);
      await app.rest();
      expect(find.text('Opened'), findsOneWidget);
      expect(find.text('Scan paper'), findsNothing);
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      expect(find.textContaining('drag'), findsNothing);
      await app.picture('computer home');
      await tester.enterText(find.byType(TextField), 'bill');
      await app.rest();
      expect(find.text('Garden guide.pdf'), findsNothing);
      expect(find.text('Electricity bill.pdf'), findsOneWidget);
      await app.press('Starred');
      expect(find.text('Electricity bill.pdf'), findsOneWidget);
      await app.pressButton('Clear the search');
      expect(find.text('Garden guide.pdf'), findsOneWidget);
      expect(find.text('Class photos.pdf'), findsNothing);
      expect(find.text('Tools you may want'), findsNothing);
      await app.picture('computer starred');

      await app.pressButton('More for Garden guide.pdf');
      await app.picture('computer menu');
      await app.pressAt(find.text('Fill in and sign').hitTestable());
      expect(app.controller.tool, signTool);
      expect(app.workspace.tabs, hasLength(1));
      await app.press('Home');
      expect(app.workspace.active, isNull);
      expect(find.text('Garden guide.pdf').hitTestable(), findsWidgets);
      semantics.dispose();
    });

    testWidgets('has all tools and the settings beside the list', variant: onComputer, (tester) async {
      await fill(tester, letters);
      final app = await start(tester, size: computer);
      await app.press('All tools');
      expect(find.text('Choosing a tool here asks for a file first.'), findsOneWidget);
      await app.picture('computer all tools');
      await app.press('Password');
      await app.picture('computer pick');
      await app.pressButton('Close');
      await app.press('Settings and about');
      expect(find.text('Version $appVersion'), findsOneWidget);
      await app.picture('computer settings');
      // Only Android has the scanner of Google.
      expect(find.textContaining('Google'), findsNothing);
      await app.press('Recent');
      expect(find.text('Tools you may want'), findsOneWidget);
    });

    testWidgets('says so when a file cannot be opened while another one is in sight', variant: onComputer, (
      tester,
    ) async {
      final app = await start(tester, size: computer);
      await app.picture('computer first time');
      await app.open('beta.pdf');
      app.files.chosen = [AppTester.read('test/fixtures/broken.pdf')];
      await app.pressButton('Open a PDF');
      expect(find.textContaining('broken.pdf could not be opened').hitTestable(), findsOneWidget);
    });
  });

  for (final (String name, Size size, TestVariant<Object?> variant) in [
    ('small phone', smallPhone, const DefaultTestVariant()),
    ('tablet', tablet, const DefaultTestVariant()),
    ('computer', const Size(720, 620), onComputer),
  ]) {
    testWidgets('everything fits a $name with very large letters', variant: variant, (tester) async {
      final semantics = tester.ensureSemantics();
      await fill(
        tester,
        {for (final MapEntry(:key, :value) in letters.entries) 'A rather long name for the file $key': value},
        starred: {'A rather long name for the file Garden guide.pdf'},
      );
      final app = await start(tester, size: size, text: 2, isDark: true);
      final tabs = name == 'computer'
          ? ['Recent', 'All tools', 'Settings and about', 'Starred']
          : ['Files', 'Tools', 'Search', 'Home'];
      for (final tab in tabs) {
        await app.press(tab);
        if (tab == 'Search') await tester.enterText(find.byType(TextField), 'a');
        await app.rest(8);
        await app.picture('large $name ${tab.toLowerCase()}');
        expect(tester.takeException(), isNull, reason: tab);
        await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
        await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      }
      await app.pressAt(find.byTooltip('More for A rather long name for the file Garden guide.pdf').first);
      await app.picture('large $name menu');
      await tester.binding.handlePopRoute();
      await app.rest();
      await app.press(name == 'computer' ? 'All tools' : 'Tools');
      await app.press('Fill in and sign');
      await app.picture('large $name pick');
      expect(tester.takeException(), isNull);
      semantics.dispose();
    });
  }

  testWidgets('dates are short, with the year when it is another one', (tester) async {
    await start(tester);
    final context = tester.element(find.byType(Scaffold).last);
    String text(DateTime time) => openedText(context, time, now: DateTime(2026, 3, 1, 8));
    expect(text(DateTime(2026, 3, 1, 1)), 'Today');
    expect(text(DateTime(2026, 2, 28, 23)), 'Yesterday');
    expect(text(DateTime(2026, 2, 27)), 'Feb 27');
    expect(text(DateTime(2025, 12, 24)), 'Dec 24, 2025');
  });
}

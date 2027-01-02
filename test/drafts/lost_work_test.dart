import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:ui' show AppExitResponse;

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/free_memory.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/drafts/draft_keeper.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/scan/scan_review.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';
import '../files/fake_incoming.dart';
import 'draft_tester.dart';
import 'letter_tool.dart';

/// The person takes for ever to choose a place.
class _SlowFiles extends FakeFileService {
  @override
  Future<String?> saveCopy(PdfFile file) => Completer<String?>().future;
}

void main() {
  setUpAll(() async {
    await AppTester.prepare();
    draftTools['letter'] = letterTool;
  });

  testWidgets('a changed file is there again, as it was', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    expect(device.drafts, 0, reason: 'the person may go on at once');
    await device.wait();
    expect(device.drafts, 1);

    app = await device.stopAndStart();
    expect(app.workspace.tabs, isEmpty);
    expect(find.text('Unfinished work'), findsOneWidget);
    await device.goOn();
    expect(find.text('Unfinished work'), findsNothing);
    final file = app.controller.file;
    expect(device.turns, [1, 0, 0]);
    expect((file.isChanged, file.canUndo, file.copy.name), (true, true, 'form turned.pdf'));
    // The same file from another place is the open one.
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));
    expect(app.names, ['form.pdf']);
    // One step back leads to what was opened.
    app.controller.undo();
    await app.settle();
    expect(device.turns, [0, 0, 0]);
    expect((file.isChanged, file.canUndo, file.canRedo), (false, false, true));
    expect(file.file.bytes, device.fixture('form.pdf'));
    await device.rest();
    expect(device.drafts, 0, reason: 'there is nothing left to go on with');
    expect(tester.takeException(), isNull);
  });

  for (final (what, size, text, inDhivehi) in [
    ('phone', phone, 1.0, false),
    ('small phone in Dhivehi', smallPhone, 2.0, true),
  ]) {
    testWidgets('whoever could not save it is told where it is on a $what', (tester) async {
      await AppTester.loadFonts(tester);
      final device = DraftTester(tester);
      var app = await device.start(size: size, text: text, inDhivehi: inDhivehi);
      await app.open('form.pdf');
      await device.turnPage();
      await device.wait();
      final messenger = tester.binding.defaultBinaryMessenger;
      var lost = ['Lease.pdf'];
      messenger.setMockMethodCallHandler(savedNameChannel, (call) async {
        final names = lost;
        lost = [];
        return names;
      });
      addTearDown(() => messenger.setMockMethodCallHandler(savedNameChannel, null));
      app = await device.stopAndStart(size: size, text: text, inDhivehi: inDhivehi);
      final words = app.words;
      await app.until(() => find.text(words.notSaved).evaluate().isNotEmpty);
      await app.settle();
      final message = find.text(words.lostSaveWithWork(words.apart('Lease.pdf'), words.unfinishedWork));
      expect(message, findsOneWidget);
      await app.picture('not saved with work $what');
      await app.tap(find.text(words.ok));
      await app.settle();
      expect(find.text(words.unfinishedWork), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('what is typed is kept while the person goes on typing', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('beta.pdf', tool: letterTool);
    Letter letter() => app.controller.work! as Letter;
    await app.tap(find.byType(TextField));
    await tester.enterText(find.byType(TextField), 'D');
    await device.wait();
    await tester.enterText(find.byType(TextField), 'Dear neighbour');
    await device.wait(const Duration(seconds: 5));
    app = await device.stopAndStart();
    await device.goOn();
    expect((app.controller.tool, letter().text.text), (letterTool, 'Dear neighbour'));

    // A call comes in the middle of a word.
    await app.tap(find.byType(TextField));
    await tester.enterText(find.byType(TextField), 'Dear neighbour, we');
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    expect(letter().text.text, 'Dear neighbour, we');
    expect(app.controller.file.isChanged, isFalse, reason: 'nothing was put into the file');
    // Now it goes into the file.
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
    expect((app.controller.tool, app.controller.file.copy.name), (null, 'beta written.pdf'));
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    expect(
      [app.controller.tool, device.turns],
      [
        null,
        [1],
      ],
    );
  });

  testWidgets('somebody who never rests is not forgotten', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    await app.open('beta.pdf', tool: letterTool);
    final letter = app.controller.work! as Letter;
    for (var second = 0; second < 11; second++) {
      letter.text.text += 'x';
      letter.write('');
      await tester.pump(const Duration(seconds: 1));
    }
    await device.rest();
    await device.stopAndStart();
    await device.goOn();
    expect((device.app.controller.work! as Letter).text.text, startsWith('xxxxxxxxx'));
  });

  testWidgets('the app may be stopped during Done and while a place to save is chosen', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('beta.pdf', tool: letterTool);
    (app.controller.work! as Letter)
      ..text.text = 'Dear neighbour'
      ..write('')
      ..isSlow = Completer();
    await app.tapText('Done');
    expect(find.text('Making your changes…'), findsOneWidget);
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    expect((app.controller.work! as Letter).text.text, 'Dear neighbour');

    fileService = _SlowFiles();
    app.controller.saveCopy().ignore();
    await app.until(() => app.controller.tool == null);
    expect(
      [app.controller.tool, device.turns],
      [
        null,
        [1],
      ],
      reason: 'it is in the file by now',
    );
    // The window of the system is in front of the app.
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    expect(
      [app.controller.file.copy.name, device.turns],
      [
        'beta written.pdf',
        [1],
      ],
    );
  });

  testWidgets('the work is on disk before Done makes the changes', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('beta.pdf', tool: letterTool);
    int? drafts;
    (app.controller.work! as Letter)
      ..text.text = 'Dear neighbour'
      ..write('')
      ..isSlow = Completer()
      ..onFinish = () => drafts = device.drafts;
    await app.tapText('Done');
    await device.rest();
    expect(drafts, 1);
    app = await device.stopAndStart();
    await device.goOn();
    expect((app.controller.work! as Letter).text.text, 'Dear neighbour');
  });

  testWidgets('Done asks first when the work cannot be kept on disk', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    final question = find.text('Go on without a safety copy?');
    final message = find.widgetWithText(
      SnackBar,
      'The app could not keep your unfinished work. Save a copy soon.',
    );
    // Nothing can be put into a file.
    final file = File(device.folder.path)..writeAsStringSync('');
    await app.open('beta.pdf', tool: letterTool);

    Future<void> write() async {
      if (app.controller.tool == null) {
        app.controller.open(letterTool).ignore();
        await app.settle();
      }
      (app.controller.work! as Letter).text.text = 'Dear neighbour';
      await app.tapText('Done');
      await device.rest();
      await app.settle();
    }

    await write();
    expect(question, findsOneWidget);
    expect(find.textContaining('The app could not keep your unfinished work.'), findsOneWidget);
    await app.tapText('Go back');
    expect((app.controller.work! as Letter).text.text, 'Dear neighbour');
    expect(app.controller.file.isChanged, isFalse);
    await write();
    await app.tapText('Continue');
    await device.rest();
    await app.settle();
    expect((app.controller.tool, device.turns.first), (null, 1));
    // Not a second time, and nothing says it again.
    await write();
    expect((question.evaluate().length, message.evaluate().length), (0, 0));
    expect((app.controller.tool, device.turns.first), (null, 2));

    // Once it works again, the next time is news.
    file.deleteSync();
    await write();
    await device.wait();
    expect((question.evaluate().length, device.drafts), (0, 1));
    _limit(1);
    await write();
    expect(question, findsOneWidget);
    expect(find.textContaining('This file is too big'), findsOneWidget);
  });

  testWidgets('a failure that only the question at Done has named is news later', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    final usual = DraftKeeper.maxSize;
    await app.open('beta.pdf', tool: letterTool);
    _limit(1);
    (app.controller.work! as Letter).text.text = 'Dear neighbour';
    await app.tapText('Done');
    await device.rest();
    await app.settle();
    expect(find.byType(AlertDialog), findsOneWidget);
    await app.tapText('Go back');
    expect(find.byType(SnackBar), findsNothing);
    (app.controller.work! as Letter).write('!');
    await app.until(() => find.byType(SnackBar).evaluate().isNotEmpty);
    expect(find.textContaining('This file is too big'), findsOneWidget);
    _limit(usual);
  });

  testWidgets('says it again when keeping the work fails, works and fails', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    final usual = DraftKeeper.maxSize;
    final message = find.textContaining('This file is too big');
    await app.open('beta.pdf');
    for (final isKept in [false, true, false]) {
      _limit(isKept ? usual : 1);
      await device.turnPage();
      await device.wait();
      expect(message, isKept ? findsNothing : findsOneWidget);
      await tester.pump(const Duration(seconds: 5));
      await tester.pump(const Duration(seconds: 5));
      await app.settle();
      expect(message, findsNothing);
    }
    expect(device.drafts, 1);
  });

  testWidgets('Done asks about memory for work that has come back', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('beta.pdf', tool: letterTool);
    (app.controller.work! as Letter)
      ..text.text = 'Dear neighbour'
      ..write('');
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    final last = freeMemory;
    addTearDown(() => freeMemory = last);
    freeMemory = () => 1000;
    await app.tapText('Done');
    await device.rest();
    final question = find.text('This may need too much memory');
    expect(question, findsOneWidget);
    await app.tapText('Go back');
    expect((app.controller.work! as Letter).text.text, 'Dear neighbour');
    expect(device.drafts, 1);
  });

  testWidgets('a panel over the pages does not get in the way', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    app.controller.open(protectTool).ignore();
    await app.settle();
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    expect(
      [app.controller.tool, device.turns],
      [
        null,
        [1, 0, 0],
      ],
    );
  });

  testWidgets('several open files each have their own', variant: onComputer, (tester) async {
    final device = DraftTester(tester);
    var app = await device.start(size: computer);
    await app.open('form.pdf');
    await device.turnPage();
    await app.open('beta.pdf', tool: letterTool);
    (app.controller.work! as Letter)
      ..text.text = 'Dear neighbour'
      ..write('');
    await device.wait();
    // Nothing was done to this one.
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    await device.wait();
    expect(device.drafts, 2);
    app = await device.stopAndStart(size: computer);
    expect(find.text('Go on'), findsNWidgets(2));
    await device.goOn('form.pdf');
    expect(app.names, ['form.pdf']);
    await app.tapText('Home');
    expect(find.text('Go on'), findsOneWidget);
    await device.goOn('beta.pdf');
    expect(app.names, ['form.pdf', 'beta.pdf']);
    expect((app.controller.work! as Letter).text.text, 'Dear neighbour');
    // The app stops again before anything else is done.
    app = await device.stopAndStart(size: computer);
    expect(find.text('Go on'), findsNWidgets(2));
  });

  testWidgets('a new scan is kept at once, and with all its changes', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    final scanner = _Scanner();
    scanner.pages = 2;
    await app.tapText('Scan a paper');
    await device.rest();
    final name = app.names.single;
    app = await device.stopAndStart();
    expect(find.text(name), findsWidgets);
    await device.goOn();
    app.controller.open(scanReviewTool).ignore();
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    expect((app.controller.tool, app.names.single), (scanReviewTool, name));
    expect(find.text('2 pages scanned'), findsOneWidget);
    expect((app.controller.file.isNew, app.controller.file.canUndo), (true, false));

    await app.tapText('Add a page');
    await app.settle(20);
    expect(find.text('4 pages scanned'), findsOneWidget);
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    expect(find.text('4 pages scanned'), findsOneWidget);
    // Then it can be saved as if nothing had happened.
    await app.tapText('Save as PDF');
    await device.rest();
    expect(
      [app.files.done, device.drafts],
      [
        ['save $name'],
        0,
      ],
    );
  });

  testWidgets('pages that come from the scanner after the app was stopped are offered', (tester) async {
    final device = DraftTester(tester);
    final scanner = _Scanner();
    // Before the app asks for the first time, and after that.
    scanner.late = 2;
    var app = await device.start();
    await device.rest();
    expect(find.text('Go on'), findsOneWidget);
    expect(scanner.folder.listSync(), isEmpty);
    scanner.late = 1;
    scanner.call().ignore();
    // A busy computer takes long to make a PDF of them.
    await app.until(() => find.text('Go on').evaluate().length == 2);
    await device.rest();
    app = await device.stopAndStart();
    await app.tap(find.text('Go on').last);
    await device.rest();
    await app.settle();
    expect(find.text('2 pages scanned'), findsOneWidget);
    expect((app.controller.file.isNew, app.controller.tool), (true, scanReviewTool));
    // Nothing of it stays when it is thrown away.
    await app.tapButton('Close');
    await app.tapText('Throw away');
    await device.rest();
    // The home screen is still scrolled down to where the other work was.
    await app.tap(find.text('Throw away', skipOffstage: false));
    await app.tap(find.text('Throw away').last);
    await device.rest();
    expect((find.text('Unfinished work').evaluate().length, device.files.length), (0, 0));
  });

  testWidgets('says when late pages of the scanner cannot be kept', (tester) async {
    final device = DraftTester(tester);
    final scanner = _Scanner()
      ..late = 2
      ..picture = 'test/fixtures/form.pdf';
    await device.start();
    await device.rest();
    expect(find.text('The pages that you scanned last could not be kept. Scan them again.'), findsOneWidget);
    expect([find.text('Go on').evaluate(), scanner.folder.listSync()], [isEmpty, isEmpty]);
  });

  testWidgets('the page, the bookmarks and their pages are as they were', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    app.controller.file.reading.setBookmark(const Bookmark(1, 'Names')).ignore();
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    // The last page goes to the front.
    app.controller.work!.goOnWith((
      content: {
        'pages': [
          [0, 2, 0],
          [0, 0, 0],
          [0, 1, 0],
        ],
      },
      files: const [],
    )).ignore();
    await app.settle();
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
    await device.rest();
    app.controller.reader!.pages.goToPage(3);
    await app.settle();
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    final reading = app.controller.file.reading;
    expect((reading.page, reading.bookmarkOn(2)?.name, reading.bookmarks.length), (3, 'Names', 1));
    app.controller.undo();
    await app.settle();
    expect((reading.page, reading.bookmarkOn(1)?.name, reading.bookmarks.length), (2, 'Names', 1));
    // A new bookmark is remembered for the file on disk again.
    reading.setBookmark(const Bookmark(3)).ignore();
    await device.rest();
    expect(device.read('reading_notes.json'), contains('{"page":3}'));
  });

  testWidgets('what was saved before the app was stopped is not work any more', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    await device.wait();
    app.controller.saveCopy().ignore();
    await app.settle();
    await device.rest();
    expect(
      [app.files.done, device.drafts],
      [
        ['save form turned.pdf'],
        0,
      ],
    );
    // What comes after that is again.
    await device.turnPage();
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    final file = app.controller.file;
    expect((file.file.name, file.copy.name), ('form turned.pdf', 'form turned 2.pdf'));
    expect(device.turns.first, 2);
    app.controller.undo();
    await app.settle();
    expect((device.turns.first, file.isChanged), (1, false));
  });

  testWidgets('nothing is offered after the person has thrown it away', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    await device.wait();
    app.controller.closeFile().ignore();
    await app.settle();
    await app.tapText('Throw away');
    await device.rest();
    expect(device.files, isEmpty);
    app = await device.stopAndStart();
    expect(find.text('Unfinished work'), findsNothing);
  });

  testWidgets('a new file that is thrown away takes no other with the same name along', variant: onComputer, (
    tester,
  ) async {
    final device = DraftTester(tester);
    var app = await device.start(size: computer);
    final made = AppTester.read('test/fixtures/form.pdf').copyWith(name: 'beach.pdf');
    final other = AppTester.read('test/fixtures/beta.pdf').copyWith(name: 'beach.pdf');
    List<int> listed() => [for (final file in app.workspace.recentFiles.files) file.size];
    Future<void> throwAway() async {
      app.controller.closeFile().ignore();
      await app.settle();
      await app.tapText('Throw away');
      await device.rest();
    }

    await app.openFile(made, isNew: true);
    await device.turnPage();
    expect(listed(), [made.bytes.length]);
    await throwAway();
    expect(listed(), isEmpty);

    await app.openFile(made, isNew: true);
    await app.openFile(other);
    await device.rest();
    app.workspace.show(app.workspace.tabs.first);
    await app.settle();
    await throwAway();
    expect(listed(), [other.bytes.length]);
    await app.controller.closeFile();
    await device.rest();

    // The same after the app was stopped.
    for (final comesAnother in [false, true]) {
      await app.openFile(made, isNew: true);
      await device.turnPage();
      await device.wait();
      app = await device.stopAndStart(size: computer);
      expect(listed(), [made.bytes.length, other.bytes.length]);
      if (comesAnother) await app.openFile(other);
      app.workspace.show(null);
      await device.rest();
      await app.tapText('Throw away');
      await app.tap(find.text('Throw away').last);
      // The work goes from the disk first, and then the file from the list.
      await app.until(() => listed().length == 1);
      expect(
        [find.text('Unfinished work').evaluate(), listed()],
        [
          isEmpty,
          [other.bytes.length],
        ],
      );
    }
  });

  testWidgets('the star of another file with the same name and size is not its star', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    PdfFile bill(int month) => PdfFile(
      name: 'bill.pdf',
      bytes: Uint8List.fromList([...device.fixture('beta.pdf'), ...utf8.encode('% $month\n')]),
    );
    List<bool> stars() => [for (final file in app.workspace.recentFiles.files) file.isStarred];
    await app.openFile(bill(2));
    await device.turnPage();
    await device.wait();
    app = await device.stopAndStart();
    await app.openFile(bill(1));
    await device.rest();
    app.controller.toggleStar().ignore();
    await app.until(() => app.controller.isStarred);
    await app.controller.closeFile();
    await app.settle();
    expect(stars(), [true, false]);

    await device.goOn();
    expect(app.controller.isStarred, isFalse);
    app.controller.toggleStar().ignore();
    await app.until(() => app.controller.isStarred);
    expect(stars(), [true, true]);
    app.controller.toggleStar().ignore();
    await app.until(() => !app.controller.isStarred);
    expect(stars(), [true, false]);
  });

  testWidgets('leaving the app deletes what the person throws away', variant: onComputer, (tester) async {
    final device = DraftTester(tester);
    final app = await device.start(size: computer);
    await app.open('form.pdf');
    await device.turnPage();
    await device.wait();
    AppExitResponse? response;
    Future<void> leave(String answer) async {
      tester.binding.handleRequestAppExit().then((r) => response = r).ignore();
      await app.settle();
      await app.tapText(answer);
      await device.rest();
    }

    await leave('Cancel');
    expect((response, device.drafts), (AppExitResponse.cancel, 1));
    await leave('Throw away');
    expect([response, device.files], [AppExitResponse.exit, isEmpty]);
  });

  testWidgets('a file from another app does not wait for unfinished work', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    await device.wait();
    app = await device.stopAndStart();
    final incoming = FakeIncoming();
    await tester.pumpWidget(const SizedBox());
    await tester.pumpWidget(PdfApp(workspace: app.workspace, incomingFiles: incoming));
    incoming.add(AppTester.read('test/fixtures/beta.pdf'));
    await app.settle();
    expect(app.names, ['beta.pdf']);
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(find.text('Go on'), findsOneWidget);
  });

  testWidgets('work that the tool cannot read stays on the list', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('beta.pdf', tool: letterTool);
    (app.controller.work! as Letter)
      ..text.text = Letter.unreadable
      ..write('');
    await device.hide();
    app = await device.stopAndStart();
    await device.goOn();
    expect(find.textContaining('This work could not be read.'), findsOneWidget);
    expect([app.names, device.drafts], [isEmpty, 1]);
    expect(find.text('Go on'), findsOneWidget);
  });

  for (final (name, size, variant) in [('phone', phone, onAndroid), ('computer', computer, onComputer)]) {
    testWidgets('says once on a $name when a file is too big to keep', variant: variant, (tester) async {
      _limit(1000);
      final device = DraftTester(tester);
      final app = await device.start(size: size);
      await app.open('form.pdf');
      await device.wait();
      final message = find.textContaining('This file is too big');
      expect(message, findsNothing, reason: 'there is nothing to lose');
      await device.turnPage();
      await device.wait();
      expect(message, findsOneWidget);
      await tester.pump(const Duration(seconds: 5));
      await tester.pump(const Duration(seconds: 5));
      await app.settle();
      expect(message, findsNothing);
      await device.turnPage();
      await device.wait();
      expect((message.evaluate().length, device.drafts), (0, 0));
      // Another file has not been spoken of.
      await app.open('beta.pdf');
      await device.turnPage();
      await device.wait();
      expect(message, findsOneWidget);
    });
  }

  testWidgets('what was opened does not count for how big the work is', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    final changed = app.controller.file.file.bytes.length;
    _limit(changed);
    await device.wait();
    expect((find.textContaining('This file is too big').evaluate().length, device.drafts), (0, 1));
    app = await device.stopAndStart();
    await device.goOn();
    expect(device.turns, [1, 0, 0]);
    app.controller.undo();
    await app.settle();
    expect(app.controller.file.file.bytes, device.fixture('form.pdf'));

    // The files of the open tool do.
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    app.files.chosen = [AppTester.read('test/fixtures/engine/pictures.pdf')];
    _limit(device.fixture('form.pdf').length + app.files.chosen!.single.bytes.length - 1);
    await app.press('Add PDF files');
    await device.wait();
    expect((find.textContaining('This file is too big').evaluate().length, device.drafts), (1, 0));
  });

  test('says truthfully why work could not be kept', () async {
    String says(Object error) => DraftKeeper.reason(error)(englishWords);
    FileSystemException? full;
    try {
      // The system says that there is no room here.
      File('/dev/full').writeAsBytesSync([1], flush: true);
    } on FileSystemException catch (error) {
      full = error;
    }
    expect(says(full!), englishWords.noRoomToKeep);
    expect(says(const FileSystemException('In use')), englishWords.workNotKept);
    expect(says(const PathAccessException('draft', OSError('Not allowed', 13))), englishWords.workNotKept);
    expect(says(const PdfEditException(PdfEditReason.noMemory)), englishWords.workNotLocked);
  }, testOn: 'linux');
}

void _limit(int size) {
  final usual = DraftKeeper.maxSize;
  addTearDown(() => DraftKeeper.maxSize = usual);
  DraftKeeper.maxSize = size;
}

/// The scanner of the system.
class _Scanner {
  _Scanner() {
    addTearDown(() => folder.deleteSync(recursive: true));
    _messenger.setMockMethodCallHandler(_channel, (call) async {
      final count = call.method == 'late' ? late : pages;
      late = 0;
      return [
        for (var i = 0; i < count; i++) File(picture).copySync('${folder.path}/${call.method} $i.jpg').path,
      ];
    });
    addTearDown(() => _messenger.setMockMethodCallHandler(_channel, null));
  }

  static const _channel = MethodChannel('paper_scanner');
  final _messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;
  final folder = Directory.systemTemp.createTempSync('scan');

  /// How many pages the next scan has, and how many are left from a scan that nobody waits for.
  int pages = 0, late = 0;
  String picture = 'test/arrange/sideways.jpg';

  /// Says that there are late pages.
  Future<void> call() => _messenger.handlePlatformMessage(
    _channel.name,
    _channel.codec.encodeMethodCall(const MethodCall('late')),
    (_) {},
  );
}

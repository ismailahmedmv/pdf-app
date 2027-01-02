/// Leaves everything that the app keeps in a folder, for the update test of the next version. Started by
/// `tool/update_test.py` with the code of the version that people have now.
///
///   flutter test test/update/leave.dart --dart-define=left=/an/empty/folder
///
/// It and `update_tester.dart` have to work with 0.1.0 too, which has none of its own and gets these.
library;

import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/app_info.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/drafts/draft_keeper.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/details_store.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/tools/page_choice.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/file_controller.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';
import '../comment/comment_tester.dart';
import '../drafts/draft_tester.dart';
import '../sign/drawing_test.dart' show pngOf;
import 'update_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  leaveAll(LeftBehind(Directory(const String.fromEnvironment('left'))..createSync(recursive: true)));
}

/// The tests that leave everything in [left].
void leaveAll(LeftBehind left) {
  testWidgets('leaves unfinished work, files, settings and a signature', (tester) => _leave(tester, left));

  // Not in 0.1.0, which forgets them.
  testWidgets('leaves files open on a computer', variant: onComputer, (tester) async {
    final device = UpdateTester(tester);
    final app = await device.startWith(null, size: computer);
    await app.tapText('English');
    for (final name in ['one.pdf', 'two.pdf']) {
      await app.openFile(_file(name == 'one.pdf' ? 'form.pdf' : 'beta.pdf', name));
      await app.until(() => app.workspace.recentFiles.files.any((file) => file.name == name));
    }
    await device.wait();
    DraftTester.copy(device.device, left.computer..createSync());
  });
}

const _signature = DrawnSignature(
  size: Size(200, 50),
  ink: InkColor.blue,
  strokes: [
    [Offset(5, 5), Offset(100, 40.25), Offset(195, 10)],
  ],
);

/// Uses the app as a person does over some days, until the system stops it in the middle of many things.
Future<void> _leave(WidgetTester tester, LeftBehind left) async {
  final device = UpdateTester(tester);
  var app = await device.startWith(null);
  final notes = <String, Object?>{'version': appVersion};
  final works = <String, Object?>{};

  /// Opens [file] with [tool].
  Future<void> open(PdfFile file, [DocumentTool? tool, QuickTool? start]) async {
    await app.openFile(file);
    await app.until(
      () => find.byType(FileScope).evaluate().isNotEmpty && app.controller.file.file.name == file.name,
    );
    if (tool == null) return;
    app.controller.open(tool, start: start).ignore();
    await app.until(() => app.controller.tool == tool);
  }

  /// Notes what is there, and goes away from it.
  Future<void> leave(String kind) async {
    final work = app.controller.work;
    works[kind] = {
      'name': app.controller.file.file.name,
      if (work != null && work.hasChanges) 'work': describeWork(work),
    };
    await device.wait(const Duration(seconds: 3));
  }

  await app.tapText('English');

  await _scan(app);
  await leave('scan');

  await open(_file('engine/commented.pdf', 'comments.pdf'), commentTool, QuickTool.draw);
  await app.until(() => app.session.comments.isNotEmpty);
  PdfComment comment(String text) => app.session.comments.firstWhere((comment) => comment.text == text);
  app.session
    ..addStroke(0, const [Offset(150, 150), Offset(250, 150)])
    ..kind = CommentKind.highlight
    ..addMark(1, const [Rect.fromLTWH(30, 60, 100, 20)])
    ..kind = CommentKind.note
    ..startWriting(comment('Plain'))
    ..write('Words of my own')
    ..finishWriting()
    ..delete(comment('Look\nhere'))
    ..startNote(0, const Rect.fromLTWH(100, 100, 24, 24));
  await app.settle();
  await tester.enterText(find.byType(TextField), 'Half a thought');
  await leave('comments');

  await tester.runAsync(() => signatureStore.save(_signature));
  await tester.runAsync(() => detailsStore.add('Mariyam Ali'));
  await open(_file('form.pdf', 'answers.pdf'), signTool, QuickTool.fill);
  SignSession session() => app.controller.work! as SignSession;
  await app.until(() => session().editableFields.isNotEmpty);
  final fields = session().editableFields;
  final picture = (await tester.runAsync(() async => PictureSignature.decode(await pngOf(400, 100))))!;
  session()
    ..setText(fields.firstWhere((field) => field.kind == PdfFieldKind.text), 'Aishath')
    ..toggle(fields.firstWhere((field) => field.kind == PdfFieldKind.checkBox))
    ..chooseTool(SignTool.tick)
    ..placeAt(0, const Offset(300, 250))
    ..chooseTool(SignTool.date)
    ..placeAt(0, const Offset(300, 300), today: '26/12/2026')
    ..chooseSignature(_signature)
    ..placeAt(0, const Offset(300, 400))
    ..chooseSignature(const TypedSignature('Mariyam', InkColor.red))
    ..placeAt(0, const Offset(300, 500))
    ..chooseSignature(picture)
    ..placeAt(0, const Offset(300, 600))
    ..chooseTool(SignTool.text)
    ..placeAt(0, const Offset(300, 700))
    ..editText('ދިވެހި ބަސް');
  await leave('answers');

  await open(_file('form.pdf', 'arranged.pdf'), arrangeTool);
  await app.tap(tile(1));
  await app.press('Turn right');
  await app.press('Select none');
  app.files.chosen = [_file('beta.pdf', 'beta.pdf')];
  await app.press('Add PDF files');
  app.files.chosen = [_file('../arrange/sideways.jpg', 'sideways.jpg')];
  await app.press('Select none');
  await app.press('Add pictures');
  // Not in 0.1.0.
  if (find.text('Same shape as the photo').evaluate().isNotEmpty) await app.press('Same shape as the photo');
  await app.press('Select none');
  await app.tap(tile(1, 'arranged'));
  await app.press('Move later');
  await leave('arranged');

  // Cropping a file whose pages have been moved already.
  await open(_file('../reader/guide.pdf', 'cropped.pdf'));
  app.controller.file.reading.setBookmark(const Bookmark(1, 'Start')).ignore();
  await _movePages(app, const [3, 1, 2]);
  app.controller.open(cropTool).ignore();
  await app.until(() => app.controller.tool == cropTool);
  (app.controller.work! as CropWork)
    ..choose(PageScope.some, const {2, 3}, page: 2)
    ..setPart(2, const Rect.fromLTRB(0.1, 0.2, 0.9, 0.8), step: 1);
  await leave('cropped');

  final secret = _file('form.pdf', 'secret.pdf');
  final locked = secret.copyWith(
    bytes: await tester.runAsync(() => pdfEditor.setPassword(secret, password, onlyForThisApp: true)),
    password: password,
  );
  await open(locked);
  await device.turnPage();
  app.controller.open(commentTool).ignore();
  await app.until(() => app.controller.tool == commentTool);
  app.session
    ..kind = CommentKind.highlight
    ..addMark(1, const [Rect.fromLTWH(30, 60, 100, 20)]);
  await leave('secret');

  // The person has taken the password off, but not saved that yet.
  final opened = locked.copyWith(name: 'opened.pdf');
  await open(opened);
  final pages = await tester.runAsync(
    () => pdfEditor.arrange(
      sources: [opened],
      pages: const [PagePick(source: 0, page: 1), PagePick(source: 0, page: 2)],
      keepDocument: false,
    ),
  );
  app.controller.keep(PdfFile(name: opened.name, bytes: pages!), 'arranged').ignore();
  await app.until(() => app.controller.file.isChanged);
  await leave('opened');

  // Not in 0.1.0.
  if (draftTools['edit'] case final tool?) {
    await open(_file('edit/browser.pdf', 'edited.pdf'), tool);
    // Before the page is read, a tap does nothing.
    for (var i = 0; i < 50 && find.byType(TextField).evaluate().isEmpty; i++) {
      await app.tapPage(const Offset(50, 25));
    }
    await tester.enterText(find.byType(TextField), 'Boat times today');
    await app.settle();
    await app.tapButton('Finish typing');
    await leave('edited');
  }

  // Files that were only read.
  await open(_file('engine/limited.pdf', 'limited.pdf'));
  await open(_file('beta.pdf', 'starred.pdf'));
  app.controller.toggleStar().ignore();
  await open(_file('../read_aloud/languages.pdf', 'read.pdf'));
  final reading = app.controller.file.reading;
  reading.setBookmark(const Bookmark(2, 'Drawing')).ignore();
  reading.setBookmark(const Bookmark(4)).ignore();
  app.controller.reader!.pages.goToPage(3);
  await device.wait();
  reading.setDarkPages(true).ignore();
  reading.setOnePage(true).ignore();
  readingMemory.changeSettings((old) => old.copyWith(language: AppLanguage.dhivehi)).ignore();
  await device.wait();
  app = await device.stopAndStartAgain();

  // This is what the next version has to find, so nothing of it may be missing here already.
  await app.until(() => app.workspace.drafts.unfinished.length == works.length);
  final there = await device.describe();
  expect(
    '${there['settings']}',
    startsWith('{darkPages: true, onePage: true, language: dhivehi, keepsFiles: true'),
  );
  expect(there['signature'], startsWith('Size(200.0, 50.0) blue'));
  expect(there['details'], ['Mariyam Ali']);
  expect(there['unfinished'], hasLength(works.length));
  final recent = there['recent']! as List<Object?>;
  expect(recent.first, containsAllInOrder(['read.pdf', 'page 3', 'bookmark 2 Drawing', 'bookmark 4 ']));
  expect(recent[1], containsAllInOrder(['starred.pdf', 'star']));
  expect(recent[2], containsAllInOrder(['limited.pdf', 'limited']));
  DraftTester.copy(device.device, left.phone..createSync());

  // Somebody else wants no list of files.
  app = await device.startWith(null);
  await app.tapText('English');
  final kept = app.workspace.recentFiles.keepFiles(false);
  await device.waitFor(kept);
  await open(_file('form.pdf', 'private.pdf'));
  await device.turnPage();
  await device.wait();
  app = await device.stopAndStartAgain();
  await app.until(() => app.workspace.drafts.unfinished.isNotEmpty);
  final private = await device.describe();
  expect(
    [private['recent'], private['unfinished']],
    [
      isEmpty,
      ['private.pdf'],
    ],
  );
  DraftTester.copy(device.device, left.private..createSync());

  left.write({...notes, 'phone': there, 'private': private, 'works': works});
}

PdfFile _file(String path, String name) => AppTester.read('test/fixtures/$path').copyWith(name: name);

/// Two pages that have just come from the scanner, the second one turned.
Future<void> _scan(AppTester app) async {
  final folder = Directory.systemTemp.createTempSync('scan');
  addTearDown(() => folder.deleteSync(recursive: true));
  const channel = MethodChannel('paper_scanner');
  TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
    channel,
    (call) async => call.method != 'scan'
        ? null
        : [
            for (final page in [1, 2])
              File('test/arrange/sideways.jpg').copySync('${folder.path}/$page.jpg').path,
          ],
  );
  await app.tapText('Scan a paper');
  await app.until(() => find.text('2 pages scanned').evaluate().isNotEmpty);
  final file = app.controller.file;
  await app.tap(find.bySemanticsLabel('Page 2'));
  await app.tapText('Turn');
  await app.until(() => file.document.pages.last.rotation.index == 1);
}

/// Puts the pages of the open file into this [order], counted from 1.
Future<void> _movePages(AppTester app, List<int> order) async {
  app.controller.open(arrangeTool).ignore();
  await app.until(() => app.controller.tool == arrangeTool);
  app.controller.work!.goOnWith((
    content: {
      'pages': [
        for (final page in order) [0, page - 1, 0],
      ],
    },
    files: const [],
  )).ignore();
  await app.until(() => app.controller.work!.hasChanges);
  app.controller.finishTool().ignore();
  await app.until(() => app.controller.tool == null);
}

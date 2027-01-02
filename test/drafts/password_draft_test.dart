import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/drafts/draft_keeper.dart';
import 'package:pdf_app/drafts/draft_seal.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/pdf_rewriter.dart';
import 'package:pdf_app/engine/pdfium/protection.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';
import '../comment/comment_tester.dart';
import '../sign/drawing_test.dart' show pngOf;
import 'draft_tester.dart';
import 'letter_tool.dart';

const _password = 'Correct-Horse-7';

void main() {
  setUpAll(AppTester.prepare);

  Future<PdfFile> locked(WidgetTester tester, String fixture, {String password = _password}) async {
    final file = AppTester.read('test/fixtures/$fixture');
    final bytes = await tester.runAsync(() => pdfEditor.setPassword(file, password, onlyForThisApp: true));
    return file.copyWith(bytes: bytes, password: password);
  }

  /// Every PDF that is kept needs the password, and nothing says what it is. None of the [words] of the file, or of the
  /// person, is there. So many files of an open tool are [sealed].
  Future<void> expectSafe(
    DraftTester device, {
    required int pdfs,
    int sealed = 0,
    Iterable<String> words = const [],
  }) async {
    var count = 0;
    expect(device.files.where((file) => file.path.endsWith('.locked')), hasLength(sealed));
    for (final file in device.files) {
      final bytes = file.readAsBytesSync();
      final text = latin1.decode(bytes);
      for (final word in [_password, ...words]) {
        expect(text, isNot(contains(word)), reason: file.path);
      }
      if (!file.path.endsWith('.pdf')) continue;
      count++;
      final pdf = PdfFile(name: 'x', bytes: bytes);
      await device.tester.runAsync(
        () => expectLater(pdfEditor.inspect(pdf), throwsA(isA<PdfEditException>()), reason: file.path),
      );
    }
    expect(count, pdfs);
  }

  Future<void> type(AppTester app, String password) async {
    await app.tester.enterText(find.byType(TextField), password);
    await app.tapText('Open');
    // The file is there, or the question is there again.
    await app.until(() => app.names.isNotEmpty || find.byType(TextField).evaluate().isNotEmpty);
  }

  testWidgets('a file with a password stays locked, and going on asks for it', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    await device.turnPage();
    await device.wait();
    await expectSafe(device, pdfs: 2);
    app = await device.stopAndStart();
    await device.goOn();
    // Turning back loses nothing.
    await app.tapText('Cancel');
    await device.rest();
    expect([app.names, device.drafts], [isEmpty, 1]);
    await device.goOn();
    await type(app, 'wrong');
    await type(app, _password);
    await device.rest();
    final file = app.controller.file;
    expect(device.turns, [1, 0, 0]);
    expect((file.file.password, file.facts!.isEncrypted, file.isChanged), (_password, true, true));
    app.controller.undo();
    await app.until(() => !file.isChanged);
    expect((device.turns.first, file.isChanged, file.file.password), (0, false, _password));
    await app.settle();
  });

  testWidgets('a file that has lost its password is locked while it is kept', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    Future<void> leaveOutPages(List<int> kept) async {
      final open = app.controller.file.file;
      final bytes = await tester.runAsync(
        () => pdfEditor.arrange(
          sources: [open],
          pages: [for (final page in kept) PagePick(source: 0, page: page)],
          keepDocument: false,
        ),
      );
      app.controller.keep(PdfFile(name: open.name, bytes: bytes!), 'arranged').ignore();
      await app.settle();
      await device.wait();
    }

    await leaveOutPages([1, 2]);
    expect(app.controller.file.file.password, isNull);
    await expectSafe(device, pdfs: 2);
    // The version before is one that nobody should find either.
    await leaveOutPages([0]);
    await expectSafe(device, pdfs: 2);
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await device.rest();
    final file = app.controller.file;
    expect((file.file.password, file.facts!.isEncrypted, device.turns.length), (null, false, 1));
    await device.wait();
    await expectSafe(device, pdfs: 2);
    app.controller.undo();
    await app.settle();
    expect((file.file.password, device.turns.length, file.isChanged), (_password, 3, false));
    app.controller.redo();
    await app.settle();
    await device.wait();
    await expectSafe(device, pdfs: 2);
    // A copy without a password is what the person wants to have on disk.
    app.controller.saveCopy().ignore();
    await app.settle();
    await device.turnPage();
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    expect((app.controller.file.file.password, app.controller.file.file.name), (null, 'form arranged.pdf'));
  });

  // Other apps may have locked the file in such a way.
  for (final (kind, password) in [('Dhivehi letters', 'ދިވެހި ބަސް'), ('130 letters', 'a' * 130)]) {
    testWidgets('a file that has lost a password of $kind is locked too', (tester) async {
      final device = DraftTester(tester);
      var app = await device.start();
      await app.openFile(await locked(tester, 'form.pdf', password: password));
      final open = app.controller.file.file;
      final bytes = await tester.runAsync(
        () => pdfEditor.arrange(
          sources: [open],
          pages: const [PagePick(source: 0, page: 1)],
          keepDocument: false,
        ),
      );
      app.controller.keep(PdfFile(name: open.name, bytes: bytes!), 'arranged').ignore();
      await app.settle();
      await device.wait();
      expect(find.text(englishWords.noRoomToKeep), findsNothing);
      await expectSafe(device, pdfs: 2);
      app = await device.stopAndStart();
      await device.goOn();
      await type(app, password);
      await device.rest();
      final file = app.controller.file;
      expect((file.file.password, file.facts!.isEncrypted, device.turns.length), (null, false, 1));
      app.controller.undo();
      await app.until(() => file.file.password == password);
      expect((file.file.password, device.turns.length), (password, 3));
      // The viewer still reads the other pages.
      await device.rest();
    });
  }

  testWidgets('work on a file with limits says why it needs the owner password again', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    Future<void> typeAsOwner() async {
      await app.tapText('I have the password');
      await tester.enterText(find.byType(TextField), 'owner');
      await app.tapText('Continue');
      await app.settle();
    }

    await app.open('engine/restricted.pdf', tool: cropTool);
    await typeAsOwner();
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await device.wait();
    app = await device.stopAndStart();
    await device.goOn();
    expect(find.textContaining('Your unfinished work needs the owner password again'), findsOneWidget);
    expect(find.textContaining('does not allow this change'), findsNothing);
    await app.picture('owner again');
    // Turning back loses nothing.
    await app.tapText('Go back');
    await device.rest();
    expect([app.names, device.drafts], [isEmpty, 1]);
    await device.goOn();
    await typeAsOwner();
    await device.rest();
    expect((app.controller.tool, app.controller.work!.hasChanges), (cropTool, true));
  });

  testWidgets('pages of a limited file that were added need its owner again', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start(size: tablet);
    await app.open('form.pdf', tool: arrangeTool);
    app.files.chosen = [AppTester.read('test/fixtures/limits/no_comments.pdf')];
    await app.press('Add PDF files');
    await app.typeAsOwner();
    await app.press('OK');
    await device.wait();
    app = await device.stopAndStart(size: tablet);
    await device.goOn();
    Future<void> typeAsOwner() async {
      expect(find.textContaining('The owner of no_comments.pdf'), findsOneWidget);
      expect(find.textContaining('Your unfinished work needs the owner password again'), findsOneWidget);
      await app.tapText('I have the password');
      await tester.enterText(find.byType(TextField), 'owner');
      await app.tapText('Continue');
    }

    await app.picture('owner again for added pages');
    // Turning back loses nothing yet.
    await app.tapText('Go back');
    expect(find.textContaining('Go on without'), findsOneWidget);
    await app.tapText('Type the password');
    await typeAsOwner();
    await device.rest();
    expect(tile(5, 'no_comments'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('work on a locked file waits while the app cannot check its limits', (tester) async {
    final editor = WatchedEditor.install();
    final device = DraftTester(tester);
    var app = await device.start(size: tablet);
    await app.open('limits/no_printing.pdf', tool: arrangeTool);
    await app.tap(tile(1));
    await app.press('Turn right');
    await device.wait();
    app = await device.stopAndStart(size: tablet);
    editor.canInspect = false;
    await device.goOn();
    expect(find.textContaining('could not check the limits of this file'), findsOneWidget);
    expect([app.names, device.drafts], [isEmpty, 1]);
    editor.canInspect = true;
    await device.goOn();
    expect((app.controller.tool, app.controller.work!.hasChanges), (arrangeTool, true));
  });

  testWidgets('lines of a locked file are kept without its words', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'edit/browser.pdf'));
    app.controller.open(editTool).ignore();
    EditSession session() => app.controller.work! as EditSession;
    Future<void> readPage() async {
      await app.until(() => app.controller.tool == editTool);
      await app.until(() => session().itemsOn(0) != null);
    }

    await readPage();
    final old = [for (final line in session().itemsOn(0)!.lines) line.text];
    final words = old.take(3).join(' ').split(RegExp('[^A-Za-z]+')).where((word) => word.length > 3).toSet();
    expect(words, containsAll(['Ferry', 'boat', 'harbour']));
    void change(int index, String text) {
      session()
        ..edit(0, session().itemsOn(0)!.lines[index])
        ..type(text, 0)
        ..finishEditing();
    }

    final partly = '${old[1].substring(0, 9)}7 ${old[1].substring(9)}, tomorrow';
    change(0, 'Something else');
    change(1, partly);
    session()
      ..edit(0, session().itemsOn(0)!.lines[2])
      ..delete();
    await device.wait();
    await expectSafe(device, pdfs: 1, words: {...words, 'Something', 'tomorrow'});
    // What the person typed comes back, and what a line has kept of its words does too.
    expect(jsonEncode(session().draft!.content), allOf(contains('Something else'), contains(', tomorrow')));

    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await readPage();
    await app.until(() => session().hasChanges);
    final lines = {for (final line in session().changedLines(0)) line.line.text: line};
    expect((lines[old[0]]!.text, lines[old[1]]!.text), ('Something else', partly));
    expect(lines[old[2]]!.isRemoved, isTrue);
    await device.wait();
    await expectSafe(device, pdfs: 1, words: {...words, 'Something', 'tomorrow'});
  });

  testWidgets('comments of a locked file are kept without its words', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'engine/commented.pdf'));
    app.controller.open(commentTool).ignore();
    await app.until(() => app.controller.tool == commentTool && app.session.comments.isNotEmpty);
    final comment = app.session.comments.firstWhere((comment) => comment.text == 'Plain');
    app.session
      ..startWriting(comment)
      ..write('Plain and simple');
    await device.wait();
    await expectSafe(device, pdfs: 1, words: ['Plain', 'Look', 'simple']);
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await app.until(() => app.controller.tool == commentTool && app.session.writing != null);
    expect(app.session.written, 'Plain and simple');
    await device.wait();
    await expectSafe(device, pdfs: 1, words: ['Plain', 'Look', 'simple']);
  });

  testWidgets('answers of a locked form are kept without its words', (tester) async {
    final device = DraftTester(tester);
    final form = AppTester.read('test/fixtures/engine/fields.pdf');
    final fields = (await tester.runAsync(() => pdfEditor.readFields(form)))!;
    final [name, note] = fields.where((field) => field.maxLength == 100 && !field.isReadOnly).toList();
    final filled = await tester.runAsync(
      () => pdfEditor.fill(
        form,
        values: [FieldValue.text(name.id, 'Aishath Zahira'), FieldValue.text(note.id, 'Harbour')],
      ),
    );
    final bytes = await tester.runAsync(
      () => pdfEditor.setPassword(form.copyWith(bytes: filled), _password, onlyForThisApp: true),
    );
    var app = await device.start();
    await app.openFile(form.copyWith(bytes: bytes, password: _password));
    app.controller.open(signTool).ignore();
    SignSession session() => app.controller.work! as SignSession;
    PdfField field(String id) => session().fields.firstWhere((field) => field.id == id);
    Future<void> readFields() async {
      await app.until(() => app.controller.tool == signTool && session().areFieldsRead);
    }

    await readFields();
    session().setText(field(name.id), 'Aishath Zahira Ali');
    // An answer that is too long for its field can go to the page. Then the field gets another one, or the old one again.
    session().moveToPage([note.id]);
    for (final now in ['', 'See the page', 'Harbour']) {
      session().setText(field(note.id), now);
      await device.wait();
      await expectSafe(device, pdfs: 1, words: ['Aishath', 'Zahira', 'Harbour', 'See the page']);
      app = await device.stopAndStart();
      await device.goOn();
      await type(app, _password);
      await readFields();
      await app.until(() => session().hasChanges);
      expect(session().textOf(field(name.id)), 'Aishath Zahira Ali');
      expect(session().textOf(field(note.id)), now);
      expect((session().items.single as TextItem).text, 'Harbour');
    }
    await device.wait();
    await expectSafe(device, pdfs: 1, words: ['Aishath', 'Zahira', 'Harbour', 'See the page']);
  });

  testWidgets('files that were added while arranging come back, and ask again', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start(size: tablet);
    await app.openFile(await locked(tester, 'form.pdf'));
    app.controller.open(arrangeTool).ignore();
    await app.settle();
    await app.tap(tile(1));
    await app.press('Turn right');
    app.files.chosen = [await locked(tester, 'beta.pdf')];
    await app.press('Add PDF files');
    expect(tile(2, 'beta'), findsOneWidget);
    await device.wait();
    await expectSafe(device, pdfs: 1, sealed: 1, words: ['beta.pdf']);
    List<Object?> pages() => app.controller.work!.draft!.content['pages']! as List<Object?>;

    app = await device.stopAndStart(size: tablet);
    await device.goOn();
    await type(app, _password);
    await device.rest();
    expect(find.textContaining('beta.pdf'), findsOneWidget, reason: 'the question names the file');
    await app.tapText('Cancel');
    expect(find.text('Go on without beta.pdf?'), findsOneWidget);
    await app.tapText('Type the password');
    await type(app, _password);
    await device.rest();
    expect(pages(), [
      [0, 0, 1],
      [1, 0, 0],
      [1, 1, 0],
      [0, 1, 0],
      [0, 2, 0],
    ]);
    // Stopped again before anything else happened.
    await device.wait();
    await expectSafe(device, pdfs: 1, sealed: 1, words: ['beta.pdf']);

    app = await device.stopAndStart(size: tablet);
    await device.goOn();
    await type(app, _password);
    await app.tapText('Cancel');
    await app.tapText('Leave them out');
    await device.rest();
    expect(pages(), [
      [0, 0, 1],
      [0, 1, 0],
      [0, 2, 0],
    ]);
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
    await device.wait();
    expect(device.turns, [1, 0, 0]);
    expect(app.controller.file.file.password, _password);
    await expectSafe(device, pdfs: 2);
  });

  testWidgets('a file that was added is kept again after its password was undone', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start(size: tablet);
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));
    Future<void> addBeta() async {
      app.controller.open(arrangeTool).ignore();
      await app.until(() => app.controller.tool == arrangeTool);
      await app.settle();
      app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
      await app.press('Add PDF files');
      await app.until(() => app.controller.work!.hasChanges);
    }

    app.controller.keep(await locked(tester, 'form.pdf'), 'locked').ignore();
    await app.until(() => app.controller.file.file.password != null);
    await addBeta();
    await device.wait();
    expect(device.files.where((file) => file.path.endsWith('.locked')), hasLength(1));
    app.controller.dropTool().ignore();
    await app.settle();
    // At once, before the next draft would be written.
    await tester.tap(find.text(englishWords.throwAway));
    final file = app.controller.file;
    for (var i = 0; i < 50 && file.file.password != null; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 20));
      if (app.controller.tool == null) app.controller.undo();
    }
    expect(file.file.password, isNull);
    await app.settle();
    await addBeta();
    await device.wait();
    expect(find.text(englishWords.workNotKept), findsNothing);
    expect(device.drafts, 1);
    app = await device.stopAndStart(size: tablet);
    await device.goOn();
    await app.until(() => app.names.isNotEmpty && (app.controller.work?.hasChanges ?? false));
    await app.until(() => tile(2, 'beta').evaluate().isNotEmpty);
  });

  testWidgets('files of a tool are locked once, however often the work changes meanwhile', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    final file = app.controller.file;
    final files = [
      for (final name in ['beta', 'form']) AppTester.read('test/fixtures/$name.pdf'),
    ];
    final letter = Letter(file.file)
      ..text.text = 'Dear neighbour'
      ..others = files;
    final told = <String>[];
    final keeper = DraftKeeper(
      file,
      toolState: () => (tool: signTool, quickTool: null, work: letter),
      tell: (message) => told.add(message(englishWords)),
    );
    addTearDown(keeper.dispose);
    final sizes = <int>[];
    var gate = Completer<void>();
    addTearDown(() => DraftKeeper.lockFile = DraftKeeper.lockInIsolate);
    DraftKeeper.lockFile = (bytes, key) async {
      sizes.add(bytes.length);
      await gate.future;
      return DraftKeeper.lockInIsolate(bytes, key);
    };

    final attempts = <Object?>[];
    void keep() => keeper.keepNow().then(attempts.add).ignore();
    keep();
    await app.until(() => sizes.isNotEmpty);
    for (final text in ['Dear neighbours', 'Dear all']) {
      letter.text.text = text;
      keep();
      await app.settle();
    }
    expect(sizes, [files.first.bytes.length], reason: 'the others wait for the first one');
    gate.complete();
    await app.until(() => attempts.length == 3);
    expect(attempts, [null, null, null]);
    final once = [for (final file in files) file.bytes.length];
    expect(sizes, once);
    await expectSafe(device, pdfs: 1, sealed: 2, words: ['neighbour', 'Dear all']);

    // Nothing is locked only to find out that there is too much of it.
    final usual = DraftKeeper.maxSize;
    addTearDown(() => DraftKeeper.maxSize = usual);
    DraftKeeper.maxSize = file.file.bytes.length + 10;
    gate = Completer()..complete();
    keep();
    await app.until(() => attempts.length == 4);
    expect(sizes, once);
    expect(told, [englishWords.tooBigToKeep]);
    // What is on the disk is still good after that.
    DraftKeeper.maxSize = usual;
    keep();
    await app.until(() => attempts.length == 5);
    expect(attempts.last, isNull);
    expect(sizes, once);
    await expectSafe(device, pdfs: 1, sealed: 2);
  });

  testWidgets('an attempt that fails leaves no more on the disk each time', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    final file = app.controller.file;
    final files = [
      for (final name in ['beta', 'form']) AppTester.read('test/fixtures/$name.pdf'),
    ];
    final letter = Letter(file.file)
      ..text.text = 'Dear neighbour'
      ..others = files;
    final keeper = DraftKeeper(
      file,
      toolState: () => (tool: signTool, quickTool: null, work: letter),
      tell: (_) {},
    );
    addTearDown(keeper.dispose);
    final [small, large] = [for (final file in files) file.bytes.length];
    final sizes = <int>[];
    final disk = _FullDisk();
    addTearDown(() => DraftKeeper.lockFile = DraftKeeper.lockInIsolate);
    DraftKeeper.lockFile = (bytes, key) async {
      sizes.add(bytes.length);
      return DraftKeeper.lockInIsolate(bytes, key);
    };
    Future<bool> isKept() async {
      bool? isKept;
      IOOverrides.runWithIOOverrides(
        () => keeper.keepNow().then((problem) => isKept = problem == null),
        disk,
      ).ignore();
      await app.until(() => isKept != null);
      return isKept!;
    }

    for (var i = 0; i < 3; i++) {
      expect(await isKept(), isFalse);
      // The first file stays there for the next attempt.
      expect(device.files.where((file) => file.path.endsWith('.locked')), hasLength(1));
      expect(sizes, [small, for (var j = 0; j <= i; j++) large]);
    }
    disk.hasRoom = true;
    expect(await isKept(), isTrue);
    expect(sizes, [small, large, large, large, large]);
    await expectSafe(device, pdfs: 1, sealed: 2, words: ['neighbour']);
  });

  testWidgets('the locked copy is still there after another attempt has failed meanwhile', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    app.controller.keep(AppTester.read('test/fixtures/form.pdf'), 'unlocked').ignore();
    for (var i = 0; i < 500 && app.controller.file.file.password != null; i++) {
      await app.settle(1);
    }
    final usual = DraftKeeper.maxSize;
    addTearDown(() => DraftKeeper.maxSize = usual);
    // The second attempt comes as soon as the first one has written both versions, before their list.
    device.hideOnly();
    for (var i = 0; i < 5000 && device.files.where((file) => file.path.endsWith('.pdf')).length < 2; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 1)));
    }
    DraftKeeper.maxSize = 10;
    device
      ..show()
      ..hideOnly();
    DraftKeeper.maxSize = usual;
    await device.rest();
    device.show();
    await device.hide();
    device.show();
    expect(device.drafts, 1);
    await expectSafe(device, pdfs: 2);
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await device.rest();
    expect(app.controller.file.file.password, isNull);
  });

  testWidgets('a password that was changed does not open later work', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    final file = app.controller.file;
    Future<DraftSeal> seal() async => (await tester.runAsync(file.findSeal))!;
    final first = await seal();
    expect(identical(await seal(), first), isTrue);
    app.controller.keep(await locked(tester, 'form.pdf', password: 'Another-9'), 'locked').ignore();
    await app.until(() => file.file.password == 'Another-9');
    final locks = (await seal()).locks;
    expect(await tester.runAsync(() => DraftSeal.open(locks, 'Another-9')), isNotNull);
    expect(await tester.runAsync(() => DraftSeal.open(locks, _password)), isNull);
  });

  /// What the draft on disk says about the locks of the work.
  List<String> locksOf(DraftTester device) {
    final index = device.files.singleWhere((file) => file.path.endsWith('draft.json'));
    final json = jsonDecode(index.readAsStringSync()) as Map<String, Object?>;
    final work = (json['draft']! as Map<String, Object?>)['work']! as Map<String, Object?>;
    return (work['locks']! as List<Object?>).cast<String>();
  }

  testWidgets('a password that was changed after going on does not open later work', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    Future<void> crop() async {
      app.controller.open(cropTool).ignore();
      await app.until(() => app.controller.tool == cropTool);
      (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
      await device.wait();
    }

    Future<bool> opens(String password) async =>
        await tester.runAsync(() => DraftSeal.open(locksOf(device), password)) != null;

    await app.openFile(await locked(tester, 'form.pdf'));
    await crop();
    expect(await opens(_password), isTrue);
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await app.until(() => app.controller.tool == cropTool && app.controller.work!.hasChanges);
    app.controller.finishTool().ignore();
    await app.until(() => app.controller.tool == null);
    app.controller.keep(await locked(tester, 'form.pdf', password: 'Another-9'), 'locked').ignore();
    await app.until(() => app.controller.file.file.password == 'Another-9');
    await crop();
    expect((await opens('Another-9'), await opens(_password)), (true, false));
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, 'Another-9');
    await app.until(() => app.controller.tool == cropTool && app.controller.work!.hasChanges);
  });

  testWidgets('a password that is changed at once after going on gets a new key', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    app.controller.open(cropTool).ignore();
    await app.until(() => app.controller.tool == cropTool);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await device.wait();
    final other = await locked(tester, 'form.pdf', password: 'Another-9');
    app = await device.stopAndStart();
    await device.goOn();

    /// So little time goes by for the app that it keeps nothing meanwhile, which would also remember the password.
    Future<void> soon(bool Function() isDone) async {
      for (var i = 0; i < 1000 && !isDone(); i++) {
        await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 10)));
        await tester.pump(const Duration(milliseconds: 1));
      }
      expect(isDone(), isTrue);
    }

    await tester.enterText(find.byType(TextField), _password);
    await tester.tap(find.text('Open'));
    await soon(() => app.names.isNotEmpty && (app.controller.work?.hasChanges ?? false));
    final file = app.controller.file;
    file.keep(other, 'locked').ignore();
    await soon(() => file.file.password == 'Another-9');
    final locks = (await tester.runAsync(file.findSeal))!.locks;
    expect(locks, hasLength(1));
    expect(await tester.runAsync(() => DraftSeal.open(locks, 'Another-9')), isNotNull);
    expect(await tester.runAsync(() => DraftSeal.open(locks, _password)), isNull);
    await app.settle();
  });

  testWidgets('work with the locks of two passwords gets a new key after going on', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    Future<void> typeAsOwner() async {
      await app.tapText('I have the password');
      await tester.enterText(find.byType(TextField), 'owner');
      await app.tapText('Continue');
      await app.settle();
    }

    await app.openFile(AppTester.read('test/fixtures/limits/aes_256.pdf', password: 'open'));
    app.controller.open(cropTool).ignore();
    await app.settle();
    await typeAsOwner();
    await app.until(() => app.controller.tool == cropTool);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await device.wait();
    final before = locksOf(device);
    expect(before, hasLength(2));
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, 'open');
    await typeAsOwner();
    await app.until(() => app.controller.tool == cropTool && app.controller.work!.hasChanges);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.3, step: 2);
    await device.wait();
    expect(locksOf(device), hasLength(2));
    expect(locksOf(device).toSet().intersection(before.toSet()), isEmpty);
  });

  testWidgets('a photo that was undone and placed again is kept', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    app.controller.open(signTool).ignore();
    SignSession session() => app.controller.work! as SignSession;
    Future<void> readFields() => app.until(() => app.controller.tool == signTool && session().areFieldsRead);
    await readFields();
    final picture = (await tester.runAsync(() async => PictureSignature.decode(await pngOf(40, 10))))!;
    void place() => session()
      ..chooseSignature(picture)
      ..placeAt(0, const Offset(200, 200));
    place();
    await device.wait();
    await expectSafe(device, pdfs: 1, sealed: 1);
    while (session().canUndo) {
      session().undo();
    }
    expect(session().hasChanges, isFalse);
    await device.wait();
    expect(device.drafts, 0);
    place();
    await device.wait();
    expect(find.text(englishWords.workNotKept), findsNothing);
    expect(device.drafts, 1);
    await expectSafe(device, pdfs: 1, sealed: 1);
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await readFields();
    await app.until(() => session().hasChanges);
    expect(((session().items.single as SignatureItem).art as PictureSignature).data, picture.data);
  });

  testWidgets('a photo of a signature on a locked file is kept locked, and comes back', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    app.controller.open(signTool).ignore();
    SignSession session() => app.controller.work! as SignSession;
    Future<void> readFields() => app.until(() => app.controller.tool == signTool && session().areFieldsRead);
    await readFields();
    final picture = (await tester.runAsync(() async => PictureSignature.decode(await pngOf(40, 10))))!;
    session()
      ..chooseSignature(picture)
      ..placeAt(0, const Offset(200, 200));
    await device.wait();
    await expectSafe(device, pdfs: 1, sealed: 1, words: ['PNG', 'IHDR', 'picture']);
    final before = {for (final file in device.files) file.path: file.lastModifiedSync()};
    // The app looks at it again whenever it goes out of sight.
    await device.hide();
    device.show();
    await device.wait();
    expect(
      {for (final file in device.files) file.path: file.lastModifiedSync()},
      before,
      reason: 'the same work',
    );

    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await readFields();
    await app.until(() => session().hasChanges);
    final art = (session().items.single as SignatureItem).art as PictureSignature;
    expect(art.data, picture.data);
    await device.wait();
    await expectSafe(device, pdfs: 1, sealed: 1, words: ['PNG', 'IHDR', 'picture']);
  });

  testWidgets('work of a version that did not lock it comes back, and is locked from then on', (
    tester,
  ) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'engine/commented.pdf'));
    Future<void> comment() =>
        app.until(() => app.controller.tool == commentTool && app.session.comments.isNotEmpty);
    app.controller.open(commentTool).ignore();
    await comment();
    app.session
      ..startWriting(app.session.comments.firstWhere((comment) => comment.text == 'Plain'))
      ..write('Plain and simple');
    await device.wait();
    final index = device.files.singleWhere((file) => file.path.endsWith('draft.json'));
    final json = jsonDecode(index.readAsStringSync()) as Map<String, Object?>;
    (json['draft']! as Map<String, Object?>)['work'] = {
      'content': app.controller.work!.draft!.content,
      'files': <Object>[],
    };
    index.writeAsStringSync(jsonEncode(json));
    expect(index.readAsStringSync(), contains('simple'));
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await app.until(() => app.controller.tool == commentTool && app.session.writing != null);
    expect(app.session.written, 'Plain and simple');
    await device.wait();
    await expectSafe(device, pdfs: 1, words: ['simple']);
  });

  testWidgets('damaged work of a tool leaves the file, and says so', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.openFile(await locked(tester, 'form.pdf'));
    await device.turnPage();
    app.controller.open(cropTool).ignore();
    await app.until(() => app.controller.tool == cropTool);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await device.wait();
    final index = device.files.singleWhere((file) => file.path.endsWith('draft.json'));
    final json = jsonDecode(index.readAsStringSync()) as Map<String, Object?>;
    final work = (json['draft']! as Map<String, Object?>)['work']! as Map<String, Object?>;
    work['sealed'] = base64Encode(base64Decode(work['sealed']! as String)..[20] ^= 1);
    index.writeAsStringSync(jsonEncode(json));
    app = await device.stopAndStart();
    await device.goOn();
    await type(app, _password);
    await device.rest();
    expect(find.text(englishWords.toolWorkNotRead), findsOneWidget);
    expect((device.turns.first, app.controller.file.isChanged), (1, true));
  });

  testWidgets('after the other password of the file, the work asks for its own', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    final form = AppTester.read('test/fixtures/form.pdf');
    final plain = (await tester.runAsync(() => pdfEditor.setPassword(form, null)))!;
    final bytes = rewritePdf(plain, Protection(_password, owner: 'Owner-of-it-9'));
    await app.openFile(form.copyWith(bytes: bytes, password: _password));
    app.controller.open(cropTool).ignore();
    await app.until(() => app.controller.tool == cropTool);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await device.wait();
    await expectSafe(device, pdfs: 1, words: ['"edges"', 'Owner-of-it-9']);
    for (final needsOther in [true, false]) {
      app = await device.stopAndStart();
      await device.goOn();
      await type(app, 'Owner-of-it-9');
      await device.rest();
      if (needsOther) {
        expect(find.textContaining('done with another password'), findsOneWidget);
        // Turning back loses nothing.
        await app.tapText('Cancel');
        await device.rest();
        expect([app.names, device.drafts], [isEmpty, 1]);
        await device.goOn();
        await type(app, 'Owner-of-it-9');
        await device.rest();
        await type(app, _password);
      }
      await app.until(() => app.controller.tool == cropTool && app.controller.work!.hasChanges);
      await device.wait();
      await expectSafe(device, pdfs: 1, words: ['Owner-of-it-9']);
    }
  });
}

/// Takes one locked file, and others only when it [hasRoom].
final class _FullDisk extends IOOverrides {
  bool hasRoom = false;
  int _taken = 0;

  @override
  File createFile(String path) =>
      super.createFile(path.endsWith('.locked.new') && !hasRoom && _taken++ > 0 ? '$path/no room' : path);
}

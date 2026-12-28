import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/save_note.dart';
import 'package:pdf_app/workspace/working_file.dart';

import '../app_tester.dart';
import 'draft_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('older versions are on disk, and undo and redo find them there', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    await app.open('form.pdf');
    final file = app.controller.file;
    final opened = file.contents.single;
    for (var i = 0; i < 3; i++) {
      await device.turnPage();
    }
    expect([for (final contents in file.contents) contents.isInMemory], [true, false, false, false]);
    expect(file.contents.last, isNot(same(opened)));
    for (final turns in [2, 1, 0]) {
      app.controller.undo();
      await app.settle();
      await device.rest();
      expect((device.turns.first, file.contents.where((contents) => contents.isInMemory).length), (turns, 1));
    }
    expect((file.isChanged, file.canUndo), (false, false));
    expect(file.file.bytes, device.fixture('form.pdf'));
    app.controller
      ..redo()
      ..redo();
    await app.settle();
    app.controller.redo();
    await app.settle();
    expect(device.turns.first, 2);
    // A new change ends the way forward, and its files go.
    await device.turnPage();
    await device.wait();
    expect(device.files.where((file) => file.path.endsWith('.pdf')), hasLength(file.contents.length));
  });

  testWidgets('what was opened leaves the memory once it is changed', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    await app.open('form.pdf');
    final opened = WeakReference(app.controller.file.file.bytes);
    app.controller.open(cropTool).ignore();
    await app.settle();
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle(2);
    await app.tapText('Done');
    await device.wait();
    // The strip that offers to save it is there because the app knows what the person has seen before.
    expect(find.byType(SaveNote), findsOneWidget);
    // Fills the memory, because the system looks for what nobody uses any more only when it needs room.
    await tester.runAsync(() async {
      final full = <Object>[];
      for (var i = 0; i < 1000 && opened.target != null; i++) {
        full.addAll([Uint8List(1024 * 1024), List.filled(20000, i)]);
        await Future<void>.delayed(Duration.zero);
        if (full.length > 600) full.clear();
      }
    });
    expect(opened.target, isNull);
    // It is still the state that the person knows.
    app.controller.undo();
    await app.settle();
    app.controller.redo();
    await app.settle();
    expect(find.byType(SaveNote), findsNothing);
  });

  testWidgets('the oldest versions go when there are too many, on disk as well', (tester) async {
    final room = WorkingFile.roomForVersions;
    addTearDown(() => WorkingFile.roomForVersions = room);
    final device = DraftTester(tester);
    final app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    WorkingFile.roomForVersions = (app.controller.file.file.bytes.length * 2.5).round();
    for (var i = 0; i < 4; i++) {
      await device.turnPage();
    }
    await device.wait();
    // The one in view, two before that, and what was opened.
    expect(device.files.where((file) => file.path.endsWith('.pdf')), hasLength(4));
    app.controller.undo();
    await app.settle();
    app.controller.undo();
    await app.settle();
    expect((device.turns.first, app.controller.canUndo), (3, false));
  });

  testWidgets('undo says when an older version is gone, and changes nothing', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf');
    await device.turnPage();
    await device.wait();
    // After that, nothing else in memory has them either.
    app = await device.stopAndStart();
    await device.goOn();
    final file = app.controller.file;
    final (now, document) = (file.file.bytes, file.document);
    for (final old in device.files.where((file) => file.path.endsWith('.pdf'))) {
      old.deleteSync();
    }
    app.controller.undo();
    await app.settle();
    expect(find.text('That did not work. The file is as it was.'), findsOneWidget);
    expect(file.file.bytes, same(now));
    expect(file.document, same(document));
    expect(device.turns.first, 1);
    expect((file.isChanged, file.canUndo), (true, true));
    // What is there now can still be saved, and worked on.
    app.controller.saveCopy().ignore();
    await app.settle();
    expect(app.files.done, ['save form turned.pdf']);
    await device.turnPage();
    expect(device.turns.first, 2);
    app.controller.undo();
    await app.settle();
    expect(device.turns.first, 1);
  });

  testWidgets('when nothing can be put on disk, older versions stay in memory', (tester) async {
    final device = DraftTester(tester);
    final app = await device.start();
    // Nothing can be put into a file.
    device.folder.parent.createSync();
    File(device.folder.path).writeAsStringSync('');
    await app.open('form.pdf', tool: arrangeTool);
    await app.tapButton('Close without keeping');
    await device.turnPage();
    await device.wait();
    expect(find.text('The app could not keep your unfinished work. Save a copy soon.'), findsOneWidget);
    expect(app.controller.file.contents.every((contents) => contents.isInMemory), isTrue);
    app.controller.undo();
    await app.settle();
    expect(device.turns.first, 0);
    expect(tester.takeException(), isNull);
  });
}

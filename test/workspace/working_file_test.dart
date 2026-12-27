import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/workspace/working_file.dart';

import '../app_tester.dart';

PdfFile _named(String name) => PdfFile(name: name, bytes: Uint8List(0));

void main() {
  setUpAll(AppTester.prepare);

  late AppTester app;
  WorkingFile file() => app.controller.file;

  Future<T> run<T>(Future<T> action) async {
    var isDone = false;
    action.whenComplete(() => isDone = true).ignore();
    await app.until(() => isDone);
    return action;
  }

  /// The file with its first page turned.
  Future<PdfFile> turned() async => file().file.copyWith(
    bytes: await run(
      pdfEditor.arrange(sources: [file().file], pages: [const PagePick(source: 0, page: 0, quarterTurns: 1)]),
    ),
  );

  int turns() => file().document.pages.first.rotation.index;

  test('a copy says what was done, and counts when it was done before', () {
    String name(String name, Set<String> changes) => nameCopy(_named(name), changes).name;
    expect(name('lease.pdf', {'signed'}), 'lease signed.pdf');
    expect(name('lease signed.pdf', {'signed'}), 'lease signed 2.pdf');
    expect(name('lease signed 2.pdf', {'signed'}), 'lease signed 3.pdf');
    expect(name('lease signed.pdf', {'smaller'}), 'lease signed smaller.pdf');
    expect(name('lease.pdf', {'signed', 'smaller'}), 'lease changed.pdf');
    expect(name('lease changed.pdf', {'signed', 'smaller'}), 'lease changed 2.pdf');
    // A dot is not always the start of an ending, and a long number is not always one of ours.
    expect(name('minutes 3.12', {'signed'}), 'minutes 3.12 signed.pdf');
    expect(name('scan signed 20261226093000123456.pdf', {'signed'}), endsWith(' signed.pdf'));
    // So does a name that has to be cut.
    final long = '${'ކުއްޔަށް ދިނުމުގެ އެއްބަސްވުން ' * 9}.pdf';
    final signed = name(long, {'signed'});
    expect(signed, endsWith(' signed.pdf'));
    expect(name(signed, {'signed'}), endsWith(' signed 2.pdf'));
  });

  testWidgets('goes back and forward, and a new change ends the way forward', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    final original = file().file.bytes;
    await run(file().keep(await turned(), 'turned'));
    await run(file().keep(await turned(), 'turned'));
    expect((turns(), file().copy.name), (2, 'beta turned.pdf'));
    expect(file().file, same(file().file), reason: 'tools tell by that whether something has changed');
    await run(file().undo());
    expect((turns(), file().canUndo, file().canRedo), (1, true, true));
    await run(file().undo());
    expect((turns(), file().canUndo, file().isChanged), (0, false, false));
    expect(file().file.bytes, same(original));
    expect(file().copy.name, 'beta.pdf');
    await run(file().undo());
    expect(turns(), 0);
    await run(file().redo());
    expect(turns(), 1);
    await run(file().keep(file().file.copyWith(bytes: (await turned()).bytes), 'signed'));
    expect((turns(), file().canRedo, file().copy.name), (2, false, 'beta changed.pdf'));
  });

  testWidgets('goes on with a saved copy, and can still go back', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    await run(file().keep(await turned(), 'turned'));
    final copy = file().copy;
    await run(file().markSaved(copy));
    expect((file().file.name, file().isChanged, file().canUndo), ('beta turned.pdf', false, true));
    expect(await run(file().isFrom(copy)), isTrue);
    expect(await run(file().isFrom(copy.copyWith(name: 'other.pdf'))), isFalse);
    await run(file().keep(await turned(), 'turned'));
    expect(file().copy.name, 'beta turned 2.pdf');
    await run(file().undo());
    expect(file().isChanged, isFalse);
    // Back before the copy, another change must not get the name of the copy that exists.
    await run(file().undo());
    expect((turns(), file().isChanged), (0, true));
    await run(file().keep(await turned(), 'turned'));
    expect(file().copy.name, 'beta turned 2.pdf');
  });

  testWidgets('a tool may save a copy that is not the open file', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    await run(file().keep(await turned(), 'turned'));
    await run(file().markSaved((await turned()).copyWith(name: 'beta small.pdf')));
    expect((turns(), file().file.name), (2, 'beta small.pdf'));
    expect((file().canUndo, file().canRedo, file().isChanged), (false, false, false));
  });

  testWidgets('each version has its own password', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    final secret = await run(pdfEditor.setPassword(file().file, 'secret'));
    await run(file().keep(PdfFile(name: 'x', bytes: secret, password: 'secret'), 'protected'));
    expect((file().file.password, file().facts!.isEncrypted), ('secret', true));
    expect(file().file.name, 'beta.pdf');
    final other = await run(pdfEditor.setPassword(file().file, 'other'));
    await run(file().keep(file().file.copyWith(bytes: other, password: 'other'), 'protected'));
    await run(file().undo());
    expect(file().file.password, 'secret');
    await run(file().undo());
    expect((file().file.password, file().facts!.isEncrypted), (null, false));
    await run(file().redo());
    await run(file().redo());
    expect(file().file.password, 'other');
    await run(file().markSaved(file().copy));
    expect(file().file.password, 'other');
    // Without the password, which nobody has to remember to leave out.
    final open = await run(pdfEditor.setPassword(file().file, null));
    await run(file().keep(file().file.copyWith(bytes: open), 'without password'));
    expect((file().file.password, file().facts!.isEncrypted), (null, false));
    expect(file().document.pages, isNotEmpty);
  });

  testWidgets('a change that cannot be opened leaves everything as it was', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    final document = file().document;
    Object? error;
    file()
        .keep(PdfFile(name: 'x.pdf', bytes: Uint8List.fromList([1, 2, 3])), 'broken')
        .catchError((Object e) => error = e)
        .ignore();
    await app.until(() => error != null);
    expect(error, isNotNull);
    expect(file().document, same(document));
    expect((file().canUndo, file().isChanged), (false, false));
  });

  testWidgets('older versions take only so much memory, and there is always one', (tester) async {
    final room = WorkingFile.roomForVersions;
    addTearDown(() => WorkingFile.roomForVersions = room);
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    await run(file().keep(await turned(), 'turned'));
    WorkingFile.roomForVersions = (file().file.bytes.length * 2.5).round();
    for (var i = 0; i < 3; i++) {
      await run(file().keep(await turned(), 'turned'));
    }
    var steps = 0;
    for (; file().canUndo; steps++) {
      await run(file().undo());
    }
    expect((steps, turns()), (2, 2));
    WorkingFile.roomForVersions = 1;
    await run(file().keep(await turned(), 'turned'));
    await run(file().undo());
    expect((turns(), file().canUndo), (2, false));
  });

  testWidgets('a saved copy starts with the page and the bookmarks of the file', (tester) async {
    app = await AppTester.start(tester);
    await app.open('form.pdf');
    await file().reading.setBookmark(const Bookmark(2, 'Names'));
    app.controller.reader!.pages.goToPage(2);
    await app.settle();
    final changed = await run(
      pdfEditor.arrange(
        sources: [file().file],
        pages: [for (var page = 0; page < 3; page++) PagePick(source: 0, page: page, quarterTurns: 1)],
      ),
    );
    await run(file().keep(file().file.copyWith(bytes: changed), 'turned'));
    expect(file().reading.bookmarkOn(2)!.name, 'Names');
    final copy = file().copy;
    await run(file().markSaved(copy));
    await app.tapButton('Back');
    await app.openFile(copy);
    expect(file().reading.bookmarkOn(2)!.name, 'Names');
    expect(app.controller.reader!.pages.page.value, 2);
  });

  testWidgets('closing the file while a change is put in lets go of both', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    final open = file();
    final changed = await turned();
    final kept = open.keep(changed, 'turned');
    open.dispose();
    await run(kept);
    expect(open.canUndo, isFalse);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
  });
}

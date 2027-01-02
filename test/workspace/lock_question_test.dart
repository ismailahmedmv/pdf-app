import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/free_memory.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/pdf_rewriter.dart';
import 'package:pdf_app/engine/pdfium/protection.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../drafts/draft_tester.dart';
import '../engine/engine_test_tools.dart' show onlyComments;

/// Saving and sharing a form that has answers.
void main() {
  setUpAll(AppTester.prepare);

  /// A form with "Zahid" in a field.
  Future<PdfFile> filled(WidgetTester tester, String fixture, {String? password}) async {
    final form = AppTester.read('test/fixtures/$fixture').copyWith(password: password);
    final bytes = await tester.runAsync(() async {
      final field = (await pdfEditor.readFields(form)).firstWhere((field) => field.kind == PdfFieldKind.text);
      return pdfEditor.fill(form, values: [FieldValue.text(field.id, 'Zahid')]);
    });
    return form.copyWith(bytes: bytes);
  }

  Future<List<PdfField>> fieldsOf(WidgetTester tester, PdfFile file) async =>
      (await tester.runAsync(() => pdfEditor.readFields(file)))!;

  final question = find.text('Should the answers be locked?');

  Future<void> choose(AppTester app, String answer) async {
    await app.until(() => question.evaluate().isNotEmpty);
    await app.tapText(answer);
  }

  testWidgets('the copy is locked, and the open form is not', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));
    app.controller.open(signTool).ignore();
    SignSession session() => app.controller.work! as SignSession;
    await app.until(() => app.controller.tool == signTool && session().areFieldsRead);
    session().setText(session().fields.firstWhere((field) => field.kind == PdfFieldKind.text), 'Zahid');
    final isSaved = app.controller.saveCopy();
    await app.until(() => question.evaluate().isNotEmpty);
    await app.picture('phone lock question');
    await choose(app, 'Lock the answers');
    await app.until(() => app.files.saved != null);
    expect(await isSaved, isTrue);
    await app.settle();
    expect(find.textContaining('The copy with locked answers is saved.'), findsOneWidget);
    expect(app.files.done, ['save form filled in final.pdf']);
    expect(await fieldsOf(tester, app.files.saved!), isEmpty);
    final file = app.controller.file;
    expect((file.isChanged, file.file.name), (true, 'form.pdf'));
    expect((await fieldsOf(tester, file.file)).any((field) => field.value == 'Zahid'), isTrue);
  });

  testWidgets('the form can stay one, and turning back saves nothing', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(await filled(tester, 'form.pdf'));
    var saving = app.controller.saveCopy();
    await choose(app, 'Cancel');
    expect(await saving, isFalse);
    expect(app.files.done, isEmpty);
    saving = app.controller.saveCopy();
    await choose(app, 'Keep the form');
    expect(await saving, isTrue);
    expect(await fieldsOf(tester, app.files.saved!), isNotEmpty);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('closing with a locked copy keeps the form open', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));
    final answered = await filled(tester, 'form.pdf');
    app.controller.keep(answered, 'filled in').ignore();
    await app.until(() => app.controller.file.isChanged);
    for (final (answer, closes) in [('Lock the answers', false), ('Keep the form', true)]) {
      app.files.saved = null;
      final closing = app.controller.closeFile();
      await app.settle();
      await app.tap(find.text('Save a copy').last);
      await choose(app, answer);
      await app.until(() => app.files.saved != null);
      expect(await closing, closes);
      await app.settle();
      expect(app.names, hasLength(closes ? 0 : 1));
      if (!closes) {
        expect(find.textContaining('The form here stays open'), findsOneWidget);
        expect(app.controller.file.isChanged, isTrue);
      }
    }
  });

  testWidgets('sharing asks too', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(await filled(tester, 'form.pdf'));
    app.controller.share(tester.element(find.byType(Scaffold).first)).ignore();
    await choose(app, 'Lock the answers');
    await app.until(() => app.files.shared != null);
    expect(app.files.done, ['share form final.pdf']);
    expect(await fieldsOf(tester, app.files.shared!), isEmpty);
  });

  testWidgets('a file without fields goes out as it is', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('beta.pdf');
    final saving = app.controller.saveCopy();
    await app.until(() => app.files.saved != null);
    expect(await saving, isTrue);
    expect(question, findsNothing);
  });

  Future<void> needsOwner(WidgetTester tester, PdfFile file) async {
    final app = await AppTester.start(tester);
    await app.openFile(file);
    final saving = app.controller.saveCopy();
    await choose(app, 'Lock the answers');
    await app.until(() => find.text('I have the password').evaluate().isNotEmpty);
    await app.tapText('I have the password');
    await tester.enterText(find.byType(TextField), 'owner');
    await app.tapText('Continue');
    await app.until(() => app.files.saved != null);
    expect(await saving, isTrue);
    expect(await fieldsOf(tester, app.files.saved!), isEmpty);
  }

  testWidgets('who may only fill in needs the password of the owner', (tester) async {
    await needsOwner(tester, await filled(tester, 'limits/only_fields.pdf'));
  });

  testWidgets('who may only comment needs it too', (tester) async {
    final form = await filled(tester, 'form.pdf');
    final plain = (await tester.runAsync(() => pdfEditor.setPassword(form, null)))!;
    final bytes = rewritePdf(plain, Protection('', owner: 'owner', permissions: onlyComments));
    await needsOwner(tester, form.copyWith(bytes: bytes));
  });

  testWidgets('asks when there may be too little memory to lock the answers', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(await filled(tester, 'form.pdf'));
    final last = freeMemory;
    addTearDown(() => freeMemory = last);
    // Enough for an ordinary change, and too little for one of what is on the pages.
    final size = app.controller.file.file.bytes.length;
    freeMemory = () => size * 8;
    expect((mayLackMemory(size), mayLackMemory(size, edits: true)), (false, true));
    final saving = app.controller.saveCopy();
    await choose(app, 'Lock the answers');
    await app.until(() => find.text(app.words.memoryMayLackTitle).evaluate().isNotEmpty);
    await app.tapText(app.words.goBack);
    expect(await saving, isFalse);
    expect(app.files.saved, isNull);
  });

  testWidgets('fits a small phone with large letters', variant: onAndroid, (tester) async {
    final app = await AppTester.start(tester, size: smallPhone, text: 2, inDhivehi: true);
    await app.openFile(await filled(tester, 'form.pdf'));
    app.controller.saveCopy().ignore();
    await app.until(() => find.text(app.words.lockAnswersTitle).evaluate().isNotEmpty);
    await app.picture('small Dhivehi phone lock question');
    expect(app.cutOff, isEmpty);
    expect(tester.takeException(), isNull);
  });
}

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/form_note.dart';
import 'package:pdf_app/workspace/working_file.dart';

import '../app_tester.dart';
import 'fakes.dart';

const _text = 'This PDF has fields to fill in.';

void main() {
  final realEditor = pdfEditor;
  late AppTester app;
  final happened = <String>[];

  setUpAll(AppTester.prepare);
  setUp(happened.clear);
  tearDown(() => pdfEditor = realEditor);

  /// Shows the note for [file] where the open files were.
  Future<void> show(WidgetTester tester, WorkingFile file, {Brightness brightness = Brightness.light}) async {
    await tester.pumpWidget(
      RepaintBoundary(
        key: const ValueKey('screen'),
        child: MaterialApp(
          theme: buildTheme(brightness),
          home: Scaffold(
            body: Align(
              alignment: Alignment.bottomCenter,
              child: FormNote(
                file: file,
                onFillIn: () => happened.add('fill in'),
                onClose: () => happened.add('close'),
              ),
            ),
          ),
        ),
      ),
    );
    await app.settle(4);
  }

  Future<WorkingFile> open(WidgetTester tester, {String fixture = 'form.pdf', double text = 1}) async {
    app = await AppTester.start(tester, size: smallPhone, text: text);
    await app.open(fixture);
    return app.controller.file;
  }

  testWidgets('offers to fill in a form, once', (tester) async {
    final editor = pdfEditor = FakeEditor(fields: formFields);
    final file = await open(tester);
    await show(tester, file);
    await show(tester, file);
    expect(find.text(_text), findsOneWidget);
    await app.picture('form note');
    // All it takes is reading the fields once.
    expect(editor.timesRead, 1);
    await app.tapText('Fill in');
    await show(tester, file);
    expect(find.text(_text), findsNothing);
    expect(happened, ['fill in']);
  });

  testWidgets('can be closed', (tester) async {
    pdfEditor = FakeEditor(fields: formFields);
    final semantics = tester.ensureSemantics();
    final file = await open(tester, text: 2);
    await show(tester, file, brightness: Brightness.dark);
    await app.picture('form note large');
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
    await expectLater(tester, meetsGuideline(textContrastGuideline));
    await app.tapButton('Close this message');
    await show(tester, file);
    expect(find.text(_text), findsNothing);
    expect(happened, ['close']);
    expect(tester.takeException(), isNull);
    semantics.dispose();
  });

  PdfField field(PdfFieldKind kind, {String value = '', bool on = false, bool ro = false}) => PdfField(
    id: '$kind$value$on$ro',
    name: '',
    kind: kind,
    page: 0,
    rect: const Rect.fromLTWH(0, 0, 50, 20),
    value: value,
    isChecked: on,
    isReadOnly: ro,
  );
  const text = PdfFieldKind.text;
  const box = PdfFieldKind.checkBox;
  for (final (what, fields, isShown) in [
    ('no fields', <PdfField>[], false),
    ('only locked fields', [field(text, ro: true)], false),
    ('an empty field', [field(text, value: 'x'), field(text)], true),
    ('texts that are all filled in', [field(text, value: 'x'), field(box)], false),
    ('only boxes', [field(box)], true),
    ('a ticked box', [field(box, on: true), field(box)], false),
  ]) {
    testWidgets('${isShown ? 'shows' : 'does not show'} with $what', (tester) async {
      pdfEditor = FakeEditor(fields: fields);
      await show(tester, await open(tester));
      expect(find.text(_text), isShown ? findsOneWidget : findsNothing);
    });
  }

  testWidgets('does not show when the owner does not allow it', (tester) async {
    final editor = pdfEditor = FakeEditor(fields: formFields, allowsFilling: false);
    await show(tester, await open(tester));
    expect(find.text(_text), findsNothing);
    expect(editor.timesRead, 0);
  });

  testWidgets('finds out with the real engine', (tester) async {
    await show(tester, await open(tester));
    expect(find.text(_text), findsOneWidget);
    await show(tester, await open(tester, fixture: 'beta.pdf'));
    expect(find.text(_text), findsNothing);
  });
}

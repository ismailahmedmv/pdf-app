import 'dart:typed_data';

import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/edit/edited_line.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';

PageLine _line(String text, {double width = 100, double size = 10, bool isRightToLeft = false}) => PageLine(
  ids: const {0},
  text: text,
  box: Rect.fromLTWH(20, 20, width, size),
  baseline: 28,
  size: size,
  color: 0xFF000000,
  isRightToLeft: isRightToLeft,
  isLevel: true,
  isBold: false,
  isItalic: false,
  family: LetterFamily.plain,
);

EditedLine _edited(PageLine line, {double pageWidth = 600}) =>
    EditedLine.of(line, page: 0, pageWidth: pageWidth);

/// Knows one page and nothing else.
class _Editor implements PdfEditor {
  _Editor(this.items);
  final PageItems items;

  @override
  Future<PageItems> readPageItems(PdfFile file, int page) async => items;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  final realEditor = pdfEditor;
  tearDown(() => pdfEditor = realEditor);

  Future<EditSession> start(PageLine line) async {
    pdfEditor = _Editor(PageItems(lines: [line], pictures: const [], canEdit: true, isScan: false));
    final session = EditSession(
      file: PdfFile(name: 'a.pdf', bytes: Uint8List(1)),
      pageSizes: const [Size(600, 800)],
      onProblem: (problem) => fail('$problem'),
    )..enter(0);
    addTearDown(session.dispose);
    await pumpEventQueue();
    return session;
  }

  test('a line in two scripts keeps its direction, whichever comes first', () async {
    final dhivehi = _edited(_line('PDF މިއަދު މާލެއަށް', isRightToLeft: true));
    expect(dhivehi.isRightToLeft, isTrue);
    expect(dhivehi.copyWith(text: 'PDF މިއަދު').isRightToLeft, isTrue);
    expect(dhivehi.copyWith(text: '25.50').isRightToLeft, isTrue);
    expect(dhivehi.copyWith(text: 'Only English').isRightToLeft, isFalse);
    final english = _edited(_line('މާލެ is the capital'));
    expect(english.isRightToLeft, isFalse);
    expect(english.copyWith(text: 'މާލެ is a city').isRightToLeft, isFalse);
    expect(english.copyWith(text: 'މާލެ').isRightToLeft, isTrue);
    expect(_edited(_line('')).copyWith(text: 'މާލެ').isRightToLeft, isTrue);
  });

  test('the cursor goes where the finger is, also when the letters of the file are wider', () async {
    const text = 'The boat leaves at 8:30 every day';
    for (final part in [0.7, 1.0, 1.4]) {
      final width = _edited(_line(text)).textBox.width * part;
      final line = _edited(_line(text, width: width));
      // Every letter is as wide as the others in a test.
      final position = line.positionAt(Offset(20 + width * 23 / text.length, 25));
      expect(position.offset, 23);
    }
  });

  test('another look alone does not delete a line that cannot be read', () async {
    final line = _line('');
    final session = await start(line);
    session
      ..edit(0, line)
      ..setBold(isBold: true)
      ..finishEditing();
    expect((session.hasChanges, session.canUndo), (false, false));
    session
      ..edit(0, line)
      ..setBold(isBold: true)
      ..type('Boat', 4);
    expect((session.hasChanges, session.changedLines(0).single.isBold), (true, true));
    session
      ..undo()
      ..edit(0, line)
      ..delete();
    expect((session.hasChanges, session.changedLines(0).single.isDeleted), (true, true));
  });

  test('very large and very small letters stay as they are in unfinished work', () async {
    for (final size in [170.0, 3.0]) {
      final line = _line('Big', size: size);
      final session = await start(line);
      session
        ..edit(0, line)
        ..type('Bag', 3);
      final again = await start(line);
      await again.goOnWith(session.draft!);
      expect(again.changedLines(0).single.size, size);
    }
  });
}

import 'dart:typed_data';
import 'dart:ui';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';

Future<void> checkComments(
  void Function(String name, Object? actual, Object? expected) check, {
  required Future<PdfFile> Function(String name) fixture,
  required PdfFile Function(String name, Uint8List bytes) result,
  required Future<String> Function(PdfFile file, int page, int x, int y) colorAt,
}) async {
  final commented = await fixture('engine/commented.pdf');
  final found = await pdfEditor.readComments(commented);
  check(
    'comments',
    [for (final comment in found) comment.id].join(' '),
    '0:2 0:4 0:8 0:9 0:11 0:12 0:13 0:14 0:15 1:0 1:2',
  );
  final mark = found.first, drawing = found[5];
  check('comment text', (mark.text, mark.author, mark.color), ('Look\nhere', 'Reader one', 0xff7fff7f));
  check('comment date', mark.changedAt?.toUtc(), DateTime.utc(2024, 2, 29, 5, 15, 30));
  check('comment lines', mark.lines, const [Rect.fromLTWH(40, 45, 110, 20), Rect.fromLTWH(40, 75, 80, 20)]);
  check('comment strokes', drawing.strokes.last, const [Offset(42, 162), Offset(98, 162)]);
  check('comment line width', drawing.strokeWidth, 3.0);
  check('comment answer', found[1].answerTo, '0:2');
  check('comment locked', (found[8].canChangeText, found[8].canRemove), (false, false));

  // Page 2 is turned and cropped.
  const box = Rect.fromLTWH(30, 60, 100, 40);
  const words = 'ދިވެހި\nعربي 😀';
  final changed = result(
    'comments',
    await pdfEditor.changeComments(
      commented,
      added: const [
        PdfComment(page: 1, kind: CommentKind.highlight, rect: box, lines: [box], text: words),
        PdfComment(
          page: 1,
          kind: CommentKind.strikeThrough,
          rect: box,
          lines: [Rect.fromLTWH(30, 130, 100, 40)],
          color: 0xffff0000,
        ),
        PdfComment(
          page: 1,
          kind: CommentKind.drawing,
          rect: box,
          strokes: [
            [Offset(150, 100), Offset(180, 100)],
          ],
          color: 0xff0000ff,
          strokeWidth: 6,
        ),
        PdfComment(
          page: 1,
          kind: CommentKind.note,
          rect: Rect.fromLTWH(150, 120, 40, 40),
          color: 0xff00ff00,
          text: words,
        ),
      ],
      texts: const {'1:0': words},
      removed: const {'0:2'},
    ),
  );
  final after = await pdfEditor.readComments(changed);
  check(
    'changed comments',
    after.map((comment) => comment.kind.name).join(' '),
    'other other drawing other note note note underline highlight strikeThrough drawing note',
  );
  check(
    'changed texts',
    [
      for (final i in [6, 8, 11]) after[i].text == words,
    ],
    [true, true, true],
  );
  check(
    'changed place',
    (after[8].lines.single, after[11].rect),
    (box, const Rect.fromLTWH(150, 120, 40, 40)),
  );
  check(
    'comment colours',
    [
      for (final (x, y) in [(35, 65), (35, 152), (165, 100), (156, 140), (140, 80)])
        await colorAt(changed, 1, x, y),
    ],
    ['ffd400', 'ff0000', '0000ff', '00ff00', 'ffffff'],
  );
  check('comments leave fields', (await pdfEditor.readFields(changed)).single.value, 'Kept');
}

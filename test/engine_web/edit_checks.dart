import 'dart:convert';
import 'dart:typed_data';
import 'dart:ui';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

/// Finding text and pictures on a page, and taking them out.
Future<void> runEditChecks(
  void Function(String name, Object? actual, Object? expected) check,
  Future<PdfFile> Function(String name) fixture,
  PdfFile Function(String name, Uint8List bytes) result,
  Future<String> Function(PdfFile file, int page, int x, int y) colorAt,
) async {
  final red = RgbaPicture(
    pixels: Uint8List.fromList([
      for (var i = 0; i < 100; i++) ...[255, 0, 0, 255],
    ]),
    width: 10,
    height: 10,
  );
  const place = Rect.fromLTWH(200, 250, 40, 40);

  final file = await fixture('edit/browser.pdf');
  final items = await pdfEditor.readPageItems(file, 0);
  check('lines', items.lines.length, 8);
  check('Dhivehi line', items.lines[3].text, 'އައިޝަތު ނަސީމް މިއަދު މާލެއަށް ދިޔައެވެ.');
  check('pictures', items.pictures.length, 1);
  final onGradient = items.lines[6];
  final without = await pdfEditor.drawWithout(file, 0, onGradient.ids, area: onGradient.box, scale: 2);
  check('part of a page', without.pixels.length, without.width * without.height * 4);
  final edited = result(
    'edit',
    await pdfEditor.editPages(file, [
      PageEdit(
        page: 0,
        removed: {...onGradient.ids, items.pictures.single.id},
        added: [PictureStamp(page: 0, rect: place, picture: red)],
      ),
    ]),
  );
  final now = await pdfEditor.readPageItems(edited, 0);
  check('lines after editing', now.lines.length, 7);
  check('new picture', await colorAt(edited, 0, 220, 270), 'ff0000');
  check('gradient stays', await colorAt(edited, 0, 200, 170), await colorAt(file, 0, 200, 170));

  final locked = (await fixture('edit/locked.pdf')).copyWith(password: 'secret');
  final line = (await pdfEditor.readPageItems(locked, 0)).lines.single;
  final still = result(
    'edit-locked',
    await pdfEditor.editPages(locked, [
      PageEdit(
        page: 0,
        removed: line.ids,
        added: [PictureStamp(page: 0, rect: place, picture: red)],
      ),
    ]),
  ).copyWith(password: 'secret');
  check('edit keeps the password', (await pdfEditor.inspect(still)).isEncrypted, true);
  final left = await pdfEditor.readPageItems(still, 0);
  check('edit with a password', (left.lines.length, left.pictures.length), (0, 2));

  const text = 'Boat މިއަދު';
  final title = items.lines.first;
  final written = result(
    'edit-written',
    await pdfEditor.editPages(file, [
      PageEdit(
        page: 0,
        removed: title.ids,
        added: [
          PictureStamp(
            page: 0,
            rect: title.box,
            picture: red,
            line: PageLine(ids: const {}, text: text, box: title.box, baseline: title.baseline, size: 12.5),
            letters: [
              for (final (i, letter) in ['B', 'o', 'a', 't', ' '].indexed)
                (text: letter, left: 20.0 + i * 4, right: 24.0 + i * 4, isRightToLeft: false),
              for (final (i, letter) in ['މި', 'އަ', 'ދު'].indexed)
                (text: letter, left: 50.0 - i * 4, right: 54.0 - i * 4, isRightToLeft: true),
            ],
          ),
        ],
      ),
    ]),
  );
  final again = await pdfEditor.readPageItems(written, 0);
  check('a changed line is a line again', (again.lines.last.text, again.lines.last.size), (text, 12.5));
  check('its picture is not one to delete', again.pictures.length, 1);
  final document = await PdfDocument.openData(written.bytes);
  final found = (await document.pages.first.loadText())!.fullText;
  await document.dispose();
  check('search finds a changed line', (found.contains('Boat'), found.contains('މިއަދު')), (true, true));

  // Only the lines around its cells keep these two apart.
  const cells =
      'BT /F1 10 Tf 40 300 Td (no) Tj 13 0 Td (12) Tj ET 0.5 w 20 310 31.5 -14 re 51.5 310 31.5 -14 re S';
  final table = PdfFile(
    name: 'table.pdf',
    bytes: latin1.encode(
      '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 4 0 R /Resources '
      '<< /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> >>\nendobj\n'
      '4 0 obj\n<< /Length ${cells.length} >>\nstream\n$cells\nendstream\nendobj\n'
      'trailer\n<< /Root 1 0 R /Size 5 >>\n%%EOF\n',
    ),
  );
  final inCells = [for (final line in (await pdfEditor.readPageItems(table, 0)).lines) line.text];
  check('cells stay apart', inCells.join('|'), 'no|12');
}

import 'dart:typed_data';

import 'package:flutter/widgets.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/stamp_drawing.dart';

/// Moves text that fields cannot show onto the page.
Future<void> runFieldChecks(
  void Function(String name, Object? actual, Object? expected) check,
  Future<PdfFile> Function(String name) fixture,
  PdfFile Function(String name, Uint8List bytes) result,
) async {
  final file = await fixture('engine/fields.pdf');
  final fields = await pdfEditor.readFields(file);
  check('font sizes', [for (final field in fields.take(4)) field.fontSize?.round()], [12, 12, 12, null]);

  final session = SignSession(fields: fields, pageSize: (_) => const Size(595, 842))
    ..setText(fields[0], 'އިސްމާޢީލް 7')
    ..setText(fields[2], 'محمد عبد الله، هاتف 960 7771234\nMalé')
    ..setText(fields.last, 'plain');
  List<FieldValue> values() => SignSession.fieldValues(session.content);
  try {
    await pdfEditor.fill(file, values: values());
    check('letters that fields cannot show', 'saved', 'refused');
  } on PdfEditException catch (problem) {
    check('reason', problem.reason, PdfEditReason.letters);
    check('fields in the way', problem.fieldIds, ['0:0', '0:2']);
    check('text fits its fields', session.moveToPage(problem.fieldIds), null);
  }
  final stamps = await drawStamps(session.items);
  final moved = result('moved', await pdfEditor.fill(file, values: values(), stamps: stamps));
  check('other fields after moving', (await pdfEditor.readFields(moved)).last.value, 'plain');

  final locked = result('locked', await pdfEditor.lockAnswers(moved));
  check('no fields after locking', (await pdfEditor.readFields(locked)).length, 0);
  try {
    await pdfEditor.lockAnswers(locked);
    check('locking without fields', 'saved', 'refused');
  } on PdfEditException catch (problem) {
    check('reason', problem.reason, PdfEditReason.noFields);
  }
}

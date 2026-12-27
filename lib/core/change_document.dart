import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import 'pdf_file.dart';

/// Whether [file] may be changed. Tells the person why not, and asks when a change costs the file something.
///
/// [isAllowed] says what its author allows. The question comes only with the [isFirstChange].
Future<bool> mayChange(
  BuildContext context,
  PdfFile file,
  PdfFacts facts, {
  required bool isAllowed,
  required bool isFirstChange,
}) async {
  if (!isAllowed || facts.isDynamicForm) {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text(facts.isDynamicForm ? 'This form cannot be used here' : 'This is not allowed'),
        content: Text(
          facts.isDynamicForm
              ? 'It is an old kind of form, called XFA, that most apps cannot show or change. '
                    'Ask whoever sent it for an ordinary PDF.'
              : 'The author of ${file.name} does not allow this change.',
        ),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Go back'))],
      ),
    );
    return false;
  }
  if (facts.certificateSignatures == 0 || !isFirstChange) return true;
  return askYesOrNo(
    context,
    title: 'This file is already signed',
    text:
        'It has a certificate signature. Your copy will no longer count as signed by that certificate. '
        'The original file stays as it is.',
    no: 'Go back',
    yes: 'Continue',
  );
}

/// False when the person closes the question without answering.
Future<bool> askYesOrNo(
  BuildContext context, {
  required String title,
  required String text,
  required String no,
  required String yes,
}) async => await askWhich(context, title: title, text: text, no: no, yes: yes) ?? false;

/// Like [askYesOrNo], but null when the person closes the question without answering.
Future<bool?> askWhich(
  BuildContext context, {
  required String title,
  required String text,
  required String no,
  required String yes,
}) {
  return showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: Text(title),
      content: Text(text),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context, false), child: Text(no)),
        FilledButton(onPressed: () => Navigator.pop(context, true), child: Text(yes)),
      ],
    ),
  );
}

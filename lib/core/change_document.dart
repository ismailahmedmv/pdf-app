import 'package:material_ui/material_ui.dart';

import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import 'open_document.dart';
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

/// Opens [file] for a screen that changes it, and asks or explains what is needed first.
///
/// Returns null, after closing the screen that [context] is in, when the file
/// cannot be opened, [isAllowed] says that its author does not allow the change,
/// or the person turns back. [notAllowed] and [cannotChange] are full sentences
/// for the first two cases. The caller must dispose the document.
Future<({OpenDocument opened, PdfFacts facts})?> openForChange(
  BuildContext context,
  PdfFile file, {
  required bool Function(PdfFacts facts) isAllowed,
  required String notAllowed,
  required String cannotChange,
}) async {
  final opened = await openDocument(context, file);
  if (opened == null) {
    if (context.mounted) closeScreen(context);
    return null;
  }
  Future<Null> leave([String? message]) async {
    await opened.document.dispose();
    if (!context.mounted) return;
    if (message != null) showMessage(context, message);
    closeScreen(context);
  }

  final PdfFacts facts;
  try {
    facts = await pdfEditor.inspect(opened.file);
  } on Object {
    return leave(cannotChange);
  }
  if (!context.mounted) return leave();
  if (!isAllowed(facts) || facts.isDynamicForm) {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(facts.isDynamicForm ? 'This form cannot be used here' : 'This is not allowed'),
        content: Text(
          facts.isDynamicForm
              ? 'It is an old kind of form, called XFA, that most apps cannot show or change. '
                    'Ask whoever sent it for an ordinary PDF.'
              : notAllowed,
        ),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Go back'))],
      ),
    );
    return leave();
  }
  if (facts.certificateSignatures > 0) {
    final goesOn = await askYesOrNo(
      context,
      title: 'This file is already signed',
      text:
          'It has a certificate signature. Your copy will no longer count as signed by that certificate. '
          'The original file stays as it is.',
      no: 'Go back',
      yes: 'Continue',
    );
    if (!goesOn || !context.mounted) return leave();
  }
  return (opened: opened, facts: facts);
}

/// False when the person closes the question without answering.
Future<bool> askYesOrNo(
  BuildContext context, {
  required String title,
  required String text,
  required String no,
  required String yes,
}) async {
  final answer = await showDialog<bool>(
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
  return answer ?? false;
}

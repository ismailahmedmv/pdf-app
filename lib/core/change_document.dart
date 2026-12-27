import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../words/words.dart';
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
        title: Text(facts.isDynamicForm ? context.words.formNotUsableTitle : context.words.notAllowedTitle),
        content: Text(
          facts.isDynamicForm
              ? context.words.formNotUsable
              : context.words.changeNotAllowed(context.words.apart(file.name)),
        ),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.goBack))],
      ),
    );
    return false;
  }
  if (facts.certificateSignatures == 0 || !isFirstChange) return true;
  return askYesOrNo(
    context,
    title: context.words.alreadySignedTitle,
    text: context.words.alreadySigned,
    no: context.words.goBack,
    yes: context.words.goOn,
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

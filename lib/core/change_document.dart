import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import 'damage.dart';

const changeNotAllowed = 'The author of this file does not allow this change.';

/// Whether a file may be changed. Tells the person why not, and asks when a change costs the file something.
///
/// When its author does not allow the change, [liftLimits] has the last word. The question comes only with the
/// [isFirstChange].
Future<bool> mayChange(
  BuildContext context,
  PdfFacts facts, {
  required bool isAllowed,
  required Future<bool> Function() liftLimits,
  required bool isFirstChange,
}) async {
  if (facts.isDynamicForm) {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: const Text('This form cannot be used here'),
        content: const Text(
          'It is an old kind of form, called XFA, that most apps cannot show or change. '
          'Ask whoever sent it for an ordinary PDF.',
        ),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Go back'))],
      ),
    );
    return false;
  }
  if (!isAllowed && !await liftLimits()) return false;
  if (!isFirstChange || !context.mounted) return true;
  if (describeDamage(facts) case final damage?) {
    final goesOn = await askYesOrNo(
      context,
      title: 'This file is damaged',
      text:
          '$damage\n\nWhat cannot be read will be missing from your copy too. '
          'The original file stays as it is.',
      no: 'Go back',
      yes: 'Continue',
    );
    if (!goesOn || !context.mounted) return false;
  }
  if (facts.certificateSignatures == 0) return true;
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

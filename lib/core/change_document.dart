import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'damage.dart';
import 'free_memory.dart';

/// Whether a file of [size] bytes may be changed. Tells the person why not, and asks when a change costs the file something
/// or may not work.
///
/// When its author does not allow the change, [liftLimits] has the last word. The question comes only with the
/// [isFirstChange].
Future<bool> mayChange(
  BuildContext context,
  PdfFacts facts, {
  required int size,
  required bool isAllowed,
  required Future<bool> Function() liftLimits,
  required bool isFirstChange,
}) async {
  if (facts.isDynamicForm) {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text(context.words.formNotUsableTitle),
        content: Text(context.words.formNotUsable),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.goBack))],
      ),
    );
    return false;
  }
  if (!isAllowed && !await liftLimits()) return false;
  if (!isFirstChange || !context.mounted) return true;
  if (mayLackMemory(size)) {
    final goesOn = await askYesOrNo(
      context,
      title: context.words.memoryMayLackTitle,
      text: context.words.memoryMayLackText,
      no: context.words.goBack,
      yes: context.words.goOn,
    );
    if (!goesOn || !context.mounted) return false;
  }
  if (describeDamage(context.words, facts) case final damage?) {
    final goesOn = await askYesOrNo(
      context,
      title: context.words.damagedTitle,
      text: [damage, context.words.damagedText].join('\n\n'),
      no: context.words.goBack,
      yes: context.words.goOn,
    );
    if (!goesOn || !context.mounted) return false;
  }
  if (facts.certificateSignatures == 0) return true;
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

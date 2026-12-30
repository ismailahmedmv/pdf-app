import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import '../workspace/working_file.dart';
import 'damage.dart';
import 'free_memory.dart';
import 'question_buttons.dart';

/// Whether [file] may be changed. Tells the person why not, and asks when a change costs the file something or may not
/// work.
///
/// When its author does not allow the change, [liftLimits] has the last word. What a change costs is asked only before the
/// first one. See [mayTakeMemory] for [arranges] and [edits].
Future<bool> mayChange(
  BuildContext context,
  WorkingFile file, {
  required bool isAllowed,
  bool arranges = false,
  bool edits = false,
  required Future<bool> Function() liftLimits,
}) async {
  final facts = file.facts;
  if (facts?.isDynamicForm ?? false) {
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
  if (!context.mounted) return true;
  if (!await mayTakeMemory(context, file, arranges: arranges, edits: edits) || !context.mounted) return false;
  if (facts == null || file.isChanged) return true;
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

/// Whether to make a change to [file], for which files of [added] bytes may come on top. Asks when too little memory may
/// be free for that, which is more when the change [arranges] pages or [edits]
/// what is on them. Nobody who goes on is asked again.
Future<bool> mayTakeMemory(
  BuildContext context,
  WorkingFile file, {
  int added = 0,
  bool arranges = false,
  bool edits = false,
}) async {
  if (file.goesOnWithLittleMemory) return true;
  final mayLack = mayLackMemory(
    file.file.bytes.length + added,
    arranges: arranges,
    edits: edits,
    isLocked: file.facts?.isEncrypted ?? false,
  );
  if (!mayLack) return true;
  return file.goesOnWithLittleMemory = await askYesOrNo(
    context,
    title: context.words.memoryMayLackTitle,
    text: context.words.memoryMayLackText,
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
  bool? deletes,
}) async => await askWhich(context, title: title, text: text, no: no, yes: yes, deletes: deletes) ?? false;

/// Like [askYesOrNo], but null when the person closes the question without answering.
///
/// [deletes] is the answer that deletes something or throws it away, if one does. Only that button is red then.
Future<bool?> askWhich(
  BuildContext context, {
  required String title,
  required String text,
  required String no,
  required String yes,
  bool? deletes,
}) {
  return showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: Text(title),
      content: Text(text),
      actions: [
        switch (deletes) {
          null => TextButton(onPressed: () => Navigator.pop(context, false), child: Text(no)),
          true => PlainButton(no, onPressed: () => Navigator.pop(context, false)),
          false => DeleteButton(no, isMain: false, onPressed: () => Navigator.pop(context, false)),
        },
        switch (deletes) {
          null => FilledButton(onPressed: () => Navigator.pop(context, true), child: Text(yes)),
          true => DeleteButton(yes, onPressed: () => Navigator.pop(context, true)),
          false => PlainButton(yes, look: PlainLook.filled, onPressed: () => Navigator.pop(context, true)),
        },
      ],
    ),
  );
}

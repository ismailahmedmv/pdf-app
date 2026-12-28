import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/question_buttons.dart';
import '../words/words.dart';

/// Pops with whether to keep the starred files, or with null to change nothing.
class ClearRecentDialog extends StatelessWidget {
  const ClearRecentDialog({super.key, required this.starred});

  /// How many files have a star.
  final int starred;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text(context.words.clearRecentTitle),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(context.words.clearRecentText),
        if (starred > 0) ...[const SizedBox(height: 16), Text(context.words.clearRecentStarred(starred))],
      ],
    ),
    actions: [
      PlainButton(context.words.cancel, onPressed: () => Navigator.pop(context)),
      if (starred > 0) ...[
        PlainButton(
          context.words.keepStarred,
          look: PlainLook.outlined,
          onPressed: () => Navigator.pop(context, true),
        ),
        DeleteButton(context.words.deleteAllCopies, onPressed: () => Navigator.pop(context, false)),
      ] else
        DeleteButton(context.words.delete, onPressed: () => Navigator.pop(context, false)),
    ],
  );
}

/// Asks before the list of recent files is turned off. False to leave it on.
Future<bool> askToStopKeeping(BuildContext context, {required int starred}) => askYesOrNo(
  context,
  title: context.words.stopKeepingTitle,
  text: context.words.stopKeepingText(starred),
  no: context.words.cancel,
  yes: context.words.stopKeeping,
  deletes: true,
);

/// Pops with the language that the person chooses.
class LanguageDialog extends StatelessWidget {
  const LanguageDialog({super.key, required this.chosen});
  final AppLanguage chosen;

  @override
  Widget build(BuildContext context) => SimpleDialog(
    title: Text(context.words.language),
    children: [
      RadioGroup<AppLanguage>(
        groupValue: chosen,
        onChanged: (language) => Navigator.pop(context, language),
        child: Column(
          children: [
            for (final language in AppLanguage.values)
              RadioListTile(value: language, title: Text(language.label(context.words))),
          ],
        ),
      ),
    ],
  );
}

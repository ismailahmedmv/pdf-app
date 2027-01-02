import 'package:material_ui/material_ui.dart';

import '../core/choice_card.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';

/// Whether any of [fields] has an answer that others could change.
bool hasAnswers(List<PdfField> fields) =>
    fields.any((field) => !field.isReadOnly && (field.isChecked || field.value.isNotEmpty));

/// Asks whether a copy of a form should have its answers locked. Null when the person turns back.
Future<bool?> askToLock(BuildContext context) => showDialog<bool>(
  context: context,
  builder: (context) {
    final words = context.words;
    final color = Theme.of(context).colorScheme.onSurfaceVariant;
    Widget choice(IconData icon, String name, String hint, {required bool locks}) => ChoiceCard(
      picture: Icon(icon, size: 32, color: color),
      name: name,
      hint: hint,
      onTap: () => Navigator.pop(context, locks),
    );
    return AlertDialog(
      scrollable: true,
      title: Text(words.lockAnswersTitle),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          choice(Icons.edit_note, words.answersStayOpen, words.answersStayOpenHint, locks: false),
          choice(Icons.lock_outline, words.lockAnswers, words.lockAnswersHint, locks: true),
        ],
      ),
      actions: [TextButton(onPressed: () => Navigator.pop(context), child: Text(words.cancel))],
    );
  },
);

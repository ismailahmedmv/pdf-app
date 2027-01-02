import 'package:material_ui/material_ui.dart';

import '../core/close_page.dart';
import '../core/open_document.dart';
import '../core/question_buttons.dart';
import '../sign/details_store.dart';
import '../words/name_text.dart';
import '../words/words.dart';

/// Shows the texts that the person keeps for forms, and deletes single ones. True when all of them should go.
Future<bool> showDetails(BuildContext context) async =>
    await showDialog<bool>(context: context, builder: (context) => const _DetailsDialog()) ?? false;

class _DetailsDialog extends StatelessWidget {
  const _DetailsDialog();

  Future<void> _remove(BuildContext context, String text) async {
    try {
      await detailsStore.remove(text);
      // The last one.
      if (context.mounted && detailsStore.texts.value.isEmpty) closePage(context);
    } on Object {
      if (context.mounted) showMessage(context, context.words.partsNotDeleted(context.words.yourDetails));
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text(context.words.yourDetails),
    content: ValueListenableBuilder(
      valueListenable: detailsStore.texts,
      builder: (context, texts, _) => Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          for (final text in texts)
            Row(
              children: [
                Expanded(child: NameText(text, maxLines: 3)),
                IconButton(
                  tooltip: context.words.deleteName(context.words.apart(text)),
                  icon: const Icon(Icons.delete_outline),
                  onPressed: () => _remove(context, text),
                ),
              ],
            ),
          const SizedBox(height: 12),
          Text(context.words.detailsKeptText),
        ],
      ),
    ),
    actions: [
      DeleteButton(
        context.words.deleteAllDetails,
        isMain: false,
        onPressed: () => Navigator.pop(context, true),
      ),
      PlainButton(context.words.close, look: PlainLook.filled, onPressed: () => Navigator.pop(context)),
    ],
  );
}

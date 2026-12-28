import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../words/words.dart';

/// Which keys do what on the pages, for the panel of a computer.
class KeyList extends StatelessWidget {
  const KeyList({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      margin: const EdgeInsets.fromLTRB(16, 0, 16, 12),
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
      decoration: BoxDecoration(
        color: theme.colorScheme.surface,
        border: Border.all(color: theme.colorScheme.outlineVariant),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 2,
        children: [
          Semantics(header: true, child: Text(context.words.keys, style: theme.textTheme.titleSmall)),
          const _KeyRows(),
        ],
      ),
    );
  }
}

/// Opens the same list, where a low window has no room for it.
class KeyListButton extends StatelessWidget {
  const KeyListButton({super.key});

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(8, 0, 8, 12),
    child: TextButton(
      style: TextButton.styleFrom(
        foregroundColor: Theme.of(context).colorScheme.onSurfaceVariant,
        minimumSize: const Size.fromHeight(48),
      ),
      onPressed: () => showKeyList(context),
      child: Row(
        spacing: 16,
        children: [
          const Icon(Icons.keyboard_outlined, size: 24),
          Expanded(child: Text(context.words.keys)),
          const Text('F1'),
        ],
      ),
    ),
  );
}

Future<void> showKeyList(BuildContext context) => showDialog(
  context: context,
  builder: (context) => AlertDialog(
    scrollable: true,
    title: Text(context.words.keys),
    // In small letters too, as the keys cannot scroll this window.
    content: const SizedBox(width: 320, child: _KeyRows()),
    actions: [TextButton(onPressed: () => Navigator.pop(context), child: Text(context.words.close))],
  ),
);

class _KeyRows extends StatelessWidget {
  const _KeyRows();

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final theme = Theme.of(context);
    final isMac = defaultTargetPlatform == TargetPlatform.macOS;
    return Column(
      spacing: 2,
      children: [
        for (final (label, key) in [
          (words.putOnPage, 'Enter'),
          (words.move, words.arrowKeys),
          (words.moveFar, words.arrowKeysWith('Shift')),
          (words.moveALittle, words.arrowKeysWith(isMac ? 'Option' : 'Ctrl')),
          (words.sizeColumn, '+  −'),
          (words.nextItem, 'Tab'),
          (words.editText, 'Enter'),
          (words.delete, 'Delete'),
          (words.toButtons, 'F6'),
        ])
          MergeSemantics(
            child: Row(
              spacing: 8,
              children: [
                Expanded(
                  child: Text(
                    label,
                    style: theme.textTheme.bodySmall?.copyWith(color: theme.colorScheme.onSurfaceVariant),
                  ),
                ),
                Text(key, style: theme.textTheme.bodySmall?.copyWith(fontWeight: FontWeight.w500)),
              ],
            ),
          ),
      ],
    );
  }
}

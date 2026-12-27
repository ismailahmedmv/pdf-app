import 'dart:math';

import 'package:material_ui/material_ui.dart';

import '../tools/document_tools.dart';
import '../words/words.dart';

/// Cards in as many columns as fit, for the tools and other ways to start.
class ToolCards extends StatelessWidget {
  const ToolCards({super.key, required this.cards, this.maxColumns = 3, this.minWidth = 225});

  /// The cards of [tools].
  ToolCards.of(
    Words words,
    List<Tool> tools, {
    super.key,
    required ValueChanged<Tool> onChoose,
    this.maxColumns = 3,
    this.minWidth = 225,
  }) : cards = [
         for (final tool in tools)
           ToolCard(tool.icon, tool.label(words), tool.description(words), onTap: () => onChoose(tool)),
       ];

  final List<Widget> cards;
  final int maxColumns;

  /// Of one card, at the normal size of the letters.
  final double minWidth;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      // Not [TextScaler.scale] with the width: newer Androids hardly enlarge what is large already.
      final width = minWidth * MediaQuery.textScalerOf(context).scale(1);
      final columns = (constraints.maxWidth / width).floor().clamp(1, maxColumns);
      return Column(
        spacing: 12,
        children: [
          for (var start = 0; start < cards.length; start += columns)
            IntrinsicHeight(
              child: Row(
                spacing: 12,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  for (var i = start; i < start + columns; i++)
                    Expanded(child: i < cards.length ? cards[i] : const SizedBox.shrink()),
                ],
              ),
            ),
        ],
      );
    },
  );
}

class ToolCard extends StatelessWidget {
  const ToolCard(this.icon, this.title, this.subtitle, {super.key, required this.onTap});
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card.outlined(
      margin: EdgeInsets.zero,
      clipBehavior: Clip.antiAlias,
      child: MergeSemantics(
        child: Semantics(
          button: true,
          child: InkWell(
            onTap: onTap,
            // Not a [ListTile], which asks for too little height when its text needs more lines.
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Row(
                spacing: 14,
                children: [
                  Icon(icon, color: theme.colorScheme.primary),
                  Expanded(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(title, style: theme.textTheme.bodyLarge),
                        Text(
                          subtitle,
                          style: theme.textTheme.bodyMedium?.copyWith(
                            color: theme.colorScheme.onSurfaceVariant,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// All tools as cards, in their groups.
class ToolCardGroups extends StatelessWidget {
  const ToolCardGroups({super.key, required this.onChoose});
  final ValueChanged<Tool> onChoose;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      for (final group in ToolGroup.values) ...[
        Padding(padding: const EdgeInsets.only(bottom: 12), child: SectionTitle(group.label(context.words))),
        ToolCards.of(context.words, [
          for (final tool in allTools)
            if (tool.group == group) tool,
        ], onChoose: onChoose),
        const SizedBox(height: 28),
      ],
    ],
  );
}

class SectionTitle extends StatelessWidget {
  const SectionTitle(this.text, {super.key});
  final String text;

  @override
  Widget build(BuildContext context) =>
      Semantics(header: true, child: Text(text, style: Theme.of(context).textTheme.titleMedium));
}

/// A row of round buttons for the most used tools. It can be pushed sideways when the letters are too large for it.
class ToolShortcuts extends StatelessWidget {
  const ToolShortcuts({super.key, required this.buttons});
  final List<({IconData icon, String label, VoidCallback onPressed})> buttons;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return LayoutBuilder(
      builder: (context, constraints) {
        final width = max(
          (constraints.maxWidth - 16) / buttons.length,
          60 * MediaQuery.textScalerOf(context).scale(1),
        );
        return SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 8),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (final button in buttons)
                SizedBox(
                  width: width,
                  child: MergeSemantics(
                    child: Semantics(
                      button: true,
                      child: InkWell(
                        borderRadius: BorderRadius.circular(16),
                        onTap: button.onPressed,
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 8),
                          child: Column(
                            spacing: 6,
                            children: [
                              Container(
                                width: 52,
                                height: 52,
                                decoration: BoxDecoration(
                                  color: colors.secondaryContainer,
                                  borderRadius: BorderRadius.circular(16),
                                ),
                                child: Icon(button.icon, color: colors.onSecondaryContainer),
                              ),
                              Text(
                                button.label,
                                textAlign: TextAlign.center,
                                style: theme.textTheme.labelMedium,
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}

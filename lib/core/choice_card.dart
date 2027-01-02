import 'package:material_ui/material_ui.dart';

/// One of a few answers to a question, with a [picture] of what it gives and a [hint].
class ChoiceCard extends StatelessWidget {
  const ChoiceCard({
    super.key,
    required this.picture,
    required this.name,
    required this.hint,
    required this.onTap,
  });
  final Widget picture;
  final String name;
  final String hint;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    // Large letters need the whole width of a small phone.
    final isNarrow = MediaQuery.widthOf(context) < 260 * MediaQuery.textScalerOf(context).scale(1);
    final texts = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 2,
      children: [
        Text(name, style: theme.textTheme.titleMedium),
        Text(hint, style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
      ],
    );
    return Card.outlined(
      margin: EdgeInsets.zero,
      clipBehavior: Clip.antiAlias,
      child: MergeSemantics(
        child: Semantics(
          button: true,
          child: InkWell(
            onTap: onTap,
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: isNarrow
                  ? Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      spacing: 8,
                      children: [picture, texts],
                    )
                  : Row(
                      spacing: 16,
                      children: [
                        picture,
                        Expanded(child: texts),
                      ],
                    ),
            ),
          ),
        ),
      ),
    );
  }
}

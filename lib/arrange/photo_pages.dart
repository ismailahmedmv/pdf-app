import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import 'picture_page.dart';

/// Asks what the pages of photos should look like, or something else with [title] and [text] that has the same answers.
/// Null when the person turns back.
Future<PhotoPages?> askForPhotoPages(BuildContext context, {String? title, String? text}) =>
    showDialog<PhotoPages>(
      context: context,
      builder: (context) {
        final words = context.words;
        return AlertDialog(
          scrollable: true,
          title: Text(title ?? words.photoPagesTitle),
          content: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            spacing: 12,
            children: [
              for (final (pages, name, hint) in [
                (PhotoPages.ownShape, words.photoOwnShape, words.photoOwnShapeHint),
                (PhotoPages.a4, words.photoOnA4, words.photoOnA4Hint),
              ])
                _Choice(pages, name, hint, onTap: () => Navigator.pop(context, pages)),
              // Below them, so that a small phone has a choice in sight.
              if (text != null) Text(text),
            ],
          ),
          actions: [TextButton(onPressed: () => Navigator.pop(context), child: Text(words.cancel))],
        );
      },
    );

class _Choice extends StatelessWidget {
  const _Choice(this.pages, this.name, this.hint, {required this.onTap});
  final PhotoPages pages;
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
                      children: [_Drawing(pages), texts],
                    )
                  : Row(
                      spacing: 16,
                      children: [
                        _Drawing(pages),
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

/// A photo, alone or on its sheet of paper.
class _Drawing extends StatelessWidget {
  const _Drawing(this.pages);
  final PhotoPages pages;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final photo = Container(
      width: 40,
      height: 30,
      color: colors.primaryContainer,
      child: Icon(Icons.landscape_outlined, size: 24, color: colors.onPrimaryContainer),
    );
    return SizedBox(
      width: 42,
      height: 58,
      child: Center(
        child: switch (pages) {
          PhotoPages.ownShape => photo,
          PhotoPages.a4 => DecoratedBox(
            // Paper is white in the dark too.
            decoration: BoxDecoration(
              color: Colors.white,
              border: Border.all(color: colors.outline),
            ),
            child: Center(child: photo),
          ),
        },
      ),
    );
  }
}

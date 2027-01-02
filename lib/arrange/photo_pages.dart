import 'package:material_ui/material_ui.dart';

import '../core/choice_card.dart';
import '../files/reading_memory.dart';
import '../words/words.dart';
import 'picture_page.dart';

/// Asks what the pages of photos should look like, or something else with [title] and [text] that has the same answers.
/// Null when the person turns back. The last answer comes first the next time.
Future<PhotoPages?> askForPhotoPages(BuildContext context, {String? title, String? text}) async {
  final last = readingMemory.current.value.photoPages;
  final answer = await showDialog<PhotoPages>(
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
            for (final pages in {?last, ...PhotoPages.values})
              ChoiceCard(
                picture: _Drawing(pages),
                name: switch (pages) {
                  PhotoPages.ownShape => words.photoOwnShape,
                  PhotoPages.a4 => words.photoOnA4,
                  PhotoPages.letter => words.photoOnLetter,
                },
                hint: switch (pages) {
                  PhotoPages.ownShape => words.photoOwnShapeHint,
                  PhotoPages.a4 => words.photoOnA4Hint,
                  PhotoPages.letter => words.photoOnLetterHint,
                },
                onTap: () => Navigator.pop(context, pages),
              ),
            // Below them, so that a small phone has a choice in sight.
            if (text != null) Text(text),
          ],
        ),
        actions: [TextButton(onPressed: () => Navigator.pop(context), child: Text(words.cancel))],
      );
    },
  );
  if (answer != null && answer != last) {
    // When it cannot be kept, the order is the old one the next time.
    readingMemory.changeSettings((old) => old.copyWith(photoPages: answer)).ignore();
  }
  return answer;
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
          PhotoPages.a4 || PhotoPages.letter => DecoratedBox(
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

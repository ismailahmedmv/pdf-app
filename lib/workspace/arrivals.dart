import 'package:material_ui/material_ui.dart';

import '../arrange/photo_pages.dart';
import '../arrange/picture_page.dart';
import '../core/change_document.dart';
import '../core/pdf_file.dart';
import '../files/incoming_files.dart';
import '../words/words.dart';

/// Says which files from outside cannot be opened, why, and what to do about it.
Future<void> showRefused(BuildContext context, List<RefusedFile> refused) {
  const most = 5;
  final more = refused.length - most;
  final words = context.words;
  return showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: Text(words.refusedTitle(refused.length)),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [
          for (final file in refused.take(most)) Text(file.message(words)),
          if (more > 0) Text(words.refusedMore(more)),
        ],
      ),
      actions: [FilledButton(onPressed: () => Navigator.pop(context), child: Text(words.ok))],
    ),
  );
}

/// What to do with several files where only one is in sight at a time. True to join them, false to open the first, and
/// null for neither.
Future<bool?> askToCombine(BuildContext context, List<PdfFile> files) => askWhich(
  context,
  title: context.words.cameTogetherTitle(files.length),
  text: context.words.cameTogetherText(context.words.apart(files.first.name)),
  no: context.words.openFirst,
  yes: context.words.combineThem,
);

/// Whether to make a PDF from [pictures], which cannot be opened as they are, and with what pages. Null for none.
Future<PhotoPages?> askToUsePictures(BuildContext context, List<PdfFile> pictures) => askForPhotoPages(
  context,
  title: context.words.usePicturesTitle(pictures.length),
  text: context.words.usePicturesText,
);

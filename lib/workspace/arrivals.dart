import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/pdf_file.dart';
import '../files/incoming_files.dart';

/// Says which files from outside cannot be opened, why, and what to do about it.
Future<void> showRefused(BuildContext context, List<RefusedFile> refused) {
  const most = 5;
  final more = refused.length - most;
  return showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: Text(refused.length == 1 ? 'This file cannot be opened' : 'Some files cannot be opened'),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [
          for (final file in refused.take(most)) Text(file.message),
          if (more > 0)
            Text(more == 1 ? 'One more file cannot be opened.' : '$more more files cannot be opened.'),
        ],
      ),
      actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))],
    ),
  );
}

/// What to do with several files where only one is in sight at a time. True to join them, false to open the first, and
/// null for neither.
Future<bool?> askToCombine(BuildContext context, List<PdfFile> files) => askWhich(
  context,
  title: '${files.length} PDFs came together',
  text:
      'This app shows one file at a time. You can open the first one, ${files.first.name}, or combine them all into one '
      'new file. The files themselves stay as they are.',
  no: 'Open the first',
  yes: 'Combine them',
);

/// Whether to make a PDF from [pictures], which cannot be opened as they are.
Future<bool> askToUsePictures(BuildContext context, List<PdfFile> pictures) => askYesOrNo(
  context,
  title: pictures.length == 1
      ? 'Make a PDF from this picture?'
      : 'Make a PDF from these ${pictures.length} pictures?',
  text: 'This app opens only PDFs. It can make a new one with a page for each picture. The pictures stay as they are.',
  no: 'Not now',
  yes: 'Make a PDF',
);

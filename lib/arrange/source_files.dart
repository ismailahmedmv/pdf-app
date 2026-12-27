import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'picture_page.dart';

/// A file whose pages go into another one. A picture is a PDF with one page here.
typedef SourceFile = ({PdfDocument document, PdfFile file, bool isPicture});

/// Opens [picked], and asks for the passwords it needs. Files whose pages cannot go into another file are left
/// out. [notes] gets the reasons, and what else the person should know. The caller must dispose the documents.
Future<List<SourceFile>> openSourceFiles(
  BuildContext context,
  List<PdfFile> picked, {
  required bool arePictures,
  required List<String> notes,
}) async {
  final result = <SourceFile>[];
  final words = context.words;
  for (final file in arePictures ? await _asPdfs(words, picked, notes) : picked) {
    if (!context.mounted) break;
    final opened = await openDocument(context, file, onFailure: notes.add);
    if (opened == null) continue;
    if (arePictures || await _mayGoIntoAnother(words, opened.file, notes)) {
      result.add((document: opened.document, file: opened.file, isPicture: arePictures));
    } else {
      await opened.document.dispose();
    }
  }
  return result;
}

Future<List<PdfFile>> _asPdfs(Words words, List<PdfFile> pictures, List<String> notes) async {
  final converted = <PdfFile>[];
  final failed = <String>[];
  for (final picture in pictures) {
    try {
      converted.add(await pictureAsPdf(picture));
    } on Object {
      failed.add(picture.name);
    }
  }
  if (failed.isNotEmpty) notes.add(words.picturesNotAdded(failed.length, listNames(words, failed)));
  return converted;
}

Future<bool> _mayGoIntoAnother(Words words, PdfFile file, List<String> notes) async {
  final name = words.apart(file.name);
  final PdfFacts facts;
  try {
    facts = await pdfEditor.inspect(file);
  } on PdfEditException {
    notes.add(words.fileNotPrepared(name));
    return false;
  }
  if (facts.isDynamicForm) {
    notes.add(words.fileIsOldForm(name));
    return false;
  }
  if (!facts.allowsArranging) {
    notes.add(words.fileNotArrangeable(name));
    return false;
  }
  if (!facts.allowsPrinting || !facts.allowsCopying) {
    notes.add(words.fileNotCopyable(name));
    return false;
  }
  if (facts.certificateSignatures > 0) {
    notes.add(words.fileIsSigned(name));
  }
  return true;
}

/// What to know when the files [names] are locked and the file that their pages go into is not.
String lostPasswordNote(Words words, List<String> names) =>
    words.passwordGetsLost(names.length, listNames(words, names));

/// `a.pdf, b.pdf and c.pdf`.
String listNames(Words words, List<String> names) {
  final apart = names.map(words.apart).toList();
  final last = apart.removeLast();
  return apart.isEmpty ? last : words.listEnd(apart.join(words.listGap), last);
}

/// Shows [notes], if there are any.
Future<void> showNotes(BuildContext context, List<String> notes) async {
  if (notes.isEmpty) return;
  await showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: Text(context.words.goodToKnow),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [for (final note in notes) Text(note)],
      ),
      actions: [FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.ok))],
    ),
  );
}

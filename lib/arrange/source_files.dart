import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/damage.dart';
import '../core/open_document.dart';
import '../core/owner_password.dart';
import '../core/pdf_file.dart';
import '../core/picture_room.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'picture_page.dart';

/// A file whose pages go into another one. A picture is a PDF with one page here.
typedef SourceFile = ({PdfDocument document, PdfFile file, bool isPicture});

/// Opens [picked], and asks for the passwords it needs. Files whose pages cannot go into another file are left
/// out. [notes] gets the reasons, unless the person knows them, and what else the person should know. The caller must
/// dispose the documents. Pictures come with [photoPages], other files without.
Future<List<SourceFile>> openSourceFiles(
  BuildContext context,
  List<PdfFile> picked, {
  PhotoPages? photoPages,
  required List<String> notes,
}) async {
  final result = <SourceFile>[];
  final words = context.words;
  final arePictures = photoPages != null;
  for (final file in arePictures ? await _asPdfs(words, picked, photoPages, notes) : picked) {
    if (!context.mounted) break;
    var opened = await openDocument(context, file, onFailure: notes.add);
    if (opened == null) continue;
    final usable = arePictures || !context.mounted
        ? opened.file
        : await _asSource(context, opened.file, notes);
    if (!identical(usable, opened.file)) {
      await opened.document.dispose();
      if (usable == null || !context.mounted) continue;
      opened = await openDocument(context, usable, onFailure: notes.add);
      if (opened == null) continue;
    }
    result.add((document: opened.document, file: opened.file, isPicture: arePictures));
  }
  return result;
}

Future<List<PdfFile>> _asPdfs(
  Words words,
  List<PdfFile> pictures,
  PhotoPages pages,
  List<String> notes,
) async {
  final converted = <PdfFile>[];
  final failed = <String>[], tooLarge = <String>[];
  for (final picture in pictures) {
    try {
      converted.add(await pictureAsPdf(picture, pages: pages));
    } on PictureTooLarge {
      tooLarge.add(picture.name);
    } on Object {
      failed.add(picture.name);
    }
  }
  if (failed.isNotEmpty) notes.add(words.picturesNotAdded(failed.length, listNames(words, failed)));
  if (tooLarge.isNotEmpty) notes.add(words.picturesTooLarge(tooLarge.length, listNames(words, tooLarge)));
  return converted;
}

/// [file] without its damaged pages, which cannot go into another file, and with the password of its owner when that
/// limits it. Null when none of it can go there.
Future<PdfFile?> _asSource(BuildContext context, PdfFile file, List<String> notes) async {
  final words = context.words;
  final name = words.apart(file.name);
  final PdfFacts facts;
  try {
    facts = await pdfEditor.inspect(file);
  } on PdfEditException {
    notes.add(words.fileNotPrepared(name));
    return null;
  }
  if (facts.isDynamicForm) {
    notes.add(words.fileIsOldForm(name));
    return null;
  }
  if (!facts.allowsNewPassword) {
    if (!context.mounted) return null;
    final password = await askOwnerPassword(
      context,
      file,
      problem: [words.pagesMustStay(name), if (facts.allowsArranging) words.canAddPages].join(' '),
    );
    if (password == null) return null;
    file = file.withPassword(password);
  }
  if (facts.certificateSignatures > 0) {
    notes.add(words.fileIsSigned(name));
  }
  if (facts.isIncomplete) {
    notes.add(words.fileIncomplete(name));
  }
  return facts.damagedPages.isEmpty ? file : _withoutDamagedPages(words, file, facts, notes);
}

Future<PdfFile?> _withoutDamagedPages(Words words, PdfFile file, PdfFacts facts, List<String> notes) async {
  final damaged = facts.damagedPages.toSet();
  final good = [
    for (var page = 0; page < facts.pageCount; page++)
      if (!damaged.contains(page)) PagePick(source: 0, page: page),
  ];
  final name = words.apart(file.name);
  final pages = namePages(words, facts.damagedPages);
  // A copy without them would have no password.
  if (good.isEmpty || file.password != null) {
    notes.add(words.damagedFileLeftOut(damaged.length, pages, name));
    return null;
  }
  try {
    final bytes = await pdfEditor.arrange(sources: [file], pages: good, keepDocument: false);
    notes.add(words.damagedPagesLeftOut(damaged.length, pages, name));
    return PdfFile(name: file.name, bytes: bytes);
  } on PdfEditException {
    notes.add(words.damagedFileLeftOut(damaged.length, pages, name));
    return null;
  }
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

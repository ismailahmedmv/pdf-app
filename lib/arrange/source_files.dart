import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/damage.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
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
  for (final file in arePictures ? await _asPdfs(picked, notes) : picked) {
    if (!context.mounted) break;
    var opened = await openDocument(context, file, onFailure: notes.add);
    if (opened == null) continue;
    final usable = arePictures ? opened.file : await _asSource(opened.file, notes);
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

Future<List<PdfFile>> _asPdfs(List<PdfFile> pictures, List<String> notes) async {
  final converted = <PdfFile>[];
  final failed = <String>[];
  for (final picture in pictures) {
    try {
      converted.add(await pictureAsPdf(picture));
    } on Object {
      failed.add(picture.name);
    }
  }
  if (failed.isNotEmpty) {
    notes.add(
      '${listNames(failed)} could not be added. '
      '${failed.length == 1 ? 'It may be damaged or not a picture.' : 'They may be damaged or not pictures.'}',
    );
  }
  return converted;
}

/// [file] without its damaged pages, which cannot go into another file. Null when none of it can.
Future<PdfFile?> _asSource(PdfFile file, List<String> notes) async {
  final PdfFacts facts;
  try {
    facts = await pdfEditor.inspect(file);
  } on PdfEditException {
    notes.add('${file.name} could not be prepared for changes, so it was left out.');
    return null;
  }
  if (facts.isDynamicForm) {
    notes.add('${file.name} is an old kind of form (XFA) that cannot be changed here, so it was left out.');
    return null;
  }
  if (!facts.allowsArranging) {
    notes.add('The author of ${file.name} does not allow its pages to be changed, so it was left out.');
    return null;
  }
  if (!facts.allowsPrinting || !facts.allowsCopying) {
    notes.add(
      'The author of ${file.name} does not allow it to be copied or printed, '
      'so its pages cannot go into another file. You can still open it and add other pages to it.',
    );
    return null;
  }
  if (facts.certificateSignatures > 0) {
    notes.add('${file.name} is signed with a certificate. The new file will not count as signed.');
  }
  if (facts.isIncomplete) {
    notes.add('Part of ${file.name} is missing, so its pages may look empty or wrong.');
  }
  return facts.damagedPages.isEmpty ? file : _withoutDamagedPages(file, facts, notes);
}

Future<PdfFile?> _withoutDamagedPages(PdfFile file, PdfFacts facts, List<String> notes) async {
  final damaged = facts.damagedPages.toSet();
  final good = [
    for (var page = 0; page < facts.pageCount; page++)
      if (!damaged.contains(page)) PagePick(source: 0, page: page),
  ];
  final are = damaged.length == 1 ? 'is' : 'are';
  final problem = '${namePages(facts.damagedPages)} of ${file.name} $are damaged';
  // A copy without them would have no password.
  if (good.isEmpty || file.password != null) {
    notes.add('$problem, so the file was left out.');
    return null;
  }
  try {
    final bytes = await pdfEditor.arrange(sources: [file], pages: good, keepDocument: false);
    notes.add('$problem and ${damaged.length == 1 ? 'was' : 'were'} left out.');
    return PdfFile(name: file.name, bytes: bytes);
  } on PdfEditException {
    notes.add('$problem, so the file was left out.');
    return null;
  }
}

/// What to know when the files [names] are locked and the file that their pages go into is not.
String lostPasswordNote(List<String> names) =>
    '${listNames(names)} ${names.length == 1 ? 'has' : 'have'} a password, '
    'but the new file will not be protected.';

String listNames(List<String> names) =>
    names.length < 2 ? names.join() : '${names.take(names.length - 1).join(', ')} and ${names.last}';

/// Shows [notes], if there are any.
Future<void> showNotes(BuildContext context, List<String> notes) async {
  if (notes.isEmpty) return;
  await showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: const Text('Good to know'),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [for (final note in notes) Text(note)],
      ),
      actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))],
    ),
  );
}

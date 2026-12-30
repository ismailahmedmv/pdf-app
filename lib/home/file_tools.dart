import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;

import '../arrange/combine_page.dart';
import '../arrange/photo_pages.dart';
import '../arrange/picture_page.dart';
import '../core/cover.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../files/file_service.dart';
import '../scan/no_scanner_page.dart';
import '../scan/scan_review.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/workspace.dart';

/// Offered beside the files, not among the tools.
final picturesTool = FileTool(
  ToolGroup.pages,
  Icons.add_photo_alternate_outlined,
  (words) => words.toolPictures,
  (words) => words.toolPicturesHint,
);

/// A new file, and the tool to go on with.
typedef _NewFile = ({PdfFile file, DocumentTool? tool});

/// Runs a tool that makes a new file, and opens that file. [first] is the open file, when there is one. With [files] the
/// tool does not ask which files to use, and with [photoPages] not what the pages of photos should look like.
Future<void> startFileTool(
  BuildContext context,
  Workspace workspace,
  FileTool tool, {
  PdfFile? first,
  List<PdfFile>? files,
  PhotoPages? photoPages,
}) async {
  try {
    final made = await switch (tool) {
      _ when tool == scanTool => _scan(context),
      _ when tool == picturesTool => _usePictures(context, files, photoPages),
      _ => _combine(context, first, files),
    };
    if (made != null && context.mounted) {
      await workspace.open(context, made.file, tool: made.tool, isNew: true);
    }
  } on Object {
    if (context.mounted) showMessage(context, context.words.fileNotRead);
  }
}

Future<_NewFile?> _scan(BuildContext context) async {
  try {
    final scan = await showCover(context, context.words.makingPdf, scanPaper);
    return scan == null ? null : (file: scan, tool: scanReviewTool);
  } on ScanException catch (error) {
    if (!context.mounted) return null;
    final takesPictures = await Navigator.push<bool>(
      context,
      MaterialPageRoute(builder: (context) => NoScannerPage(error: error)),
    );
    return (takesPictures ?? false) && context.mounted ? _usePictures(context) : null;
  }
}

Future<_NewFile?> _usePictures(BuildContext context, [List<PdfFile>? files, PhotoPages? photoPages]) async {
  final pictures = files ?? await fileService.pickPictures();
  if (pictures.isEmpty || !context.mounted) return null;
  final look = photoPages ?? await askForPhotoPages(context);
  if (look == null || !context.mounted) return null;
  final pages = <PdfFile>[];
  final unreadable = <String>[];
  final bytes = await showCover(context, context.words.makingPdf, () async {
    for (final picture in pictures) {
      try {
        pages.add(await pictureAsPdf(picture, pages: look));
      } on Object {
        unreadable.add(picture.name);
      }
    }
    return pages.isEmpty ? null : joinPages(pages);
  });
  if (unreadable.isNotEmpty && context.mounted) {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text(context.words.goodToKnow),
        content: Text(
          context.words.picturesLeftOut(unreadable.map(context.words.apart).join(context.words.listGap)),
        ),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.ok))],
      ),
    );
  }
  if (bytes == null) return null;
  final name = pictures.length == 1
      ? '${p.basenameWithoutExtension(pictures.single.name)}.pdf'
      : timedName('Pictures', DateTime.now());
  return (file: PdfFile(name: name, bytes: bytes), tool: pages.length == 1 ? null : arrangeTool);
}

Future<_NewFile?> _combine(BuildContext context, PdfFile? first, List<PdfFile>? files) async {
  final combined = await combineFiles(context, first: first, files: files);
  return combined == null ? null : (file: combined.file, tool: combined.arrangesPages ? arrangeTool : null);
}

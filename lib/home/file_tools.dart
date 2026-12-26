import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;

import '../arrange/picture_page.dart';
import '../core/cover.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../scan/no_scanner_page.dart';
import '../scan/scan_review.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../workspace/workspace.dart';

/// Offered beside the files, not among the tools.
const picturesTool = FileTool(
  ToolGroup.pages,
  Icons.add_photo_alternate_outlined,
  'Make a PDF from pictures',
  'Then put them in order',
);

/// A new file, and the tool to go on with.
typedef _NewFile = ({PdfFile file, DocumentTool? tool});

/// Runs a tool that makes a new file, and opens that file. [first] is the open file, when there is one.
Future<void> startFileTool(BuildContext context, Workspace workspace, FileTool tool, {PdfFile? first}) async {
  try {
    final made = await switch (tool) {
      scanTool => _scan(context),
      picturesTool => _usePictures(context),
      _ => _combine(first),
    };
    if (made != null && context.mounted) {
      await workspace.open(context, made.file, tool: made.tool, isNew: true);
    }
  } on Object {
    if (context.mounted) showMessage(context, 'That file could not be read.');
  }
}

Future<_NewFile?> _scan(BuildContext context) async {
  try {
    final scan = await showCover(context, 'Making your PDF…', scanPaper);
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

Future<_NewFile?> _usePictures(BuildContext context) async {
  final pictures = await fileService.pickPictures();
  if (pictures.isEmpty || !context.mounted) return null;
  final pages = <PdfFile>[];
  final unreadable = <String>[];
  final bytes = await showCover(context, 'Making your PDF…', () async {
    for (final picture in pictures) {
      try {
        pages.add(await pictureAsPdf(picture));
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
        title: const Text('Good to know'),
        content: Text('Left out, because they may be damaged or not pictures: ${unreadable.join(', ')}.'),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))],
      ),
    );
  }
  if (bytes == null) return null;
  final name = pictures.length == 1
      ? '${p.basenameWithoutExtension(pictures.single.name)}.pdf'
      : timedName('Pictures', DateTime.now());
  return (file: PdfFile(name: name, bytes: bytes), tool: pages.length == 1 ? null : arrangeTool);
}

Future<_NewFile?> _combine(PdfFile? first) async {
  final files = [?first, ...await fileService.pickPdfs()];
  if (files.length < 2) return null;
  final pages = [
    for (var i = 0; i < files.length; i++)
      for (var page = 0; page < (await pdfEditor.inspect(files[i])).pageCount; page++)
        PagePick(source: i, page: page),
  ];
  final bytes = await pdfEditor.arrange(sources: files, pages: pages);
  return (file: PdfFile(name: 'Combined.pdf', bytes: bytes), tool: null);
}

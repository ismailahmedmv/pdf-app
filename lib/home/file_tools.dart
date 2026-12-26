import 'package:flutter/widgets.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../workspace/workspace.dart';

/// Runs a tool that makes a new file, and opens that file. [first] is the open file, when there is one.
Future<void> startFileTool(BuildContext context, Workspace workspace, FileTool tool, {PdfFile? first}) async {
  try {
    final file = await (tool == scanTool ? scanPaper() : _combine(first));
    if (file != null && context.mounted) await workspace.open(context, file, isNew: true);
  } on ScanException catch (error) {
    if (context.mounted) showMessage(context, error.message);
  } on Object {
    if (context.mounted) showMessage(context, 'That file could not be read.');
  }
}

Future<PdfFile?> _combine(PdfFile? first) async {
  final files = [?first, ...await fileService.pickPdfs()];
  if (files.length < 2) return null;
  final pages = [
    for (var i = 0; i < files.length; i++)
      for (var page = 0; page < (await pdfEditor.inspect(files[i])).pageCount; page++)
        PagePick(source: i, page: page),
  ];
  return PdfFile(
    name: 'Combined.pdf',
    bytes: await pdfEditor.arrange(sources: files, pages: pages),
  );
}

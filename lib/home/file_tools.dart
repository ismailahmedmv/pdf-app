import 'package:flutter/widgets.dart';

import '../arrange/combine_page.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../workspace/workspace.dart';

/// Runs a tool that makes a new file, and opens that file. [first] is the open file, when there is one.
Future<void> startFileTool(BuildContext context, Workspace workspace, FileTool tool, {PdfFile? first}) async {
  try {
    if (tool == combineTool) {
      final combined = await combineFiles(context, first: first);
      if (combined == null || !context.mounted) return;
      final next = combined.arrangesPages ? arrangeTool : null;
      return await workspace.open(context, combined.file, tool: next, isNew: true);
    }
    final file = await scanPaper();
    if (file != null && context.mounted) await workspace.open(context, file, isNew: true);
  } on ScanException catch (error) {
    if (context.mounted) showMessage(context, error.message);
  } on Object {
    if (context.mounted) showMessage(context, 'That file could not be read.');
  }
}

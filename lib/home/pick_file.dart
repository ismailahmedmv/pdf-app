import '../core/close_page.dart';

import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../files/recent_files.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'file_list.dart';
import 'file_previews.dart';
import 'tool_cards.dart';

/// Asks which file [tool] is for. Null when the person turns back.
Future<PdfFile?> pickFileFor(
  BuildContext context,
  DocumentTool tool, {
  required RecentFiles recentFiles,
  required FilePreviews previews,
}) {
  // With its own messages, because those of the home screen are behind it.
  final page = ScaffoldMessenger(
    child: _PickFilePage(tool: tool, recentFiles: recentFiles, previews: previews),
  );
  if (ScreenKind.of(context) == ScreenKind.phone) {
    return Navigator.push<PdfFile>(
      context,
      MaterialPageRoute(fullscreenDialog: true, builder: (context) => page),
    );
  }
  return showDialog<PdfFile>(
    context: context,
    builder: (context) => Dialog(
      clipBehavior: Clip.antiAlias,
      child: ConstrainedBox(constraints: const BoxConstraints(maxWidth: 560, maxHeight: 680), child: page),
    ),
  );
}

/// What to expect of [tool], for the person who has to choose a file.
String _promise(Words words, DocumentTool tool) => switch (tool) {
  _ when tool == commentTool => words.promiseComment,
  _ when tool == signTool => words.promiseSign,
  _ when tool == editTool => words.promiseEdit,
  _ when tool == arrangeTool => words.promiseArrange,
  _ when tool == cropTool => words.promiseCrop,
  _ when tool == shrinkTool => words.promiseShrink,
  _ when tool == protectTool => words.promiseProtect,
  _ when tool == exportTool => words.promiseExport,
  _ => tool.description(words),
};

class _PickFilePage extends StatefulWidget {
  const _PickFilePage({required this.tool, required this.recentFiles, required this.previews});
  final DocumentTool tool;
  final RecentFiles recentFiles;
  final FilePreviews previews;

  @override
  State<_PickFilePage> createState() => _PickFilePageState();
}

class _PickFilePageState extends State<_PickFilePage> {
  bool _isBusy = false;

  /// Closes the page with the file that [read] gives. Stays when there is none.
  Future<void> _choose(Future<PdfFile?> Function() read) async {
    if (_isBusy) return;
    setState(() => _isBusy = true);
    try {
      final file = await read();
      if (file != null && mounted) closePage(context, file);
    } on Object {
      if (mounted) showMessage(context, context.words.fileNotRead);
    } finally {
      if (mounted) setState(() => _isBusy = false);
    }
  }

  Future<PdfFile?> _openRecent(RecentFile recent) async {
    final file = await widget.recentFiles.open(recent);
    if (file == null && mounted) {
      showMessage(context, context.words.fileGone(context.words.apart(recent.name)));
    }
    return file;
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          tooltip: context.words.close,
          icon: const Icon(Icons.close),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(widget.tool.label(context.words)),
        bottom: _isBusy
            ? const PreferredSize(preferredSize: Size.fromHeight(4), child: LinearProgressIndicator())
            : null,
      ),
      body: SafeArea(
        child: ListenableBuilder(
          listenable: widget.recentFiles,
          builder: (context, _) => CustomScrollView(
            slivers: [
              SliverPadding(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 12),
                sliver: SliverList.list(
                  children: [
                    Semantics(
                      header: true,
                      child: Text(context.words.chooseFile, style: theme.textTheme.titleLarge),
                    ),
                    const SizedBox(height: 8),
                    Text(_promise(context.words, widget.tool)),
                    const SizedBox(height: 12),
                    OutlinedButton.icon(
                      onPressed: () => _choose(fileService.pickPdf),
                      icon: const Icon(Icons.folder_open),
                      label: Text(context.words.browseDevice),
                    ),
                    if (widget.recentFiles.files.isNotEmpty)
                      Padding(
                        padding: const EdgeInsets.only(top: 20),
                        child: SectionTitle(context.words.recent),
                      ),
                  ],
                ),
              ),
              SliverFiles(
                files: widget.recentFiles.files,
                previews: widget.previews,
                onOpen: (recent) => _choose(() => _openRecent(recent)),
              ),
              const SliverPadding(padding: EdgeInsets.only(bottom: 16)),
            ],
          ),
        ),
      ),
    );
  }
}

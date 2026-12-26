import 'package:material_ui/material_ui.dart';

import '../tools/document_tools.dart';
import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Highlight, underline, draw and add notes.
class CommentPage extends StatefulWidget {
  const CommentPage({super.key, required this.file, this.start});
  final WorkingFile file;
  final QuickTool? start;

  @override
  State<CommentPage> createState() => _CommentPageState();
}

class _CommentPageState extends State<CommentPage> {
  @override
  Widget build(BuildContext context) => const ToolFrame(
    title: 'Comment',
    work: null,
    bar: SizedBox.shrink(),
    panel: SizedBox.shrink(),
    child: SizedBox.shrink(),
  );
}

import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../workspace/working_file.dart';

/// The comments in the open file.
class CommentList extends StatefulWidget {
  const CommentList({super.key, required this.file, required this.onOpen});
  final WorkingFile file;
  final ValueChanged<PdfComment> onOpen;

  @override
  State<CommentList> createState() => _CommentListState();
}

class _CommentListState extends State<CommentList> {
  @override
  Widget build(BuildContext context) => const SizedBox.shrink();
}

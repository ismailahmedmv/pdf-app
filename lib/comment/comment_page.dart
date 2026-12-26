import 'package:material_ui/material_ui.dart';

import '../core/pdf_file.dart';

/// Highlight, underline, draw and add notes.
class CommentPage extends StatefulWidget {
  const CommentPage({super.key, required this.file});
  final PdfFile file;

  @override
  State<CommentPage> createState() => _CommentPageState();
}

class _CommentPageState extends State<CommentPage> {
  @override
  Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: Text(widget.file.name)));
}

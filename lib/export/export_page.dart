import 'package:material_ui/material_ui.dart';

import '../core/pdf_file.dart';

/// Saves pages as pictures, or the words as text.
class ExportPage extends StatefulWidget {
  const ExportPage({super.key, required this.file});
  final PdfFile file;

  @override
  State<ExportPage> createState() => _ExportPageState();
}

class _ExportPageState extends State<ExportPage> {
  @override
  Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: Text(widget.file.name)));
}

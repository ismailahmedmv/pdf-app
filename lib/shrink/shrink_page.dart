import 'package:material_ui/material_ui.dart';

import '../core/pdf_file.dart';

/// Makes a smaller copy.
class ShrinkPage extends StatefulWidget {
  const ShrinkPage({super.key, required this.file});
  final PdfFile file;

  @override
  State<ShrinkPage> createState() => _ShrinkPageState();
}

class _ShrinkPageState extends State<ShrinkPage> {
  @override
  Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: Text(widget.file.name)));
}

import 'package:material_ui/material_ui.dart';

import '../core/pdf_file.dart';

/// Shows less of each page.
class CropPage extends StatefulWidget {
  const CropPage({super.key, required this.file});
  final PdfFile file;

  @override
  State<CropPage> createState() => _CropPageState();
}

class _CropPageState extends State<CropPage> {
  @override
  Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: Text(widget.file.name)));
}

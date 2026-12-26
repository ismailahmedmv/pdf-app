import 'package:material_ui/material_ui.dart';

import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Saves pages as pictures, or the words as text.
class ExportPage extends StatefulWidget {
  const ExportPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ExportPage> createState() => _ExportPageState();
}

class _ExportPageState extends State<ExportPage> {
  @override
  Widget build(BuildContext context) =>
      const PanelTool(title: 'Save as pictures or text', actions: [], child: SizedBox.shrink());
}

import 'package:material_ui/material_ui.dart';

import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Makes a smaller copy.
class ShrinkPage extends StatefulWidget {
  const ShrinkPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ShrinkPage> createState() => _ShrinkPageState();
}

class _ShrinkPageState extends State<ShrinkPage> {
  @override
  Widget build(BuildContext context) =>
      const PanelTool(title: 'Make smaller', actions: [], child: SizedBox.shrink());
}

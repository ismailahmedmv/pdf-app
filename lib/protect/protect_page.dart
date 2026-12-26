import 'package:material_ui/material_ui.dart';

import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Adds or removes a password.
class ProtectPage extends StatefulWidget {
  const ProtectPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ProtectPage> createState() => _ProtectPageState();
}

class _ProtectPageState extends State<ProtectPage> {
  @override
  Widget build(BuildContext context) =>
      const PanelTool(title: 'Password', actions: [], child: SizedBox.shrink());
}

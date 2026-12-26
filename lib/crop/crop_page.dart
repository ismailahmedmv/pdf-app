import 'package:material_ui/material_ui.dart';

import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Shows less of each page.
class CropPage extends StatefulWidget {
  const CropPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<CropPage> createState() => _CropPageState();
}

class _CropPageState extends State<CropPage> {
  @override
  Widget build(BuildContext context) => const ToolFrame(
    title: 'Crop pages',
    work: null,
    bar: SizedBox.shrink(),
    panel: SizedBox.shrink(),
    child: SizedBox.shrink(),
  );
}

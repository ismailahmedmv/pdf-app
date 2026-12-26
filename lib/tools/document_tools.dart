import 'package:material_ui/material_ui.dart';

import '../arrange/arrange_page.dart';
import '../comment/comment_page.dart';
import '../crop/crop_page.dart';
import '../export/export_page.dart';
import '../protect/protect_page.dart';
import '../scan/scanner.dart';
import '../shrink/shrink_page.dart';
import '../sign/sign_page.dart';
import '../workspace/working_file.dart';

enum ToolGroup {
  write('Write and mark'),
  pages('Pages'),
  save('Save and protect');

  const ToolGroup(this.label);
  final String label;
}

/// Something the app can do.
sealed class Tool {
  const Tool(this.group, this.icon, this.label, this.description);
  final ToolGroup group;
  final IconData icon;
  final String label;
  final String description;
}

/// A tool for the open file.
class DocumentTool extends Tool {
  const DocumentTool(
    super.group,
    super.icon,
    super.label,
    super.description,
    this.build, {
    this.isPanel = false,
  });

  /// The tool on [file]. It is built again when another [QuickTool] is chosen that belongs to the same tool.
  final Widget Function(WorkingFile file, QuickTool? start) build;

  /// Whether the tool only has choices to make, in a `PanelTool`. The pages stay in view beside it on a wide screen.
  /// Any other tool brings its own pages, in a `ToolFrame`.
  final bool isPanel;
}

/// A tool that makes a new file.
class FileTool extends Tool {
  const FileTool(super.group, super.icon, super.label, super.description);
}

final commentTool = DocumentTool(
  ToolGroup.write,
  Icons.sticky_note_2_outlined,
  'Comment',
  'Notes, highlights and drawings',
  (file, start) => CommentPage(file: file, start: start),
);
final signTool = DocumentTool(
  ToolGroup.write,
  Icons.draw_outlined,
  'Fill in and sign',
  'Type, tick and sign',
  (file, start) => SignPage(file: file, start: start),
);
final arrangeTool = DocumentTool(
  ToolGroup.pages,
  Icons.auto_awesome_motion_outlined,
  'Arrange pages',
  'Move, turn or delete',
  (file, _) => ArrangePage(file: file),
);
const combineTool = FileTool(
  ToolGroup.pages,
  Icons.library_add_outlined,
  'Combine files',
  'Join several into one',
);
final cropTool = DocumentTool(
  ToolGroup.pages,
  Icons.crop,
  'Crop pages',
  'Cut away wide margins',
  (file, _) => CropPage(file: file),
);
const scanTool = FileTool(ToolGroup.pages, Icons.document_scanner_outlined, 'Scan paper', 'Use the camera');
final shrinkTool = DocumentTool(
  ToolGroup.save,
  Icons.compress,
  'Make smaller',
  'Easier to send',
  (file, _) => ShrinkPage(file: file),
  isPanel: true,
);
final protectTool = DocumentTool(
  ToolGroup.save,
  Icons.lock_outline,
  'Password',
  'Add one or remove it',
  (file, _) => ProtectPage(file: file),
  isPanel: true,
);
final exportTool = DocumentTool(
  ToolGroup.save,
  Icons.image_outlined,
  'Save as pictures or text',
  'For other apps',
  (file, _) => ExportPage(file: file),
  isPanel: true,
);

/// In the order in which they are shown.
List<Tool> get allTools => [
  commentTool,
  signTool,
  arrangeTool,
  combineTool,
  cropTool,
  if (canScan) scanTool,
  shrinkTool,
  protectTool,
  exportTool,
];

/// One tap away while reading. Each starts a tool in a certain way.
enum QuickTool {
  note(Icons.sticky_note_2_outlined, 'Comment'),
  highlight(Icons.border_color_outlined, 'Highlight'),
  draw(Icons.gesture, 'Draw'),
  text(Icons.text_fields, 'Text'),
  fill(Icons.draw_outlined, 'Fill in and sign', 'Fill in');

  const QuickTool(this.icon, this.label, [this._shortLabel]);
  final IconData icon;
  final String label;
  final String? _shortLabel;
  String get shortLabel => _shortLabel ?? label;

  DocumentTool get tool => switch (this) {
    note || highlight || draw => commentTool,
    text || fill => signTool,
  };
}

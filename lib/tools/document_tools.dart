import 'package:material_ui/material_ui.dart';

import '../arrange/arrange_page.dart';
import '../comment/comment_page.dart';
import '../crop/crop_page.dart';
import '../edit/edit_page.dart';
import '../export/export_page.dart';
import '../protect/protect_page.dart';
import '../scan/scanner.dart';
import '../shrink/shrink_page.dart';
import '../sign/sign_page.dart';
import '../words/words.dart';
import '../workspace/working_file.dart';

enum ToolGroup {
  write,
  pages,
  save;

  String label(Words words) => switch (this) {
    write => words.groupWrite,
    pages => words.pages,
    save => words.groupSave,
  };
}

/// Something the app can do.
sealed class Tool {
  const Tool(this.group, this.icon, this.label, this.description);
  final ToolGroup group;
  final IconData icon;
  final Wording label;
  final Wording description;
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
  (words) => words.toolComment,
  (words) => words.toolCommentHint,
  (file, start) => CommentPage(file: file, start: start),
);
final signTool = DocumentTool(
  ToolGroup.write,
  Icons.draw_outlined,
  (words) => words.toolSign,
  (words) => words.toolSignHint,
  (file, start) => SignPage(file: file, start: start),
);
final editTool = DocumentTool(
  ToolGroup.write,
  Icons.edit_document,
  (words) => words.toolEdit,
  (words) => words.toolEditHint,
  (file, _) => EditPage(file: file),
);
final arrangeTool = DocumentTool(
  ToolGroup.pages,
  Icons.auto_awesome_motion_outlined,
  (words) => words.toolArrange,
  (words) => words.toolArrangeHint,
  (file, _) => ArrangePage(file: file),
);
final combineTool = FileTool(
  ToolGroup.pages,
  Icons.library_add_outlined,
  (words) => words.toolCombine,
  (words) => words.toolCombineHint,
);
final cropTool = DocumentTool(
  ToolGroup.pages,
  Icons.crop,
  (words) => words.toolCrop,
  (words) => words.toolCropHint,
  (file, _) => CropPage(file: file),
);
final scanTool = FileTool(
  ToolGroup.pages,
  Icons.document_scanner_outlined,
  (words) => words.toolScan,
  (words) => words.toolScanHint,
);
final shrinkTool = DocumentTool(
  ToolGroup.save,
  Icons.compress,
  (words) => words.toolShrink,
  (words) => words.toolShrinkHint,
  (file, _) => ShrinkPage(file: file),
  isPanel: true,
);
final protectTool = DocumentTool(
  ToolGroup.save,
  Icons.lock_outline,
  (words) => words.password,
  (words) => words.toolProtectHint,
  (file, _) => ProtectPage(file: file),
  isPanel: true,
);
final exportTool = DocumentTool(
  ToolGroup.save,
  Icons.image_outlined,
  (words) => words.toolExport,
  (words) => words.toolExportHint,
  (file, _) => ExportPage(file: file),
  isPanel: true,
);

/// In the order in which they are shown.
List<Tool> get allTools => [
  commentTool,
  signTool,
  editTool,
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
  note(Icons.sticky_note_2_outlined),
  highlight(Icons.border_color_outlined),
  draw(Icons.gesture),
  text(Icons.text_fields),
  edit(Icons.edit_document),
  fill(Icons.draw_outlined);

  const QuickTool(this.icon);
  final IconData icon;

  String label(Words words) => switch (this) {
    note => words.toolComment,
    highlight => words.quickHighlight,
    draw => words.quickDraw,
    text => words.quickText,
    edit => words.toolEdit,
    fill => words.toolSign,
  };

  /// Where there is little room.
  String shortLabel(Words words) => switch (this) {
    edit => words.quickEdit,
    fill => words.quickFill,
    _ => label(words),
  };

  DocumentTool get tool => switch (this) {
    note || highlight || draw => commentTool,
    text || fill => signTool,
    edit => editTool,
  };
}

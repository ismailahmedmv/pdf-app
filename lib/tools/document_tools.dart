import 'package:material_ui/material_ui.dart';

import '../arrange/arrange_page.dart';
import '../comment/comment_page.dart';
import '../core/pdf_file.dart';
import '../crop/crop_page.dart';
import '../export/export_page.dart';
import '../protect/protect_page.dart';
import '../shrink/shrink_page.dart';
import '../sign/sign_page.dart';

/// Something the app can do with one open PDF, on a screen of its own.
class DocumentTool {
  const DocumentTool(this.icon, this.label, this.description, this.page);
  final IconData icon;
  final String label;
  final String description;
  final Widget Function(PdfFile file) page;
}

final _comment = DocumentTool(
  Icons.edit_note,
  'Comment',
  'Highlight, draw and add notes',
  (file) => CommentPage(file: file),
);
final _sign = DocumentTool(
  Icons.draw_outlined,
  'Fill in and sign',
  'Type, tick and sign',
  (file) => SignPage(file: file),
);
final _arrange = DocumentTool(
  Icons.auto_awesome_motion_outlined,
  'Arrange pages',
  'Move, turn or delete',
  (file) => ArrangePage(files: [file]),
);

/// Always in sight while reading.
final mainTools = [_comment, _sign, _arrange];

/// Behind 'More tools' while reading.
final moreTools = [
  DocumentTool(Icons.crop, 'Crop pages', 'Hide the edges', (file) => CropPage(file: file)),
  DocumentTool(Icons.compress, 'Make smaller', 'For sending or storing', (file) => ShrinkPage(file: file)),
  DocumentTool(Icons.lock_outline, 'Password', 'Add or remove one', (file) => ProtectPage(file: file)),
  DocumentTool(
    Icons.image_outlined,
    'Save as pictures or text',
    'For use in other apps',
    (file) => ExportPage(file: file),
  ),
];

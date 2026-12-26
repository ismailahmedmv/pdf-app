import 'dart:math';

import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../sign/signature_art.dart';

/// Names for colours, so that nobody has to see them.
const colorNames = {
  0xFFFFD400: 'Yellow',
  0xFF7FD6A4: 'Green',
  0xFF8CC4FF: 'Blue',
  0xFFFF9EB5: 'Pink',
  0xFFC3261F: 'Red',
  0xFF1B45B8: 'Blue',
  0xFF141414: 'Black',
};

/// For highlights and notes.
const lightColors = [0xFFFFD400, 0xFF7FD6A4, 0xFF8CC4FF, 0xFFFF9EB5];

/// For lines.
const inkColors = [0xFFC3261F, 0xFF1B45B8, 0xFF141414];

/// Other apps have colours of their own, which get the name of the nearest one.
String nameOfColor(int color) {
  num away(int other) => [
    for (final shift in const [16, 8, 0]) pow((color >> shift & 255) - (other >> shift & 255), 2),
  ].reduce((sum, part) => sum + part);
  return colorNames[colorNames.keys.reduce((a, b) => away(a) <= away(b) ? a : b)]!;
}

extension CommentLook on CommentKind {
  String get label => switch (this) {
    CommentKind.highlight => 'Highlight',
    CommentKind.underline => 'Underline',
    CommentKind.strikeThrough => 'Strike out',
    CommentKind.drawing => 'Drawing',
    CommentKind.note => 'Note',
    CommentKind.other => 'Comment',
  };

  IconData get icon => switch (this) {
    CommentKind.highlight => Icons.border_color_outlined,
    CommentKind.underline => Icons.format_underlined,
    CommentKind.strikeThrough => Icons.format_strikethrough,
    CommentKind.drawing => Icons.gesture,
    CommentKind.note => Icons.sticky_note_2_outlined,
    CommentKind.other => Icons.comment_outlined,
  };

  /// Whether it marks text.
  bool get isMark =>
      this == CommentKind.highlight || this == CommentKind.underline || this == CommentKind.strikeThrough;

  List<int> get colors => this == CommentKind.highlight || this == CommentKind.note ? lightColors : inkColors;
}

/// The colour of a comment for an icon on the panels of the app, dark or light enough to be seen there.
Color iconColor(int color, Brightness brightness) {
  final hsl = HSLColor.fromColor(Color(color));
  final lightness = brightness == Brightness.light
      ? hsl.lightness.clamp(0.0, 0.36)
      : hsl.lightness.clamp(0.65, 1.0);
  return hsl.withLightness(lightness).toColor();
}

/// Draws [comment] as the engine draws it into the file. [canvas] is scaled to points.
void paintComment(Canvas canvas, PdfComment comment) {
  final color = Color(comment.color);
  final pen = Paint()
    ..color = color
    ..style = PaintingStyle.stroke
    ..strokeWidth = comment.strokeWidth
    ..strokeCap = StrokeCap.round
    ..strokeJoin = StrokeJoin.round;
  switch (comment.kind) {
    case CommentKind.highlight:
      final marker = Paint()
        ..color = color
        ..blendMode = BlendMode.multiply;
      for (final line in comment.lines) {
        canvas.drawRect(line, marker);
      }
    case CommentKind.underline || CommentKind.strikeThrough:
      final height = comment.kind == CommentKind.underline ? 0.92 : 0.56;
      for (final line in comment.lines) {
        final y = line.top + line.height * height;
        pen
          ..strokeWidth = (line.height * 0.06).clamp(0.5, 6)
          ..strokeCap = StrokeCap.butt;
        canvas.drawLine(Offset(line.left, y), Offset(line.right, y), pen);
      }
    case CommentKind.drawing:
      for (final stroke in comment.strokes) {
        if (stroke.length == 1) {
          canvas.drawCircle(stroke.single, comment.strokeWidth / 2, Paint()..color = color);
        } else {
          canvas.drawPath(DrawnSignature.smoothPath(stroke), pen);
        }
      }
    case CommentKind.note:
      _paintNote(canvas, comment.rect, color);
    case CommentKind.other:
      break;
  }
}

/// A speech bubble with lines of writing in it.
void _paintNote(Canvas canvas, Rect box, Color color) {
  final ink = color.computeLuminance() < 0.12
      ? Colors.white
      : Color.from(alpha: 1, red: color.r * 0.3, green: color.g * 0.3, blue: color.b * 0.3);
  final pen = Paint()
    ..color = ink
    ..style = PaintingStyle.stroke
    ..strokeWidth = 1
    ..strokeCap = StrokeCap.round
    ..strokeJoin = StrokeJoin.round;
  final bubble = Path()
    ..moveTo(4, 1)
    ..lineTo(16, 1)
    ..quadraticBezierTo(19, 1, 19, 4)
    ..lineTo(19, 12)
    ..quadraticBezierTo(19, 15, 16, 15)
    ..lineTo(10, 15)
    ..lineTo(5, 19)
    ..lineTo(5, 15)
    ..lineTo(4, 15)
    ..quadraticBezierTo(1, 15, 1, 12)
    ..lineTo(1, 4)
    ..quadraticBezierTo(1, 1, 4, 1)
    ..close();
  canvas
    ..save()
    ..translate(box.left, box.top)
    ..scale(box.width / 20, box.height / 20)
    ..drawPath(bubble, Paint()..color = color)
    ..drawPath(bubble, pen);
  for (final (y, end) in const [(5.0, 15.0), (8.0, 15.0), (11.0, 11.0)]) {
    canvas.drawLine(Offset(5, y), Offset(end, y), pen);
  }
  canvas.restore();
}

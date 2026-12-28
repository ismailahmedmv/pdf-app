import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

/// Marks on the page what is being read aloud.
class SpokenMark {
  /// Page number, counting from 1.
  int page = 0;
  List<PdfRect> lines = const [];

  /// Whether the pages are dark.
  bool isDark = false;

  void paint(Canvas canvas, Rect pageRect, PdfPage page) {
    if (page.pageNumber != this.page) return;
    final paint = Paint()..color = isDark ? const Color(0x66FF8F8A) : const Color(0x40E0243C);
    for (final line in lines) {
      final rect = line.toRectInDocument(page: page, pageRect: pageRect);
      canvas.drawRRect(RRect.fromRectAndRadius(rect.inflate(2), const Radius.circular(3)), paint);
    }
  }
}

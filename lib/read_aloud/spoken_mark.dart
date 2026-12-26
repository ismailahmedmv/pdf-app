import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

/// Marks on the page what is being read aloud.
class SpokenMark {
  /// Page number, counting from 1.
  int page = 0;
  List<PdfRect> lines = const [];

  void paint(Canvas canvas, Rect pageRect, PdfPage page) {
    if (page.pageNumber != this.page) return;
    // Pages stay white in both themes, so one colour suits both.
    final paint = Paint()..color = const Color(0x5500B8A9);
    for (final line in lines) {
      final rect = line.toRectInDocument(page: page, pageRect: pageRect);
      canvas.drawRRect(RRect.fromRectAndRadius(rect.inflate(2), const Radius.circular(3)), paint);
    }
  }
}

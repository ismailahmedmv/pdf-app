import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

/// Stacks the pages with all of them drawn equally wide, so that a sideways
/// page in the middle of a file does not make the others small.
class EvenWidthLayout extends PdfPageLayoutStrategy {
  const EvenWidthLayout();

  static const _pageWidth = 612.0;
  static const _gap = 8.0;

  @override
  PdfPageLayout resolve(PdfPageLayoutContext context) {
    final rects = <Rect>[];
    var top = _gap;
    for (final page in context.pages) {
      final height = page.height * _pageWidth / page.width;
      rects.add(Rect.fromLTWH(_gap, top, _pageWidth, height));
      top += height + _gap;
    }
    return PdfPageLayout(
      pageLayouts: rects,
      documentSize: Size(_pageWidth + 2 * _gap, top),
      margin: _gap,
      primaryAxis: Axis.vertical,
    );
  }

  @override
  bool operator ==(Object other) => other is EvenWidthLayout;

  @override
  int get hashCode => (EvenWidthLayout).hashCode;
}

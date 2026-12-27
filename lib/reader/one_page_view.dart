import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

/// Swiping sideways turns pages on phones and tablets. On computers pages turn up and down, because a mouse wheel
/// does too.
Axis get pageTurnAxis =>
    defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS
    ? Axis.horizontal
    : Axis.vertical;

/// Shows each page whole, one at a time.
PdfPageLayoutStrategy get onePageLayout =>
    SequentialPagesLayout(fitMode: PdfFitMode.fit, scrollDirection: pageTurnAxis);

/// Moves [view] the least that keeps it on [page]. Where the page is smaller, it comes in the middle.
Rect keepOnPage(Rect view, Rect page) {
  double shift(double viewStart, double viewEnd, double pageStart, double pageEnd) {
    if (viewEnd - viewStart >= pageEnd - pageStart) return (pageStart + pageEnd - viewStart - viewEnd) / 2;
    if (viewStart < pageStart) return pageStart - viewStart;
    return viewEnd > pageEnd ? pageEnd - viewEnd : 0;
  }

  return view.translate(
    shift(view.left, view.right, page.left, page.right),
    shift(view.top, view.bottom, page.top, page.bottom),
  );
}

/// Where [view] is after a move by [step], or null when it is at that edge of [page] already.
Rect? moveOnPage(Rect view, Rect page, Offset step) {
  final moved = keepOnPage(view.shift(step), page);
  return (moved.topLeft - view.topLeft).distance < 0.5 ? null : moved;
}

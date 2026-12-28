import 'dart:math';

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
class OnePageLayout extends SequentialPagesLayout {
  OnePageLayout({this.room = EdgeInsets.zero})
    : super(fitMode: PdfFitMode.fit, scrollDirection: pageTurnAxis);

  /// What the bars have left free above and below when they went. Pages use it to be larger. One that is as wide as the
  /// view already stays where it was.
  final EdgeInsets room;

  @override
  PdfPageLayout resolve(PdfPageLayoutContext context) {
    final layout = super.resolve(context);
    // Pages that turn up and down have to be in the middle.
    if (scrollDirection == Axis.vertical) return layout;
    Rect place(Rect page) {
      final free = max(0.0, (layout.documentSize.height - page.height) / 2 - layout.margin);
      return page.translate(0, ((room.top - room.bottom) / 2).clamp(-free, free));
    }

    return PdfPageLayout(
      pageLayouts: layout.pageLayouts.map(place).toList(),
      documentSize: layout.documentSize,
      margin: layout.margin,
      fitMode: fitMode,
      primaryAxis: scrollDirection,
    );
  }

  @override
  bool operator ==(Object other) => other is OnePageLayout && super == other && other.room == room;

  @override
  int get hashCode => Object.hash(super.hashCode, room);
}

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

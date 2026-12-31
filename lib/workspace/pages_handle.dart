import 'dart:math';

import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';
import '../reader/even_width_layout.dart';

/// Lets the controls around the pages move and zoom them. For the pages of any tool.
class PagesHandle {
  PagesHandle(this.viewer, this.document, {int page = 1, this._onFit})
    : page = ValueNotifier(page.clamp(1, document.pages.length));

  final PdfViewerController viewer;
  final PdfDocument document;

  /// The page in view, counted from 1. Whoever shows the viewer keeps it up to date.
  final ValueNotifier<int> page;
  final VoidCallback? _onFit;

  int get pageCount => document.pages.length;

  /// The quick bar lies over the pages of a wide screen. This much stays free for it at each side.
  static const roomForQuickBar = 76.0;
  double _sides = 0;

  /// Whoever shows the viewer calls this before it is laid out, and again when the screen has changed.
  void fitOn(ScreenKind kind) => _sides = kind == ScreenKind.phone ? 0 : roomForQuickBar;

  /// Pages are not wider than this at first, which is a little more than an A4 page on paper. Longer lines are hard
  /// to read.
  static const _readingWidth = 900.0;

  /// Shows the full width.
  double get widthZoom => (viewer.viewSize.width - 2 * _sides) / viewer.documentSize.width;

  /// For pages that nobody has zoomed yet.
  double get startZoom => min(widthZoom, _readingWidth / EvenWidthLayout.pageWidth);

  /// Nearly the same, and never more, for a view of this width that has not laid out its pages yet. They have a little
  /// room at both sides. The view can be nothing wide for a moment.
  double startZoomIn(double viewWidth) => ((viewWidth - 2 * _sides) / (EvenWidthLayout.pageWidth + 20)).clamp(
    0.25,
    _readingWidth / EvenWidthLayout.pageWidth,
  );

  /// The viewer calls itself ready before it has laid out its pages, and has a page in view only after that. Moving it
  /// earlier fails.
  bool get canMove => viewer.isReady && viewer.pageNumber != null;

  /// How large the page in view is, where 100 is its size on paper. Null while there is nothing to see.
  int? get percent {
    if (!canMove) return null;
    if (page.value > viewer.layout.pageLayouts.length) return null;
    final onScreen = viewer.layout.pageLayouts[page.value - 1].width * viewer.currentZoom;
    return (onScreen / (document.pages[page.value - 1].width * 96 / 72) * 100).round();
  }

  void zoomIn() {
    if (canMove) viewer.zoomUp();
  }

  void zoomOut() {
    if (canMove) viewer.zoomDown();
  }

  /// Shows the full width.
  void fit() {
    if (!canMove) return;
    if (_onFit != null) return _onFit();
    viewer.goTo(
      viewer.calcMatrixFor(
        Offset(viewer.documentSize.width / 2, viewer.visibleRect.center.dy),
        zoom: widthZoom,
      ),
    );
  }

  void goToPage(int page) {
    if (!canMove || page < 1 || page > pageCount) return;
    viewer.goToPage(pageNumber: page, anchor: PdfPageAnchor.top);
  }

  /// Where [turn] is going.
  int? _next;

  /// Goes on by this many pages, or back. Quick presses add up, because the page in view follows only half way.
  Future<void> turn(int pages) async {
    final next = (_next ?? page.value) + pages;
    if (!canMove || next < 1 || next > pageCount) return;
    _next = next;
    try {
      await viewer.goToPage(
        pageNumber: next,
        anchor: PdfPageAnchor.top,
        duration: const Duration(milliseconds: 100),
      );
    } finally {
      if (_next == next) _next = null;
    }
  }

  void goToEnd() {
    if (canMove) viewer.goToPage(pageNumber: pageCount, anchor: viewer.params.pageAnchorEnd);
  }

  /// Follows a contents entry or link, keeping the zoom the person chose.
  void goToDest(PdfDest dest) {
    if (!canMove || dest.pageNumber < 1 || dest.pageNumber > pageCount) return;
    final params = dest.params;
    final hasPosition = params != null && params.length >= 2 && params[1] != null;
    if (dest.command == PdfDestCommand.xyz && hasPosition) {
      viewer.goToDest(PdfDest(dest.pageNumber, PdfDestCommand.xyz, [params[0], params[1], 0]));
    } else if (dest.command == PdfDestCommand.fitH || dest.command == PdfDestCommand.fitBH) {
      viewer.goToDest(dest);
    } else {
      goToPage(dest.pageNumber);
    }
  }

  void dispose() => page.dispose();
}

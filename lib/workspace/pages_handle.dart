import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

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

  /// How large the page in view is, where 100 is its size on paper. Null while there is nothing to see.
  int? get percent {
    if (!viewer.isReady || page.value > viewer.layout.pageLayouts.length) return null;
    final onScreen = viewer.layout.pageLayouts[page.value - 1].width * viewer.currentZoom;
    return (onScreen / (document.pages[page.value - 1].width * 96 / 72) * 100).round();
  }

  void zoomIn() {
    if (viewer.isReady) viewer.zoomUp();
  }

  void zoomOut() {
    if (viewer.isReady) viewer.zoomDown();
  }

  /// Shows the full width.
  void fit() {
    if (!viewer.isReady) return;
    if (_onFit != null) return _onFit();
    viewer.goTo(
      viewer.calcMatrixFor(
        Offset(viewer.documentSize.width / 2, viewer.visibleRect.center.dy),
        zoom: viewer.viewSize.width / viewer.documentSize.width,
      ),
    );
  }

  void goToPage(int page) {
    if (!viewer.isReady || page < 1 || page > pageCount) return;
    viewer.goToPage(pageNumber: page, anchor: PdfPageAnchor.top);
  }

  /// Follows a contents entry or link, keeping the zoom the person chose.
  void goToDest(PdfDest dest) {
    if (!viewer.isReady || dest.pageNumber < 1 || dest.pageNumber > pageCount) return;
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

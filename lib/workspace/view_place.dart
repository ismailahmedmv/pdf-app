import 'dart:math';

import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

/// The part of the pages that is in view, so that another view of the same file can start there.
@immutable
class ViewPlace {
  const ViewPlace({required this.page, required this.centre, required this.pageWidth});

  /// Null while the viewer is not ready. [zoom] is the one to go on with, when it is not that of [viewer].
  static ViewPlace? of(PdfViewerController viewer, {double? zoom}) {
    final page = viewer.isReady ? viewer.pageNumber : null;
    if (page == null || page > viewer.layout.pageLayouts.length) return null;
    final place = viewer.layout.pageLayouts[page - 1];
    final centre = viewer.visibleRect.center - place.topLeft;
    return ViewPlace(
      page: page,
      centre: Offset(centre.dx / place.width, centre.dy / place.height),
      pageWidth: place.width * (zoom ?? viewer.currentZoom),
    );
  }

  /// Counted from 1.
  final int page;

  /// The middle of the view, as a part of the page's width and height.
  final Offset centre;

  /// On the screen.
  final double pageWidth;

  /// Shows the same part in [viewer], a little smaller when there is less room for it.
  void show(PdfViewerController viewer) {
    if (!viewer.isReady) return;
    final index = min(page, viewer.layout.pageLayouts.length) - 1;
    final place = viewer.layout.pageLayouts[index];
    final width = min(pageWidth, max(viewer.viewSize.width, pageWidth / 2));
    final matrix = viewer.calcMatrixFor(
      place.topLeft + Offset(centre.dx * place.width, centre.dy * place.height),
      zoom: width / place.width,
    );
    viewer.goTo(viewer.makeMatrixInSafeRange(matrix), duration: Duration.zero);
  }
}

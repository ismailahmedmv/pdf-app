import 'dart:math';

import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

/// Where the pages are, in the view that shows them. Pages count from 0, and places on them are in points.
class PagePlaces {
  const PagePlaces(this._viewer, this._document);
  final PdfViewerController _viewer;
  final PdfDocument _document;

  List<Rect> get _pages => _viewer.layout.pageLayouts;

  /// How much larger a page is among the others than on paper. All are shown equally wide.
  double _scaleOf(int page) => _pages[page].width / _document.pages[page].width;

  /// Screen pixels in one point.
  double scaleOf(int page) => _scaleOf(page) * _viewer.currentZoom;

  /// [rect] on [page], among all pages.
  Rect inDocument(int page, Rect rect) {
    final scale = _scaleOf(page);
    return _pages[page].topLeft + rect.topLeft * scale & rect.size * scale;
  }

  /// [rect] on [page], in the view.
  Rect inView(int page, Rect rect) => MatrixUtils.transformRect(_viewer.value, inDocument(page, rect));

  /// The middle of what is in sight of [page], and of the whole page when none of it is.
  Offset middleInSight(int page) {
    final whole = _pages[page];
    final seen = whole.intersect(_viewer.visibleRect);
    return ((seen.isEmpty ? whole : seen).center - whole.topLeft) / _scaleOf(page);
  }

  /// The page below [point] in the view, or the one nearest to it, and that place on it.
  (int, Offset) at(Offset point) {
    final place = MatrixUtils.transformPoint(Matrix4.inverted(_viewer.value), point);
    var nearest = 0;
    var shortest = double.infinity;
    for (final (page, Rect(:left, :top, :right, :bottom)) in _pages.indexed) {
      final beside = Offset(place.dx.clamp(left, right), place.dy.clamp(top, bottom));
      final distance = (place - beside).distanceSquared;
      if (distance >= shortest) continue;
      nearest = page;
      shortest = distance;
    }
    return (nearest, (place - _pages[nearest].topLeft) / _scaleOf(nearest));
  }

  /// Scrolls until [rect] on [page] is in view. On a small screen, zooms in until letters of [fontSize] can be read.
  ///
  /// When it does not fit, [end] is what has to be in sight, such as the cursor.
  void show(int page, Rect rect, {double fontSize = double.infinity, Rect? end}) {
    if (!_viewer.isReady) return;
    const margin = 16.0, readable = 15.0;
    final view = _viewer.viewSize;
    final place = inDocument(page, rect);
    final target = inDocument(page, end ?? rect);
    final perPoint = _scaleOf(page);
    final current = _viewer.currentZoom;
    final zoom = max(current, readable / (fontSize * perPoint));
    final space = Size(view.width / zoom, view.height / zoom), edge = margin / zoom;
    double middle(double start, double end, double from, double to, double size, double now) {
      final isWhole = end - start + edge * 2 <= size;
      final (first, last) = isWhole ? (start, end) : (from, to);
      // Stays where it is as far as it can.
      return now.clamp(last + edge - size / 2, max(last + edge - size / 2, first - edge + size / 2));
    }

    final now = _viewer.visibleRect.center;
    final center = Offset(
      middle(place.left, place.right, target.left, target.right, space.width, now.dx),
      middle(place.top, place.bottom, target.top, target.bottom, space.height, now.dy),
    );
    if (zoom == current && (center - now).distance * zoom < 1) return;
    _viewer.goTo(_viewer.makeMatrixInSafeRange(_viewer.calcMatrixFor(center, zoom: zoom)));
  }

  /// Moves what is in view, as far as there is more to see.
  void scrollBy(Offset distance) =>
      _viewer.value = Matrix4.translationValues(-distance.dx, -distance.dy, 0).multiplied(_viewer.value);
}

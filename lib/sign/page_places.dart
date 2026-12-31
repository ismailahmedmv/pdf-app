import 'dart:math';

import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

/// Where the pages are, in the view that shows them. Pages count from 0, and places on them are in points.
class PagePlaces {
  PagePlaces(this._viewer, this._document);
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

  /// The zoom from before letters were enlarged for typing, and the one with which they can be read.
  ({double before, double after})? _enlarged;

  /// Changes with every zoom, and is null after the last one.
  Object? _zooming;

  /// The zoom that the person has chosen. One that only makes letters large enough for typing does not count.
  double get chosenZoom => switch (_enlarged) {
    (:final before, :final after) when _zooming != null || (_viewer.currentZoom / after - 1).abs() < 0.001 =>
      before,
    _ => _viewer.currentZoom,
  };

  /// The zoom to which letters are being enlarged, and the one of the view when they are not.
  double get nextZoom => _zooming == null ? _viewer.currentZoom : _enlarged!.after;

  int _moves = 0;

  /// Whether some of [rect] on [page] was in sight, or on its way there, when the view had the size [before].
  ///
  /// The person can type in a line and look at something else meanwhile. Then nothing should bring the line back.
  bool wasInSight(int page, Rect rect, Size before) {
    if (!_viewer.isReady) return false;
    final seen = _viewer.visibleRect.topLeft & before / _viewer.currentZoom;
    return _moves > 0 || seen.overlaps(inDocument(page, rect));
  }

  /// Moves [center] into the middle of the view. A larger [zoom] than now is one that the person has not chosen.
  Future<void> goTo(Offset center, {required double zoom}) async {
    final isLarger = zoom > _viewer.currentZoom;
    final run = Object();
    if (isLarger) {
      _enlarged = (before: chosenZoom, after: zoom);
      _zooming = run;
    }
    _moves++;
    await _viewer.goTo(_viewer.makeMatrixInSafeRange(_viewer.calcMatrixFor(center, zoom: zoom)));
    _moves--;
    if (_zooming == run) _zooming = null;
  }

  /// How much stays free between something [height] pixels high and the edges of a view of [viewHeight]. The keyboard
  /// leaves hardly more than one line on a phone that lies on its side.
  static double marginFor(double height, {required double viewHeight}) =>
      ((viewHeight - height) / 2).clamp(0, 16);

  /// Scrolls until [rect] on [page] is in view. On a small screen, zooms in until letters of [fontSize] can be read.
  /// Without it, only a zoom that is on its way goes on.
  ///
  /// When it does not fit, [end] is what has to be in sight, such as the cursor.
  void show(int page, Rect rect, {double? fontSize, Rect? end}) {
    if (!_viewer.isReady) return;
    const margin = 16.0, readable = 15.0;
    final view = _viewer.viewSize;
    final place = inDocument(page, rect);
    final target = inDocument(page, end ?? rect);
    final current = _viewer.currentZoom;
    final zoom = fontSize == null ? nextZoom : max(current, readable / (fontSize * _scaleOf(page)));
    final space = Size(view.width / zoom, view.height / zoom);
    double middle(double start, double end, double from, double to, double size, double now, double margin) {
      final edge = margin / zoom;
      final isWhole = end - start + edge * 2 <= size;
      final (first, last) = isWhole ? (start, end) : (from, to);
      // Stays where it is as far as it can.
      return now.clamp(last + edge - size / 2, max(last + edge - size / 2, first - edge + size / 2));
    }

    final now = _viewer.visibleRect.center;
    final center = Offset(
      middle(place.left, place.right, target.left, target.right, space.width, now.dx, margin),
      middle(
        place.top,
        place.bottom,
        target.top,
        target.bottom,
        space.height,
        now.dy,
        marginFor(target.height * zoom, viewHeight: view.height),
      ),
    );
    if (zoom == current && (center - now).distance * zoom < 1) return;
    goTo(center, zoom: zoom).ignore();
  }

  /// Moves what is in view, as far as there is more to see.
  void scrollBy(Offset distance) =>
      _viewer.value = Matrix4.translationValues(-distance.dx, -distance.dy, 0).multiplied(_viewer.value);
}

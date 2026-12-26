import 'dart:math';
import 'dart:ui';

/// Where the pictures are in the grid. The grid is regular, so positions are
/// worked out instead of measured, which also covers pages not built yet.
///
/// Points are relative to the top left of the visible area, and [scroll] is
/// how far the grid is scrolled.
class GridGeometry {
  GridGeometry({
    required this.width,
    required this.count,
    required double minTileWidth,
    required double captionHeight,
    this.isRightToLeft = false,
  }) {
    columns = max(1, (width - 2 * padding + gap) ~/ (minTileWidth + gap));
    tileWidth = max(1, (width - 2 * padding - (columns - 1) * gap) / columns);
    tileHeight = tileWidth * 1.3 + captionHeight;
  }

  static const padding = 16.0;
  static const gap = 12.0;

  final double width;
  final int count;
  final bool isRightToLeft;
  late final int columns;
  late final double tileWidth;
  late final double tileHeight;

  double get _rowStep => tileHeight + gap;
  double get _columnStep => tileWidth + gap;
  double _fromStart(Offset point) => (isRightToLeft ? width - point.dx : point.dx) - padding;

  double rowTop(int index) => padding + index ~/ columns * _rowStep;

  /// The page under [point], or null between pages.
  int? indexAt(Offset point, double scroll) {
    final x = _fromStart(point);
    final y = point.dy + scroll - padding;
    if (x < 0 || y < 0 || x % _columnStep > tileWidth || y % _rowStep > tileHeight) return null;
    final column = x ~/ _columnStep;
    final index = y ~/ _rowStep * columns + column;
    return column < columns && index < count ? index : null;
  }

  /// The gap nearest to [point] for dropping pages, and where to mark it.
  ({int slot, Rect marker}) dropAt(Offset point, double scroll) {
    final lastRow = max(0, (count - 1) ~/ columns);
    final wantedRow = ((point.dy + scroll - padding + gap / 2) / _rowStep).floor();
    final row = wantedRow.clamp(0, lastRow);
    final pagesInRow = min(columns, count - row * columns);
    final column = wantedRow > lastRow
        ? pagesInRow
        : (_fromStart(point) / _columnStep).round().clamp(0, pagesInRow);
    final x = padding + column * _columnStep - gap / 2;
    return (
      slot: row * columns + column,
      marker: Rect.fromCenter(
        center: Offset(isRightToLeft ? width - x : x, padding + row * _rowStep + tileHeight / 2 - scroll),
        width: 4,
        height: tileHeight,
      ),
    );
  }
}

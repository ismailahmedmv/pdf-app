/// Converts between PDF page space and the page as the person sees it: in
/// points from the top left, after the page's own rotation.
class PageGeometry {
  const PageGeometry({
    required this.left,
    required this.bottom,
    required this.right,
    required this.top,
    required this.quarterTurns,
  });

  /// The visible box, in PDF page space, where y goes up.
  final double left;
  final double bottom;
  final double right;
  final double top;

  /// How far the page is turned clockwise when shown.
  final int quarterTurns;

  /// From the page as seen to PDF page space.
  (double, double) toPage(double x, double y) => switch (quarterTurns % 4) {
    0 => (left + x, top - y),
    1 => (left + y, bottom + x),
    2 => (right - x, bottom + y),
    _ => (right - y, top - x),
  };

  /// From PDF page space to the page as seen.
  (double, double) toDisplay(double x, double y) => switch (quarterTurns % 4) {
    0 => (x - left, top - y),
    1 => (y - bottom, x - left),
    2 => (right - x, y - bottom),
    _ => (top - y, right - x),
  };

  double get displayWidth => quarterTurns.isEven ? right - left : top - bottom;
  double get displayHeight => quarterTurns.isEven ? top - bottom : right - left;

  /// Converts a PDF rectangle to displayed left, top, width and height.
  List<double> displayRect(double left, double bottom, double right, double top) {
    final (x1, y1) = toDisplay(left, bottom);
    final (x2, y2) = toDisplay(right, top);
    return [x1 < x2 ? x1 : x2, y1 < y2 ? y1 : y2, (x1 - x2).abs(), (y1 - y2).abs()];
  }

  /// The PDF matrix that puts a picture in the displayed rectangle, upright.
  List<double> pictureMatrix(double x, double y, double width, double height) {
    final (originX, originY) = toPage(x, y + height);
    final (rightX, rightY) = toPage(x + width, y + height);
    final (upX, upY) = toPage(x, y);
    return [rightX - originX, rightY - originY, upX - originX, upY - originY, originX, originY];
  }
}

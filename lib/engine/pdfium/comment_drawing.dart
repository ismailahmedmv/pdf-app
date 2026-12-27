import 'page_geometry.dart';

/// Writes the instructions that draw a comment, so that every reader shows it
/// alike. Points are those of the page as the person sees it.
class CommentDrawing {
  CommentDrawing(this._geometry);

  /// For a drawing that stays upright when the page is turned. [x] and [y] stay in place.
  factory CommentDrawing.upright(PageGeometry geometry, double x, double y) {
    final (pageX, pageY) = geometry.toPage(x, y);
    final left = pageX - x, top = pageY + y;
    return CommentDrawing(PageGeometry(left: left, bottom: top, right: left, top: top, quarterTurns: 0));
  }

  final PageGeometry _geometry;
  final _instructions = StringBuffer();
  var _last = (0.0, 0.0);
  double? _left, _bottom, _right, _top;

  /// The instructions, in PDF page space.
  @override
  String toString() => '$_instructions';

  /// Left, top, right and bottom of everything drawn, in PDF page space.
  List<double> get bounds => [_left!, _top!, _right!, _bottom!];

  /// Text under a mark keeps its place, so the boxes around it count as drawn too.
  void makeRoomFor(double x, double y, {double margin = 0}) {
    final (pageX, pageY) = _geometry.toPage(x, y);
    double lower(double? a, double b) => a == null || b < a ? b : a;
    double higher(double? a, double b) => a == null || b > a ? b : a;
    _left = lower(_left, pageX - margin);
    _bottom = lower(_bottom, pageY - margin);
    _right = higher(_right, pageX + margin);
    _top = higher(_top, pageY + margin);
  }

  void drawStrokes(List<List<double>> strokes, int color, double width) {
    _write('${_rgb(color)} RG ${_number(width)} w 1 J 1 j');
    for (final stroke in strokes) {
      for (var i = 0; i < stroke.length; i += 2) {
        makeRoomFor(stroke[i], stroke[i + 1], margin: width / 2);
      }
      _moveTo(stroke[0], stroke[1]);
      // Curves through the middle of each step, so corners between points round off.
      for (var i = 2; i + 3 < stroke.length; i += 2) {
        final [x, y, nextX, nextY, ...] = stroke.sublist(i);
        _curveTo(x, y, (x + nextX) / 2, (y + nextY) / 2);
      }
      _lineTo(stroke[stroke.length - 2], stroke.last);
      _write('S');
    }
  }

  /// Draws a line along each box of text, at [height] of the way down.
  void drawLines(List<List<double>> boxes, int color, {required double height}) {
    _write('${_rgb(color)} RG');
    for (final [x, y, boxWidth, boxHeight] in boxes) {
      _write('${_number((boxHeight * 0.06).clamp(0.5, 6))} w');
      _moveTo(x, y + boxHeight * height);
      _lineTo(x + boxWidth, y + boxHeight * height);
      _write('S');
    }
  }

  /// A speech bubble with lines of writing in it.
  void drawNote(List<double> box, int color) {
    final [left, top, width, height] = box;
    double x(double part) => left + part / 20 * width;
    double y(double part) => top + part / 20 * height;
    makeRoomFor(left, top);
    makeRoomFor(left + width, top + height);
    _write('${_rgb(color)} rg ${_rgb(_inkOn(color))} RG ${_number(width / 20)} w 1 J 1 j');
    _moveTo(x(4), y(1));
    _lineTo(x(16), y(1));
    _curveTo(x(19), y(1), x(19), y(4));
    _lineTo(x(19), y(12));
    _curveTo(x(19), y(15), x(16), y(15));
    _lineTo(x(10), y(15));
    _lineTo(x(5), y(19));
    _lineTo(x(5), y(15));
    _lineTo(x(4), y(15));
    _curveTo(x(1), y(15), x(1), y(12));
    _lineTo(x(1), y(4));
    _curveTo(x(1), y(1), x(4), y(1));
    _write('b');
    for (final (line, end) in [(5.0, 15.0), (8.0, 15.0), (11.0, 11.0)]) {
      _moveTo(x(5), y(line));
      _lineTo(x(end), y(line));
    }
    _write('S');
  }

  /// A darker shade of [color], or white when it is dark itself.
  static int _inkOn(int color) {
    final red = color >> 16 & 255, green = color >> 8 & 255, blue = color & 255;
    if (red * 0.3 + green * 0.59 + blue * 0.11 < 90) return 0xffffff;
    return (red * 0.3).round() << 16 | (green * 0.3).round() << 8 | (blue * 0.3).round();
  }

  void _moveTo(double x, double y) => _to(x, y, 'm');
  void _lineTo(double x, double y) => _to(x, y, 'l');

  /// A curve from the last point that is pulled towards [pullX] and [pullY].
  void _curveTo(double pullX, double pullY, double x, double y) {
    final (lastX, lastY) = _last;
    _to(lastX + (pullX - lastX) * 2 / 3, lastY + (pullY - lastY) * 2 / 3, '');
    _to(x + (pullX - x) * 2 / 3, y + (pullY - y) * 2 / 3, '');
    _to(x, y, 'c');
  }

  void _to(double x, double y, String instruction) {
    _last = (x, y);
    final (pageX, pageY) = _geometry.toPage(x, y);
    _write('${_number(pageX)} ${_number(pageY)} $instruction');
  }

  void _write(String instruction) => _instructions.write('$instruction\n');

  static String _number(double value) => value.toStringAsFixed(3);

  static String _rgb(int color) => [
    for (final shift in const [16, 8, 0]) _number((color >> shift & 255) / 255),
  ].join(' ');
}

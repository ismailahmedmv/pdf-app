import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/arrange/grid_geometry.dart';

void main() {
  // Three columns of 100 with gaps of 12, rows of 154: 7 pages in 3 rows.
  GridGeometry grid({int count = 7, bool isRightToLeft = false}) => GridGeometry(
    width: 356,
    count: count,
    minTileWidth: 100,
    captionHeight: 24,
    isRightToLeft: isRightToLeft,
  );

  test('fits columns to the width', () {
    expect(grid().columns, 3);
    expect(grid().tileWidth, 100);
    expect(grid().tileHeight, 154);
    expect(GridGeometry(width: 40, count: 1, minTileWidth: 100, captionHeight: 0).columns, 1);
  });

  test('finds the page under a point', () {
    expect(grid().indexAt(const Offset(20, 20), 0), 0);
    expect(grid().indexAt(const Offset(250, 20), 0), 2);
    expect(grid().indexAt(const Offset(20, 20), 166), 3);
    expect(grid().indexAt(const Offset(120, 20), 0), isNull, reason: 'between pages');
    expect(grid().indexAt(const Offset(5, 20), 0), isNull, reason: 'margin');
    expect(grid().indexAt(const Offset(250, 400), 0), isNull, reason: 'after the last page');
    expect(grid(isRightToLeft: true).indexAt(const Offset(336, 20), 0), 0);
  });

  test('finds the nearest gap', () {
    int slot(double x, double y, {double scroll = 0, bool rtl = false}) =>
        grid(isRightToLeft: rtl).dropAt(Offset(x, y), scroll).slot;
    expect(slot(20, 50), 0);
    expect(slot(110, 50), 1);
    expect(slot(350, 50), 3);
    expect(slot(20, 50, scroll: 166), 3);
    expect(slot(20, 380), 6);
    expect(slot(340, 380), 7, reason: 'beside the last page');
    expect(slot(20, 900), 7, reason: 'below all pages');
    expect(slot(20, -50), 0);
    expect(slot(340, 50, rtl: true), 0);
    expect(slot(20, 50, rtl: true), 3);
  });

  test('marks the gap on the row under the pointer', () {
    final marker = grid().dropAt(const Offset(350, 50), 0).marker;
    expect(marker.center.dx, 16 + 3 * 112 - 6);
    expect(marker.top, 16);
  });
}

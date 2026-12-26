import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/reader/one_page_view.dart';

void main() {
  const page = Rect.fromLTWH(100, 1000, 600, 800);

  test('a view smaller than the page moves the least that keeps it there', () {
    const inside = Rect.fromLTWH(200, 1100, 300, 200);
    expect(keepOnPage(inside, page), inside);
    expect(keepOnPage(const Rect.fromLTWH(0, 900, 300, 200), page), const Rect.fromLTWH(100, 1000, 300, 200));
    expect(
      keepOnPage(const Rect.fromLTWH(600, 1700, 300, 200), page),
      const Rect.fromLTWH(400, 1600, 300, 200),
    );
  });

  test('a view larger than the page has it in the middle', () {
    expect(keepOnPage(const Rect.fromLTWH(0, 0, 1000, 900), page), const Rect.fromLTWH(-100, 950, 1000, 900));
    // Each direction by itself.
    expect(
      keepOnPage(const Rect.fromLTWH(0, 900, 1000, 200), page),
      const Rect.fromLTWH(-100, 1000, 1000, 200),
    );
  });

  test('moving ends at the edge', () {
    const view = Rect.fromLTWH(100, 1550, 300, 200);
    expect(moveOnPage(view, page, const Offset(0, 100)), const Rect.fromLTWH(100, 1600, 300, 200));
    expect(moveOnPage(const Rect.fromLTWH(100, 1600, 300, 200), page, const Offset(0, 100)), isNull);
    expect(moveOnPage(view, page, const Offset(-100, 0)), isNull);
    expect(moveOnPage(const Rect.fromLTWH(-100, 950, 1000, 900), page, const Offset(0, 100)), isNull);
  });
}

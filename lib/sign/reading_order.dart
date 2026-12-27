import 'dart:ui';

import '../engine/pdf_editor.dart';
import 'placed_item.dart';

/// The fields and items of one page in the order to go through them: from top to bottom, and in a row from the left.
///
/// The fields stay in the order that their form has. An item comes before the first field that is further on.
List<Object> inReadingOrder(List<PdfField> fields, List<PlacedItem> items) {
  final sorted = _inRows(items);
  final things = <Object>[];
  var next = 0;
  for (final field in fields) {
    while (next < sorted.length && _isBefore(sorted[next].rect, field.rect)) {
      things.add(sorted[next++]);
    }
    things.add(field);
  }
  return things..addAll(sorted.skip(next));
}

bool _isInRow(Rect a, Rect b) =>
    a.center.dy >= b.top && a.center.dy < b.bottom || b.center.dy >= a.top && b.center.dy < a.bottom;

bool _isBefore(Rect a, Rect b) => _isInRow(a, b) ? a.left < b.left : a.center.dy < b.center.dy;

List<PlacedItem> _inRows(List<PlacedItem> items) {
  final sorted = [...items]..sort((a, b) => a.rect.center.dy.compareTo(b.rect.center.dy));
  for (var start = 0; start < sorted.length;) {
    var end = start + 1;
    while (end < sorted.length && _isInRow(sorted[start].rect, sorted[end].rect)) {
      end++;
    }
    final row = sorted.sublist(start, end)..sort((a, b) => a.position.dx.compareTo(b.position.dx));
    sorted.setAll(start, row);
    start = end;
  }
  return sorted;
}

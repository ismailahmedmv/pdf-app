import 'dart:math';
import 'dart:ui';

import '../engine/pdf_editor.dart';
import 'ink_color.dart';
import 'placed_item.dart';
import 'text_direction.dart';

/// Space at the start and end of a line in a field, in points.
const fieldPadding = 3.0;

/// Text height used in a field, in points.
double fieldFontSize(PdfField field) {
  const smallest = 4.0;
  if (field.isMultiline) return (field.fontSize ?? 11).clamp(smallest, TextItem.maxFontSize);
  final height = field.rect.height;
  final size = field.fontSize ?? min(height * 0.62, 12);
  return size.clamp(smallest, max(smallest, height / TextItem.lineHeight));
}

/// [text] as an item on the page that starts where it does in [field], and
/// whether it fits there.
///
/// It gets smaller until it fits, but stays large enough to read.
(TextItem, {bool fits}) textOver(PdfField field, String text, {required int id, required double pageWidth}) {
  const edge = TextItem.padding;
  final rect = field.rect;
  final inside = Rect.fromLTRB(
    rect.left + fieldPadding - edge,
    // The empty edge of a single line may stick out, so that it keeps its size in a low field.
    field.isMultiline ? rect.top : rect.top - edge,
    rect.right - fieldPadding + edge,
    field.isMultiline ? rect.bottom : rect.bottom + edge,
  );
  bool fits(TextItem item) =>
      item.size.width <= inside.width && item.size.height <= inside.height && !item.splitsWords;

  var item = TextItem(
    id: id,
    page: field.page,
    position: inside.topLeft,
    text: text,
    fontSize: fieldFontSize(field),
    ink: InkColor.black,
    maxWidth: pageWidth,
    width: field.isMultiline ? inside.width : null,
  );
  while (!fits(item) && item.fontSize > TextItem.minFontSize) {
    item = item.copyWith(fontSize: max(TextItem.minFontSize, item.fontSize - 0.5));
  }
  if (!fits(item)) {
    final wrapped = item.copyWith(width: inside.width);
    if (fits(wrapped)) item = wrapped;
  }
  final position = Offset(
    directionOf(text) == TextDirection.rtl ? inside.right - item.size.width : inside.left,
    field.isMultiline ? inside.top : inside.center.dy - item.size.height / 2,
  );
  return (item.movedTo(position), fits: fits(item));
}

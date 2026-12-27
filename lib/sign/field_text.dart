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

/// What to call [field], or nothing when it has no name.
///
/// A PDF puts the names of its groups in front, and some apps add numbers: `form[0].page[0].name[0]`.
String fieldLabel(PdfField field) => field.name.split('.').last.replaceAll(RegExp(r'\[\d+\]'), '').trim();

/// The script in [text] that form fields cannot show: 'Dhivehi', 'Arabic', or an empty name for any other. Null when
/// they can show all of it.
///
/// This is for a word while the person types. The engine decides when the file is made.
String? scriptForPage(String text) {
  String? script;
  for (final rune in text.runes) {
    // The engine leaves the marks and long dashes among these out, or writes them in a plain way.
    final isSign = (rune >= 0x2000 && rune <= 0x206f) || rune == 0x2212 || rune == 0xfeff;
    if (rune <= 0xff || isSign) continue;
    // Dhivehi borrows its comma and question mark from Arabic.
    if (rune >= 0x780 && rune <= 0x7bf) return 'Dhivehi';
    final isArabic =
        (rune >= 0x600 && rune <= 0x77f) ||
        (rune >= 0x8a0 && rune <= 0x8ff) ||
        (rune >= 0xfb50 && rune <= 0xfeff);
    script = isArabic ? 'Arabic' : script ?? '';
  }
  return script;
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

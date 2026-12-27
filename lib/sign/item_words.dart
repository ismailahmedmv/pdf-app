import '../words/words.dart';
import 'placed_item.dart';

/// Points in a centimetre.
const centimetre = 72 / 2.54;

/// Such as 9 or 9.2. Always centimetres: many phones outside America are set to the English of America.
String inCentimetres(double points) {
  final text = (points / centimetre).toStringAsFixed(1);
  return text.endsWith('.0') ? text.substring(0, text.length - 2) : text;
}

/// What a screen reader says about something on a page.
extension ItemWords on PlacedItem {
  /// How far it is from the edges of its page.
  String placeIn(Words words) => words.placeOfItem(inCentimetres(position.dy), inCentimetres(position.dx));

  String describe(Words words) => words.itemOnPage(label(words), page + 1, placeIn(words));

  String sizeIn(Words words) => switch (this) {
    TextItem(:final fontSize) => words.textSizeOf(fontSize.round()),
    _ => words.itemWidth(inCentimetres(size.width)),
  };
}

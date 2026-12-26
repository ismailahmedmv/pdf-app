import 'dart:ui' show Color;

enum InkColor {
  black('Black', Color(0xFF141414)),
  blue('Blue', Color(0xFF1B45B8)),
  red('Red', Color(0xFFC3261F));

  const InkColor(this.label, this.color);
  final String label;
  final Color color;
}

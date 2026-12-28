import 'dart:ui' show Color;

enum InkColor {
  black(Color(0xFF141414)),
  blue(Color(0xFF1B45B8)),
  red(Color(0xFFC3261F));

  const InkColor(this.color);
  final Color color;
}

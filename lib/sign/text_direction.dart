import 'dart:ui' show TextDirection;

/// The direction [text] reads in, from its first letter that has one.
TextDirection directionOf(String text) {
  for (final rune in text.runes) {
    if (_isRightToLeft(rune)) return TextDirection.rtl;
    if (_isLeftToRight(rune)) return TextDirection.ltr;
  }
  return TextDirection.ltr;
}

/// Hebrew, Arabic, Syriac, Thaana, N'Ko and the other right-to-left blocks,
/// without the Arabic digits, which have no direction of their own.
bool _isRightToLeft(int rune) {
  final isDigit = (rune >= 0x660 && rune <= 0x669) || (rune >= 0x6F0 && rune <= 0x6F9);
  return !isDigit &&
      ((rune >= 0x5BE && rune <= 0x8FF) ||
          (rune >= 0xFB1D && rune <= 0xFDFF) ||
          (rune >= 0xFE70 && rune <= 0xFEFC) ||
          rune == 0x200F ||
          (rune >= 0x10800 && rune <= 0x10FFF) ||
          (rune >= 0x1E800 && rune <= 0x1EFFF));
}

bool _isLeftToRight(int rune) =>
    (rune >= 0x41 && rune <= 0x5A) ||
    (rune >= 0x61 && rune <= 0x7A) ||
    (rune >= 0xC0 && rune <= 0x590 && rune != 0xD7 && rune != 0xF7) ||
    (rune >= 0x900 && rune <= 0x1FFF) ||
    (rune >= 0x2C00 && rune <= 0xD7FF);

import 'dart:math';

import 'package:flutter/painting.dart';

import '../core/theme.dart';
import 'ink_color.dart';
import 'signature_art.dart';
import 'text_direction.dart';

/// Something put on a page. Never changes; edits make a new one with the same
/// [id]. All sizes are in points from the top left of the page.
sealed class PlacedItem {
  const PlacedItem({required this.id, required this.page, required this.position});

  final int id;
  final int page;
  final Offset position;

  Size get size;
  Rect get rect => position & size;

  /// What it is, for screen readers.
  String get label;

  /// Null when its colour cannot be chosen.
  InkColor? get ink;
  PlacedItem withInk(InkColor ink);
  PlacedItem movedTo(Offset position);

  /// As close to [wanted] as this kind of item allows, no larger than [limit].
  PlacedItem resizedTo(Size wanted, Size limit);

  /// Draws at [size], in points. Used on screen and for the saved file alike.
  void paint(Canvas canvas);
}

class TextItem extends PlacedItem {
  TextItem({
    required super.id,
    required super.page,
    required super.position,
    required this.text,
    required this.fontSize,
    required this.ink,
    required this.maxWidth,
    this.width,
    this.isDate = false,
  });

  static const padding = 2.0;
  static const minFontSize = 6.0;
  static const maxFontSize = 72.0;

  /// Compared to the size of the letters.
  static const lineHeight = 1.3;

  /// Raised when the system gets a new font, because text sizes then change.
  static int fontGeneration = 0;

  final String text;
  final double fontSize;
  @override
  final InkColor ink;
  final bool isDate;

  /// Chosen width, or null to be as wide as the text needs, up to [maxWidth].
  final double? width;
  final double maxWidth;

  late TextPainter _painter;
  int? _painterGeneration;

  static TextStyle style(double fontSize, InkColor ink) => TextStyle(
    inherit: false,
    color: ink.color,
    fontSize: fontSize,
    fontFamilyFallback: scriptFonts,
    height: lineHeight,
    leadingDistribution: TextLeadingDistribution.even,
    textBaseline: TextBaseline.alphabetic,
  );

  TextPainter get _layout {
    if (_painterGeneration == fontGeneration) return _painter;
    _painterGeneration = fontGeneration;
    _painter = TextPainter(
      text: TextSpan(text: text, style: style(fontSize, ink)),
      textDirection: directionOf(text),
    );
    final limit = max(1.0, (width ?? maxWidth) - padding * 2);
    _painter.layout(maxWidth: limit);
    final used = width != null ? limit : min(limit, _painter.maxIntrinsicWidth.ceilToDouble() + 1);
    return _painter..layout(minWidth: used, maxWidth: used);
  }

  @override
  Size get size => Size(_layout.width + padding * 2, _layout.height + padding * 2);

  /// Whether a word is wider than its line, which splits letters that belong together.
  bool get splitsWords => _layout.minIntrinsicWidth > _layout.width;

  @override
  String get label => '${isDate ? 'Date' : 'Text'}: $text';

  @override
  void paint(Canvas canvas) => _layout.paint(canvas, const Offset(padding, padding));

  TextItem copyWith({Offset? position, String? text, double? fontSize, InkColor? ink, double? width}) =>
      TextItem(
        id: id,
        page: page,
        position: position ?? this.position,
        text: text ?? this.text,
        fontSize: fontSize ?? this.fontSize,
        ink: ink ?? this.ink,
        maxWidth: maxWidth,
        width: width ?? this.width,
        isDate: isDate,
      );

  @override
  TextItem withInk(InkColor ink) => copyWith(ink: ink);
  @override
  TextItem movedTo(Offset position) => copyWith(position: position);
  @override
  TextItem resizedTo(Size wanted, Size limit) =>
      copyWith(width: max(min(wanted.width, limit.width), min(fontSize * 1.5, limit.width)));
}

enum Mark { tick, cross }

class MarkItem extends PlacedItem {
  const MarkItem({
    required super.id,
    required super.page,
    required super.position,
    required this.mark,
    required this.side,
    required this.ink,
  });

  final Mark mark;
  final double side;
  @override
  final InkColor ink;

  @override
  Size get size => Size.square(side);
  @override
  String get label => mark == Mark.tick ? 'Tick' : 'Cross';

  @override
  void paint(Canvas canvas) => paintMark(canvas, mark, side, ink.color);

  static void paintMark(Canvas canvas, Mark mark, double side, Color color) {
    final pen = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = side * 0.13
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    final path = Path();
    switch (mark) {
      case Mark.tick:
        path
          ..moveTo(side * 0.14, side * 0.54)
          ..lineTo(side * 0.40, side * 0.82)
          ..lineTo(side * 0.86, side * 0.18);
      case Mark.cross:
        path
          ..moveTo(side * 0.18, side * 0.18)
          ..lineTo(side * 0.82, side * 0.82)
          ..moveTo(side * 0.82, side * 0.18)
          ..lineTo(side * 0.18, side * 0.82);
    }
    canvas.drawPath(path, pen);
  }

  MarkItem _with({Offset? position, double? side, InkColor? ink}) => MarkItem(
    id: id,
    page: page,
    position: position ?? this.position,
    mark: mark,
    side: side ?? this.side,
    ink: ink ?? this.ink,
  );

  @override
  MarkItem withInk(InkColor ink) => _with(ink: ink);
  @override
  MarkItem movedTo(Offset position) => _with(position: position);
  @override
  MarkItem resizedTo(Size wanted, Size limit) => _with(side: _fitWidth(1, wanted, limit));
}

class SignatureItem extends PlacedItem {
  const SignatureItem({
    required super.id,
    required super.page,
    required super.position,
    required this.art,
    required this.width,
  });

  final SignatureArt art;
  final double width;

  double get _proportion => art.size.width / art.size.height;

  @override
  Size get size => Size(width, width / _proportion);
  @override
  String get label => 'Signature';
  @override
  InkColor? get ink => art.ink;

  @override
  void paint(Canvas canvas) => art.paint(canvas, size);

  SignatureItem _with({Offset? position, SignatureArt? art, double? width}) => SignatureItem(
    id: id,
    page: page,
    position: position ?? this.position,
    art: art ?? this.art,
    width: width ?? this.width,
  );

  @override
  SignatureItem withInk(InkColor ink) => _with(art: art.withInk(ink));
  @override
  SignatureItem movedTo(Offset position) => _with(position: position);
  @override
  SignatureItem resizedTo(Size wanted, Size limit) => _with(width: _fitWidth(_proportion, wanted, limit));
}

/// The width of a box of the given [proportion] (width over height) that
/// reaches [wanted] on one side and stays within [limit] on both.
double _fitWidth(double proportion, Size wanted, Size limit) {
  const shortestSide = 6.0;
  final width = max(wanted.width, wanted.height * proportion);
  final smallest = proportion >= 1 ? shortestSide * proportion : shortestSide;
  return min(max(width, smallest), min(limit.width, limit.height * proportion));
}

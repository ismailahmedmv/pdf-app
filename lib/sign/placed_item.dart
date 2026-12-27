import 'dart:math';

import 'package:flutter/painting.dart';

import '../core/theme.dart';
import '../words/words.dart';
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
  String label(Words words);

  /// Null when its colour cannot be chosen.
  InkColor? get ink;
  PlacedItem withInk(InkColor ink);
  PlacedItem movedTo(Offset position);

  /// As close to [wanted] as this kind of item allows, no larger than [limit].
  PlacedItem resizedTo(Size wanted, Size limit);

  /// The same at the same point of another page, smaller where that page of size [limit] has too little room. It is
  /// another item when it gets an [id].
  PlacedItem onPage(int page, Size limit, {int? id});

  /// Two items with an equal look are drawn the same.
  Object get look;

  bool fitsOn(Size page) => size.width <= page.width + 0.01 && size.height <= page.height + 0.01;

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
  String label(Words words) => switch (text) {
    '' => words.quickText,
    _ when isDate => words.itemDate(text),
    _ => words.itemText(text),
  };

  @override
  void paint(Canvas canvas) => _layout.paint(canvas, const Offset(padding, padding));

  @override
  Object get look => (text, fontSize, ink, size);

  TextItem copyWith({
    int? id,
    int? page,
    Offset? position,
    String? text,
    double? fontSize,
    InkColor? ink,
    double? width,
    double? maxWidth,
  }) => TextItem(
    id: id ?? this.id,
    page: page ?? this.page,
    position: position ?? this.position,
    text: text ?? this.text,
    fontSize: fontSize ?? this.fontSize,
    ink: ink ?? this.ink,
    maxWidth: maxWidth ?? this.maxWidth,
    width: width ?? this.width,
    isDate: isDate,
  );

  /// Takes over the layout of [other], which looks the same. There can be one on each of thousands of pages.
  TextItem _laidOutLike(TextItem other) {
    if (other._painterGeneration != null) {
      _painter = other._painter;
      _painterGeneration = other._painterGeneration;
    }
    return this;
  }

  @override
  TextItem withInk(InkColor ink) => copyWith(ink: ink);
  @override
  TextItem movedTo(Offset position) => copyWith(position: position)._laidOutLike(this);
  @override
  TextItem resizedTo(Size wanted, Size limit) =>
      copyWith(width: max(min(wanted.width, limit.width), min(fontSize * 1.5, limit.width)));

  @override
  TextItem onPage(int page, Size limit, {int? id}) {
    if (limit.width == maxWidth && fitsOn(limit)) return copyWith(id: id, page: page)._laidOutLike(this);
    final width = this.width;
    return copyWith(
      id: id,
      page: page,
      maxWidth: limit.width,
      width: width == null ? null : min(width, limit.width),
    ).madeToFit(limit);
  }

  /// With letters small enough for a page of size [limit].
  TextItem madeToFit(Size limit) {
    var item = this;
    while (!item.fitsOn(limit) && item.fontSize > 2) {
      item = item.copyWith(fontSize: item.fontSize - 1);
    }
    return item;
  }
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
  String label(Words words) => mark == Mark.tick ? words.itemTick : words.signCross;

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

  @override
  Object get look => (mark, side, ink);

  MarkItem _with({int? id, int? page, Offset? position, double? side, InkColor? ink}) => MarkItem(
    id: id ?? this.id,
    page: page ?? this.page,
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
  @override
  MarkItem onPage(int page, Size limit, {int? id}) {
    final item = _with(id: id, page: page);
    return fitsOn(limit) ? item : item.resizedTo(size, limit);
  }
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
  String label(Words words) => words.itemSignature;
  @override
  InkColor? get ink => art.ink;

  @override
  void paint(Canvas canvas) => art.paint(canvas, size);

  @override
  Object get look => (art, width);

  SignatureItem _with({int? id, int? page, Offset? position, SignatureArt? art, double? width}) =>
      SignatureItem(
        id: id ?? this.id,
        page: page ?? this.page,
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
  @override
  SignatureItem onPage(int page, Size limit, {int? id}) {
    final item = _with(id: id, page: page);
    return fitsOn(limit) ? item : item.resizedTo(size, limit);
  }
}

/// The width of a box of the given [proportion] (width over height) that
/// reaches [wanted] on one side and stays within [limit] on both.
double _fitWidth(double proportion, Size wanted, Size limit) {
  const shortestSide = 6.0;
  final width = max(wanted.width, wanted.height * proportion);
  final smallest = proportion >= 1 ? shortestSide * proportion : shortestSide;
  return min(max(width, smallest), min(limit.width, limit.height * proportion));
}

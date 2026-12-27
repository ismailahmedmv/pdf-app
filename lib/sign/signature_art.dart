import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/painting.dart';

import '../core/theme.dart';
import 'ink_color.dart';
import 'text_direction.dart';

/// The look of a signature, drawn the same way on screen and into the PDF.
sealed class SignatureArt {
  const SignatureArt();

  /// Natural size. Only its proportions matter once placed.
  Size get size;

  /// Null for a picture, whose colours are its own.
  InkColor? get ink;
  SignatureArt withInk(InkColor ink);

  /// Draws at natural [size].
  void paintNatural(Canvas canvas);

  void paint(Canvas canvas, Size target) {
    canvas
      ..save()
      ..scale(target.width / size.width, target.height / size.height);
    paintNatural(canvas);
    canvas.restore();
  }

  Map<String, Object?> toJson();

  /// Throws when [json] is not a signature saved by [toJson].
  static Future<SignatureArt> fromJson(Map<String, dynamic> json) async {
    InkColor ink() => InkColor.values.byName(json['ink'] as String);
    switch (json['kind']) {
      case 'drawn':
        final drawn = DrawnSignature(
          size: Size((json['width'] as num).toDouble(), (json['height'] as num).toDouble()),
          ink: ink(),
          strokes: [
            for (final stroke in json['strokes'] as List)
              [
                for (final point in stroke as List)
                  Offset(((point as List)[0] as num).toDouble(), (point[1] as num).toDouble()),
              ],
          ],
        );
        if (drawn.size.isEmpty || drawn.strokes.isEmpty || drawn.strokes.any((stroke) => stroke.isEmpty)) {
          throw const FormatException('An empty signature');
        }
        return drawn;
      case 'typed':
        return TypedSignature(json['text'] as String, ink());
      case 'picture':
        return PictureSignature.decode(base64Decode(json['data'] as String));
      default:
        throw const FormatException('Unknown signature');
    }
  }
}

class DrawnSignature extends SignatureArt {
  const DrawnSignature({required this.size, required this.strokes, required this.ink});

  /// Crops [strokes] to what was drawn.
  factory DrawnSignature.crop(List<List<Offset>> strokes, InkColor ink) {
    var bounds = Rect.fromPoints(strokes.first.first, strokes.first.first);
    for (final point in strokes.expand((stroke) => stroke)) {
      bounds = bounds.expandToInclude(Rect.fromPoints(point, point));
    }
    bounds = bounds.inflate(strokeWidth);
    return DrawnSignature(
      size: bounds.size,
      ink: ink,
      strokes: [
        for (final stroke in strokes) [for (final point in stroke) point - bounds.topLeft],
      ],
    );
  }

  static const strokeWidth = 3.0;

  final List<List<Offset>> strokes;
  @override
  final Size size;
  @override
  final InkColor ink;

  @override
  DrawnSignature withInk(InkColor ink) => DrawnSignature(size: size, strokes: strokes, ink: ink);

  @override
  void paintNatural(Canvas canvas) => paintStrokes(canvas, strokes, ink.color);

  static void paintStrokes(Canvas canvas, List<List<Offset>> strokes, Color color) {
    final pen = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    for (final stroke in strokes) {
      if (stroke.length == 1) {
        canvas.drawCircle(stroke.single, strokeWidth * 0.6, Paint()..color = color);
      } else {
        canvas.drawPath(smoothPath(stroke), pen);
      }
    }
  }

  /// Curves through the middle of each step, so corners between points round off.
  static Path smoothPath(List<Offset> points) {
    final path = Path()..moveTo(points.first.dx, points.first.dy);
    for (var i = 1; i < points.length - 1; i++) {
      final middle = (points[i] + points[i + 1]) / 2;
      path.quadraticBezierTo(points[i].dx, points[i].dy, middle.dx, middle.dy);
    }
    return path..lineTo(points.last.dx, points.last.dy);
  }

  @override
  Map<String, Object?> toJson() => {
    'kind': 'drawn',
    'ink': ink.name,
    'width': size.width,
    'height': size.height,
    'strokes': [
      for (final stroke in strokes)
        [
          for (final point in stroke) [point.dx, point.dy],
        ],
    ],
  };
}

class TypedSignature extends SignatureArt {
  const TypedSignature(this.text, this.ink);

  final String text;
  @override
  final InkColor ink;

  /// Slanted letters reach outside their own box.
  static const _margin = EdgeInsets.symmetric(horizontal: 12, vertical: 6);

  static TextStyle style(InkColor ink) => TextStyle(
    color: ink.color,
    fontSize: 44,
    fontFamily: 'Dancing Script',
    fontFamilyFallback: scriptFonts,
  );

  TextPainter _layout() => TextPainter(
    text: TextSpan(text: text, style: style(ink)),
    textDirection: directionOf(text),
    maxLines: 1,
  )..layout();

  @override
  Size get size => _margin.inflateSize(_layout().size);

  @override
  TypedSignature withInk(InkColor ink) => TypedSignature(text, ink);

  @override
  void paintNatural(Canvas canvas) => _layout().paint(canvas, _margin.topLeft);

  @override
  Map<String, Object?> toJson() => {'kind': 'typed', 'ink': ink.name, 'text': text};
}

class PictureSignature extends SignatureArt {
  const PictureSignature(this.image, this.data);

  /// Opens a picture file. Throws when it is not a picture.
  static Future<PictureSignature> decode(Uint8List data) async {
    final buffer = await ui.ImmutableBuffer.fromUint8List(data);
    final codec = await ui.instantiateImageCodecWithSize(
      buffer,
      getTargetSize: (width, height) {
        final shrink = min(1.0, _longestSide / max(width, height));
        return ui.TargetImageSize(
          width: max(1, (width * shrink).round()),
          height: max(1, (height * shrink).round()),
        );
      },
    );
    final frame = await codec.getNextFrame();
    codec.dispose();
    return PictureSignature(frame.image, data);
  }

  static const _longestSide = 1600;

  final ui.Image image;
  final Uint8List data;

  @override
  Size get size => Size(image.width.toDouble(), image.height.toDouble());
  @override
  InkColor? get ink => null;
  @override
  PictureSignature withInk(InkColor ink) => this;

  @override
  void paintNatural(Canvas canvas) =>
      canvas.drawImage(image, Offset.zero, Paint()..filterQuality = FilterQuality.medium);

  @override
  Map<String, Object?> toJson() => {'kind': 'picture', 'data': base64Encode(data)};
}

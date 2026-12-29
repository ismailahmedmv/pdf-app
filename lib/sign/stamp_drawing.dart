import 'dart:math';
import 'dart:ui' as ui;

import '../engine/pdf_editor.dart';
import 'placed_item.dart';

const _pixelsPerPoint = 4.0;
const _longestSide = 4096;

/// Draws each of [items] as a see-through picture that fills exactly its place on the page. Items that look the same,
/// such as a signature on every page, share one picture.
Future<List<PictureStamp>> drawStamps(List<PlacedItem> items) async {
  final pictures = <Object, RgbaPicture>{};
  return [
    for (final item in items)
      PictureStamp(page: item.page, rect: item.rect, picture: pictures[item.look] ??= await _draw(item)),
  ];
}

Future<RgbaPicture> _draw(PlacedItem item) => drawPicture(item.size, item.paint);

/// Draws what [paint] does within [size], in points, on nothing.
Future<RgbaPicture> drawPicture(ui.Size size, void Function(ui.Canvas canvas) paint) async {
  final density = min(_pixelsPerPoint, _longestSide / size.longestSide);
  final width = max(1, (size.width * density).ceil());
  final height = max(1, (size.height * density).ceil());

  final recorder = ui.PictureRecorder();
  final canvas = ui.Canvas(recorder)..scale(width / size.width, height / size.height);
  paint(canvas);
  final drawing = recorder.endRecording();
  final image = await drawing.toImage(width, height);
  drawing.dispose();
  try {
    final data = await image.toByteData(format: ui.ImageByteFormat.rawStraightRgba);
    if (data == null) throw const PdfEditException(PdfEditReason.pictureNotAdded);
    final pixels = data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);
    return RgbaPicture(pixels: pixels, width: width, height: height);
  } finally {
    image.dispose();
  }
}

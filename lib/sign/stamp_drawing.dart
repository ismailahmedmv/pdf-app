import 'dart:math';
import 'dart:ui' as ui;

import '../engine/pdf_editor.dart';
import 'placed_item.dart';

const _pixelsPerPoint = 4.0;
const _longestSide = 4096;

/// Draws [item] as a see-through picture that fills exactly its place on the page.
Future<PictureStamp> drawStamp(PlacedItem item) async {
  final rect = item.rect;
  final density = min(_pixelsPerPoint, _longestSide / rect.longestSide);
  final width = max(1, (rect.width * density).ceil());
  final height = max(1, (rect.height * density).ceil());

  final recorder = ui.PictureRecorder();
  final canvas = ui.Canvas(recorder)..scale(width / rect.width, height / rect.height);
  item.paint(canvas);
  final drawing = recorder.endRecording();
  final image = await drawing.toImage(width, height);
  drawing.dispose();
  try {
    final data = await image.toByteData(format: ui.ImageByteFormat.rawStraightRgba);
    if (data == null) throw const PdfEditException('The picture could not be drawn');
    final pixels = data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);
    return PictureStamp(
      page: item.page,
      rect: rect,
      picture: RgbaPicture(pixels: pixels, width: width, height: height),
    );
  } finally {
    image.dispose();
  }
}

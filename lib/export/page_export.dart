import 'dart:math';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:image/image.dart' as img;
import 'package:pdfrx/pdfrx.dart';

import '../read_aloud/reading_text.dart';

enum PictureType {
  jpeg('jpg', 'image/jpeg'),
  png('png', 'image/png');

  const PictureType(this.extension, this.mimeType);
  final String extension;
  final String mimeType;
}

/// Sharp enough to print the picture again.
const _dotsPerInch = 200;

/// A poster in that sharpness would not fit into the memory of a phone.
const _longestSide = 6000;

/// Draws [page] the way it is printed, also while the person reads dark pages.
Future<Uint8List> drawPage(PdfPage page, PictureType type) async {
  final scale = min(_dotsPerInch / 72, _longestSide / max(page.width, page.height));
  final drawn = await page.render(
    fullWidth: (page.width * scale).roundToDouble(),
    fullHeight: (page.height * scale).roundToDouble(),
    backgroundColor: 0xffffffff,
  );
  if (drawn == null) throw StateError('Page ${page.pageNumber} could not be drawn');
  try {
    return switch (type) {
      PictureType.jpeg => await compute(_encodeJpeg, (
        pixels: drawn.pixels,
        width: drawn.width,
        height: drawn.height,
      )),
      PictureType.png => await _encodePng(drawn),
    };
  } finally {
    drawn.dispose();
  }
}

Uint8List _encodeJpeg(({Uint8List pixels, int width, int height}) picture) => img.encodeJpg(
  img.Image.fromBytes(
    width: picture.width,
    height: picture.height,
    bytes: picture.pixels.buffer,
    bytesOffset: picture.pixels.offsetInBytes,
    numChannels: 4,
    order: img.ChannelOrder.bgra,
  ),
  quality: 88,
  // Otherwise coloured letters get a blurred edge.
  chroma: img.JpegChroma.yuv444,
);

Future<Uint8List> _encodePng(PdfImage drawn) async {
  final image = await drawn.createImage();
  try {
    final data = await image.toByteData(format: ui.ImageByteFormat.png);
    return data!.buffer.asUint8List();
  } finally {
    image.dispose();
  }
}

/// The words on [page], line by line. Empty for a page that is only a picture.
Future<String> readPage(PdfPage page) async {
  final text = await page.loadStructuredText();
  return inReadingOrder(PdfPageRawText(text.fullText, text.charRects)).replaceAll(_lineHyphen, '-').trim();
}

/// What PDFium puts in the place of a hyphen at the end of a line.
final _lineHyphen = RegExp('[\u0002\ufffe]');

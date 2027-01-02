import 'dart:math';
import 'dart:typed_data';
import 'dart:ui' as ui;

import '../core/pdf_file.dart';
import '../core/picture_room.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';

/// Longest side of a stored picture. On A4 this is about 200 dots an inch.
const maxPictureSide = 2400;

/// Sheets of paper, upright.
const _a4 = ui.Size(595.28, 841.89), _letter = ui.Size(612, 792);

/// Many printers cannot print closer to the edge of the paper. This is a quarter of an inch, or 6.35 mm.
const paperEdge = 18.0;

/// What the page of a photo looks like.
enum PhotoPages {
  /// The photo is the whole page.
  ownShape,

  /// The photo is in the middle of a sheet of paper, as large as it fits with a small white edge.
  a4,

  /// The same on the paper of the USA and Canada.
  letter,
}

/// Turns the undecoded [picture] into a PDF with one page. Throws a [PictureTooLarge] when that needs too much memory.
Future<PdfFile> pictureAsPdf(PdfFile picture, {PhotoPages pages = PhotoPages.ownShape}) async {
  final decoded = await decodePicture(picture.bytes);
  final shape = ui.Size(decoded.width.toDouble(), decoded.height.toDouble());
  final paper = switch (pages) {
    PhotoPages.ownShape => null,
    PhotoPages.a4 => _turnedLike(shape, _a4),
    PhotoPages.letter => _turnedLike(shape, _letter),
  };
  final size = paper == null
      ? pictureToPageSize(decoded.width, decoded.height)
      : _fitted(shape, ui.Size(paper.width - 2 * paperEdge, paper.height - 2 * paperEdge));
  final bytes = await pdfEditor.pictureToPdf(decoded, width: size.width, height: size.height, page: paper);
  return PdfFile(name: picture.name, bytes: bytes);
}

/// Decodes no larger than [maxPictureSide]. See [unpackPicture].
Future<RgbaPicture> decodePicture(Uint8List bytes) async {
  final image = await unpackPicture(bytes, longestSide: maxPictureSide);
  try {
    final data = await image.toByteData(format: ui.ImageByteFormat.rawStraightRgba);
    if (data == null) throw const FormatException('Picture has no pixels');
    return RgbaPicture(pixels: data.buffer.asUint8List(), width: image.width, height: image.height);
  } finally {
    image.dispose();
  }
}

ui.Size _turnedLike(ui.Size shape, ui.Size paper) => shape.width > shape.height ? paper.flipped : paper;

/// As large as [room] allows, in the same [shape].
ui.Size _fitted(ui.Size shape, ui.Size room) {
  final scale = min(room.width / shape.width, room.height / shape.height);
  // Rounding can make it a hair larger than the paper, where the editor would refuse it.
  return ui.Size(min(shape.width * scale, room.width), min(shape.height * scale, room.height));
}

/// The largest page of the picture's own shape that fits on A4, upright for
/// tall pictures and sideways for wide ones.
ui.Size pictureToPageSize(int width, int height) {
  final shape = ui.Size(width.toDouble(), height.toDouble());
  return _fitted(shape, _turnedLike(shape, _a4));
}

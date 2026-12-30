import 'dart:math';
import 'dart:typed_data';
import 'dart:ui' as ui;

import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import 'picture_room.dart';

/// Longest side of a stored picture. On A4 this is about 200 dots an inch.
const maxPictureSide = 2400;

const _a4Short = 595.28;
const _a4Long = 841.89;

/// What the page of a photo looks like.
enum PhotoPages {
  /// The photo is the whole page.
  ownShape,

  /// The photo is in the middle of a sheet of paper, as large as it fits, with white where it ends.
  a4,
}

/// Turns the undecoded [picture] into a PDF with one page. Throws a [PictureTooLarge] when that needs too much memory.
Future<PdfFile> pictureAsPdf(PdfFile picture, {PhotoPages pages = PhotoPages.ownShape}) async {
  final decoded = await decodePicture(picture.bytes);
  final size = pictureToPageSize(decoded.width, decoded.height);
  final bytes = await pdfEditor.pictureToPdf(
    decoded,
    width: size.width,
    height: size.height,
    page: switch (pages) {
      PhotoPages.ownShape => null,
      PhotoPages.a4 => _a4Around(size),
    },
  );
  return PdfFile(name: picture.name, bytes: bytes);
}

/// Decodes upright, because Flutter applies the orientation stored in photos,
/// and no larger than [maxPictureSide].
Future<RgbaPicture> decodePicture(Uint8List bytes) async {
  void check(int width, int height) {
    if (!hasRoomForPicture(bytes, width, height)) throw const PictureTooLarge();
  }

  if (sizeOfPhonePhoto(bytes) case (:final width, :final height)?) check(width, height);
  final buffer = await ui.ImmutableBuffer.fromUint8List(bytes);
  final codec = await ui.instantiateImageCodecWithSize(
    buffer,
    getTargetSize: (width, height) {
      check(width, height);
      final scale = min(1.0, maxPictureSide / max(width, height));
      return ui.TargetImageSize(
        width: max(1, (width * scale).round()),
        height: max(1, (height * scale).round()),
      );
    },
  );
  try {
    final image = (await codec.getNextFrame()).image;
    try {
      final data = await image.toByteData(format: ui.ImageByteFormat.rawStraightRgba);
      if (data == null) throw const FormatException('Picture has no pixels');
      return RgbaPicture(pixels: data.buffer.asUint8List(), width: image.width, height: image.height);
    } finally {
      image.dispose();
    }
  } finally {
    codec.dispose();
  }
}

/// Turned like [size].
ui.Size _a4Around(ui.Size size) =>
    size.width > size.height ? const ui.Size(_a4Long, _a4Short) : const ui.Size(_a4Short, _a4Long);

/// The largest page of the picture's own shape that fits on A4, upright for
/// tall pictures and sideways for wide ones.
ui.Size pictureToPageSize(int width, int height) {
  final paper = _a4Around(ui.Size(width.toDouble(), height.toDouble()));
  final scale = min(paper.width / width, paper.height / height);
  // Rounding can make it a hair larger than the paper, where the editor would refuse it.
  return ui.Size(min(width * scale, paper.width), min(height * scale, paper.height));
}

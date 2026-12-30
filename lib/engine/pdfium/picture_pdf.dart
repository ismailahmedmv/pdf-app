import 'dart:convert';
import 'dart:typed_data';

import 'package:image/image.dart' as img;

import 'open_pdf.dart';
import 'page_content.dart';

/// Makes a PDF whose only page is [picture], stored as a JPEG. On a larger page it is in the middle, and the rest is white.
///
/// The file is written here rather than by PDFium, which can only store pixels
/// without photo compression. That makes a photo about ten times as large.
Uint8List pictureToPdf(
  Picture picture, {
  required double width,
  required double height,
  double? pageWidth,
  double? pageHeight,
}) {
  pageWidth ??= width;
  pageHeight ??= height;
  if (!(width > 0 && height > 0 && pageWidth >= width && pageHeight >= height) ||
      !pageWidth.isFinite ||
      !pageHeight.isFinite) {
    throw const EngineFailure.unexpected('The page size is not valid.');
  }
  final jpeg = encodeJpeg(picture, quality: 88, chroma: img.JpegChroma.yuv444);
  String number(double value) => value.toStringAsFixed(2);
  final place = [width, 0.0, 0.0, height, (pageWidth - width) / 2, (pageHeight - height) / 2];
  final drawing = latin1.encode('q ${place.map(number).join(' ')} cm /P Do Q');
  final file = BytesBuilder(copy: false);
  final offsets = <int>[];

  void write(String text) => file.add(latin1.encode(text));
  void object(String dictionary, [Uint8List? stream]) {
    offsets.add(file.length);
    write('${offsets.length} 0 obj\n$dictionary\n');
    if (stream != null) {
      write('stream\n');
      file.add(stream);
      write('\nendstream\n');
    }
    write('endobj\n');
  }

  write('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  object('<</Type/Catalog/Pages 2 0 R>>');
  object('<</Type/Pages/Count 1/Kids[3 0 R]>>');
  object(
    '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${number(pageWidth)} ${number(pageHeight)}]'
    '/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>',
  );
  object('<</Length ${drawing.length}>>', drawing);
  object(
    '<</Type/XObject/Subtype/Image/Width ${picture.width}/Height ${picture.height}/ColorSpace/DeviceRGB'
    '/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>',
    jpeg,
  );

  final table = file.length;
  write('xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    write('${offset.toString().padLeft(10, '0')} 00000 n \n');
  }
  write('trailer\n<</Size ${offsets.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return file.takeBytes();
}

/// Clear parts become white.
Uint8List encodeJpeg(Picture picture, {required int quality, required img.JpegChroma chroma}) {
  final Picture(:pixels, :width, :height) = picture;
  if (width <= 0 || height <= 0 || pixels.length != width * height * 4) {
    throw const EngineFailure.unexpected('The picture is not valid.');
  }
  final rgb = Uint8List(width * height * 3);
  for (var from = 0, to = 0; from < pixels.length; from += 4) {
    final alpha = pixels[from + 3];
    for (var channel = 0; channel < 3; channel++) {
      final colour = pixels[from + channel];
      rgb[to++] = alpha == 255 ? colour : (colour * alpha + 255 * (255 - alpha) + 127) ~/ 255;
    }
  }
  return img.encodeJpg(
    img.Image.fromBytes(width: width, height: height, bytes: rgb.buffer, numChannels: 3),
    quality: quality,
    chroma: chroma,
  );
}

import 'dart:math';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'pdfium_library.dart';

/// [areas] holds left, top, width and height by page index.
///
/// Only the page's crop box is set, so everything on the page stays in place.
Uint8List crop(PdfiumLibrary pdfium, PdfSource source, Map<int, List<double>> areas) =>
    using(OpenPdf.open(pdfium, source), (pdf) {
      if (pdf.isDynamicForm) throw const EngineFailure('The pages of this kind of form cannot be changed.');
      areas.forEach((index, area) {
        pdf.checkPage(index);
        // A page that cannot be read must not stop the others.
        if (areas.length > 1 && !pdf.hasPage(index)) return;
        pdf.withPage(index, (page) => _cropPage(pdfium, page, index, area));
      });
      return pdf.save();
    });

void _cropPage(PdfiumLibrary pdfium, int page, int index, List<double> area) {
  final geometry = readGeometry(pdfium, page);
  final [x, y, width, height] = area;
  final left = max(x, 0.0), top = max(y, 0.0);
  final right = min(x + width, geometry.displayWidth), bottom = min(y + height, geometry.displayHeight);
  // Readers need not show pages smaller than this.
  const smallest = 3;
  if (!(right - left >= smallest && bottom - top >= smallest)) {
    throw EngineFailure('The part to keep of page ${index + 1} is too small.');
  }
  final [a, b, c, d, originX, originY] = geometry.pictureMatrix(left, top, right - left, bottom - top);
  final cornerX = originX + a + c, cornerY = originY + b + d;
  pdfium.setCropBox(
    page,
    min(originX, cornerX),
    min(originY, cornerY),
    max(originX, cornerX),
    max(originY, cornerY),
  );
}

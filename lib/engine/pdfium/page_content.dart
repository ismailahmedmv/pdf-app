import 'dart:typed_data';

import 'open_pdf.dart';
import 'pdfium_library.dart';

const widgetSubtype = 20;

class Picture {
  const Picture(this.pixels, this.width, this.height);

  factory Picture.fromRequest(Object? request) {
    final map = request! as Map;
    return Picture(
      map['pixels']! as Uint8List,
      (map['width']! as num).toInt(),
      (map['height']! as num).toInt(),
    );
  }

  bool get isClear => Iterable<int>.generate(width * height).every((i) => pixels[i * 4 + 3] == 0);

  /// Red, green, blue, alpha.
  final Uint8List pixels;
  final int width;
  final int height;
}

/// Puts [picture] on [page], over what is already drawn there. [matrix] maps the unit square to the page.
void insertPicture(OpenPdf pdf, int page, Picture picture, List<double> matrix) =>
    _withPicture(pdf, picture, matrix, (image) {
      pdf.pdfium.insertObject(page, image);
      return true;
    });

/// Puts [picture] in the file, to show it in many places with [insertDrawing]. Has to be closed with `closeXObject`.
int newDrawing(OpenPdf pdf, Picture picture) => using(OpenPdf.empty(pdf.pdfium), (pictureOnly) {
  final pdfium = pdf.pdfium;
  pdfium.closePage(pdfium.newPage(pictureOnly.document, 0, 1, 1));
  pictureOnly.withPage(0, (page) {
    insertPicture(pictureOnly, page, picture, const [1, 0, 0, 1, 0, 0]);
    writeContent(pdfium, page);
  });
  final drawing = pdfium.newXObject(pdf.document, pictureOnly.document, 0);
  if (drawing == 0) throw const EngineFailure('The picture could not be added.');
  return drawing;
});

/// Like [insertPicture], for what [newDrawing] made.
void insertDrawing(OpenPdf pdf, int page, int drawing, List<double> matrix) {
  final pdfium = pdf.pdfium;
  final object = pdfium.newFormObject(drawing);
  pdfium.withFloats(matrix, (address) => pdfium.setObjectMatrix(object, address));
  pdfium.insertObject(page, object);
}

/// Puts [picture] on [page] as a stamp, which also covers form fields and notes.
void insertPictureOnTop(OpenPdf pdf, int page, Picture picture, List<double> matrix) {
  const stamp = 13, print = 0x4, readOnly = 0x40, locked = 0x80;
  final pdfium = pdf.pdfium;
  final annotation = pdfium.newAnnotation(page, stamp);
  if (annotation == 0) throw const EngineFailure('The picture could not be added.');
  try {
    final [a, b, c, d, x, y] = matrix;
    final across = [x, x + a, x + c, x + a + c]..sort();
    final up = [y, y + b, y + d, y + b + d]..sort();
    final isPlaced =
        pdfium.withFloats([
              across.first,
              up.last,
              across.last,
              up.first,
            ], (rect) => pdfium.setAnnotationRect(annotation, rect)) !=
            0 &&
        pdfium.setAnnotationFlags(annotation, print | readOnly | locked) != 0;
    if (!isPlaced) throw const EngineFailure('The picture could not be added.');
    _withPicture(pdf, picture, matrix, (image) => pdfium.appendToAnnotation(annotation, image) != 0);
  } finally {
    pdfium.closeAnnotation(annotation);
  }
}

/// Makes a picture and hands it to [insert], which says whether it took it over.
void _withPicture(OpenPdf pdf, Picture picture, List<double> matrix, bool Function(int image) insert) {
  final pdfium = pdf.pdfium;
  final Picture(:pixels, :width, :height) = picture;
  final size = width * height * 4;
  if (width <= 0 || height <= 0 || pixels.length != size) {
    throw const EngineFailure('The picture is not valid.');
  }
  final image = pdfium.newImageObject(pdf.document);
  var isInserted = false;
  try {
    pdfium.withMemory(size, (address) {
      final target = pdfium.view(address, size);
      var isOpaque = true;
      for (var i = 0; i < size; i += 4) {
        target[i] = pixels[i + 2];
        target[i + 1] = pixels[i + 1];
        target[i + 2] = pixels[i];
        target[i + 3] = pixels[i + 3];
        isOpaque = isOpaque && pixels[i + 3] == 255;
      }
      const bgrx = 3, bgra = 4;
      final bitmap = pdfium.newBitmap(width, height, isOpaque ? bgrx : bgra, address, width * 4);
      if (bitmap == 0) throw const EngineFailure('The picture is too large.');
      try {
        if (pdfium.setImageBitmap(0, 0, image, bitmap) == 0) {
          throw const EngineFailure('The picture could not be added.');
        }
      } finally {
        pdfium.destroyBitmap(bitmap);
      }
    });
    pdfium.withFloats(matrix, (address) => pdfium.setObjectMatrix(image, address));
    isInserted = insert(image);
    if (!isInserted) throw const EngineFailure('The picture could not be added.');
  } finally {
    if (!isInserted) pdfium.destroyObject(image);
  }
}

void writeContent(PdfiumLibrary pdfium, int page) {
  if (pdfium.generateContent(page) == 0) throw const EngineFailure('The page could not be changed.');
}

bool isWidget(PdfiumLibrary pdfium, int page, int index) {
  final annotation = pdfium.annotationAt(page, index);
  if (annotation == 0) return false;
  try {
    return pdfium.annotationSubtype(annotation) == widgetSubtype;
  } finally {
    pdfium.closeAnnotation(annotation);
  }
}

bool hasWidgets(PdfiumLibrary pdfium, int page) {
  final count = pdfium.annotationCount(page);
  return Iterable<int>.generate(count).any((index) => isWidget(pdfium, page, index));
}

void _removeAnnotations(PdfiumLibrary pdfium, int page, bool Function(int index) test) {
  for (var i = pdfium.annotationCount(page) - 1; i >= 0; i--) {
    if (test(i)) pdfium.removeAnnotation(page, i);
  }
}

void _hideAnnotations(PdfiumLibrary pdfium, int page, Set<int> indices) {
  const hidden = 0x2;
  for (final index in indices) {
    final annotation = pdfium.annotationAt(page, index);
    pdfium.setAnnotationFlags(annotation, pdfium.annotationFlags(annotation) | hidden);
    pdfium.closeAnnotation(annotation);
  }
}

/// Turns the form fields on a page into ordinary page content.
///
/// A copied page is not part of the target's form, and readers do not show
/// fields that belong to no form. Without this, filled-in answers would vanish.
/// Links, notes and highlights are left as they are.
///
/// With [only], this is done for the fields with these numbers on the page.
/// They stay in the form with what they hold, but out of sight.
void flattenFields(OpenPdf pdf, int index, {Set<int>? only}) {
  final pdfium = pdf.pdfium;
  if (!pdf.withPage(index, (page) => hasWidgets(pdfium, page))) return;
  using(OpenPdf.empty(pdfium), (fieldsOnly) {
    pdfium.withInts([
      index,
    ], (indices) => pdfium.importPages(fieldsOnly.document, pdf.document, indices, 1, 0));
    fieldsOnly.withPage(0, (page) {
      _removeAnnotations(pdfium, page, (i) => only == null ? !isWidget(pdfium, page, i) : !only.contains(i));
      for (var i = pdfium.objectCount(page) - 1; i >= 0; i--) {
        final object = pdfium.objectAt(page, i);
        if (pdfium.removeObject(page, object) != 0) pdfium.destroyObject(object);
      }
      writeContent(pdfium, page);
      if (pdfium.flattenPage(page, 0) == 0) throw const EngineFailure('The form could not be copied.');
      // The drawing made below already has the turn in it.
      pdfium.setRotation(page, 0);
    });
    final box = fieldsOnly.withPage(0, (page) => readGeometry(pdfium, page));
    final drawing = pdfium.newXObject(pdf.document, fieldsOnly.document, 0);
    if (drawing == 0) throw const EngineFailure('The form could not be copied.');
    try {
      pdf.withPage(index, (page) {
        if (only == null) {
          _removeAnnotations(pdfium, page, (i) => isWidget(pdfium, page, i));
        } else {
          _hideAnnotations(pdfium, page, only);
        }
        final object = pdfium.newFormObject(drawing);
        // It also has its corner moved to 0,0.
        pdfium.withFloats([
          1,
          0,
          0,
          1,
          box.left,
          box.bottom,
        ], (matrix) => pdfium.setObjectMatrix(object, matrix));
        pdfium.insertObject(page, object);
        writeContent(pdfium, page);
      });
    } finally {
      pdfium.closeXObject(drawing);
    }
  });
}

/// Drops the fonts and drawings that a page lists but does not use. Pages often
/// share one list, so a copied page can otherwise carry the text of others.
///
/// This spoils old files with drawings or fonts that borrow from the page's
/// list. That only shows once the page is copied, as PDFium remembers fonts.
void dropUnusedResources(OpenPdf pdf, int index) {
  final pdfium = pdf.pdfium;
  pdf.withPage(index, (page) {
    // PDFium tidies the list only when it writes content, so give it a reason to.
    final nothing = pdfium.newRectObject(0, 0, 0, 0);
    pdfium.insertObject(page, nothing);
    writeContent(pdfium, page);
    if (pdfium.removeObject(page, nothing) != 0) pdfium.destroyObject(nothing);
    writeContent(pdfium, page);
  });
}

bool sameBytes(Uint8List a, Uint8List b) =>
    a.length == b.length && Iterable<int>.generate(a.length).every((i) => a[i] == b[i]);

/// Draws a page into a square, turned back by [quarterTurns].
///
/// With [showFields], form fields cover the page, as they do in most readers.
Uint8List drawPage(OpenPdf pdf, int index, {int quarterTurns = 0, bool showFields = false}) =>
    pdf.withPage(index, (page) {
      const withAnnotations = 1;
      final turns = -quarterTurns % 4;
      return drawSmall(pdf, (bitmap) {
        final pdfium = pdf.pdfium;
        pdfium.renderPage(bitmap, page, 0, 0, drawingSide, drawingSide, turns, withAnnotations);
        if (showFields && pdf.hasForm) {
          pdfium.formPageLoaded(page, pdf.form);
          pdfium.drawForm(pdf.form, bitmap, page, 0, 0, drawingSide, drawingSide, turns, 0);
          pdfium.formPageClosing(page, pdf.form);
        }
      });
    });

/// The size of the drawings made to see whether something has changed.
const drawingSide = 600;

Uint8List drawSmall(OpenPdf pdf, void Function(int bitmap) draw) {
  const size = drawingSide * drawingSide * 4, bgrx = 3;
  final pdfium = pdf.pdfium;
  return pdfium.withMemory(size, (pixels) {
    pdfium.view(pixels, size).fillRange(0, size, 255);
    final bitmap = pdfium.newBitmap(drawingSide, drawingSide, bgrx, pixels, drawingSide * 4);
    if (bitmap == 0) throw const EngineFailure('There is not enough memory.');
    try {
      draw(bitmap);
    } finally {
      pdfium.destroyBitmap(bitmap);
    }
    return Uint8List.fromList(pdfium.view(pixels, size));
  });
}

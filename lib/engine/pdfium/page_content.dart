import 'dart:math';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'page_geometry.dart';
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

  Map<String, Object?> toAnswer() => {'pixels': pixels, 'width': width, 'height': height};

  bool get isClear => Iterable<int>.generate(width * height).every((i) => pixels[i * 4 + 3] == 0);

  /// Red, green, blue, alpha.
  final Uint8List pixels;
  final int width;
  final int height;
}

/// Puts [picture] on [page], over what is already drawn there. [matrix] maps the unit square to the page.
void insertPicture(OpenPdf pdf, int page, Picture picture, List<double> matrix) {
  final pdfium = pdf.pdfium;
  final Picture(:pixels, :width, :height) = picture;
  final size = width * height * 4;
  if (width <= 0 || height <= 0 || pixels.length != size) {
    throw const EngineFailure.unexpected('The picture is not valid.');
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
      if (bitmap == 0) throw const EngineFailure(PdfEditReason.pictureTooLarge);
      try {
        if (pdfium.setImageBitmap(0, 0, image, bitmap) == 0) {
          throw const EngineFailure(PdfEditReason.pictureNotAdded);
        }
      } finally {
        pdfium.destroyBitmap(bitmap);
      }
    });
    pdfium.withFloats(matrix, (address) => pdfium.setObjectMatrix(image, address));
    pdfium.insertObject(page, image);
    isInserted = true;
  } finally {
    if (!isInserted) pdfium.destroyObject(image);
  }
}

/// Puts [picture] in the file once, to show it in any number of places. Has to be closed with `closeXObject`.
int newDrawing(OpenPdf pdf, Picture picture) => using(OpenPdf.empty(pdf.pdfium), (pictureOnly) {
  final pdfium = pdf.pdfium;
  pdfium.closePage(pdfium.newPage(pictureOnly.document, 0, 1, 1));
  pictureOnly.withPage(0, (page) {
    insertPicture(pictureOnly, page, picture, const [1, 0, 0, 1, 0, 0]);
    writeContent(pdfium, page);
  });
  final drawing = pdfium.newXObject(pdf.document, pictureOnly.document, 0);
  if (drawing == 0) throw const EngineFailure(PdfEditReason.pictureNotAdded);
  return drawing;
});

int _newObject(PdfiumLibrary pdfium, int drawing, List<double> matrix) {
  final object = pdfium.newFormObject(drawing);
  pdfium.withFloats(matrix, (address) => pdfium.setObjectMatrix(object, address));
  return object;
}

/// Like [insertPicture], for what [newDrawing] made. It is in the file after [writeContent].
void insertDrawing(OpenPdf pdf, int page, int drawing, List<double> matrix) =>
    pdf.pdfium.insertObject(page, _newObject(pdf.pdfium, drawing, matrix));

/// Puts what [newDrawing] made on [page] as a note that cannot be changed. It also covers fields and other notes, and
/// the content of the page stays as it is. Many apps on Android do not show notes, so [insertDrawing] is better where
/// it works.
void insertDrawingOnTop(OpenPdf pdf, int page, int drawing, List<double> matrix) {
  const stamp = 13, print = 0x4, readOnly = 0x40, locked = 0x80;
  final pdfium = pdf.pdfium;
  final annotation = pdfium.newAnnotation(page, stamp);
  if (annotation == 0) throw const EngineFailure(PdfEditReason.pictureNotAdded);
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
    if (!isPlaced) throw const EngineFailure(PdfEditReason.pictureNotAdded);
    final object = _newObject(pdfium, drawing, matrix);
    if (pdfium.appendToAnnotation(annotation, object) == 0) {
      pdfium.destroyObject(object);
      throw const EngineFailure(PdfEditReason.pictureNotAdded);
    }
  } finally {
    pdfium.closeAnnotation(annotation);
  }
}

void writeContent(PdfiumLibrary pdfium, int page) {
  if (pdfium.generateContent(page) == 0) throw const EngineFailure(PdfEditReason.pageUnchangeable);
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

/// Displayed left, top, width and height.
List<double> annotationRect(PdfiumLibrary pdfium, int annotation, PageGeometry geometry) {
  final [left, top, right, bottom] = pdfium.withMemory(16, (rect) {
    pdfium.annotationRect(annotation, rect);
    return pdfium.readFloats(rect, 4);
  });
  return geometry.displayRect(left, bottom, right, top);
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
      if (pdfium.flattenPage(page, 0) == 0) throw const EngineFailure(PdfEditReason.formNotCopied);
      // The drawing made below already has the turn in it.
      pdfium.setRotation(page, 0);
    });
    final box = fieldsOnly.withPage(0, (page) => readGeometry(pdfium, page));
    final drawing = pdfium.newXObject(pdf.document, fieldsOnly.document, 0);
    if (drawing == 0) throw const EngineFailure(PdfEditReason.formNotCopied);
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

/// Like [flattenFields], for a page whose content must stay as it is. Pictures of its fields go on top of it.
///
/// They are drawn from the page [formPage] of [form], which can be the same page.
void coverFields(OpenPdf form, int formPage, OpenPdf pdf, int index, {Set<int>? only}) {
  final pdfium = pdf.pdfium;
  final drawings = <(int, List<double>)>[];
  try {
    forEachFieldPicture(form, formPage, PictureRoom(), only: only, (_, field) {
      drawings.add((newDrawing(pdf, field.picture), field.matrix));
    });
    pdf.withPage(index, (page) {
      if (only == null) {
        _removeAnnotations(pdfium, page, (i) => isWidget(pdfium, page, i));
      } else {
        _hideAnnotations(pdfium, page, only);
      }
      for (final (drawing, matrix) in drawings) {
        insertDrawingOnTop(pdf, page, drawing, matrix);
      }
    });
  } finally {
    for (final (drawing, _) in drawings) {
      pdfium.closeXObject(drawing);
    }
  }
}

/// What a field looks like. The place is given as displayed (left, top, width and height), and as `insertPicture` wants it.
typedef FieldPicture = ({Picture picture, List<double> rect, List<double> matrix});

/// How much the pictures of fields may take together, because a small file can ask for any number of large ones. Use the
/// same one for all pages of a file.
class PictureRoom {
  /// Nearly four whole pages of A4, or about ten when the later ones are less sharp.
  static const _mostPixels = 32 * 1000 * 1000;

  /// PDFium looks at all notes and fields of a page for each picture. This is enough for 5,000 fields on one page.
  static const _mostLooks = 25 * 1000 * 1000;

  int _pixels = 0, _looks = 0;

  /// A long form gets less sharp pictures once half of the room is taken, which print well too. So more of them fit.
  int get pixelsPerPoint => _pixels < _mostPixels ~/ 2 ? 4 : 2;

  /// To be called before drawing, because a picture on which nothing is seen takes as long. [page] is counted from 1.
  void take(int width, int height, {required int annotations, required int page}) {
    _pixels += width * height;
    _looks += annotations;
    if (_pixels <= _mostPixels && _looks <= _mostLooks) return;
    throw EngineFailure(PdfEditReason.pageUnchangeable, page: page, detail: 'The fields are too large.');
  }
}

/// Gives [action] the looks of the fields of a page with their numbers on it, one at a time, so that they are never all in
/// memory. Fields that show nothing are left out.
void forEachFieldPicture(
  OpenPdf form,
  int index,
  PictureRoom room,
  void Function(int i, FieldPicture field) action, {
  Set<int>? only,
}) {
  const largest = 4000;
  final pdfium = form.pdfium;
  form.withPage(index, (page) {
    final geometry = readGeometry(pdfium, page);
    pdfium.formPageLoaded(page, form.form);
    try {
      final count = pdfium.annotationCount(page);
      for (var i = 0; i < count; i++) {
        if (!(only?.contains(i) ?? true) || !isWidget(pdfium, page, i)) continue;
        final annotation = pdfium.annotationAt(page, i);
        final [x, y, width, height] = annotationRect(pdfium, annotation, geometry);
        pdfium.closeAnnotation(annotation);
        final scale = min(room.pixelsPerPoint, largest / max(width, height));
        int pixels(double length) => (length * scale).round();
        if (pixels(width) < 1 || pixels(height) < 1) continue;
        room.take(pixels(width), pixels(height), annotations: count, page: index + 1);
        final picture = drawClear(pdfium, pixels(width), pixels(height), (bitmap) {
          final wholeWidth = pixels(geometry.displayWidth), wholeHeight = pixels(geometry.displayHeight);
          pdfium.drawForm(form.form, bitmap, page, -pixels(x), -pixels(y), wholeWidth, wholeHeight, 0, 0);
        });
        if (picture.isClear) continue;
        action(i, (
          picture: picture,
          rect: [x, y, width, height],
          matrix: geometry.pictureMatrix(x, y, width, height),
        ));
      }
    } finally {
      pdfium.formPageClosing(page, form.form);
    }
  });
}

/// Drops the fonts and drawings that a page lists but does not use. Pages often
/// share one list, so a copied page can otherwise carry the text of others.
///
/// This spoils old files with drawings or fonts that borrow from the page's list, which `restoreLists` mends.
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

/// What [draw] draws, on nothing, so that what it leaves open stays clear. Or on white paper with [isOnPaper].
Picture drawClear(
  PdfiumLibrary pdfium,
  int width,
  int height,
  void Function(int bitmap) draw, {
  bool isOnPaper = false,
}) {
  const bgra = 4;
  final size = width * height * 4;
  return pdfium.withMemory(size, (address) {
    if (isOnPaper) pdfium.view(address, size).fillRange(0, size, 255);
    final bitmap = pdfium.newBitmap(width, height, bgra, address, width * 4);
    if (bitmap == 0) throw const EngineFailure(PdfEditReason.noMemory);
    try {
      draw(bitmap);
    } finally {
      pdfium.destroyBitmap(bitmap);
    }
    final pixels = Uint8List.fromList(pdfium.view(address, size));
    for (var i = 0; i < size; i += 4) {
      final blue = pixels[i];
      pixels[i] = pixels[i + 2];
      pixels[i + 2] = blue;
    }
    return Picture(pixels, width, height);
  });
}

/// Whether two drawings made by [drawPage] show the same, apart from edges that are a little different, as they are
/// when the same thing is drawn in another way.
bool looksAlike(Uint8List a, Uint8List b) => isLightAlike(lightOf(a), lightOf(b));

const _tile = 6;

/// How light each small square of a drawing is.
Uint32List lightOf(Uint8List drawing) {
  const across = drawingSide ~/ _tile;
  final light = Uint32List(across * across);
  for (var y = 0; y < drawingSide; y++) {
    for (var x = 0; x < drawingSide; x++) {
      final i = (y * drawingSide + x) * 4;
      light[y ~/ _tile * across + x ~/ _tile] += drawing[i] + drawing[i + 1] + drawing[i + 2];
    }
  }
  return light;
}

/// See [looksAlike]. In the places that were [redrawn] as a picture, letters may look a little different.
bool isLightAlike(Uint32List a, Uint32List b, {Set<int> redrawn = const {}}) {
  const most = 12 * 3 * _tile * _tile, mostRedrawn = 5 * most;
  return Iterable<int>.generate(a.length)
      .every((i) => (a[i] - b[i]).abs() <= (redrawn.contains(i) ? mostRedrawn : most));
}

/// Which of the squares of [lightOf] the part [rect] of a page touches.
Iterable<int> tilesIn(PageGeometry geometry, List<double> rect) sync* {
  const across = drawingSide ~/ _tile;
  final [x, y, width, height] = rect;
  int tile(double value, double whole) => (value / whole * across).floor().clamp(0, across - 1);
  final PageGeometry(:displayWidth, :displayHeight) = geometry;
  for (var row = tile(y, displayHeight); row <= tile(y + height, displayHeight); row++) {
    for (var column = tile(x, displayWidth); column <= tile(x + width, displayWidth); column++) {
      yield row * across + column;
    }
  }
}

/// Draws a page into a square, turned back by [quarterTurns].
///
/// With [showFields], form fields cover the page, as they do in most readers.
Uint8List drawPage(OpenPdf pdf, int index, {int quarterTurns = 0, bool showFields = false}) => pdf.withPage(
  index,
  (page) => drawOpenPage(pdf, page, quarterTurns: quarterTurns, showFields: showFields),
);

/// Like [drawPage], with changes that are not in the file yet.
Uint8List drawOpenPage(OpenPdf pdf, int page, {int quarterTurns = 0, bool showFields = false}) {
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
}

/// The size of the drawings made to see whether something has changed.
const drawingSide = 600;

Uint8List drawSmall(OpenPdf pdf, void Function(int bitmap) draw) {
  const size = drawingSide * drawingSide * 4, bgrx = 3;
  final pdfium = pdf.pdfium;
  return pdfium.withMemory(size, (pixels) {
    pdfium.view(pixels, size).fillRange(0, size, 255);
    final bitmap = pdfium.newBitmap(drawingSide, drawingSide, bgrx, pixels, drawingSide * 4);
    if (bitmap == 0) throw const EngineFailure(PdfEditReason.noMemory);
    try {
      draw(bitmap);
    } finally {
      pdfium.destroyBitmap(bitmap);
    }
    return Uint8List.fromList(pdfium.view(pixels, size));
  });
}

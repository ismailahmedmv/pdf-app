import 'dart:math';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'page_geometry.dart';
import 'page_lines.dart';
import 'page_pieces.dart';
import 'page_stream.dart';
import 'pdfium_library.dart';
import 'saved_file.dart';

const _textObject = 1, _pictureObject = 3;

/// The texts and pictures on [page], in the order in which they are drawn. Those inside a nested drawing are not there.
///
/// The number of an object in this list is its id.
List<int> itemObjects(PdfiumLibrary pdfium, int page) => [
  for (var i = 0; i < pdfium.objectCount(page); i++)
    if (pdfium.objectAt(page, i) case final object
        when const {_textObject, _pictureObject}.contains(pdfium.objectType(object)))
      object,
];

bool isTextObject(PdfiumLibrary pdfium, int object) => pdfium.objectType(object) == _textObject;

/// Left, bottom, right and top in PDF page space.
List<double> boundsOf(PdfiumLibrary pdfium, int object) => pdfium.withMemory(16, (box) {
  return pdfium.objectBounds(object, box, box + 4, box + 8, box + 12) == 0
      ? const [0.0, 0.0, 0.0, 0.0]
      : pdfium.readFloats(box, 4);
});

List<double> matrixOf(PdfiumLibrary pdfium, int object) => pdfium.withMemory(24, (matrix) {
  return pdfium.objectMatrix(object, matrix) == 0
      ? const [0.0, 0.0, 0.0, 0.0, 0.0, 0.0]
      : pdfium.readFloats(matrix, 6);
});

double fontSizeOf(PdfiumLibrary pdfium, int text) => pdfium.withMemory(4, (size) {
  return pdfium.textSize(text, size) == 0 ? 0 : pdfium.readFloats(size, 1).single;
});

/// Whether the instructions in [drawing] are those that PDFium has made [objects] from.
bool isSameDrawing(PdfiumLibrary pdfium, PageDrawing drawing, List<int> objects) =>
    drawing.pieces.length == objects.length &&
    Iterable<int>.generate(objects.length)
        .every((i) => drawing.pieces[i].isText == isTextObject(pdfium, objects[i]));

/// The lines of text and the pictures on a page that can be taken out.
///
/// Boxes are left, top, width and height of the page as shown. `ids` are for `editPages`.
Map<String, Object?> readPageItems(PdfiumLibrary pdfium, PdfSource source, int index) =>
    using(OpenPdf.open(pdfium, source), (pdf) {
      pdf.checkPage(index);
      final drawing = pdf.isDynamicForm ? null : _drawingOf(pdf, index);
      return pdf.withPage(index, (page) {
        final geometry = readGeometry(pdfium, page);
        final objects = itemObjects(pdfium, page);
        final canEdit = drawing != null && isSameDrawing(pdfium, drawing, objects);
        final lines = _linesOn(pdfium, page, geometry, objects, drawing);
        final pictures = [
          for (final (id, object) in objects.indexed)
            if (!isTextObject(pdfium, object))
              if (_onPage(geometry, boundsOf(pdfium, object)) case final box?) (id: id, box: box),
        ];
        final area = geometry.displayWidth * geometry.displayHeight;
        return {
          'canEdit': canEdit,
          'isScan': lines.isEmpty && pictures.any((picture) => picture.box[2] * picture.box[3] > area * 0.8),
          'lines': [
            if (canEdit)
              for (final line in lines) line.toAnswer(),
          ],
          'pictures': [
            if (canEdit)
              for (final (:id, :box) in pictures)
                // Some programs draw thin rules as pictures.
                if (min(box[2], box[3]) >= 3) {'id': id, 'box': box},
          ],
        };
      });
    });

PageDrawing? _drawingOf(OpenPdf pdf, int index) {
  final file = SavedFile(pdf.save(withoutSecurity: true));
  final pages = pageNumbers(file);
  if (pages.length != pdf.pageCount) return null;
  try {
    return PageDrawing.read(file, pages[index]);
  } on UnknownStream {
    return null;
  }
}

/// The part of a box that is on the page as shown. Null when it is beside the page.
List<double>? _onPage(PageGeometry geometry, List<double> bounds) {
  final [left, bottom, right, top] = bounds;
  final [x, y, width, height] = geometry.displayRect(left, bottom, right, top);
  final x1 = max(x, 0.0), y1 = max(y, 0.0);
  final x2 = min(x + width, geometry.displayWidth), y2 = min(y + height, geometry.displayHeight);
  return x2 > x1 && y2 > y1 ? [x1, y1, x2 - x1, y2 - y1] : null;
}

List<TextLine> _linesOn(
  PdfiumLibrary pdfium,
  int page,
  PageGeometry geometry,
  List<int> objects,
  PageDrawing? drawing,
) {
  final letters = _lettersOn(pdfium, page, geometry);
  final texts = <TextPiece>[];
  for (final (id, object) in objects.indexed) {
    // From 3 on, text is not seen, as in scans whose words were recognised, or cuts out what comes after it.
    if (!isTextObject(pdfium, object) || pdfium.textMode(object) > 2) continue;
    if (drawing?.pieces.elementAtOrNull(id)?.isDownward ?? false) continue;
    final [a, b, c, d, x, y] = matrixOf(pdfium, object);
    final size = fontSizeOf(pdfium, object);
    final (startX, startY) = geometry.toDisplay(x, y);
    final (alongX, alongY) = geometry.toDisplay(x + a, y + b);
    final (upX, upY) = geometry.toDisplay(x + c, y + d);
    final alongLength = _length(alongX - startX, alongY - startY), up = _length(upX - startX, upY - startY);
    final shownSize = size.abs() * up;
    if (!(alongLength > 0 && shownSize > 0.5)) continue;
    final sign = size < 0 ? -1 : 1;
    final bounds = boundsOf(pdfium, object);
    final box = _onPage(geometry, bounds);
    final isEmpty = bounds[2] <= bounds[0] || bounds[3] <= bounds[1];
    if (box == null && !isEmpty) continue;
    final font = pdfium.textFont(object);
    texts.add(
      TextPiece(
        id: id,
        x: startX,
        y: startY,
        angle: atan2((alongY - startY) * sign, (alongX - startX) * sign),
        // Seen in a mirror, up is on the other side.
        isMirrored: (alongX - startX) * (upY - startY) - (alongY - startY) * (upX - startX) > 0,
        size: shownSize,
        box: box,
        letters: letters[object] ?? const [],
        color: _colorOf(pdfium, object),
        look: _lookOf(pdfium, font, isThick: pdfium.textMode(object) == 2),
      ),
    );
  }
  return joinLines(texts);
}

double _length(double x, double y) => sqrt(x * x + y * y);

int _colorOf(PdfiumLibrary pdfium, int object) => pdfium.withMemory(16, (parts) {
  if (pdfium.objectColor(object, parts, parts + 4, parts + 8, parts + 12) == 0) return 0xFF000000;
  final [red, green, blue, _] = Uint8List.fromList(pdfium.view(parts, 16)).buffer.asUint32List();
  return 0xFF000000 | red << 16 | green << 8 | blue;
});

FontLook _lookOf(PdfiumLibrary pdfium, int font, {required bool isThick}) {
  if (font == 0) return (isBold: isThick, isItalic: false, family: 'plain');
  final size = pdfium.fontName(font, 0, 0);
  final name = size <= 1
      ? ''
      : pdfium.withMemory(size, (buffer) {
          pdfium.fontName(font, buffer, size);
          return String.fromCharCodes(pdfium.view(buffer, size - 1));
        }).toLowerCase();
  const isFixed = 0x1, isSerif = 0x2, isItalic = 0x40, isForcedBold = 0x40000;
  final flags = pdfium.fontFlags(font);
  bool has(int flag) => flags > 0 && flags & flag != 0;
  final isPlain = name.contains(RegExp('sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe'));
  // What PDFium gives as the weight is a guess, and wrong for the fonts of many files.
  return (
    isBold: isThick || has(isForcedBold) || name.contains(RegExp('bold|black|heavy')),
    isItalic: has(isItalic) || name.contains(RegExp('italic|oblique')),
    family: has(isFixed) || name.contains(RegExp('mono|courier|consolas|menlo'))
        ? 'fixed'
        : !isPlain &&
              (has(isSerif) ||
                  name.contains(RegExp('serif|times|georgia|garamond|cambria|palatino|roman|bookman')))
        ? 'serif'
        : 'plain',
  );
}

/// The letters on [page] by the text that draws them.
Map<int, List<Letter>> _lettersOn(PdfiumLibrary pdfium, int page, PageGeometry geometry) {
  final text = pdfium.textPage(page);
  if (text == 0) return const {};
  final found = <int, List<Letter>>{};
  try {
    var hasSpace = false;
    var count = 0;
    pdfium.withMemory(48, (places) {
      for (var i = 0; i < pdfium.letterCount(text); i++) {
        final unicode = pdfium.letterAt(text, i);
        final object = pdfium.letterIsMade(text, i) == 1 ? 0 : pdfium.letterObject(text, i);
        // PDFium does not say where most spaces come from.
        if (object == 0) {
          hasSpace = hasSpace || unicode == 0x20;
          continue;
        }
        pdfium.view(places, 48).fillRange(0, 48, 0);
        pdfium.letterBox(text, i, places, places + 8, places + 16, places + 24);
        pdfium.letterOrigin(text, i, places + 32, places + 40);
        final [left, right, bottom, top, x, y] = Uint8List.fromList(pdfium.view(places, 48)).buffer
            .asFloat64List();
        final (startX, startY) = geometry.toDisplay(x, y);
        final isUnknown = pdfium.letterIsUnknown(text, i) == 1;
        (found[object] ??= []).add(
          Letter(
            unicode: isUnknown ? 0 : unicode,
            index: count++,
            x: startX,
            y: startY,
            box: geometry.displayRect(left, bottom, right, top),
            isAfterSpace: hasSpace,
          ),
        );
        hasSpace = false;
      }
    });
  } finally {
    pdfium.closeTextPage(text);
  }
  return found;
}

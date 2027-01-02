import 'dart:math';
import 'dart:typed_data';

import 'kept_file.dart';
import 'open_pdf.dart';
import 'page_geometry.dart';
import 'page_lines.dart';
import 'page_links.dart';
import 'page_pieces.dart';
import 'page_stream.dart';
import 'pdfium_library.dart';
import 'unseen_texts.dart';
import 'written_line.dart';

const _textObject = 1, _shapeObject = 2, _pictureObject = 3, _nestedDrawing = 5;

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

/// [ids] and the unseen words that go with them: those over a picture, as scans often have them for searching and copying,
/// and the copies of a line.
///
/// The words of a line that this app wrote are for the picture of that line, and not for one below it.
Set<int> withUnseenText(
  PdfiumLibrary pdfium,
  int page,
  List<int> objects,
  Set<int> ids, {
  required PageDrawing drawing,
}) {
  if (ids.isEmpty || !isSameDrawing(pdfium, drawing, objects)) return ids;
  final written = writtenLines(drawing);
  final inWritten = {for (final line in written) ...line.ids};
  // A line goes as a whole.
  final whole = {
    for (final id in ids)
      if (id >= 0 && id < objects.length) id,
    for (final line in written)
      if (line.ids.any(ids.contains)) ...line.ids,
  };
  final geometry = readGeometry(pdfium, page);
  final unseen = [
    for (final (id, object) in objects.indexed)
      if (!whole.contains(id) && !inWritten.contains(id) && isTextObject(pdfium, object))
        if (_sightOf(pdfium, geometry, object) == _Sight.unseen) id,
  ];
  if (unseen.isEmpty) return {...ids, ...whole};
  return {
    ...ids,
    ...whole,
    ..._textsOver(pdfium, objects, unseen, {
      for (final id in whole)
        if (!inWritten.contains(id) && !isTextObject(pdfium, objects[id])) id,
    }),
    ..._copiesOf(pdfium, page, geometry, objects, unseen, whole, written: inWritten),
  };
}

/// Those of the texts [ids] that have their middle over one of [pictures].
Iterable<int> _textsOver(PdfiumLibrary pdfium, List<int> objects, List<int> ids, Set<int> pictures) {
  final areas = [for (final id in pictures) boundsOf(pdfium, objects[id])];
  return ids.where((id) {
    final [left, bottom, right, top] = boundsOf(pdfium, objects[id]);
    final x = (left + right) / 2, y = (bottom + top) / 2;
    return areas.any((area) => x >= area[0] && x <= area[2] && y >= area[1] && y <= area[3]);
  });
}

/// Those of the texts [unseen] that say the same as a line in [gone].
Set<int> _copiesOf(
  PdfiumLibrary pdfium,
  int page,
  PageGeometry geometry,
  List<int> objects,
  List<int> unseen,
  Set<int> gone, {
  required Set<int> written,
}) {
  if (!gone.any((id) => isTextObject(pdfium, objects[id]))) return const {};
  final letters = _lettersOn(pdfium, page, geometry);
  final isUnseen = unseen.toSet().contains;
  final shown = <TextPiece>[], hidden = <TextPiece>[];
  for (final (id, object) in objects.indexed) {
    final list = !isTextObject(pdfium, object)
        ? null
        : isUnseen(id)
        ? hidden
        : gone.contains(id) || written.contains(id) || _sightOf(pdfium, geometry, object) == _Sight.seen
        ? shown
        : null;
    list?.add(_pieceOf(pdfium, geometry, id, object, letters?[object], isWhole: true));
  }
  // As when the lines were read, so that a line and the one in the next column are still two.
  final lines = joinLines(shown, rules: _rulesOn(pdfium, page, geometry));
  List<TextLine> where(bool Function(TextPiece piece) test) => [
    for (final TextLine(:pieces) in lines ?? const <TextLine>[])
      if (pieces.any(test)) TextLine([...pieces.where(test)]),
  ];
  final texts = UnseenTexts(hidden, stay: where((piece) => !gone.contains(piece.id)));
  final copies = letters == null || lines == null
      ? null
      : [for (final line in where((piece) => gone.contains(piece.id))) texts.copiesOf(line)];
  if (copies == null || copies.contains(null)) {
    throw const EngineFailure(
      PdfEditReason.pageUnchangeable,
      detail: 'It has too much text to look through.',
    );
  }
  return {for (final ids in copies) ...?ids};
}

/// What people see on [page], with the texts and pictures in [gone] apart from the rest.
SeenOnPage seenOn(PdfiumLibrary pdfium, int page, Set<int> gone, {required PageDrawing drawing}) {
  final geometry = readGeometry(pdfium, page), objects = itemObjects(pdfium, page);
  final letters = _lettersOn(pdfium, page, geometry);
  if (letters == null) throw const UnknownStream('It has too many letters.');
  // The words of a line that this app wrote are unseen, and stand for its picture.
  final written = {for (final line in writtenLines(drawing)) ...line.ids};
  final goneTexts = <TextPiece>[], stayingTexts = <List<Letter>>[];
  final gonePictures = <List<double>>[], stayingPictures = <List<double>>[];
  for (final (id, object) in objects.indexed) {
    if (!isTextObject(pdfium, object)) {
      if (written.contains(id)) continue;
      final box = _onPage(geometry, boundsOf(pdfium, object));
      if (box != null) (gone.contains(id) ? gonePictures : stayingPictures).add(box);
    } else if (written.contains(id) || _sightOf(pdfium, geometry, object) != _Sight.unseen) {
      gone.contains(id)
          ? goneTexts.add(_pieceOf(pdfium, geometry, id, object, letters[object], isWhole: true))
          : stayingTexts.add(letters[object] ?? const []);
    }
  }
  final own = objects.toSet();
  letters.forEach((object, letters) {
    if (!own.contains(object) && !_isClear(pdfium, object)) stayingTexts.add(letters);
  });
  for (var i = 0; i < pdfium.objectCount(page); i++) {
    final object = pdfium.objectAt(page, i);
    if (pdfium.objectType(object) != _nestedDrawing) continue;
    if (_onPage(geometry, boundsOf(pdfium, object)) case final box?) stayingPictures.add(box);
  }
  return SeenOnPage(
    goneTexts: goneTexts,
    gonePictures: gonePictures,
    stayingTexts: stayingTexts,
    stayingPictures: stayingPictures,
  );
}

/// Whether the instructions in [drawing] are those that PDFium has made [objects] from.
bool isSameDrawing(PdfiumLibrary pdfium, PageDrawing drawing, List<int> objects) =>
    drawing.pieces.length == objects.length &&
    Iterable<int>.generate(objects.length)
        .every((i) => drawing.pieces[i].isText == isTextObject(pdfium, objects[i]));

/// Far more than any page has. A small file could otherwise keep the app busy for minutes.
const _mostPieces = 20000, _mostLetters = 200000;

const _notEditable = <String, Object?>{
  'canEdit': false,
  'isScan': false,
  'lines': <Object?>[],
  'pictures': <Object?>[],
};

/// Whether a picture fills the page.
bool _hasScan(PdfiumLibrary pdfium, PageGeometry geometry, List<int> objects) {
  final area = geometry.displayWidth * geometry.displayHeight;
  return objects.any((object) {
    if (isTextObject(pdfium, object)) return false;
    final box = _onPage(geometry, boundsOf(pdfium, object));
    return box != null && box[2] * box[3] > area * 0.8;
  });
}

/// The lines of text and the pictures on a page that can be taken out.
///
/// Boxes are left, top, width and height of the page as shown. `ids` are for `editPages`.
Map<String, Object?> readPageItems(PdfiumLibrary pdfium, PdfSource source, int index) =>
    using(OpenPdf.open(pdfium, source), (pdf) {
      pdf.checkPage(index);
      final PageDrawing? drawing;
      try {
        drawing = pdf.isDynamicForm ? null : _drawingOf(pdf, source, index);
      } on TooMuchInStream {
        return _notEditable;
      }
      if (drawing != null && drawing.pieces.length > _mostPieces) return _notEditable;
      return pdf.withPage(index, (page) {
        final geometry = readGeometry(pdfium, page);
        final objects = itemObjects(pdfium, page);
        if (drawing == null || !isSameDrawing(pdfium, drawing, objects)) {
          final hasText = objects.any((object) {
            return isTextObject(pdfium, object) &&
                _sightOf(pdfium, geometry, object) == _Sight.seen &&
                _onPage(geometry, boundsOf(pdfium, object)) != null;
          });
          return {..._notEditable, 'isScan': !hasText && _hasScan(pdfium, geometry, objects)};
        }
        final letters = _lettersOn(pdfium, page, geometry);
        final lines = letters == null ? null : _linesOn(pdfium, page, geometry, objects, drawing, letters);
        if (letters == null || lines == null) return _notEditable;
        final written = _writtenOn(pdfium, geometry, objects, drawing);
        final fixed = UnseenTexts(_fixedTexts(pdfium, geometry, objects, letters));
        final inLines = {for (final line in written.values) ...line['ids']! as List<int>};
        final pictures = [
          for (final (id, object) in objects.indexed)
            if (!isTextObject(pdfium, object) && !inLines.contains(id))
              if (_onPage(geometry, boundsOf(pdfium, object)) case final box?)
                // Some programs draw thin rules as pictures.
                if (min(box[2], box[3]) >= 3) {'id': id, 'box': box, 'leavesWords': fixed.haveOneOver(box)},
        ];
        if (lines.length + written.length + pictures.length > mostLines) return _notEditable;
        final ways = waysOf(lines);
        final answers = [for (final line in lines) line.toAnswer(ways[line])];
        if (answers.contains(null)) return _notEditable;
        final shown = [
          for (final (i, line) in lines.indexed) {...?answers[i], 'leavesWords': fixed.haveCopyOf(line)},
          for (final line in written.values)
            {
              ...line,
              'leavesWords': fixed.haveCopyOf(
                TextLine([
                  for (final id in line['ids']! as List<int>)
                    if (isTextObject(pdfium, objects[id]))
                      _pieceOf(pdfium, geometry, id, objects[id], letters[objects[id]], isWhole: true),
                ]),
              ),
            },
        ];
        // Scanner apps often add a small line of their own. A title over a picture is larger.
        final typed = shown.fold(0.0, (area, line) {
          final [_, _, width, height] = line['box']! as List<double>;
          return area + width * height;
        });
        final isMostlyScan = typed < geometry.displayWidth * geometry.displayHeight * 0.01;
        return {
          'canEdit': true,
          'isScan': isMostlyScan && _hasScan(pdfium, geometry, objects),
          'lines': shown,
          'pictures': pictures,
        };
      });
    });

/// The lines that were changed before, by the id of their picture.
Map<int, Map<String, Object?>> _writtenOn(
  PdfiumLibrary pdfium,
  PageGeometry geometry,
  List<int> objects,
  PageDrawing drawing,
) {
  final found = <int, Map<String, Object?>>{};
  for (final (:ids, :line, mark: _, start: _, end: _) in writtenLines(drawing)) {
    final bounds = boundsOf(pdfium, objects[ids.first]);
    final area = _onPage(geometry, bounds);
    if (area == null) continue;
    final [a, b, c, d, x, y] = matrixOf(pdfium, objects[ids.first]);
    final (startX, startY) = geometry.toDisplay(x, y);
    final (alongX, alongY) = geometry.toDisplay(x + a, y + b);
    final (upX, upY) = geometry.toDisplay(x + c, y + d);
    final [left, bottom, right, top] = bounds;
    final written = line(geometry.displayRect(left, bottom, right, top));
    final [x1, y1, wide, high] = written.box;
    final [x2, y2, areaWide, areaHigh] = area;
    // A picture can be far larger than the page. Then its line cannot be typed in.
    final isNear =
        x1 > x2 - geometry.displayWidth &&
        y1 > y2 - geometry.displayHeight &&
        x1 + wide < x2 + areaWide + geometry.displayWidth &&
        y1 + high < y2 + areaHigh + geometry.displayHeight &&
        written.size >= 0.1 &&
        written.size < 2000;
    final isLevel =
        isNear &&
        alongX > startX &&
        upY < startY &&
        (alongY - startY).abs() < 0.01 * (alongX - startX) &&
        (upX - startX).abs() < 0.01 * (startY - upY);
    found[ids.first] = {
      'ids': ids,
      'text': written.text,
      'isRightToLeft': written.isRightToLeft,
      'isRightAligned': written.isRightAligned,
      'box': isLevel ? written.box : area,
      'area': area,
      'baseline': written.baseline,
      'isLevel': isLevel,
      'size': written.size,
      'color': written.color,
      'isBold': written.isBold,
      'isItalic': written.isItalic,
      'family': written.family,
      'runs': written.runs,
    };
  }
  return found;
}

PageDrawing? _drawingOf(OpenPdf pdf, PdfSource source, int index) {
  final (file, pages) = plainCopyOf(pdf, source);
  if (pages.length != pdf.pageCount) return null;
  try {
    return PageDrawing.read(file, pages[index]);
  } on TooMuchInStream {
    rethrow;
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

/// Null when there are more than any page has.
List<TextLine>? _linesOn(
  PdfiumLibrary pdfium,
  int page,
  PageGeometry geometry,
  List<int> objects,
  PageDrawing drawing,
  Map<int, List<Letter>> letters,
) => joinLines([
  for (final (id, object) in objects.indexed)
    if (isTextObject(pdfium, object) && !drawing.pieces[id].isDownward)
      if (_sightOf(pdfium, geometry, object) == _Sight.seen)
        _pieceOf(pdfium, geometry, id, object, letters[object], isWhole: false),
], rules: _rulesOn(pdfium, page, geometry));

/// The straight lines and edges of drawn shapes that go along the page or down, as in tables.
List<Rule> _rulesOn(PdfiumLibrary pdfium, int page, PageGeometry geometry) {
  final found = <Rule>[];
  // In points. Shorter ones are not between two cells, and thinner shapes are lines.
  const shortest = 4, thickest = 3;
  // Maps can have very many. Those of a table come early, or the page is no table.
  var left = 100000;
  for (var i = 0; i < pdfium.objectCount(page) && left > 0; i++) {
    final object = pdfium.objectAt(page, i);
    if (pdfium.objectType(object) != _shapeObject) continue;
    left--;
    final [x1, y1, x2, y2] = boundsOf(pdfium, object);
    final width = x2 - x1, height = y2 - y1;
    if (max(width, height) < shortest) continue;
    void add(double fromX, double fromY, double toX, double toY, {required bool isLine}) {
      final (startX, startY) = geometry.toDisplay(fromX, fromY);
      final (endX, endY) = geometry.toDisplay(toX, toY);
      found.add((x1: startX, y1: startY, x2: endX, y2: endY, isLine: isLine));
    }

    if (width <= thickest) {
      add((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, isLine: true);
      continue;
    } else if (height <= thickest) {
      add(x1, (y1 + y2) / 2, x2, (y1 + y2) / 2, isLine: true);
      continue;
    }
    final isStroked = pdfium.withMemory(8, (mode) {
      return pdfium.pathDrawMode(object, mode, mode + 4) != 0 &&
          pdfium.view(mode + 4, 4).any((byte) => byte != 0);
    });
    final [a, b, c, d, e, f] = matrixOf(pdfium, object);
    final count = min(left, pdfium.segmentCount(object));
    left -= count;
    const line = 0;
    double? beforeX, beforeY;
    for (var j = 0; j < count; j++) {
      final segment = pdfium.segmentAt(object, j);
      final [x, y] = pdfium.withMemory(8, (point) {
        return pdfium.segmentPoint(segment, point, point + 4) == 0
            ? const [0.0, 0.0]
            : pdfium.readFloats(point, 2);
      });
      final toX = a * x + c * y + e, toY = b * x + d * y + f;
      if (beforeX != null && beforeY != null && pdfium.segmentType(segment) == line) {
        final across = (toX - beforeX).abs(), up = (toY - beforeY).abs();
        if (min(across, up) < 0.5 && max(across, up) >= shortest) {
          add(beforeX, beforeY, toX, toY, isLine: isStroked);
        }
      }
      (beforeX, beforeY) = (toX, toY);
    }
  }
  return found;
}

/// The unseen texts that cannot be taken out: those in nested drawings, and those that cut out what comes after them.
List<TextPiece> _fixedTexts(
  PdfiumLibrary pdfium,
  PageGeometry geometry,
  List<int> objects,
  Map<int, List<Letter>> letters,
) {
  const onlyCutsOut = 7;
  final own = objects.toSet();
  return [
    for (final (id, object) in objects.indexed)
      if (isTextObject(pdfium, object) && pdfium.textMode(object) == onlyCutsOut)
        _pieceOf(pdfium, geometry, id, object, letters[object], isWhole: true),
    for (final MapEntry(key: object, value: letters) in letters.entries)
      if (!own.contains(object))
        if (_isClear(pdfium, object) ||
            letters.every((letter) {
              final [x, y, width, height] = letter.box;
              return x + width < 0 ||
                  y + height < 0 ||
                  x > geometry.displayWidth ||
                  y > geometry.displayHeight;
            }))
          _pieceOfLetters(object, letters),
  ];
}

/// Whether a text in a nested drawing draws nothing.
bool _isClear(PdfiumLibrary pdfium, int text) {
  const unseen = 3, onlyCutsOut = 7;
  return const {unseen, onlyCutsOut}.contains(pdfium.textMode(text)) || _colorOf(pdfium, text) >>> 24 == 0;
}

/// A text of which only the letters are known.
TextPiece _pieceOfLetters(int id, List<Letter> letters) {
  final Letter(:x, :y) = letters.first;
  var right = letters.last.x - x, down = letters.last.y - y;
  // From right to left, which says nothing about how the letters stand.
  if (right < 0) (right, down) = (-right, -down);
  final boxes = [for (final letter in letters) letter.box];
  final left = boxes.map((box) => box[0]).reduce(min), top = boxes.map((box) => box[1]).reduce(min);
  final width = boxes.map((box) => box[0] + box[2]).reduce(max) - left;
  final height = boxes.map((box) => box[1] + box[3]).reduce(max) - top;
  return TextPiece(
    id: id,
    x: x,
    y: y,
    angle: atan2(down, right),
    isMirrored: false,
    size: right >= down.abs() ? height : width,
    box: width > 0 && height > 0 ? [left, top, width, height] : null,
    letters: letters,
    color: 0,
    look: (isBold: false, isItalic: false, family: 'plain'),
  );
}

enum _Sight {
  seen,

  /// As in scans whose words were recognised, or beside the page.
  unseen,

  /// It cuts out what comes after it, and can be seen in that way.
  outline,
}

_Sight _sightOf(PdfiumLibrary pdfium, PageGeometry geometry, int text) {
  const unseen = 3;
  final mode = pdfium.textMode(text);
  if (mode == unseen || mode == 0 && _colorOf(pdfium, text) >>> 24 == 0) return _Sight.unseen;
  if (mode > unseen) return _Sight.outline;
  final [a, b, c, d, _, _] = matrixOf(pdfium, text);
  // Turning a page does not change these.
  if (!(_length(a, b) > 0 && fontSizeOf(pdfium, text).abs() * _length(c, d) > 0.5)) return _Sight.unseen;
  final bounds = boundsOf(pdfium, text);
  final isEmpty = bounds[2] <= bounds[0] || bounds[3] <= bounds[1];
  return isEmpty || _onPage(geometry, bounds) != null ? _Sight.seen : _Sight.unseen;
}

/// The text [object] as a part of a line. Its box is only what is on the page, or [isWhole].
TextPiece _pieceOf(
  PdfiumLibrary pdfium,
  PageGeometry geometry,
  int id,
  int object,
  List<Letter>? letters, {
  required bool isWhole,
}) {
  final [a, b, c, d, x, y] = matrixOf(pdfium, object);
  final size = fontSizeOf(pdfium, object);
  final (startX, startY) = geometry.toDisplay(x, y);
  final (alongX, alongY) = geometry.toDisplay(x + a, y + b);
  final (upX, upY) = geometry.toDisplay(x + c, y + d);
  final sign = size < 0 ? -1 : 1;
  final bounds = boundsOf(pdfium, object);
  final [left, bottom, right, top] = bounds;
  final font = pdfium.textFont(object), fontName = _fontNameOf(pdfium, font);
  return TextPiece(
    id: id,
    x: startX,
    y: startY,
    angle: atan2((alongY - startY) * sign, (alongX - startX) * sign),
    // Seen in a mirror, up is on the other side.
    isMirrored: (alongX - startX) * (upY - startY) - (alongY - startY) * (upX - startX) > 0,
    size: size.abs() * _length(upX - startX, upY - startY),
    box: !isWhole
        ? _onPage(geometry, bounds)
        : right > left && top > bottom
        ? geometry.displayRect(left, bottom, right, top)
        : null,
    letters: !_signFont.hasMatch(fontName)
        ? letters ?? const []
        : [
            for (final letter in letters ?? const <Letter>[])
              letter.unicode > 0x20 && letter.unicode < 0x100 ? letter.asUnknown() : letter,
          ],
    color: _colorOf(pdfium, object),
    look: _lookOf(pdfium, font, fontName, isThick: pdfium.textMode(object) == 2),
  );
}

double _length(double x, double y) => sqrt(x * x + y * y);

int _colorOf(PdfiumLibrary pdfium, int object) => pdfium.withMemory(16, (parts) {
  if (pdfium.objectColor(object, parts, parts + 4, parts + 8, parts + 12) == 0) return 0xFF000000;
  final [red, green, blue, strength] = Uint8List.fromList(pdfium.view(parts, 16)).buffer.asUint32List();
  return strength << 24 | red << 16 | green << 8 | blue;
});

/// These have pictures such as a box to tick where other fonts have letters, and a file can say that it is an o.
/// The letters after "icons" leave out fonts such as Lexicon Sans.
final _signFont = RegExp('wingding|webding|dingbat|icons(?!ans|erif|lab|cript)|awesome|marlett');

/// In small letters.
String _fontNameOf(PdfiumLibrary pdfium, int font) {
  final size = font == 0 ? 0 : pdfium.fontName(font, 0, 0);
  if (size <= 1) return '';
  return pdfium.withMemory(size, (buffer) {
    pdfium.fontName(font, buffer, size);
    return String.fromCharCodes(pdfium.view(buffer, size - 1)).toLowerCase();
  });
}

FontLook _lookOf(PdfiumLibrary pdfium, int font, String name, {required bool isThick}) {
  if (font == 0) return (isBold: isThick, isItalic: false, family: 'plain');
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

/// The letters on [page] by the text that draws them. Null when there are more than any page has.
Map<int, List<Letter>>? _lettersOn(PdfiumLibrary pdfium, int page, PageGeometry geometry) {
  final text = pdfium.textPage(page);
  if (text == 0) return const {};
  final found = <int, List<Letter>>{};
  try {
    final all = pdfium.letterCount(text);
    if (all > _mostLetters) return null;
    final units = [for (var i = 0; i < all; i++) pdfium.letterAt(text, i)];
    var hasSpace = false;
    var count = 0;
    pdfium.withMemory(48, (places) {
      double placeOf(int i) {
        pdfium.letterOrigin(text, i, places, places + 8);
        return Uint8List.fromList(pdfium.view(places, 8)).buffer.asFloat64List().first;
      }

      turnBack(units, placeOf);
      for (final (i, unicode) in units.indexed) {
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
    orderShapes(found.values);
  } finally {
    pdfium.closeTextPage(text);
  }
  return found;
}

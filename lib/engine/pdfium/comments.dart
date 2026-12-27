import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'comment_drawing.dart';
import 'open_pdf.dart';
import 'page_content.dart';
import 'page_geometry.dart';
import 'pdfium_library.dart';

/// PDFium's numbers for the comments that can be added, with the names of `CommentKind`.
const _kinds = {1: 'note', 9: 'highlight', 10: 'underline', 12: 'strikeThrough', 15: 'drawing'};

/// Text boxes, shapes, wavy lines, stamps, insertion marks, attached files,
/// sounds, and places marked to be blacked out.
const _otherKinds = {_textBox, 4, 5, 6, 7, 8, 11, 13, 14, 17, 18, 28};
const _textBox = 3;
const _popup = 16;

const _hidden = 0x2;
const _print = 0x4;
const _noZoom = 0x8;
const _noRotate = 0x10;
const _noView = 0x20;
const _readOnly = 0x40;
const _locked = 0x80;
const _lockedText = 0x200;

List<Map<String, Object?>> readComments(PdfiumLibrary pdfium, PdfSource source) =>
    using(OpenPdf.open(pdfium, source), (pdf) {
      return [
        for (var index = 0; index < pdf.pageCount; index++)
          if (pdf.hasPage(index)) ...pdf.withPage(index, (page) => _readPage(pdfium, page, index)),
      ];
    });

Uint8List changeComments(
  PdfiumLibrary pdfium,
  PdfSource source, {
  required List<Map<Object?, Object?>> added,
  required Map<String, String> texts,
  required Set<String> removed,
}) => using(OpenPdf.open(pdfium, source), (pdf) {
  if (pdf.isDynamicForm) throw const EngineFailure('Comments cannot be kept in this kind of form.');
  final changes = <int, _PageChanges>{};
  _PageChanges changesOf(int page) {
    pdf.checkPage(page);
    return changes[page] ??= _PageChanges();
  }

  for (final comment in added) {
    changesOf((comment['page']! as num).toInt()).added.add(comment);
  }
  for (final MapEntry(key: id, value: text) in texts.entries) {
    final (page, index) = _place(id);
    if (!removed.contains(id)) changesOf(page).texts[index] = text;
  }
  for (final id in removed) {
    final (page, index) = _place(id);
    changesOf(page).removed.add(index);
  }
  changes.forEach((index, changes) => _changePage(pdf, index, changes));
  return pdf.save();
});

class _PageChanges {
  final added = <Map<Object?, Object?>>[];
  final texts = <int, String>{};
  final removed = <int>{};
}

/// The page and the place in the page's list that an id stands for.
(int, int) _place(String id) => switch ([for (final part in id.split(':')) int.tryParse(part)]) {
  [final int page, final int index] => (page, index),
  _ => throw _notFound,
};

const _notFound = EngineFailure('A comment to change is not in this PDF.');

/// An annotation on an open page. Besides comments, these are links, form fields and more.
class _Annotation {
  _Annotation(this._pdfium, this._page, this._address);

  final PdfiumLibrary _pdfium;
  final int _page;
  final int _address;

  late final int subtype = _pdfium.annotationSubtype(_address);

  /// Null when this is not a comment.
  String? get kind => _kinds[subtype] ?? (_otherKinds.contains(subtype) ? 'other' : null);

  int get flags => _pdfium.annotationFlags(_address);
  set flags(int flags) => _pdfium.setAnnotationFlags(_address, flags);

  bool get canRemove => flags & (_readOnly | _locked) == 0;

  /// The text of a text box, or beside a line, is part of what is drawn.
  bool get canChangeText => flags & (_readOnly | _lockedText) == 0 && subtype != _textBox && !has('Cap');

  bool has(String key) =>
      _pdfium.withUtf8(key, (address) => _pdfium.annotationHasKey(_address, address)) != 0;

  String text(String key) => _pdfium.withUtf8(
    key,
    (address) => _pdfium.readUtf16((buffer, size) => _pdfium.annotationText(_address, address, buffer, size)),
  );

  bool setText(String key, String text) =>
      _pdfium.withUtf8(
        key,
        (address) => _pdfium.withUtf16(text, (value) => _pdfium.setAnnotationText(_address, address, value)),
      ) !=
      0;

  bool get hasLook => _pdfium.annotationLook(_address, 0, 0) > 2;
  String get look => _pdfium.readUtf16((buffer, size) => _pdfium.annotationLook(_address, buffer, size));

  /// The place in the page's list of the annotation that [key] points to.
  int? linkTo(String key) {
    final linked = _pdfium.withUtf8(key, (address) => _pdfium.linkedAnnotation(_address, address));
    if (linked == 0) return null;
    try {
      final index = _pdfium.annotationIndex(_page, linked);
      return index < 0 ? null : index;
    } finally {
      _pdfium.closeAnnotation(linked);
    }
  }

  /// Displayed left, top, width and height.
  List<double> rect(PageGeometry geometry) {
    final [x1, y1, x2, y2] = _pdfium.withMemory(16, (rect) {
      _pdfium.annotationRect(_address, rect);
      return _pdfium.readFloats(rect, 4);
    });
    if (flags & _noRotate == 0) return geometry.displayRect(x1, y1, x2, y2);
    // It hangs upright from its corner, however the page is turned.
    final (x, y) = geometry.toDisplay(min(x1, x2), max(y1, y2));
    return [x, y, (x1 - x2).abs(), (y1 - y2).abs()];
  }

  List<List<double>> lines(PageGeometry geometry) => [
    for (var i = 0; i < _pdfium.quadCount(_address); i++)
      _pdfium.withMemory(32, (quad) {
        _pdfium.quadAt(_address, i, quad);
        final [x1, y1, x2, y2, x3, y3, x4, y4] = _pdfium.readFloats(quad, 8);
        final across = [x1, x2, x3, x4]..sort();
        final up = [y1, y2, y3, y4]..sort();
        return geometry.displayRect(across.first, up.first, across.last, up.last);
      }),
  ];

  /// The points of each stroke, one number after the other.
  List<List<double>> strokes(PageGeometry geometry) {
    List<double> stroke(int index) {
      final count = _pdfium.strokeAt(_address, index, 0, 0);
      final numbers = _pdfium.withMemory(count * 8, (points) {
        _pdfium.strokeAt(_address, index, points, count);
        return _pdfium.readFloats(points, count * 2);
      });
      return [
        for (var i = 0; i < numbers.length; i += 2)
          if (geometry.toDisplay(numbers[i], numbers[i + 1]) case (final x, final y)) ...[x, y],
      ];
    }

    return [
      for (var i = 0; i < _pdfium.strokeCount(_address); i++)
        if (stroke(i) case final points when points.isNotEmpty) points,
    ];
  }

  double get strokeWidth => _pdfium.withMemory(12, (border) {
    if (_pdfium.annotationBorder(_address, border, border + 4, border + 8) != 0) {
      return _pdfium.readFloats(border, 3).last;
    }
    // PDFium does not tell a width that is given in the newer way, but the look has it too.
    final width = RegExp(r'(?:^|\s)(\d*\.?\d+)\s+w\s').firstMatch(look)?[1];
    return width == null ? 1.0 : double.parse(width);
  });

  /// As 0xFFRRGGBB. Takes the look away, so only for documents that are not saved.
  int takeColor() {
    _pdfium.setAnnotationLook(_address, 0);
    return _pdfium.withMemory(16, (parts) {
      _pdfium.annotationColor(_address, parts, parts + 4, parts + 8, parts + 12);
      final bytes = _pdfium.view(parts, 16);
      return 0xff000000 | bytes[0] << 16 | bytes[4] << 8 | bytes[8];
    });
  }

  /// Takes out what the comment says and shows. A file can hold on to a removed
  /// comment, for example in its description for screen readers.
  void clear() {
    for (final key in ['Contents', 'RC', 'T']) {
      if (has(key)) setText(key, '');
    }
    _pdfium.setAnnotationLook(_address, 0);
  }
}

/// False when the page lists an annotation that is not in the file.
bool _withAnnotation(
  PdfiumLibrary pdfium,
  int page,
  int index,
  void Function(_Annotation annotation) action,
) {
  final address = pdfium.annotationAt(page, index);
  if (address == 0) return false;
  try {
    action(_Annotation(pdfium, page, address));
  } finally {
    pdfium.closeAnnotation(address);
  }
  return true;
}

List<Map<String, Object?>> _readPage(PdfiumLibrary pdfium, int page, int pageIndex) {
  final count = pdfium.annotationCount(page);
  if (count <= 0) return const [];
  final geometry = readGeometry(pdfium, page);
  final comments = <int, Map<String, Object?>>{};
  final answersTo = <int, int>{};
  for (var index = 0; index < count; index++) {
    _withAnnotation(pdfium, page, index, (annotation) {
      final kind = annotation.kind;
      if (kind == null || annotation.flags & (_hidden | _noView) != 0) return;
      final isAnswer = annotation.has('IRT');
      if (annotation.linkTo('IRT') case final parent?) answersTo[index] = parent;
      final text = annotation.text('Contents').replaceAll(RegExp(r'\r\n|\r'), '\n');
      // An answer without words is only a tick, or one half of another comment.
      // What is locked and says nothing is part of the page, like a signature.
      if (text.isEmpty && (isAnswer || !annotation.canRemove)) return;
      comments[index] = {
        'id': '$pageIndex:$index',
        'page': pageIndex,
        'kind': kind,
        'rect': annotation.rect(geometry),
        'lines': annotation.lines(geometry),
        'strokes': annotation.strokes(geometry),
        'strokeWidth': kind == 'drawing' ? annotation.strokeWidth : 1.0,
        'color': annotation.takeColor(),
        'text': text,
        'author': annotation.text('T'),
        'changedAt': _readDate(annotation.text('M')) ?? _readDate(annotation.text('CreationDate')),
        'canChangeText': annotation.canChangeText,
        'canRemove': annotation.canRemove,
      };
    });
  }
  for (final MapEntry(key: index, value: comment) in comments.entries) {
    final seen = {index};
    var parent = answersTo[index];
    while (parent != null && !comments.containsKey(parent) && seen.add(parent)) {
      parent = answersTo[parent];
    }
    comment['answerTo'] = comments[parent]?['id'] ?? '';
  }
  return [...comments.values];
}

void _changePage(OpenPdf pdf, int pageIndex, _PageChanges changes) {
  final pdfium = pdf.pdfium;
  final _PageChanges(:added, :texts, :removed) = changes;
  late final int firstNew;
  pdf.withPage(pageIndex, (page) {
    final count = pdfium.annotationCount(page);
    for (final index in {...texts.keys, ...removed}) {
      if (index < 0 || index >= count) throw _notFound;
      final isThere = _withAnnotation(pdfium, page, index, (annotation) {
        if (annotation.kind == null) throw _notFound;
        if (texts[index] case final text?) return _changeText(annotation, text);
        if (!annotation.canRemove) throw const EngineFailure('This comment is locked and cannot be removed.');
      });
      if (!isThere) throw _notFound;
    }
    if (removed.isNotEmpty) _remove(pdfium, page, removed);
    firstNew = pdfium.annotationCount(page);
    if (added.isEmpty) return;
    final geometry = readGeometry(pdfium, page);
    for (final comment in added) {
      _add(pdfium, page, geometry, comment);
    }
  });
  if (added.any((comment) => comment['kind'] == 'highlight')) _drawHighlights(pdf, pageIndex, firstNew);
}

void _changeText(_Annotation annotation, String text) {
  if (!annotation.canChangeText) {
    throw const EngineFailure('The text of this comment cannot be changed.');
  }
  final isChanged =
      annotation.setText('Contents', _withPdfLines(text)) &&
      annotation.setText('M', _writeDate(DateTime.now())) &&
      // The same text with bold and the like, which some readers show instead.
      (!annotation.has('RC') || annotation.setText('RC', _withoutFormat(text)));
  if (!isChanged) throw const EngineFailure('The text of this comment could not be changed.');
}

/// Takes comments out, with the answers to them and the windows that belong to them.
void _remove(PdfiumLibrary pdfium, int page, Set<int> chosen) {
  final count = pdfium.annotationCount(page);
  final owners = [for (var i = 0; i < count; i++) <int>{}];
  for (var i = 0; i < count; i++) {
    _withAnnotation(pdfium, page, i, (annotation) {
      if (annotation.linkTo(annotation.subtype == _popup ? 'Parent' : 'IRT') case final owner?) {
        owners[i].add(owner);
      }
      if (annotation.linkTo('Popup') case final window?) owners[window].add(i);
    });
  }
  final removed = {...chosen};
  int size;
  do {
    size = removed.length;
    for (var i = 0; i < count; i++) {
      if (owners[i].any(removed.contains)) removed.add(i);
    }
  } while (removed.length > size);
  for (final index in removed.toList()..sort((a, b) => b - a)) {
    _withAnnotation(pdfium, page, index, (annotation) => annotation.clear());
    if (pdfium.removeAnnotation(page, index) == 0) {
      throw const EngineFailure('The comment could not be removed.');
    }
  }
}

void _add(PdfiumLibrary pdfium, int page, PageGeometry geometry, Map<Object?, Object?> comment) {
  final kind = comment['kind']! as String;
  final color = (comment['color']! as num).toInt();
  final rect = _numbers(comment['rect']);
  final lines = [for (final line in comment['lines']! as List) _numbers(line)];
  final strokes = [
    for (final stroke in comment['strokes']! as List)
      if (_numbers(stroke) case final points when points.isNotEmpty) points,
  ];
  final width = (comment['strokeWidth']! as num).toDouble();
  final changedAt = comment['changedAt'] as num?;
  final date = _writeDate(
    changedAt == null ? DateTime.now() : DateTime.fromMillisecondsSinceEpoch(changedAt.toInt()),
  );
  final hasSize = switch (kind) {
    'note' => _isBox(rect),
    'drawing' => strokes.isNotEmpty && width > 0 && width.isFinite,
    _ => lines.isNotEmpty && lines.every(_isBox),
  };
  if (!hasSize) throw const EngineFailure('The comment has no size on the page.');

  final subtype = _kinds.keys.firstWhere((key) => _kinds[key] == kind, orElse: () => throw _notAdded);
  final address = pdfium.newAnnotation(page, subtype);
  if (address == 0) throw _notAdded;
  try {
    final annotation = _Annotation(pdfium, page, address);
    final drawing = kind == 'note'
        ? CommentDrawing.upright(geometry, rect[0], rect[1])
        : CommentDrawing(geometry);
    switch (kind) {
      case 'note':
        annotation.flags = _print | _noZoom | _noRotate;
        drawing.drawNote(rect, color);
      case 'drawing':
        annotation.flags = _print;
        drawing.drawStrokes(strokes, color, width);
        for (final stroke in strokes) {
          _check(
            pdfium.withFloats(
              _toPage(geometry, stroke),
              (points) => pdfium.addStroke(address, points, stroke.length ~/ 2) + 1,
            ),
          );
        }
        _check(pdfium.setAnnotationBorder(address, 0, 0, width));
      default:
        annotation.flags = _print;
        // Through the middle of small letters, or just under them.
        if (kind != 'highlight') drawing.drawLines(lines, color, height: kind == 'underline' ? 0.92 : 0.56);
        for (final [x, y, width, height] in lines) {
          drawing
            ..makeRoomFor(x, y)
            ..makeRoomFor(x + width, y + height);
          final corners = [x, y, x + width, y, x, y + height, x + width, y + height];
          _check(pdfium.withFloats(_toPage(geometry, corners), (quad) => pdfium.addQuad(address, quad)));
        }
    }
    _check(pdfium.setAnnotationColor(address, color >> 16 & 255, color >> 8 & 255, color & 255, 255));
    _check(pdfium.withFloats(drawing.bounds, (bounds) => pdfium.setAnnotationRect(address, bounds)));
    final texts = {
      'Contents': _withPdfLines(comment['text']! as String),
      'T': comment['author']! as String,
      'CreationDate': date,
      'M': date,
    };
    texts.forEach((key, text) {
      if (text.isNotEmpty && !annotation.setText(key, text)) throw _notAdded;
    });
    if (kind != 'highlight') {
      _check(pdfium.withUtf16('$drawing', (look) => pdfium.setAnnotationLook(address, look)));
    }
  } finally {
    pdfium.closeAnnotation(address);
  }
}

const _notAdded = EngineFailure('The comment could not be added.');

/// PDFium answers with 0 when something did not work.
void _check(int answer) {
  if (answer == 0) throw _notAdded;
}

List<double> _numbers(Object? values) => [
  for (final value in values! as List)
    (value! as num).isFinite
        ? (value as num).toDouble()
        : throw const EngineFailure('The comment has no place on the page.'),
];

bool _isBox(List<double> rect) => rect[2] > 0 && rect[3] > 0;

List<double> _toPage(PageGeometry geometry, List<double> points) => [
  for (var i = 0; i < points.length; i += 2)
    if (geometry.toPage(points[i], points[i + 1]) case (final x, final y)) ...[x, y],
];

/// Gives new highlights a look that darkens the page like a real marker, so the
/// text under them stays as dark as it was.
///
/// Of all that this app can use, only PDFium itself can store such a look, and
/// it does so when it draws the page.
void _drawHighlights(OpenPdf pdf, int pageIndex, int firstNew) {
  final pdfium = pdf.pdfium;
  final flags = <int, int>{};
  void forEach(void Function(int index, _Annotation annotation) action) => pdf.withPage(pageIndex, (page) {
    for (var i = 0; i < pdfium.annotationCount(page); i++) {
      _withAnnotation(pdfium, page, i, (annotation) => action(i, annotation));
    }
  });

  // It would also draw the comments of other apps that have no look yet, and not always well.
  forEach((index, annotation) {
    if (index >= firstNew || annotation.kind == null || annotation.hasLook) return;
    flags[index] = annotation.flags;
    annotation.flags |= _hidden;
  });
  drawPage(pdf, pageIndex);
  forEach((index, annotation) {
    if (flags[index] case final before?) annotation.flags = before;
    if (index >= firstNew && !annotation.hasLook) throw _notAdded;
  });
}

String _withPdfLines(String text) => text.replaceAll(RegExp(r'\r\n|\n'), '\r');

String _withoutFormat(String text) =>
    '<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'
    '${const HtmlEscape(HtmlEscapeMode.element).convert(text).replaceAll('\n', '</p><p>')}</p></body>';

/// In the time of Greenwich, so the file does not tell where the person is.
String _writeDate(DateTime date) {
  final parts = date.toUtc().toIso8601String().substring(0, 19).replaceAll(RegExp('[-T:]'), '');
  return "D:$parts+00'00'";
}

/// Milliseconds since 1970, or null when [text] is not a date.
int? _readDate(String text) {
  final match = RegExp(r"^(?:D:)?(\d{4})(\d\d)?(\d\d)?(\d\d)?(\d\d)?(\d\d)?(?:(Z)|([+-])(\d\d)'?(\d\d)?)?")
      .firstMatch(text);
  if (match == null) return null;
  int part(int group, int otherwise) => int.parse(match[group] ?? '$otherwise');
  final (year, month, day) = (part(1, 0), part(2, 1), part(3, 1));
  final (hour, minute, second) = (part(4, 0), part(5, 0), part(6, 0));
  if (match[7] == null && match[8] == null) {
    return DateTime(year, month, day, hour, minute, second).millisecondsSinceEpoch;
  }
  final ahead = (part(9, 0) * 60 + part(10, 0)) * (match[8] == '-' ? -1 : 1);
  return DateTime.utc(year, month, day, hour, minute - ahead, second).millisecondsSinceEpoch;
}

import 'dart:math';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'page_content.dart';
import 'page_geometry.dart';
import 'page_lists.dart';
import 'pdfium_library.dart';

/// PDFium's numbers for field types, with the names of `PdfFieldKind`. Buttons and signatures are left out.
const _fieldKinds = {2: 'checkBox', 3: 'radioButton', 4: 'comboBox', 5: 'listBox', 6: 'text'};

const _readOnly = 1 << 0;
const _multiline = 1 << 12;
const _editableCombo = 1 << 18;
const _multiSelect = 1 << 21;
const _doNotScroll = 1 << 23;

class FieldChange {
  const FieldChange(this.id, this.text, this.isChecked);

  factory FieldChange.fromRequest(Object? request) {
    final [id, text, isChecked] = request! as List;
    return FieldChange(id! as String, text as String?, isChecked as bool?);
  }

  final String id;
  final String? text;
  final bool? isChecked;
}

class Stamp {
  const Stamp(this.page, this.rect, this.picture);

  static List<Stamp> fromRequests(List<Object?> stamps, List<Object?> pictures) {
    final ready = [for (final picture in pictures) Picture.fromRequest(picture)];
    return stamps.map((stamp) {
      final [page, rect, picture] = stamp! as List;
      return Stamp((page! as num).toInt(), [
        for (final value in rect! as List) (value! as num).toDouble(),
      ], ready[(picture! as num).toInt()]);
    }).toList();
  }

  final int page;

  /// Displayed left, top, width and height.
  final List<double> rect;

  /// The same one for all stamps that show it.
  final Picture picture;

  /// Whether the picture has anything to see in this part of the page.
  bool hasInkIn(List<double> area) {
    final Picture(:pixels, :width, :height) = picture;
    double across(double x) => (x - rect[0]) / rect[2] * width;
    double down(double y) => (y - rect[1]) / rect[3] * height;
    final left = max(across(area[0]).floor(), 0), right = min(across(area[0] + area[2]).ceil(), width);
    final top = max(down(area[1]).floor(), 0), bottom = min(down(area[1] + area[3]).ceil(), height);
    for (var y = top; y < bottom; y++) {
      for (var x = left; x < right; x++) {
        if (pixels[(y * width + x) * 4 + 3] > 127) return true;
      }
    }
    return false;
  }
}

/// One field's box on an open page.
class _Widget {
  _Widget(this.pdf, this.page, this.pageIndex, this.annotationIndex, this.annotation)
    : type = pdf.pdfium.fieldType(pdf.form, annotation);

  final OpenPdf pdf;
  final int page;
  final int pageIndex;
  final int annotationIndex;
  final int annotation;
  final int type;

  PdfiumLibrary get _pdfium => pdf.pdfium;

  String get id => '$pageIndex:$annotationIndex';
  String get kind => _fieldKinds[type]!;
  bool get isChoice => kind == 'comboBox' || kind == 'listBox';
  bool get isTick => kind == 'checkBox' || kind == 'radioButton';

  late final int flags = _pdfium.fieldFlags(pdf.form, annotation);
  bool get isReadOnly => flags & _readOnly != 0 || _pdfium.annotationFlags(annotation) & 0x40 != 0;
  bool get isMultiline => kind == 'text' && flags & _multiline != 0;

  bool get isChecked => _pdfium.fieldIsChecked(pdf.form, annotation) != 0;

  late final String name = _pdfium.readUtf16(
    (buffer, size) => _pdfium.fieldName(pdf.form, annotation, buffer, size),
  );

  String get tickValue => isTick
      ? _pdfium.readUtf16((buffer, size) => _pdfium.fieldTickValue(pdf.form, annotation, buffer, size))
      : '';

  late final List<String> options = isChoice
      ? [
          for (var i = 0; i < _pdfium.optionCount(pdf.form, annotation); i++)
            _pdfium.readUtf16((buffer, size) => _pdfium.optionLabel(pdf.form, annotation, i, buffer, size)),
        ]
      : const [];

  String get value {
    for (var i = 0; i < options.length; i++) {
      if (_pdfium.optionIsSelected(pdf.form, annotation, i) != 0) return options[i];
    }
    if (isTick) return '';
    return _pdfium.readUtf16((buffer, size) => _pdfium.fieldValue(pdf.form, annotation, buffer, size));
  }

  double? get fontSize => _pdfium.withMemory(4, (number) {
    if (_pdfium.fieldFontSize(pdf.form, annotation, number) == 0) return null;
    final size = _pdfium.readFloats(number, 1).single;
    return size > 0 ? size : null;
  });

  bool _hasKey(String key) =>
      _pdfium.withUtf8(key, (address) => _pdfium.annotationHasKey(annotation, address)) != 0;

  int? get _ownMaxLength => _pdfium.withUtf8(
    'MaxLen',
    (key) => _pdfium.withMemory(4, (number) {
      if (_pdfium.annotationNumber(annotation, key, number) == 0) return null;
      final length = _pdfium.readFloats(number, 1).single.toInt();
      return length > 0 ? length : null;
    }),
  );

  int? get maxLength => kind == 'text' ? _ownMaxLength ?? (_hasKey('T') ? null : _probeMaxLength()) : null;

  /// PDFium does not tell a limit set on the parent field, so this types a long
  /// text and sees how much fits. Only for documents that are not saved.
  int? _probeMaxLength() {
    if (isReadOnly || flags & _doNotScroll != 0) return null;
    const attempt = 5000;
    _type('i' * attempt);
    final length = _pdfium
        .readUtf16((buffer, size) => _pdfium.focusedText(pdf.form, page, buffer, size))
        .length;
    _pdfium.killFocus(pdf.form);
    return length > 0 && length < attempt ? length : null;
  }

  void _focus() {
    if (_pdfium.focusAnnotation(pdf.form, annotation) == 0) {
      throw EngineFailure(PdfEditReason.fieldNotFillable, field: name);
    }
  }

  void _type(String text) {
    _focus();
    _pdfium.selectAllText(pdf.form, page);
    _pdfium.withUtf16(text, (address) => _pdfium.replaceSelection(pdf.form, page, address));
  }

  void change(FieldChange change) {
    if (isReadOnly) throw EngineFailure(PdfEditReason.fieldReadOnly, field: name);
    final FieldChange(:text, isChecked: checked) = change;
    if (isTick) {
      if (checked == null) throw EngineFailure.unexpected('"$name" can only be ticked or not.');
      _setChecked(checked);
    } else {
      if (text == null) throw EngineFailure.unexpected('"$name" needs text.');
      isChoice ? _choose(text) : _setText(text);
    }
  }

  void _setChecked(bool checked) {
    if (isChecked == checked) return;
    const space = 0x20;
    _focus();
    _pdfium.typeCharacter(pdf.form, page, space, 0);
    _pdfium.killFocus(pdf.form);
    if (isChecked == checked) return;
    throw EngineFailure(
      kind == 'radioButton' && !checked ? PdfEditReason.choiceStays : PdfEditReason.fieldUnchangeable,
      field: name,
    );
  }

  void _choose(String label) {
    final chosen = options.indexOf(label);
    if (chosen < 0) {
      if (kind != 'comboBox' || flags & _editableCombo == 0) {
        throw EngineFailure.unexpected('"$label" is not one of the choices of "$name".');
      }
      return _setText(label);
    }
    _focus();
    if (flags & _multiSelect != 0) {
      for (var i = 0; i < options.length; i++) {
        if (i != chosen) _pdfium.selectOption(pdf.form, page, i, 0);
      }
    }
    _pdfium.selectOption(pdf.form, page, chosen, 1);
    _pdfium.killFocus(pdf.form);
    if (value != label) throw EngineFailure(PdfEditReason.fieldUnchangeable, field: name);
  }

  void _setText(String text) {
    final clean = _plainPunctuation(text).replaceAll(RegExp(r'\r\n|\r|\n'), isMultiline ? '\r' : ' ');
    if (value == clean) return;
    // Comes before the length, which does not matter for text on the page.
    if (!_canShow(clean)) {
      throw EngineFailure(isChoice ? PdfEditReason.choiceLetters : PdfEditReason.letters, field: name);
    }
    final limit = _ownMaxLength;
    if (limit != null && clean.runes.length > limit) {
      throw EngineFailure(PdfEditReason.tooManyLetters, field: name, limit: limit);
    }
    _type(clean);
    _pdfium.killFocus(pdf.form);
    if (_comparable(value) != _comparable(clean)) {
      throw EngineFailure(PdfEditReason.textTooLong, field: name);
    }
  }

  /// Phones type curly quotes and long dashes by themselves, and copied text
  /// can hold marks that only tell its direction. Fields can rarely show those,
  /// so they get the plain ones and no marks.
  static String _plainPunctuation(String text) => text
      .replaceAll(RegExp('[\u2018\u2019\u201a\u2032]'), "'")
      .replaceAll(RegExp('[\u201c\u201d\u201e\u2033]'), '"')
      .replaceAll(RegExp('[\u2010-\u2015\u2212]'), '-')
      .replaceAll(RegExp('[\u00a0\u2000-\u200a\u202f]'), ' ')
      .replaceAll(RegExp('[\u00ad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]'), '')
      .replaceAll('\u2026', '...');

  /// Whether the text will be visible in every reader. For letters beyond those
  /// of Western Europe, PDFium names a font without putting it in the file, or
  /// leaves a gap.
  bool _canShow(String text) {
    bool isPlain(int rune) => rune < 0x7f;
    if (text.runes.any((rune) => !isPlain(rune) && (rune < 0xa0 || rune > 0xff))) return false;
    final unusual = text.runes.where((rune) => !isPlain(rune)).toSet();
    if (unusual.isEmpty) return true;
    Uint8List draw(String text) {
      _type(text);
      _pdfium.killFocus(pdf.form);
      return drawSmall(
        pdf,
        (bitmap) => _pdfium.drawForm(pdf.form, bitmap, page, 0, 0, drawingSide, drawingSide, 0, 0),
      );
    }

    final blank = draw(' ');
    return unusual.every((rune) => !sameBytes(blank, draw(String.fromCharCode(rune))));
  }

  static String _comparable(String text) => text.replaceAll(RegExp(r'\r\n|\r|\n'), '\n');
}

/// Calls [action] for each field on a page that the person can see.
void _forEachWidget(OpenPdf pdf, int page, int pageIndex, void Function(_Widget widget) action) {
  const hidden = 0x2, noView = 0x20;
  final pdfium = pdf.pdfium;
  final count = pdfium.annotationCount(page);
  for (var i = 0; i < count; i++) {
    final annotation = pdfium.annotationAt(page, i);
    if (annotation == 0) continue;
    try {
      if (pdfium.annotationSubtype(annotation) != widgetSubtype) continue;
      if (pdfium.annotationFlags(annotation) & (hidden | noView) != 0) continue;
      final widget = _Widget(pdf, page, pageIndex, i, annotation);
      if (_fieldKinds.containsKey(widget.type)) action(widget);
    } finally {
      pdfium.closeAnnotation(annotation);
    }
  }
}

/// Opens a page for form filling when it has fields.
void _withFormPage(OpenPdf pdf, int index, void Function(int page) action) => pdf.withPage(index, (page) {
  final pdfium = pdf.pdfium;
  if (!hasWidgets(pdfium, page)) return;
  pdfium.formPageLoaded(page, pdf.form);
  try {
    action(page);
  } finally {
    pdfium.killFocus(pdf.form);
    pdfium.formPageClosing(page, pdf.form);
  }
});

List<Map<String, Object?>> readFields(PdfiumLibrary pdfium, PdfSource source) =>
    using(OpenPdf.open(pdfium, source), (pdf) {
      final fields = <Map<String, Object?>>[];
      if (!pdf.hasForm) return fields;
      for (var index = 0; index < pdf.pageCount; index++) {
        if (!pdf.hasPage(index)) continue;
        _withFormPage(pdf, index, (page) {
          final geometry = readGeometry(pdfium, page);
          _forEachWidget(pdf, page, index, (widget) {
            fields.add({
              'id': widget.id,
              'name': widget.name,
              'kind': widget.kind,
              'page': index,
              'rect': annotationRect(pdfium, widget.annotation, geometry),
              'value': widget.value,
              'isChecked': widget.isTick && widget.isChecked,
              'tickValue': widget.tickValue,
              'options': widget.options,
              'isReadOnly': widget.isReadOnly,
              'isMultiline': widget.isMultiline,
              'fontSize': widget.fontSize,
            });
          });
        });
      }
      // Finding a limit may type into the field, so all values are read first.
      var next = 0;
      for (var index = 0; index < pdf.pageCount && next < fields.length; index++) {
        if (fields[next]['page'] != index) continue;
        _withFormPage(pdf, index, (page) {
          _forEachWidget(pdf, page, index, (widget) => fields[next++]['maxLength'] = widget.maxLength);
        });
      }
      return fields;
    });

/// Saves the answers in [changes] and draws [stamps] on their pages.
///
/// PDFium writes the content of a page again for that, which can spoil it. Some pages also end with an area outside of
/// which nothing more is drawn. So this looks at the saved file, and where that is not right, the stamps go on top of
/// the page.
Uint8List fill(PdfiumLibrary pdfium, PdfSource source, List<FieldChange> changes, List<Stamp> stamps) {
  final byPage = <int, List<Stamp>>{};
  for (final stamp in stamps) {
    if (!stamp.rect.every((value) => value.isFinite) || stamp.rect[2] <= 0 || stamp.rect[3] <= 0) {
      throw const EngineFailure.unexpected('The picture has no size on the page.');
    }
    (byPage[stamp.page] ??= []).add(stamp);
  }
  T filled<T>(T Function(OpenPdf pdf) action) => using(OpenPdf.open(pdfium, source), (pdf) {
    if (pdf.isDynamicForm) throw const EngineFailure(PdfEditReason.formNotFillable);
    if (changes.isNotEmpty) _changeFields(pdf, changes);
    pdf.endForm();
    byPage.keys.forEach(pdf.checkPage);
    return action(pdf);
  });
  Map<int, _Look> looks(OpenPdf pdf, Iterable<int> pages) => {
    for (final page in pages) page: _Look(pdf, page, byPage[page]!),
  };
  (Uint8List, Map<int, _Look>) stamped({required Set<int> onTop}) {
    final (file, before) = filled((pdf) {
      final before = looks(pdf, onTop.isEmpty ? byPage.keys : onTop);
      _addAllStamps(pdf, byPage, onTop: onTop);
      pdf.endForm();
      return (pdf.save(), before);
    });
    return (stamps.isEmpty ? file : restoreLists(file, () => filled((pdf) => pdf.save())), before);
  }

  Map<int, _Look> saved(Uint8List file, Iterable<int> pages) =>
      using(OpenPdf.open(pdfium, PdfSource(file, source.password)), (pdf) => looks(pdf, pages));

  final (file, before) = stamped(onTop: const {});
  if (stamps.isEmpty) return file;
  final after = saved(file, byPage.keys);
  bool isWrong(int page) =>
      after[page]!.differsFrom(before[page]!) || after[page]!.hides(byPage[page]!, before[page]!);
  final suspects = byPage.keys.where(isWrong).toList();
  if (suspects.isEmpty) return file;
  // A font that is not in the file can look a little different the first time that PDFium draws it.
  before.addAll(filled((pdf) => looks(pdf, suspects)));
  final spoiled = suspects.where(isWrong).toSet();
  if (spoiled.isEmpty) return file;

  final (again, newBefore) = stamped(onTop: spoiled);
  saved(again, spoiled).forEach((page, look) {
    if (look.hides(byPage[page]!, newBefore[page]!)) {
      throw EngineFailure(PdfEditReason.stampHidden, page: page + 1);
    }
  });
  return again;
}

/// What is remembered of how a page looks. Whole drawings of hundreds of pages would take too much memory.
class _Look {
  _Look(OpenPdf pdf, int index, List<Stamp> stamps) {
    final geometry = pdf.withPage(index, (page) => readGeometry(pdf.pdfium, page));
    final drawing = drawPage(pdf, index, showFields: true);
    for (final Stamp(:rect) in stamps) {
      var sum = 0;
      for (final (from, to) in _rowsOf(geometry, rect)) {
        for (var i = from; i < to; i++) {
          sum = (sum * 31 + drawing[i]) & 0x3fffffff;
        }
      }
      _places.add(sum);
    }
    for (final Stamp(:rect) in stamps) {
      for (final (from, to) in _rowsOf(geometry, rect)) {
        drawing.fillRange(from, to, 0);
      }
    }
    _around = lightOf(drawing);
  }

  /// A number for what is seen in the place of each stamp.
  final _places = <int>[];

  /// How light the page is, without the places of the stamps.
  late final Uint32List _around;

  /// Whether something has changed beside the stamps.
  bool differsFrom(_Look before) => !isLightAlike(_around, before._around);

  /// Whether one of the [stamps] cannot be seen, although it was put there after [before].
  bool hides(List<Stamp> stamps, _Look before) =>
      Iterable<int>.generate(stamps.length)
          .any((i) => !stamps[i].picture.isClear && _places[i] == before._places[i]);
}

void _addAllStamps(OpenPdf pdf, Map<int, List<Stamp>> stamps, {required Set<int> onTop}) {
  final drawings = <Picture, int>{};
  try {
    stamps.forEach((index, stamps) {
      for (final Stamp(:picture) in stamps) {
        drawings[picture] ??= newDrawing(pdf, picture);
      }
      _addStamps(pdf, index, stamps, drawings, onTop: onTop.contains(index));
    });
  } finally {
    drawings.values.forEach(pdf.pdfium.closeXObject);
  }
}

void _changeFields(OpenPdf pdf, List<FieldChange> changes) {
  if (!pdf.hasForm) throw const EngineFailure(PdfEditReason.noFields);
  final remaining = {for (final change in changes) change.id: change};
  final pages = {for (final id in remaining.keys) int.tryParse(id.split(':').first)};
  final unshown = <String, EngineFailure>{};
  // Ticking one radio button clears the others, so clearing comes last.
  for (final isClearing in [false, true]) {
    for (var index = 0; index < pdf.pageCount; index++) {
      if (!pages.contains(index)) continue;
      _withFormPage(pdf, index, (page) {
        _forEachWidget(pdf, page, index, (widget) {
          final change = remaining[widget.id];
          if (change == null || (change.isChecked == false) != isClearing) return;
          try {
            widget.change(change);
          } on EngineFailure catch (failure) {
            // These are all found first, so that they can be solved in one go.
            if (failure.reason != PdfEditReason.letters) throw failure.at([widget.id]);
            unshown[widget.id] = failure;
          }
          remaining.remove(widget.id);
        });
      });
    }
  }
  if (remaining.isNotEmpty) throw const EngineFailure.unexpected('A field to fill in is not in this PDF.');
  if (unshown.isNotEmpty) throw unshown.values.first.at([...unshown.keys]);
}

/// Adds what [drawings] has for the pictures of [stamps] to a page, either to its content or [onTop] of it.
void _addStamps(
  OpenPdf pdf,
  int index,
  List<Stamp> stamps,
  Map<Picture, int> drawings, {
  required bool onTop,
}) {
  // Fields with a solid background cover what is below them, which would be saved without anyone seeing it.
  final fields = _coveringFields(pdf, index, stamps, drawings);
  if (fields.isNotEmpty) {
    onTop ? coverFields(pdf, index, pdf, index, only: fields) : flattenFields(pdf, index, only: fields);
  }
  pdf.withPage(index, (page) {
    final geometry = readGeometry(pdf.pdfium, page);
    var isWritten = true;
    for (final Stamp(:rect, :picture) in stamps) {
      final [x, y, width, height] = rect;
      final matrix = geometry.pictureMatrix(x, y, width, height);
      if (onTop || _annotationsUnder(pdf.pdfium, page, geometry, rect, widgets: false).isNotEmpty) {
        insertDrawingOnTop(pdf, page, drawings[picture]!, matrix);
      } else {
        insertDrawing(pdf, page, drawings[picture]!, matrix);
        isWritten = false;
      }
    }
    if (!isWritten) writeContent(pdf.pdfium, page);
  });
}

/// The numbers of the fields on a page that cover a stamp, even if only in part.
Set<int> _coveringFields(OpenPdf pdf, int index, List<Stamp> stamps, Map<Picture, int> drawings) =>
    pdf.withPage(index, (page) {
      final geometry = readGeometry(pdf.pdfium, page);
      final overlaps = [
        for (final stamp in stamps)
          for (final (i, overlap) in _annotationsUnder(pdf.pdfium, page, geometry, stamp.rect, widgets: true))
            if (stamp.hasInkIn(overlap)) (i, overlap),
      ];
      if (overlaps.isEmpty) return const {};
      final before = drawOpenPage(pdf, page, showFields: true);
      // This is never written, so nothing of it stays.
      for (final Stamp(:rect, :picture) in stamps) {
        final [x, y, width, height] = rect;
        insertDrawing(pdf, page, drawings[picture]!, geometry.pictureMatrix(x, y, width, height));
      }
      final after = drawOpenPage(pdf, page, showFields: true);
      return {
        for (final (i, overlap) in overlaps)
          if (_rowsOf(geometry, overlap, around: -1) case final rows
              when rows.isNotEmpty && rows.every((row) => _isSame(before, after, row)))
            i,
      };
    });

/// The fields, or else the notes and the like, that [rect] touches: each with
/// its number on the page, and the part they share.
List<(int, List<double>)> _annotationsUnder(
  PdfiumLibrary pdfium,
  int page,
  PageGeometry geometry,
  List<double> rect, {
  required bool widgets,
}) {
  const link = 2, popup = 16, hidden = 0x2, noView = 0x20;
  final [x, y, width, height] = rect;
  final found = <(int, List<double>)>[];
  for (var i = 0; i < pdfium.annotationCount(page); i++) {
    final annotation = pdfium.annotationAt(page, i);
    if (annotation == 0) continue;
    try {
      final subtype = pdfium.annotationSubtype(annotation);
      if ((subtype == widgetSubtype) != widgets || subtype == link || subtype == popup) continue;
      if (pdfium.annotationFlags(annotation) & (hidden | noView) != 0) continue;
      final [otherX, otherY, otherWidth, otherHeight] = annotationRect(pdfium, annotation, geometry);
      final shared = [max(x, otherX), max(y, otherY)];
      final size = [
        min(x + width, otherX + otherWidth) - shared[0],
        min(y + height, otherY + otherHeight) - shared[1],
      ];
      if (size[0] > 0 && size[1] > 0) found.add((i, [...shared, ...size]));
    } finally {
      pdfium.closeAnnotation(annotation);
    }
  }
  return found;
}

/// The part [rect] of a drawing of the page, and [around] it: where each row begins and ends. The pixels at its edge
/// also show what is beside it.
List<(int, int)> _rowsOf(PageGeometry geometry, List<double> rect, {int around = 1}) {
  final [x, y, width, height] = rect;
  final across = drawingSide / geometry.displayWidth, down = drawingSide / geometry.displayHeight;
  int pixel(double value) => value.clamp(0, drawingSide).toInt();
  final left = pixel(x * across - around), right = pixel((x + width) * across + around);
  final top = pixel(y * down - around), bottom = pixel((y + height) * down + around);
  return [
    if (left < right)
      for (var row = top; row < bottom; row++)
        ((row * drawingSide + left) * 4, (row * drawingSide + right) * 4),
  ];
}

bool _isSame(Uint8List before, Uint8List after, (int, int) row) {
  for (var i = row.$1; i < row.$2; i++) {
    if (before[i] != after[i]) return false;
  }
  return true;
}

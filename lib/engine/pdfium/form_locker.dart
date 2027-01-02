import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'kept_file.dart';
import 'new_objects.dart';
import 'open_pdf.dart';
import 'page_content.dart';
import 'page_pieces.dart';
import 'page_stream.dart';
import 'pdfium_library.dart';
import 'saved_file.dart';

/// Makes a copy of a form in which nobody can change the answers any more: what its fields show becomes a part of the
/// pages, and the fields go, with all that they hold.
///
/// PDFium could do that too, but it then writes the pages again and loses their gradients. So this only adds
/// instructions behind those of the page, which use the looks that the fields have in the file already. A field whose
/// look cannot be used like that becomes a picture.
///
/// Fields for certificate signatures stay. A signature that is in one no longer fits the changed file, which the person
/// hears before.
Uint8List lockAnswers(PdfiumLibrary pdfium, PdfSource source) {
  final (result, before) = _lockAnswers(pdfium, source, asPictures: const {});
  Set<int> changedPages(Uint8List file, Map<int, _Before> before) =>
      using(OpenPdf.open(pdfium, PdfSource(file, source.password)), (pdf) {
        return {
          for (final MapEntry(key: page, value: (:light, :redrawn)) in before.entries)
            if (!isLightAlike(light, lightOf(drawPage(pdf, page, showFields: true)), redrawn: redrawn)) page,
        };
      });

  final wrong = changedPages(result, before);
  if (wrong.isEmpty) return result;
  // A font that is not in the file can look a little different the first time that PDFium draws it. So this also looks at
  // the pages as they were once more.
  final (again, now) = _lockAnswers(pdfium, source, asPictures: wrong);
  if (changedPages(again, now).firstOrNull case final page?) {
    throw EngineFailure(PdfEditReason.pageUnchangeable, page: page + 1);
  }
  return again;
}

/// How light a page was, and where a picture has come to it. See [lightOf].
typedef _Before = ({Uint32List light, Set<int> redrawn});

/// Also gives how the pages with fields were. On the pages in [asPictures], all fields become pictures.
(Uint8List, Map<int, _Before>) _lockAnswers(
  PdfiumLibrary pdfium,
  PdfSource source, {
  required Set<int> asPictures,
}) {
  final work = NewObjects();
  final room = PictureRoom();
  final before = <int, _Before>{};
  final (file, isLocked) = using(OpenPdf.open(pdfium, source), (pdf) {
    if (pdf.isDynamicForm) throw const EngineFailure(PdfEditReason.formNotFillable);
    if (!_allowsChange(pdf)) throw const EngineFailure(PdfEditReason.notAllowed);
    final (plain, pages) = plainCopyOf(pdf, source);
    if (pages.length != pdf.pageCount) {
      throw const EngineFailure(PdfEditReason.pageUnchangeable, detail: 'The pages are not in order.');
    }
    final isLocked = pdf.isEncrypted;
    final file = isLocked ? SavedFile(pdf.save()) : plain;
    for (final (index, number) in pages.indexed) {
      final widgets = _widgetsOf(plain, number);
      if (widgets.isEmpty) continue;
      if (!pdf.hasPage(index)) throw EngineFailure(PdfEditReason.pageDamaged, page: index + 1);
      final light = lightOf(drawPage(pdf, index, showFields: true));
      final redrawn = _lockPage(
        pdf,
        plain,
        file,
        index,
        number,
        widgets,
        work,
        room,
        asPictures: asPictures.contains(index),
      );
      before[index] = (light: light, redrawn: redrawn);
    }
    final hadFields = _removeFields(plain, file, work.changed);
    if (before.isEmpty && !hadFields) throw const EngineFailure(PdfEditReason.noFields);
    return (file, isLocked);
  });
  // PDFium has let go of the old file by now, because the new one takes as much memory again.
  final places = isLocked ? lockNew(pdfium, source, file, work.streams) : numberNew(file, work.streams);
  return (writeChanged(file, work, places), before);
}

/// The pages change and the form goes, for which it is not enough that fields may be filled in or comments made.
bool _allowsChange(OpenPdf pdf) {
  const modify = 0x8;
  return !pdf.isEncrypted || pdf.pdfium.permissions(pdf.document) & modify != 0;
}

/// The boxes of fields on a page by their place in its list, without those for certificate signatures.
Map<int, Map<String, Object?>> _widgetsOf(SavedFile file, int page) {
  final annotations = file.follow((file[page]! as Map)['Annots']);
  return {
    if (annotations is List<Object?>)
      for (final (i, item) in annotations.indexed)
        if (file.follow(item) case final Map<String, Object?> widget
            when widget['Subtype'] == '/Widget' && !_isForSignature(file, widget))
          i: widget,
  };
}

/// Whether [widget] or a group that it is in has an answer.
bool _hasValue(SavedFile file, Map<String, Object?> widget) {
  Object? group = widget;
  for (var depth = 0; group is Map && depth < 100; depth++) {
    if (file.follow(group['V']) != null) return true;
    group = file.follow(group['Parent']);
  }
  return false;
}

bool _isForSignature(SavedFile file, Map<Object?, Object?> field) {
  Object? group = field;
  for (var depth = 0; group is Map && depth < 100; depth++) {
    if (file.follow(group['FT']) case final type?) return type == '/Sig';
    group = file.follow(group['Parent']);
  }
  return false;
}

/// Draws [widgets] on a page and takes them out of its list. Gives the squares where that was done with pictures.
Set<int> _lockPage(
  OpenPdf pdf,
  SavedFile plain,
  SavedFile file,
  int index,
  int number,
  Map<int, Map<String, Object?>> widgets,
  NewObjects work,
  PictureRoom room, {
  required bool asPictures,
}) {
  final page = file[number]! as Map<String, Object?>;
  final annotations = file.follow(page['Annots'])! as List<Object?>;
  final result = {...page};

  final looks = <int, _Look>{}, others = <int>{}, onPaper = <int, Map<String, Object?>>{};
  for (final MapEntry(key: i, value: widget) in widgets.entries) {
    if (_isHidden(plain, widget)) {
      if (_forPaper(plain, widget, page: index + 1) case final stamp?) onPaper[i] = stamp;
      continue;
    }
    if (asPictures) {
      others.add(i);
      continue;
    }
    switch (_lookOf(plain, widget)) {
      case _Shows(:final look):
        looks[i] = look;
      case _ShowsNothing():
        break;
      case _CannotTell():
        others.add(i);
    }
  }
  final pictures = <int, ({Ref drawing, List<double> matrix, List<double> rect})>{};
  if (others.isNotEmpty) {
    final count = pdf.withPage(index, pdf.pdfium.annotationCount);
    if (count != annotations.length) {
      throw EngineFailure(PdfEditReason.pageUnchangeable, page: index + 1, detail: 'Its notes are unusual.');
    }
    // Packed at once, because unpacked they take much memory.
    forEachFieldPicture(pdf, index, room, only: others, (i, field) {
      pictures[i] = (drawing: addPicture(work, field.picture), matrix: field.matrix, rect: field.rect);
    });
  }

  final lists = listsOf(file, page);
  final drawings = {if (file.follow(lists['XObject']) case final Map<String, Object?> known) ...known};
  final added = StringBuffer();
  var count = 0;
  // The last one covers those before it, as it did until now.
  for (final i in widgets.keys) {
    final Ref drawing;
    final List<double> matrix;
    if (looks[i] case final look?) {
      (drawing, matrix) = (look.drawing, look.matrix);
    } else if (pictures[i] case final field?) {
      (drawing, matrix) = (field.drawing, field.matrix);
    } else {
      continue;
    }
    String name;
    do {
      name = 'Field${count++}';
    } while (drawings.containsKey(name));
    drawings[name] = drawing;
    added.write('q ${matrix.map(_asNumber).join(' ')} cm /$name Do Q\n');
  }

  if (added.isNotEmpty) {
    if (pdf.isEncrypted && (page['Resources'] is! Map) && holdsText(lists)) {
      // Locked text can only be read in the object where it is.
      throw EngineFailure(PdfEditReason.pageUnchangeable, page: index + 1, detail: 'Its lists hold text.');
    }
    final (openings, endings) = _around(plain, number);
    final contents = plain.follow(page['Contents']);
    result['Contents'] = [
      work.add({}, latin1.encode(openings)),
      if (contents is List<Object?>) ...contents else if (contents != null) page['Contents'],
      work.add({}, latin1.encode('$endings$added')),
    ];
    // Other pages can share the lists, so this page gets its own.
    result['Resources'] = {...lists, 'XObject': drawings};
  }

  final left = [
    for (final (i, item) in annotations.indexed)
      if (!widgets.containsKey(i)) item else if (onPaper[i] case final stamp?) item is Ref ? item : stamp,
  ];
  if (page['Annots'] case Ref(number: final list) when left.isNotEmpty) {
    work.changed[list] = left;
  } else if (left.isEmpty) {
    result.remove('Annots');
  } else {
    result['Annots'] = left;
  }
  for (final i in widgets.keys) {
    // Other parts of the file can point to it, such as the structure for screen readers.
    if (annotations[i] case Ref(number: final widget)) work.changed[widget] = onPaper[i];
  }
  work.changed[number] = result;
  if (pictures.isEmpty) return const {};
  final geometry = pdf.withPage(index, (page) => readGeometry(pdf.pdfium, page));
  return {for (final (:rect, drawing: _, matrix: _) in pictures.values) ...tilesIn(geometry, rect)};
}

/// What has to stand before and after the instructions of a page, so that nothing they set goes on for the fields.
(String, String) _around(SavedFile file, int page) {
  try {
    final PageDrawing(:openings, :endings) = PageDrawing.read(file, page);
    return (openings, endings);
  } on UnknownStream {
    // Nearly all pages end as they began. The others are found when the copy is looked at.
    return ('q\n', '\nQ\n');
  }
}

String _asNumber(double value) => value.toStringAsFixed(4);

/// A drawing in the file, and how it gets to its place on the page.
typedef _Look = ({Ref drawing, List<double> matrix});

sealed class _Answer {
  const _Answer();
}

class _Shows extends _Answer {
  const _Shows(this.look);
  final _Look look;
}

class _ShowsNothing extends _Answer {
  const _ShowsNothing();
}

class _CannotTell extends _Answer {
  const _CannotTell();
}

int _flagsOf(SavedFile file, Map<String, Object?> widget) => int.tryParse('${file.follow(widget['F'])}') ?? 0;

bool _isHidden(SavedFile file, Map<String, Object?> widget) {
  const hidden = 0x2, noView = 0x20;
  return _flagsOf(file, widget) & (hidden | noView) != 0;
}

/// A stamp with the look of a field that is only there when the page is printed. Null for any other.
///
/// PDFium draws no such field, so one whose look cannot be used stops the work. Otherwise its answer would be gone from
/// the paper, and nobody would see that on the screen. [page] is counted from 1.
Map<String, Object?>? _forPaper(SavedFile file, Map<String, Object?> widget, {required int page}) {
  const hidden = 0x2, print = 0x4, noView = 0x20, readOnly = 0x40, locked = 0x80;
  if (_flagsOf(file, widget) & (hidden | print) != print) return null;
  // Nothing is lost with this one.
  if (!widget.containsKey('AP') && !_hasValue(file, widget)) return null;
  return switch (_lookOf(file, widget)) {
    _Shows(:final look) => {
      'Type': '/Annot',
      'Subtype': '/Stamp',
      'Rect': widget['Rect'],
      'F': '${print | noView | readOnly | locked}',
      'AP': {'N': look.drawing},
    },
    _ShowsNothing() => null,
    _CannotTell() => throw EngineFailure(
      PdfEditReason.pageUnchangeable,
      page: page,
      detail: 'A field that is only on paper has an unusual look.',
    ),
  };
}

/// The drawing with which a field shows its answer, as the standard says it is placed (ISO 32000-2, 12.5.5).
_Answer _lookOf(SavedFile file, Map<String, Object?> widget) {
  const unclear = _CannotTell(), nothing = _ShowsNothing(), noRotate = 0x10;
  // Layers and looks that stay upright need more than a place.
  if (widget.containsKey('OC') || _flagsOf(file, widget) & noRotate != 0) return unclear;
  final looks = file.follow(widget['AP']);
  var drawing = looks is Map ? looks['N'] : null;
  var facts = file.follow(drawing);
  if (facts is Map && !facts.containsKey('Length')) {
    // One for each state, such as ticked.
    final state = file.follow(widget['AS']);
    if (state is! String || !state.startsWith('/')) return unclear;
    drawing = facts[state.substring(1)];
    if (drawing == null) return nothing;
    facts = file.follow(drawing);
  }
  if (drawing is! Ref || facts is! Map || facts['Subtype'] != '/Form') return unclear;
  // Without its own lists it borrows those of the form, which goes.
  if (file.follow(facts['Resources']) is! Map) return unclear;
  final box = _numbers(file, facts['BBox'], 4), rect = _numbers(file, widget['Rect'], 4);
  final own = facts.containsKey('Matrix')
      ? _numbers(file, facts['Matrix'], 6)
      : const [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
  if (box == null || rect == null || own == null) return unclear;
  final [a, b, c, d, e, f] = own;
  final across = [
    for (final x in [box[0], box[2]])
      for (final y in [box[1], box[3]]) a * x + c * y + e,
  ]..sort();
  final up = [
    for (final x in [box[0], box[2]])
      for (final y in [box[1], box[3]]) b * x + d * y + f,
  ]..sort();
  final width = across.last - across.first, height = up.last - up.first;
  if (width <= 0 || height <= 0) return unclear;
  final left = min(rect[0], rect[2]), bottom = min(rect[1], rect[3]);
  final wide = (rect[2] - rect[0]).abs() / width, high = (rect[3] - rect[1]).abs() / height;
  if (wide == 0 || high == 0) return nothing;
  return _Shows((
    drawing: drawing,
    matrix: [wide, 0, 0, high, left - across.first * wide, bottom - up.first * high],
  ));
}

List<double>? _numbers(SavedFile file, Object? value, int count) {
  final list = file.follow(value);
  if (list is! List || list.length != count) return null;
  final numbers = [for (final item in list) ?double.tryParse('${file.follow(item)}')];
  return numbers.length == count && numbers.every((number) => number.isFinite) ? numbers : null;
}

/// No real form comes near this.
const _mostFields = 200000;

/// Takes the fields out of the form, also those that no page shows. What a page has in their place already stays. False when there were none.
bool _removeFields(SavedFile plain, SavedFile file, Map<int, Object?> changed) {
  final rootNumber = (file.trailer['Root']! as Ref).number;
  final root = (changed[rootNumber] ?? file[rootNumber])! as Map<String, Object?>;
  final form = file.follow(root['AcroForm']);
  if (form is! Map<String, Object?>) return false;
  final seen = <int>{};
  var removed = 0, looks = 0;

  /// Whether [field] is one for a signature, or has one below it.
  bool keeps(Object? field, {required bool isInSignature, required int depth}) {
    if (field is Ref && !seen.add(field.number)) return false;
    if (++looks > _mostFields) {
      throw const EngineFailure(PdfEditReason.pageUnchangeable, page: 1, detail: 'It has too many fields.');
    }
    if (depth > 100) {
      throw const EngineFailure(PdfEditReason.pageUnchangeable, page: 1, detail: 'Its fields are too deep.');
    }
    final facts = plain.follow(field);
    if (facts is! Map) return false;
    final type = plain.follow(facts['FT']);
    final isForSignature = type == null ? isInSignature : type == '/Sig';
    // A list that leads back to itself would never end.
    final isNew = switch (facts['Kids']) {
      Ref(number: final list) => seen.add(list),
      _ => true,
    };
    final kids = isNew ? plain.follow(facts['Kids']) : null;
    if (kids is! List<Object?> || kids.isEmpty) {
      if (!isForSignature) {
        removed++;
        if (field is Ref) changed.putIfAbsent(field.number, () => null);
      }
      return isForSignature;
    }
    final kept = [
      for (final kid in kids)
        if (keeps(kid, isInSignature: isForSignature, depth: depth + 1)) kid,
    ];
    if (field is! Ref) return kept.isNotEmpty;
    if (kept.isEmpty) {
      removed++;
      changed[field.number] = null;
    } else if (kept.length < kids.length) {
      changed[field.number] = {...file[field.number]! as Map<String, Object?>, 'Kids': kept};
    }
    return kept.isNotEmpty;
  }

  final fields = plain.follow(form['Fields']);
  final kept = [
    if (fields is List<Object?>)
      for (final field in fields)
        if (keeps(field, isInSignature: false, depth: 0)) field,
  ];
  if (kept.isEmpty) {
    changed[rootNumber] = {...root}..remove('AcroForm');
    return removed > 0;
  }
  final left = {...form, 'Fields': kept}
    // What is calculated, and the same form in an old format, which also has the answers. See `OpenPdf.save`.
    ..removeWhere((name, _) => const {'CO', 'XFA', 'XFx', 'NeedAppearances'}.contains(name));
  if (root['AcroForm'] case Ref(:final number)) {
    changed[number] = left;
  } else {
    changed[rootNumber] = {...root, 'AcroForm': left};
  }
  return removed > 0;
}

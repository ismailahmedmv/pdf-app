import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'kept_file.dart';
import 'new_objects.dart';
import 'open_pdf.dart';
import 'page_content.dart';
import 'page_geometry.dart';
import 'page_items.dart';
import 'page_leftovers.dart';
import 'page_links.dart';
import 'page_pieces.dart';
import 'page_stream.dart';
import 'pdfium_library.dart';
import 'saved_file.dart';
import 'written_line.dart';

/// What to take off a page and what to put on it.
class PageChange {
  const PageChange({required this.page, required this.removed, required this.added});

  factory PageChange.fromRequest(Object? request) {
    final [page, removed, added] = request! as List;
    return PageChange(
      page: (page! as num).toInt(),
      removed: {for (final id in removed! as List) (id! as num).toInt()},
      added: [
        for (final stamp in added! as List)
          (
            rect: [for (final value in (stamp! as List)[0]! as List) (value! as num).toDouble()],
            picture: Picture.fromRequest(stamp[1]),
            line: stamp[2] == null ? null : WrittenLine.fromRequest(stamp[2]),
          ),
      ],
    );
  }

  final int page;

  /// Ids from `readPageItems`.
  final Set<int> removed;
  final List<({List<double> rect, Picture picture, WrittenLine? line})> added;
}

/// Takes texts and pictures out of pages, and puts pictures on top.
///
/// PDFium could do both, but it then writes the page again and loses its gradients. So this changes only the
/// instructions that draw what goes, in the saved file, and leaves every other byte of the page as it was.
Uint8List editPages(PdfiumLibrary pdfium, PdfSource source, List<PageChange> changes) {
  final work = _Edits();
  final expected = <int, List<_Look>>{};
  final (file, isLocked) = using(OpenPdf.open(pdfium, source), (pdf) {
    if (pdf.isDynamicForm) throw const EngineFailure(PdfEditReason.formPagesFixed);
    final (plain, numbers) = plainCopyOf(pdf, source);
    // From here on, only this function needs it.
    forgetFile();
    final isLocked = pdf.isEncrypted;
    final file = isLocked ? SavedFile(pdf.save()) : plain;
    for (final change in changes) {
      final index = change.page;
      pdf.checkPage(index);
      if (numbers.length != pdf.pageCount) throw _unchangeable('The pages are not in order.');
      final drawing = _read(plain, numbers[index]);
      expected[index] = pdf.withPage(index, (page) {
        final objects = itemObjects(pdfium, page);
        final removed = withUnseenText(pdfium, page, objects, change.removed, drawing: drawing);
        final whole = PageChange(page: index, removed: removed, added: change.added);
        _changePage(pdf, page, drawing, plain, file, numbers[index], whole, work);
        return _expectedLooks(pdfium, page, whole);
      });
    }
    try {
      removeLeftovers(work.left, plain: plain, file: file, pages: numbers, changed: work.changed);
    } on UnknownStream catch (error) {
      throw _unchangeable(error.what);
    }
    return (file, isLocked);
  });
  // PDFium has let go of the old file by now, because the new one takes as much memory again.
  final places = isLocked ? lockNew(pdfium, source, file, work.streams) : numberNew(file, work.streams);
  final result = writeChanged(file, work, places);
  _check(pdfium, PdfSource(result, source.password), expected);
  return result;
}

/// What [readPageItems] finds. A page on which no change would work has nothing that can be edited, so that the person hears
/// it before the work and not after it.
Map<String, Object?> readEditableItems(PdfiumLibrary pdfium, PdfSource source, int index) {
  final items = readPageItems(pdfium, source, index);
  final lines = [for (final line in items['lines']! as List) line! as Map];
  final level = [
    for (final line in lines)
      if (line['isLevel']! as bool) (ids: {...line['ids']! as List<int>}, box: line['box']! as List<double>),
  ];
  // What else there is can only be deleted.
  final pictures = items['pictures']! as List;
  final slanted = lines.where((line) => !(line['isLevel']! as bool)).firstOrNull;
  final tries = [
    if (level.isNotEmpty)
      for (final i in {0, level.length ~/ 2, level.length - 1}) level[i],
    if (slanted != null) (ids: {...slanted['ids']! as List<int>}, box: const <double>[]),
    if (pictures.isNotEmpty) (ids: {(pictures.first! as Map)['id']! as int}, box: const <double>[]),
  ];
  if (tries.isEmpty || _canChange(pdfium, source, index, tries)) return items;
  return {
    ...items,
    'canEdit': false,
    'isScan': false,
    'lines': const <Object?>[],
    'pictures': const <Object?>[],
  };
}

/// Whether one of [tries] works on a page. The one that does ends it, and that is nearly always the first one.
///
/// The changed page goes into a small file of its own, which nobody gets. So a large file takes no longer than a small
/// one. What is elsewhere in the file is not looked at.
bool _canChange(
  PdfiumLibrary pdfium,
  PdfSource source,
  int index,
  List<({Set<int> ids, List<double> box})> tries,
) => using(OpenPdf.open(pdfium, source), (pdf) {
  final (plain, numbers) = plainCopyOf(pdf, source);
  final number = numbers[index];
  final watch = Stopwatch()..start();
  for (final (i, (:ids, :box)) in tries.indexed) {
    // Whoever waits for a page that is hard to read should not wait for all of them.
    if (i > 0 && watch.elapsedMilliseconds > 2000) return true;
    try {
      final drawing = _read(plain, number);
      final work = _Edits();
      final looks = pdf.withPage(index, (page) {
        final objects = itemObjects(pdfium, page);
        final change = PageChange(
          page: index,
          removed: withUnseenText(pdfium, page, objects, ids, drawing: drawing),
          added: [if (box.isNotEmpty) (rect: box, picture: Picture(Uint8List(4), 1, 1), line: null)],
        );
        _changePage(pdf, page, drawing, plain, plain, number, change, work);
        return _expectedLooks(pdfium, page, change);
      });
      _check(pdfium, PdfSource(_alone(plain, number, work), null), {0: looks});
      return true;
    } on EngineFailure catch (failure) {
      if (failure.reason != PdfEditReason.pageUnchangeable) return true;
    }
  }
  // When even the page as it is looks different there, this has told nothing.
  try {
    final looks = pdf.withPage(
      index,
      (page) => _expectedLooks(pdfium, page, PageChange(page: index, removed: const {}, added: const [])),
    );
    final work = _Edits()..changed[number] = plain[number];
    _check(pdfium, PdfSource(_alone(plain, number, work), null), {0: looks});
    return false;
  } on EngineFailure {
    return true;
  }
});

/// A file with only the page that has this [number], as [work] has changed it. Its pictures are empty.
Uint8List _alone(SavedFile plain, int number, _Edits work) {
  final places = numberNew(plain, work.streams);
  final numbers = {for (final (i, place) in places.indexed) -i - 1: place.number};
  final root = places.length + plain.numbers.reduce(max) + 1, pages = root + 1;
  final page = {...redirect(work.changed[number], numbers)! as Map<String, Object?>}
    ..removeWhere((name, _) => const {'Annots', 'B', 'StructParents', 'AA', 'Metadata'}.contains(name));
  // These can be written down once for several pages.
  for (final name in const ['Resources', 'MediaBox', 'CropBox', 'Rotate']) {
    Object? group = page;
    for (var depth = 0; group is Map && depth < 100; depth++) {
      if (group[name] case final value?) {
        page[name] = value;
        break;
      }
      group = plain.follow(group['Parent']);
    }
  }
  page['Parent'] = Ref(pages);
  final writer = FileWriter()
    ..add(number, page)
    ..add(root, {'Type': '/Catalog', 'Pages': Ref(pages)})
    ..add(pages, {
      'Type': '/Pages',
      'Count': '1',
      'Kids': [Ref(number)],
    });
  final added = {
    for (final (i, (:number, :bytes, :filter)) in places.indexed)
      number: (
        bytes: bytes,
        dictionary: {
          ...redirect(work.streams[i].dictionary, numbers)! as Map<String, Object?>,
          'Filter': filter,
          'Length': '${bytes.length}',
        },
      ),
  };
  final seen = {number, pages};
  final waiting = <Object?>[page];
  while (waiting.isNotEmpty) {
    final next = waiting.removeLast();
    if (next is Map) {
      waiting.addAll(next.values);
    } else if (next is List) {
      waiting.addAll(next);
    } else if (next is Ref && seen.add(next.number)) {
      if (added[next.number] case (:final bytes, :final dictionary)?) {
        writer.add(next.number, dictionary, bytes);
        waiting.add(dictionary);
        continue;
      }
      final object = plain[next.number];
      if (object == null || object is Map && const {'/Page', '/Pages'}.contains(object['Type'])) continue;
      if (object is Map && object['Subtype'] == '/Image') {
        writer.add(next.number, {...pictureFacts(1, 1, '/DeviceGray'), 'Length': '1'}, Uint8List(1));
        continue;
      }
      writer.addRaw(next.number, plain.rawOf(next.number));
      waiting.add(object);
    }
  }
  return writer.write({'Root': Ref(root)});
}

EngineFailure _unchangeable(String detail) => EngineFailure(PdfEditReason.pageUnchangeable, detail: detail);

/// With what the changed pages have left behind.
class _Edits extends NewObjects {
  final left = Leftovers();
}

PageDrawing _read(SavedFile plain, int number) {
  try {
    return PageDrawing.read(plain, number);
  } on UnknownStream catch (error) {
    throw _unchangeable(error.what);
  }
}

void _changePage(
  OpenPdf pdf,
  int page,
  PageDrawing drawing,
  SavedFile plain,
  SavedFile file,
  int number,
  PageChange change,
  _Edits work,
) {
  final pdfium = pdf.pdfium;
  final objects = itemObjects(pdfium, page);
  // The ids of what goes come from these.
  if (change.removed.isNotEmpty && !isSameDrawing(pdfium, drawing, objects)) {
    throw _unchangeable('The page is drawn in another way than its instructions say.');
  }
  if (change.removed.any((id) => id < 0 || id >= objects.length)) {
    throw const EngineFailure.unexpected('There is no such text or picture.');
  }

  final left = _without(pdfium, plain, drawing, objects, change.removed);
  final before = file[number]! as Map<String, Object?>;
  final result = {...before};
  // A small picture of the page would still show what was there.
  if (change.removed.isNotEmpty) {
    // So could what the program that made it has kept for itself.
    result
      ..remove('Thumb')
      ..remove('PieceInfo');
  }

  final pictures = {
    if (plain.follow(drawing.lists['XObject']) case final Map<String, Object?> pictures) ...pictures,
  };
  // As they are in the file that is written, because texts in them can be locked.
  final lists = listsOf(file, before);
  Map<String, Object?> listed(String kind) => {
    if (file.follow(lists[kind]) case final Map<String, Object?> list) ...list,
  };
  final facts = listed('Properties'), fonts = listed('Font');
  final replaced = _namedFacts(plain, drawing, change.removed);
  final stillNamed = namesIn(drawing, without: change.removed).difference(replaced);
  work.left.names[number] = stillNamed;
  final mayGo = !Borrowers(plain).areIn(drawing.lists);
  final unused = {
    for (final id in change.removed)
      if (drawing.pieces[id].name case final name? when mayGo && !stillNamed.contains(name)) name,
  };
  for (final name in unused) {
    if (pictures.remove(name) case Ref(number: final picture)) work.left.pictures.add(picture);
  }
  for (final name in replaced) {
    if (facts.remove(name) case Ref(number: final list)) work.left.facts.add(list);
  }
  // The fonts of the unseen words say what the words were.
  final ownFonts = _ownFonts(drawing, change.removed);
  for (final name in ownFonts) {
    if (letterNamesOf('Font', fonts.remove(name)) case final font?) work.left.fonts.add(font);
  }
  work.left.fontNames[number] = fontNamesIn(drawing, without: change.removed);
  var hasNewFonts = ownFonts.isNotEmpty;
  work.left.marks[number] = _marksOf(plain, drawing, change.removed);

  final stream = BytesBuilder();
  if (change.added.isEmpty) {
    stream.add(left);
  } else {
    final geometry = readGeometry(pdfium, page);
    stream
      ..add(latin1.encode(drawing.openings))
      ..add(left)
      ..add(latin1.encode(drawing.endings));
    var count = 0;
    for (final (:rect, :picture, :line) in change.added) {
      String name;
      do {
        name = 'New${count++}';
      } while (pictures.containsKey(name));
      pictures[name] = addPicture(work, picture);
      final [x, y, width, height] = rect;
      final matrix = geometry.pictureMatrix(x, y, width, height).map((value) => value.toStringAsFixed(4));
      final words = line == null || line.letters.isEmpty
          ? null
          : writeLine(line, rect, geometry, (font) {
              String name;
              do {
                name = 'NewText${count++}';
              } while (fonts.containsKey(name));
              final shapes = {
                for (final shape in {...font.shapes}) shape: work.add({}, latin1.encode(shape)),
              };
              hasNewFonts = true;
              fonts[name] = {
                ...font.dictionary,
                'CharProcs': {for (final (i, shape) in font.shapes.indexed) 'u${i + 1}': shapes[shape]},
                'ToUnicode': work.add({}, font.names),
              };
              return name;
            });
      stream.add(
        latin1.encode('${words?.before ?? ''}q ${matrix.join(' ')} cm /$name Do Q\n${words?.after ?? ''}'),
      );
    }
  }
  result['Contents'] = work.add({}, stream.takeBytes());
  if (change.added.isNotEmpty || unused.isNotEmpty || replaced.isNotEmpty || ownFonts.isNotEmpty) {
    // Other pages can share the lists, so this page gets its own.
    if (pdf.isEncrypted && !before.containsKey('Resources') || before['Resources'] is Ref) {
      if (pdf.isEncrypted && holdsText(lists)) throw _unchangeable('Its lists hold locked text.');
    }
    for (final (kind, isNew) in [('Font', hasNewFonts), ('Properties', replaced.isNotEmpty)]) {
      if (isNew && pdf.isEncrypted && lists[kind] is Ref && holdsText(listed(kind))) {
        throw _unchangeable('Its lists hold locked text.');
      }
    }
    result['Resources'] = {
      ...lists,
      'XObject': pictures,
      if (hasNewFonts) 'Font': fonts,
      if (replaced.isNotEmpty) 'Properties': facts,
    };
  }
  if (change.removed.isNotEmpty) {
    try {
      changeLinks(
        plain: plain,
        file: file,
        number: number,
        page: result,
        changed: work.changed,
        geometry: readGeometry(pdfium, page),
        see: () => seenOn(pdfium, page, change.removed, drawing: drawing),
        newLines: [for (final (:line, rect: _, picture: _) in change.added) ?line],
      );
    } on UnknownStream catch (error) {
      throw _unchangeable(error.what);
    }
  }
  work.changed[number] = result;
}

/// The names of the fonts that only the unseen words in [removed] have.
Set<String> _ownFonts(PageDrawing drawing, Set<int> removed) {
  // Also those in a part that another program has changed, so that it is not a line any more.
  final own = {
    for (final id in removed)
      if (drawing.pieces[id] case Piece(:final marks, :final font?)
          when marks.any((mark) => isWrittenLine(drawing.stream, drawing.stream.instructions[mark])))
        font,
  };
  return own.isEmpty ? own : own.difference(fontNamesIn(drawing, without: removed));
}

/// The parts of the page around [removed] that have a list of facts, such as a number or the words for a screen reader.
Iterable<Instruction> _marksAround(PageDrawing drawing, Set<int> removed) =>
    {for (final id in removed) ...drawing.pieces[id].marks}
        .map((mark) => drawing.stream.instructions[mark])
        .where((mark) => mark.name == 'BDC' && mark.operands.length > 1);

/// The numbers of those parts.
Set<String> _marksOf(SavedFile file, PageDrawing drawing, Set<int> removed) => {
  for (final Instruction(:operands) in _marksAround(drawing, removed))
    if (operands.last.kind == OperandKind.name)
      if (_factsOf(file, drawing, operands.last)['MCID'] case final String number) number else ...<String>{}
    else
      for (var i = 0; i + 1 < operands.last.items.length; i += 2)
        if (drawing.stream.textOf(operands.last.items[i]) == '/MCID')
          drawing.stream.textOf(operands.last.items[i + 1]),
};

/// The names of the lists that [_withoutSpokenText] takes the place of, unless something that stays needs them.
Set<String> _namedFacts(SavedFile file, PageDrawing drawing, Set<int> removed) {
  final Set<Instruction> around = {..._marksAround(drawing, removed)};
  String? nameOf(Instruction mark) => mark.name == 'BDC' && mark.operands.lastOrNull?.kind == OperandKind.name
      ? drawing.stream.textOf(mark.operands.last).substring(1)
      : null;
  final kept = {
    for (final mark in drawing.stream.instructions)
      if (!around.contains(mark)) ?nameOf(mark),
  };
  return {
    for (final mark in around)
      if (_withoutSpokenText(file, drawing, mark) != null)
        if (nameOf(mark) case final name? when !kept.contains(name)) name,
  };
}

Map<Object?, Object?> _factsOf(SavedFile file, PageDrawing drawing, Operand name) {
  final named = file.follow(drawing.lists['Properties']);
  final facts = named is Map ? file.follow(named[drawing.stream.textOf(name).substring(1)]) : null;
  return facts is Map ? facts : const {};
}

/// The stream of the page without the pieces in [removed].
Uint8List _without(
  PdfiumLibrary pdfium,
  SavedFile file,
  PageDrawing drawing,
  List<int> objects,
  Set<int> removed,
) {
  final PageDrawing(:stream, :pieces) = drawing;
  final edits = <({int start, int end, String text})>[];
  final marks = <int>{};
  final whole = <int>{};
  for (final (:ids, :mark, :start, :end, line: _) in writtenLines(drawing)) {
    if (!removed.containsAll(ids)) continue;
    whole.addAll(ids);
    marks.addAll(pieces[ids.first].marks.where((other) => other != mark));
    edits.add((start: start, end: end, text: ' '));
  }
  for (final id in removed.difference(whole)) {
    final piece = pieces[id];
    final Instruction(:name, :operands, :start, :end) = piece.instruction;
    marks.addAll(piece.marks);
    final moves = [
      // These two go to the next line first, and the second one also sets the room between words and letters.
      if (name == "'") 'T*',
      if (name == '"' && operands.length >= 3)
        '${stream.textOf(operands[operands.length - 3])} Tw '
            '${stream.textOf(operands[operands.length - 2])} Tc T*',
      if (piece.isText && piece.hasFollower) _widthOf(pdfium, objects, pieces, id),
    ];
    edits.add((start: start, end: end, text: ' ${moves.join(' ')} '));
  }
  for (final mark in marks) {
    final edit = _withoutSpokenText(file, drawing, stream.instructions[mark]);
    if (edit != null) edits.add(edit);
  }
  edits.sort((a, b) => a.start - b.start);
  final result = BytesBuilder();
  var at = 0;
  for (final (:start, :end, :text) in edits) {
    result
      ..add(Uint8List.sublistView(stream.bytes, at, start))
      ..add(latin1.encode(text));
    at = end;
  }
  result.add(Uint8List.sublistView(stream.bytes, at));
  return result.takeBytes();
}

/// An instruction that moves on as far as the text [id] does, for the text that follows it.
String _widthOf(PdfiumLibrary pdfium, List<int> objects, List<Piece> pieces, int id) {
  var next = id + 1;
  while (next < pieces.length && !pieces[next].isText) {
    next++;
  }
  if (next == pieces.length) throw const EngineFailure.unexpected('The next text is missing.');
  final [a, b, _, _, x, y] = matrixOf(pdfium, objects[id]);
  final [_, _, _, _, nextX, nextY] = matrixOf(pdfium, objects[next]);
  final size = fontSizeOf(pdfium, objects[id]), nextSize = fontSizeOf(pdfium, objects[next]);
  final length = a * a + b * b;
  if (length == 0 || size == 0 || pieces[id].scale == 0) throw _unchangeable('The text has no size.');
  // How far it is between the first letters, in the units of numbers in a list: thousandths of the size, to the left.
  final distance = -((nextX - x) * a + (nextY - y) * b) / length / size * 1000;
  // PDFium counts from after the numbers in front of the first letter.
  final leadAfter = pieces[id].leadAfter * nextSize * pieces[next].scale / (size * pieces[id].scale);
  final number = distance + pieces[id].lead - leadAfter;
  return '[${number.toStringAsFixed(3)}] TJ';
}

/// Text can have words with it for screen readers and for copying. They would still say what was taken out.
({int start, int end, String text})? _withoutSpokenText(
  SavedFile file,
  PageDrawing drawing,
  Instruction mark,
) {
  if (mark.name != 'BDC' || mark.operands.length < 2) return null;
  const spoken = {'/ActualText', '/Alt', '/E'};
  final stream = drawing.stream, facts = mark.operands.last;
  if (isWrittenLine(stream, mark)) return (start: facts.start, end: facts.end, text: '<<>>');
  if (facts.kind == OperandKind.name) {
    final listed = _factsOf(file, drawing, facts);
    if (!spoken.any((key) => listed.containsKey(key.substring(1)))) return null;
    final number = listed['MCID'];
    return (start: facts.start, end: facts.end, text: number is String ? '<</MCID $number>>' : '<<>>');
  }
  final kept = [
    for (var i = 0; i + 1 < facts.items.length; i += 2)
      if (!spoken.contains(stream.textOf(facts.items[i])))
        '${stream.textOf(facts.items[i])} ${stream.textOf(facts.items[i + 1])}',
  ];
  if (kept.length == facts.items.length ~/ 2) return null;
  return (start: facts.start, end: facts.end, text: '<<${kept.join(' ')}>>');
}

// Checking

/// What an object is, and where.
///
/// Without bounds for unseen words, which have no look.
typedef _Look = ({int type, List<double>? bounds});

_Look _lookOf(PdfiumLibrary pdfium, int object) =>
    (type: pdfium.objectType(object), bounds: boundsOf(pdfium, object));

List<_Look> _expectedLooks(PdfiumLibrary pdfium, int page, PageChange change) {
  final gone = {
    for (final (id, object) in itemObjects(pdfium, page).indexed)
      if (change.removed.contains(id)) object,
  };
  const text = 1, picture = 3;
  final PageGeometry(:pictureMatrix) = readGeometry(pdfium, page);
  return [
    for (var i = 0; i < pdfium.objectCount(page); i++)
      if (pdfium.objectAt(page, i) case final object when !gone.contains(object)) _lookOf(pdfium, object),
    for (final (:rect, picture: _, :line) in change.added) ...[
      if (pictureMatrix(rect[0], rect[1], rect[2], rect[3]) case [
        final a,
        final b,
        final c,
        final d,
        final x,
        final y,
      ])
        (
          type: picture,
          bounds: [
            x + min(a, 0) + min(c, 0),
            y + min(b, 0) + min(d, 0),
            x + max(a, 0) + max(c, 0),
            y + max(b, 0) + max(d, 0),
          ],
        ),
      if (line != null)
        for (var i = 0; i < unseenTexts(line); i++) (type: text, bounds: null),
    ],
  ];
}

/// Reads the changed pages again. Some files break the rules in ways that nobody can foresee, and then it is better to
/// change nothing than to move something else.
void _check(PdfiumLibrary pdfium, PdfSource result, Map<int, List<_Look>> expected) =>
    using(OpenPdf.open(pdfium, result), (pdf) {
      expected.forEach((index, looks) {
        pdf.withPage(index, (page) {
          final count = pdfium.objectCount(page);
          if (count != looks.length) throw _unchangeable('$count objects instead of ${looks.length}');
          for (final (i, look) in looks.indexed) {
            final now = _lookOf(pdfium, pdfium.objectAt(page, i));
            final isSame =
                now.type == look.type &&
                switch (look.bounds) {
                  null => true,
                  final bounds => Iterable<int>.generate(
                    4,
                  ).every((side) => (now.bounds![side] - bounds[side]).abs() < 0.2),
                };
            if (!isSame) throw _unchangeable('Object $i is at ${now.bounds} and not ${look.bounds}');
          }
        });
      });
    });

/// Draws [area] of a page, given as left, top, width and height, without the pieces in [removed].
Picture drawWithout(
  PdfiumLibrary pdfium,
  PdfSource source,
  int index,
  Set<int> removed, {
  required List<double> area,
  required double scale,
}) => using(OpenPdf.open(pdfium, source), (pdf) {
  pdf.checkPage(index);
  return pdf.withPage(index, (page) {
    final objects = itemObjects(pdfium, page);
    for (final id in removed) {
      if (id < 0 || id >= objects.length) {
        throw const EngineFailure.unexpected('There is no such text or picture.');
      }
      if (pdfium.removeObject(page, objects[id]) != 0) pdfium.destroyObject(objects[id]);
    }
    final geometry = readGeometry(pdfium, page);
    final [x, y, width, height] = area;
    int pixels(double length) => (length * scale).round();
    final wide = max(1, pixels(width)), high = max(1, pixels(height));
    return drawClear(pdfium, wide, high, (bitmap) {
      const withAnnotations = 1;
      final wholeWidth = pixels(geometry.displayWidth), wholeHeight = pixels(geometry.displayHeight);
      pdfium.renderPage(bitmap, page, -pixels(x), -pixels(y), wholeWidth, wholeHeight, 0, withAnnotations);
      if (pdf.hasForm) {
        pdfium.formPageLoaded(page, pdf.form);
        pdfium.drawForm(pdf.form, bitmap, page, -pixels(x), -pixels(y), wholeWidth, wholeHeight, 0, 0);
        pdfium.formPageClosing(page, pdf.form);
      }
    }, isOnPaper: true);
  });
});

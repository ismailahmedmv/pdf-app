import 'dart:typed_data';

import 'layers.dart';
import 'open_pdf.dart';
import 'page_content.dart';
import 'page_geometry.dart';
import 'page_lists.dart';
import 'pdfium_library.dart';

export 'page_content.dart' show Picture;

class PageChoice {
  const PageChoice(this.source, this.page, this.quarterTurns);

  factory PageChoice.fromRequest(Object? request) {
    final [source, page, turns] = (request! as List).cast<num>();
    return PageChoice(source.toInt(), page.toInt(), turns.toInt());
  }

  final int source;
  final int page;
  final int quarterTurns;
}

Uint8List arrange(
  PdfiumLibrary pdfium,
  List<PdfSource> sources,
  List<PageChoice> choices, {
  required bool keepDocument,
}) {
  if (choices.isEmpty) throw const EngineFailure(PdfEditReason.noPages);
  final opened = _Sources(pdfium, sources);
  try {
    for (final PageChoice(:source, :page) in choices) {
      final pdf = opened[source]..checkPage(page);
      final staysInFile = keepDocument && source == 0;
      if (!staysInFile && hasLimits(pdf)) throw const EngineFailure(PdfEditReason.notAllowed);
    }
    return keepDocument ? _rearrange(opened, choices) : _extract(opened, choices);
  } finally {
    opened.close();
  }
}

/// All pages without the password, as far as the author allows to print them.
Uint8List copyForPrinter(PdfiumLibrary pdfium, PdfSource source) {
  final opened = _Sources(pdfium, [source]);
  try {
    final pdf = opened[0];
    if (!allowsPrinting(pdf)) throw const EngineFailure(PdfEditReason.notAllowed);
    return _extract(opened, [for (var page = 0; page < pdf.pageCount; page++) PageChoice(0, page, 0)]);
  } finally {
    opened.close();
  }
}

/// Opens sources when first used. These are only copied from, never changed into the result.
class _Sources {
  _Sources(this.pdfium, this._sources);

  final PdfiumLibrary pdfium;
  final List<PdfSource> _sources;
  final _opened = <int, OpenPdf>{};
  final _others = <OpenPdf>[];
  final _pages = <(int, int), PageGeometry>{};

  Iterable<OpenPdf> get opened => _opened.values;

  OpenPdf operator [](int index) {
    if (index < 0 || index >= _sources.length) {
      throw const EngineFailure.unexpected('A chosen page has no file.');
    }
    return _opened[index] ??= OpenPdf.open(pdfium, _sources[index]);
  }

  /// The box and turn of a page, which is ready to be copied after this.
  PageGeometry geometryOf(int source, int page) =>
      _pages[(source, page)] ??= this[source].withPage(page, (open) {
        // PDFium copies no notes, links and fields at all when the file does not have one of those that the page lists.
        for (var i = pdfium.annotationCount(open) - 1; i >= 0; i--) {
          final annotation = pdfium.annotationAt(open, i);
          annotation == 0 ? pdfium.removeAnnotation(open, i) : pdfium.closeAnnotation(annotation);
        }
        return readGeometry(pdfium, open);
      });

  OpenPdf openFirstAgain() => OpenPdf.open(pdfium, _sources.first);

  /// Opens a file to copy from. It stays open for as long as the sources, because some of what PDFium copies, like the
  /// link from a popup to its note, still leads to the document that it is from. PDFium follows that when it saves.
  OpenPdf openToo(Uint8List file) {
    final pdf = OpenPdf.open(pdfium, PdfSource(file, null));
    _others.add(pdf);
    return pdf;
  }

  void close() {
    for (final pdf in [..._opened.values, ..._others]) {
      pdf.close();
    }
  }
}

/// Copies [positions] of [choices] to the end of [target]. Returns the positions in the order they were added.
///
/// With [nothingElse], drawings of pages that are not chosen do not come along.
List<int> _copyPages(
  _Sources sources,
  List<PageChoice> choices,
  Iterable<int> positions,
  OpenPdf target, {
  bool nothingElse = false,
}) {
  // Pages copied together share their fonts and pictures. A page can only be copied once at a time.
  final batches = <(int, int), Map<int, int>>{};
  final timesSeen = <(int, int), int>{};
  for (final position in positions) {
    final PageChoice(:source, :page) = choices[position];
    final round = timesSeen.update((source, page), (times) => times + 1, ifAbsent: () => 0);
    (batches[(source, round)] ??= {})[page] = position;
  }
  final added = <int>[];
  for (final MapEntry(key: (source, _), value: batch) in batches.entries) {
    final from = sources[source];
    for (final page in batch.keys) {
      sources.geometryOf(source, page);
    }
    final formPages = from.hasForm ? _drawFields(from, batch.keys) : const <int>{};
    void copy(List<int> pages) {
      if (pages.isEmpty) return;
      _import(from, pages, target);
      added.addAll(pages.map((page) => batch[page]!));
    }

    void copyFlat(List<int> pages, {bool isTidy = false}) {
      if (pages.isEmpty) return;
      _withFlatCopies(sources, from, pages, isTidy: isTidy, (copies) {
        _import(copies, [for (var i = 0; i < pages.length; i++) i], target);
      });
      added.addAll(pages.map((page) => batch[page]!));
    }

    final leavesPagesOut =
        {
          for (final choice in choices)
            if (choice.source == source) choice.page,
        }.length <
        from.pageCount;
    // Writing page content takes longer the larger the document is, so pages that
    // are changed go through small ones.
    void copyInParts(Iterable<int> pages, void Function(List<int> part) copyPart) {
      const mostAtOnce = 20;
      final all = pages.toList();
      for (var start = 0; start < all.length; start += mostAtOnce) {
        copyPart(all.skip(start).take(mostAtOnce).toList());
      }
    }

    void copyKeepingAll(Iterable<int> pages) {
      copy([
        for (final page in pages)
          if (!formPages.contains(page)) page,
      ]);
      copyInParts(pages.where(formPages.contains), copyFlat);
    }

    if (!nothingElse || !leavesPagesOut) {
      copyKeepingAll(batch.keys);
      continue;
    }
    final untouched = <int>[];
    copyInParts(batch.keys, (part) {
      final tidy = _withoutOtherDrawings(from, part);
      untouched.addAll(part.where((page) => !tidy.contains(page)));
      copyFlat(tidy, isTidy: true);
    });
    copyKeepingAll(untouched);
  }
  return added;
}

/// Calls [action] with a new document that has [pages] of [from], and their fields as content.
///
/// With [isTidy], without the drawings that they list but do not draw.
void _withFlatCopies(
  _Sources sources,
  OpenPdf from,
  List<int> pages,
  void Function(OpenPdf copies) action, {
  required bool isTidy,
}) {
  final pdfium = sources.pdfium;
  T copied<T>(OpenPdf from, List<int> pages, T Function(OpenPdf copies) action) =>
      using(OpenPdf.empty(pdfium), (copies) {
        _import(from, pages, copies);
        return action(copies);
      });
  copied(from, pages, (copies) {
    final withFields = <int>[];
    for (var i = 0; i < pages.length; i++) {
      if (isTidy) dropUnusedResources(copies, i);
      if (copies.withPage(i, (page) => hasWidgets(pdfium, page))) withFields.add(i);
      flattenFields(copies, i);
    }
    final flat = copies.save();
    final whole = restoreLists(flat, () => copied(from, pages, (copies) => copies.save()), fontsOnly: isTidy);
    final result = identical(flat, whole) ? copies : sources.openToo(whole);
    if (withFields.isEmpty) return action(result);

    // Some pages end with an area outside of which nothing more is drawn.
    final spoiled = copied(result, withFields, (fresh) {
      return [
        for (final (at, i) in withFields.indexed)
          if (!looksAlike(drawPage(fresh, at), drawPage(from, pages[i], showFields: true))) i,
      ];
    });
    for (final i in spoiled) {
      _import(from, [pages[i]], result, at: i);
      pdfium.deletePage(result.document, i + 1);
      coverFields(from, pages[i], result, i);
    }
    action(result);
  });
}

/// Which of [pages] to rid of forms and pictures that they list but do not
/// draw. None when copying them brings no such thing along. Leaves out pages
/// that would look different without.
List<int> _withoutOtherDrawings(OpenPdf from, List<int> pages) => using(OpenPdf.empty(from.pdfium), (copy) {
  _import(from, pages, copy);
  final all = _countDrawings(copy);
  if (all == 0) return const [];
  final before = [for (var i = 0; i < pages.length; i++) drawPage(copy, i)];
  for (var i = 0; i < pages.length; i++) {
    dropUnusedResources(copy, i);
  }
  return using(OpenPdf.empty(from.pdfium), (tidied) {
    _import(copy, [for (var i = 0; i < pages.length; i++) i], tidied);
    if (_countDrawings(tidied) == all) return const [];
    return [
      for (final (i, page) in pages.indexed)
        if (sameBytes(drawPage(tidied, i), before[i])) page,
    ];
  });
});

int _countDrawings(OpenPdf pdf) {
  final bytes = pdf.save();
  var count = 0;
  for (final kind in const ['/Subtype/Form', '/Subtype/Image']) {
    for (var at = indexOfText(bytes, kind, 0); at >= 0; at = indexOfText(bytes, kind, at + 1)) {
      count++;
    }
  }
  return count;
}

/// Copies [pages] into [target], to its end or to come before the page [at].
void _import(OpenPdf from, List<int> pages, OpenPdf target, {int? at}) {
  final pdfium = target.pdfium;
  final count = target.pageCount, start = at ?? count;
  final result = pdfium.withInts(
    pages,
    (indices) => pdfium.importPages(target.document, from.document, indices, pages.length, start),
  );
  if (result == 0 || target.pageCount != count + pages.length) {
    throw const EngineFailure(PdfEditReason.pageNotCopied);
  }
  for (final (i, page) in pages.indexed) {
    _restoreContent(from, page, target, start + i);
  }
}

/// PDFium copies nothing of what is on a page when the file does not have one of its parts. A drawing of the page has
/// the others.
void _restoreContent(OpenPdf from, int page, OpenPdf target, int index) => target.withPage(index, (copy) {
  final pdfium = target.pdfium;
  if (pdfium.objectCount(copy) > 0) return;
  final geometry = from.withPage(
    page,
    (page) => pdfium.objectCount(page) == 0 ? null : readGeometry(pdfium, page),
  );
  if (geometry == null) return;
  final drawing = pdfium.newXObject(target.document, from.document, page);
  if (drawing == 0) throw const EngineFailure(PdfEditReason.pageNotCopied);
  try {
    // A drawing of a page is upright, with its corner at 0,0.
    insertDrawing(target, copy, drawing, geometry.pictureMatrix(0, geometry.displayHeight - 1, 1, 1));
    writeContent(pdfium, copy);
  } finally {
    pdfium.closeXObject(drawing);
  }
});

/// Makes PDFium draw fields whose look is missing from the file. Returns the pages that have fields.
Set<int> _drawFields(OpenPdf pdf, Iterable<int> pages) {
  final result = <int>{};
  for (final index in pages) {
    pdf.withPage(index, (page) {
      if (!hasWidgets(pdf.pdfium, page)) return;
      pdf.pdfium.formPageLoaded(page, pdf.form);
      pdf.pdfium.formPageClosing(page, pdf.form);
      result.add(index);
    });
  }
  return result;
}

/// Writes the box and turn onto the page itself, instead of relying on the group of pages it is in.
void _fixGeometry(OpenPdf pdf, int index, PageGeometry geometry, int extraTurns) =>
    pdf.withPage(index, (page) {
      final pdfium = pdf.pdfium;
      final PageGeometry(:left, :bottom, :right, :top) = geometry;
      pdfium.withMemory(16, (box) {
        if (pdfium.mediaBox(page, box, box + 4, box + 8, box + 12) == 0) {
          pdfium.setMediaBox(page, left, bottom, right, top);
        }
        if (pdfium.cropBox(page, box, box + 4, box + 8, box + 12) == 0) {
          pdfium.setCropBox(page, left, bottom, right, top);
        }
      });
      pdfium.setRotation(page, (geometry.quarterTurns + extraTurns) % 4);
    });

/// Changes the pages of the first source, keeping everything else in it.
Uint8List _rearrange(_Sources sources, List<PageChoice> choices) => using(sources.openFirstAgain(), (target) {
  if (target.isDynamicForm) throw const EngineFailure(PdfEditReason.formPagesFixed);
  final pdfium = sources.pdfium;
  final originalCount = target.pageCount;
  final originals = <int, int>{};
  final copies = <int>[];
  for (final (position, choice) in choices.indexed) {
    if (choice.source == 0 && !originals.containsKey(choice.page)) {
      originals[choice.page] = position;
    } else {
      copies.add(position);
    }
  }

  final staysAsItIs =
      choices.length == originalCount && originals.entries.every((page) => page.key == page.value);
  if (!staysAsItIs) {
    final damaged = [
      for (var page = 0; page < originalCount; page++)
        if (!target.canRead(page)) page,
    ];
    // PDFium cannot delete a page that it cannot read, and crashes when it changes the pages beside one. So the good
    // pages go into a new document.
    if (damaged.where(originals.containsKey).firstOrNull case final page?) {
      throw EngineFailure(PdfEditReason.deleteDamagedPageToo, page: page + 1);
    }
    if (damaged.isNotEmpty && target.isEncrypted) {
      throw EngineFailure(PdfEditReason.pagesFixedByDamage, page: damaged.first + 1);
    }
    if (damaged.isNotEmpty) return _extract(sources, choices);
  }

  final added = _copyPages(sources, choices, copies, target);
  for (var page = originalCount - 1; page >= 0; page--) {
    if (!originals.containsKey(page)) pdfium.deletePage(target.document, page);
  }

  final order = [for (var page = 0; page < originalCount; page++) ?originals[page], ...added];
  final moved = _putInOrder(target, order);

  final changed = {...copies, ...moved};
  for (final (index, choice) in choices.indexed) {
    final PageChoice(:page, :quarterTurns) = choice;
    if (!changed.contains(index) && quarterTurns % 4 == 0) continue;
    _fixGeometry(target, index, sources.geometryOf(choice.source, page), quarterTurns);
  }
  final file = moved.isEmpty
      ? target.save()
      : restoreGroupLists(target.save(), () => using(sources.openFirstAgain(), (pdf) => pdf.save()));
  return withLayers(file, target, sources.opened);
});

/// Sorts the pages of [target], where [order] says where each page belongs. Returns those that were moved.
///
/// Moves as few as it can, because PDFium does not take along what a page
/// inherits from the group it is in.
Set<int> _putInOrder(OpenPdf target, List<int> order) {
  final pdfium = target.pdfium;
  final staying = _longestIncreasing(order);
  final moving = order.toSet().difference(staying).toList()..sort();
  for (final position in moving) {
    final from = order.indexOf(position);
    order.removeAt(from);
    final to = position == 0 ? 0 : order.indexOf(position - 1) + 1;
    order.insert(to, position);
    if (from == to) continue;
    final result = pdfium.withInts([from], (indices) => pdfium.movePages(target.document, indices, 1, to));
    if (result == 0) throw const EngineFailure(PdfEditReason.orderFailed);
  }
  return moving.toSet();
}

Set<int> _longestIncreasing(List<int> values) {
  final ends = <int>[];
  final previous = List.filled(values.length, -1);
  for (var i = 0; i < values.length; i++) {
    var low = 0, high = ends.length;
    while (low < high) {
      final middle = (low + high) ~/ 2;
      values[ends[middle]] < values[i] ? low = middle + 1 : high = middle;
    }
    if (low > 0) previous[i] = ends[low - 1];
    low == ends.length ? ends.add(i) : ends[low] = i;
  }
  final result = <int>{};
  for (var i = ends.isEmpty ? -1 : ends.last; i >= 0; i = previous[i]) {
    result.add(values[i]);
  }
  return result;
}

/// Makes a new document that holds only the chosen pages.
Uint8List _extract(_Sources sources, List<PageChoice> choices) {
  return using(OpenPdf.empty(sources.pdfium), (result) {
    _putInOrder(
      result,
      _copyPages(sources, choices, Iterable.generate(choices.length), result, nothingElse: true),
    );
    for (final (index, choice) in choices.indexed) {
      _fixGeometry(result, index, sources.geometryOf(choice.source, choice.page), choice.quarterTurns);
    }
    return withLayers(result.save(), result, sources.opened);
  });
}

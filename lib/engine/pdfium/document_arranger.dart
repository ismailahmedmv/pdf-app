import 'dart:convert';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'page_content.dart';
import 'page_geometry.dart';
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
  if (choices.isEmpty) throw const EngineFailure('A PDF needs at least one page.');
  final opened = _Sources(pdfium, sources);
  try {
    for (final choice in choices) {
      opened[choice.source].checkPage(choice.page);
    }
    return keepDocument ? _rearrange(opened, choices) : _extract(opened, choices);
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

  OpenPdf operator [](int index) {
    if (index < 0 || index >= _sources.length) throw const EngineFailure('A chosen page has no file.');
    return _opened[index] ??= OpenPdf.open(pdfium, _sources[index]);
  }

  OpenPdf openFirstAgain() => OpenPdf.open(pdfium, _sources.first);

  void close() {
    for (final pdf in _opened.values) {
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
    final formPages = from.hasForm ? _drawFields(from, batch.keys) : const <int>{};
    void copy(List<int> pages, void Function(OpenPdf copies)? change) {
      if (pages.isEmpty) return;
      if (change == null) {
        _import(from, pages, target);
      } else {
        using(OpenPdf.empty(sources.pdfium), (copies) {
          _import(from, pages, copies);
          change(copies);
          _import(copies, [for (var i = 0; i < pages.length; i++) i], target);
        });
      }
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
      ], null);
      copyInParts(pages.where(formPages.contains), (part) {
        copy(part, (copies) => _flattenAll(copies, part.length));
      });
    }

    if (!nothingElse || !leavesPagesOut) {
      copyKeepingAll(batch.keys);
      continue;
    }
    final untouched = <int>[];
    copyInParts(batch.keys, (part) {
      final tidy = _withoutOtherDrawings(from, part);
      untouched.addAll(part.where((page) => !tidy.contains(page)));
      copy(tidy, (copies) {
        for (var i = 0; i < tidy.length; i++) {
          dropUnusedResources(copies, i);
        }
        _flattenAll(copies, tidy.length);
      });
    });
    copyKeepingAll(untouched);
  }
  return added;
}

void _flattenAll(OpenPdf pdf, int count) {
  for (var i = 0; i < count; i++) {
    flattenFields(pdf, i);
  }
}

/// Which of [pages] to rid of forms and pictures that they list but do not
/// draw. None when copying them brings no such thing along. Leaves out pages
/// that would look different without.
List<int> _withoutOtherDrawings(OpenPdf from, List<int> pages) => using(OpenPdf.empty(from.pdfium), (copy) {
  _import(from, pages, copy);
  final all = _countDrawings(copy);
  if (all == 0) return const [];
  for (var i = 0; i < pages.length; i++) {
    dropUnusedResources(copy, i);
  }
  return using(OpenPdf.empty(from.pdfium), (tidied) {
    _import(copy, [for (var i = 0; i < pages.length; i++) i], tidied);
    if (_countDrawings(tidied) == all) return const [];
    return [
      for (final (i, page) in pages.indexed)
        if (sameBytes(drawPage(tidied, i), drawPage(from, page))) page,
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

void _import(OpenPdf from, List<int> pages, OpenPdf target) {
  final pdfium = target.pdfium;
  final count = target.pageCount;
  final result = pdfium.withInts(
    pages,
    (indices) => pdfium.importPages(target.document, from.document, indices, pages.length, count),
  );
  if (result == 0 || target.pageCount != count + pages.length) {
    throw const EngineFailure('A page is damaged and could not be copied.');
  }
}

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

PageGeometry _geometryOf(OpenPdf pdf, int index) =>
    pdf.withPage(index, (page) => readGeometry(pdf.pdfium, page));

/// Changes the pages of the first source, keeping everything else in it.
Uint8List _rearrange(_Sources sources, List<PageChoice> choices) => using(sources.openFirstAgain(), (target) {
  if (target.isDynamicForm) throw const EngineFailure('The pages of this kind of form cannot be changed.');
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
      throw EngineFailure('Page ${page + 1} is damaged. Delete it too, and then the others can be changed.');
    }
    if (damaged.isNotEmpty && target.isEncrypted) {
      throw EngineFailure(
        'Page ${damaged.first + 1} is damaged, so the pages of this file cannot be changed.',
      );
    }
    if (damaged.isNotEmpty) return _extract(sources, choices);
  }

  final added = _copyPages(sources, choices, copies, target);
  for (var page = originalCount - 1; page >= 0; page--) {
    if (!originals.containsKey(page)) pdfium.deletePage(target.document, page);
  }

  final order = [for (var page = 0; page < originalCount; page++) ?originals[page], ...added];
  final isInOrder = Iterable<int>.generate(order.length).every((i) => order[i] == i);
  final mayLoseResources = !isInOrder && _hasGroupResources(target);
  final moved = _putInOrder(target, order);

  final isCopy = copies.toSet();
  for (final (index, choice) in choices.indexed) {
    final PageChoice(:page, :quarterTurns) = choice;
    final wasCopied = isCopy.contains(index);
    if (!wasCopied && !moved.contains(index) && quarterTurns % 4 == 0) continue;
    final source = sources[choice.source];
    final geometry = _geometryOf(source, page);
    _fixGeometry(target, index, geometry, quarterTurns);
    if (wasCopied || !moved.contains(index) || !mayLoseResources) continue;
    if (!sameBytes(drawPage(target, index, quarterTurns: quarterTurns), drawPage(source, page))) {
      _replaceWithCopy(sources, choices, index, target);
      _fixGeometry(target, index, geometry, quarterTurns);
    }
  }
  return target.save();
});

/// Whether a group of pages inside the document has its own list of fonts and
/// pictures. Few files do. PDFium offers no way to ask, but it always writes
/// these lists in the same plain form.
bool _hasGroupResources(OpenPdf pdf) {
  final text = latin1.decode(pdf.save());
  return RegExp('/Type/Pages(?![A-Za-z])').allMatches(text).any((match) {
    final group = text.substring(text.lastIndexOf(' obj', match.start), match.start);
    return group.contains('/Parent') && group.contains('/Resources');
  });
}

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
    if (result == 0) throw const EngineFailure('The pages could not be put in this order.');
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

/// Swaps a page that lost its inherited fonts or pictures for a complete copy from the source.
void _replaceWithCopy(_Sources sources, List<PageChoice> choices, int index, OpenPdf target) {
  final pdfium = sources.pdfium;
  final last = target.pageCount;
  _copyPages(sources, choices, [index], target);
  pdfium.withInts([last], (indices) => pdfium.movePages(target.document, indices, 1, index));
  pdfium.deletePage(target.document, index + 1);
}

/// Makes a new document that holds only the chosen pages.
Uint8List _extract(_Sources sources, List<PageChoice> choices) {
  return using(OpenPdf.empty(sources.pdfium), (result) {
    _putInOrder(
      result,
      _copyPages(sources, choices, Iterable.generate(choices.length), result, nothingElse: true),
    );
    for (final (index, choice) in choices.indexed) {
      _fixGeometry(result, index, _geometryOf(sources[choice.source], choice.page), choice.quarterTurns);
    }
    return result.save();
  });
}

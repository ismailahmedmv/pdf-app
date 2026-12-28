import 'dart:typed_data';

import 'saved_file.dart';

/// The fonts, drawings and the like that a page can use, by kind and name.
typedef _Lists = Map<String, Object?>;

/// Gives pages in [after] back the fonts and drawings that PDFium has taken out of their lists since [before].
///
/// When PDFium writes a page again, it leaves only what the page itself uses. In old files, a drawing or a font can have
/// no list of its own and borrow from that of the page, and would then show nothing. PDFium hides that: it keeps fonts
/// for as long as the document is open, and draws a missing one as Helvetica.
///
/// With [fontsOnly], drawings that the page does not use stay out. A missing one of those can be seen.
///
/// PDFium must have made both files from the same document, so that objects have the same numbers in them.
Uint8List restoreLists(Uint8List after, Uint8List Function() before, {bool fontsOnly = false}) {
  final file = SavedFile(after);
  final borrowers = {
    for (final number in file.numbers)
      if (file[number] case final Map<String, Object?> object
          when const {'/Form', '/Type3'}.contains(object['Subtype']) && !object.containsKey('Resources'))
        number,
  };
  if (borrowers.isEmpty) return after;
  final original = SavedFile(before());
  return _withLists(file, original, (page, now, was) {
    final used = <int>{};
    file.findNeeded([now, ..._looksOfNotes(file, page)], used);
    if (!used.any(borrowers.contains)) return now;
    final whole = {...now};
    for (final kind in fontsOnly ? const ['Font'] : was.keys) {
      final old = original.follow(was[kind]), left = file.follow(now[kind]);
      if (old is _Lists && (left is! _Lists || !old.keys.every(left.containsKey))) {
        whole[kind] = {...old, if (left is _Lists) ...left};
      }
    }
    return whole;
  });
}

/// Gives pages in [after] back the list of the group that they were in [before] they were moved, which PDFium does not
/// take along. Both files are as for [restoreLists].
Uint8List restoreGroupLists(Uint8List after, Uint8List Function() before) {
  final file = SavedFile(after);
  // The list of the outermost group is for all pages, wherever they are.
  final hasLists = file.numbers.any((number) {
    final object = file[number];
    return object is Map &&
        object['Type'] == '/Pages' &&
        object.containsKey('Parent') &&
        object.containsKey('Resources');
  });
  if (!hasLists) return after;
  return _withLists(file, SavedFile(before()), (page, now, was) => page.containsKey('Resources') ? now : was);
}

/// [file] with other lists for its pages. [choose] gets those that a page has [now] and [was] able to use in [original].
Uint8List _withLists(
  SavedFile file,
  SavedFile original,
  _Lists Function(Map<String, Object?> page, _Lists now, _Lists was) choose,
) {
  final changed = <int, Object?>{};
  final needed = <int>{};
  for (final number in file.numbers) {
    final page = file[number], old = original[number];
    if (page is! Map<String, Object?> || page['Type'] != '/Page' || old is! Map<String, Object?>) continue;
    final now = _listsOf(file, page), lists = choose(page, now, _listsOf(original, old));
    if (asText(lists) == asText(now)) continue;
    changed[number] = {...page, 'Resources': lists};
    original.findNeeded(lists, needed);
  }
  if (changed.isEmpty) return file.bytes;
  final writer = FileWriter()..addAll(file, changed);
  for (final number in needed.difference(file.numbers.toSet())) {
    if (original[number] != null) writer.addRaw(number, original.rawOf(number));
  }
  return writer.write(file.trailer);
}

/// These can stand in the group that the page is in.
_Lists _listsOf(SavedFile file, Map<String, Object?> page) {
  Object? group = page;
  for (var depth = 0; group is Map && depth < 100; depth++) {
    if (file.follow(group['Resources']) case final _Lists lists) return lists;
    group = file.follow(group['Parent']);
  }
  return const {};
}

Iterable<Object?> _looksOfNotes(SavedFile file, Map<String, Object?> page) => [
  if (file.follow(page['Annots']) case final List<Object?> notes)
    for (final note in notes)
      if (file.follow(note) case final Map<String, Object?> note) note['AP'],
];

import 'dart:math';

import '../engine/pdf_editor.dart';

/// The look that letters get when they are typed at a place from which others were just deleted.
typedef LookToType = ({int at, LetterLook look});

/// [runs] in their order, without those that look [usual], and with neighbours of one look as one.
List<LookRun> tidy(Iterable<LookRun> runs, LetterLook usual) {
  final tidied = <LookRun>[];
  for (final run in runs) {
    if (run.look == usual || run.end <= run.start) continue;
    final last = tidied.lastOrNull;
    if (last != null && last.end == run.start && last.look == run.look) {
      tidied.last = (start: last.start, end: run.end, look: run.look);
    } else {
      tidied.add(run);
    }
  }
  return tidied;
}

LetterLook lookAt(List<LookRun> runs, int place, LetterLook usual) =>
    runs.where((run) => run.start <= place && place < run.end).firstOrNull?.look ?? usual;

/// The one look of the letters from [start] up to [end], or [usual] when there are several.
LetterLook _lookOf(List<LookRun> runs, int start, int end, LetterLook usual) {
  final look = lookAt(runs, start, usual);
  return look != usual && runs.any((run) => run.look == look && run.start <= start && run.end >= end)
      ? look
      : usual;
}

/// The looks of [next], which somebody has made from [text] by typing. Every letter that stays keeps its look. New ones look
/// like those that they replace, or else like the letter in front of them.
///
/// [cursor] is where it stands now. It tells which of two equal letters is the new one.
({List<LookRun> runs, LookToType? toType}) looksAfter({
  required String text,
  required String next,
  required List<LookRun> runs,
  required LetterLook usual,
  required int cursor,
  LookToType? toType,
}) {
  if (next.trim().isEmpty) return (runs: const [], toType: null);
  final most = min(text.length, next.length);
  bool isSameFromEnd(int count) =>
      text.codeUnitAt(text.length - count) == next.codeUnitAt(next.length - count);
  var after = 0;
  while (after < min(most, next.length - cursor.clamp(0, next.length)) && isSameFromEnd(after + 1)) {
    after++;
  }
  var before = 0;
  while (before < most - after && text.codeUnitAt(before) == next.codeUnitAt(before)) {
    before++;
  }
  while (after < most - before && isSameFromEnd(after + 1)) {
    after++;
  }
  // A letter of two halves changes as a whole.
  if (before > 0 && next.codeUnitAt(before - 1) & 0xfc00 == 0xd800) before--;
  if (after > 0 && next.codeUnitAt(next.length - after) & 0xfc00 == 0xdc00) after--;

  final end = text.length - after, newEnd = next.length - after, moved = next.length - text.length;
  final replaced = text.substring(before, end);
  final LetterLook look;
  if (replaced.trim().isNotEmpty) {
    look = _lookOf(runs, before, end, usual);
  } else if (toType != null && toType.at == before) {
    look = toType.look;
  } else {
    look = lookAt(runs, before > 0 ? before - 1 : end, usual);
  }
  return (
    runs: tidy([
      for (final run in runs)
        if (run.start < before) (start: run.start, end: min(run.end, before), look: run.look),
      (start: before, end: newEnd, look: look),
      for (final run in runs)
        if (run.end > end) (start: max(run.start, end) + moved, end: run.end + moved, look: run.look),
    ], usual),
    // Most people delete a word before they type another one in its place.
    toType: newEnd == before && replaced.trim().isNotEmpty ? (at: before, look: look) : null,
  );
}

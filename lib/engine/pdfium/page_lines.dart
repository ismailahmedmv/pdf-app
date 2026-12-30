import 'dart:math';

typedef FontLook = ({bool isBold, bool isItalic, String family});

/// A letter as PDFium reports it. All places are on the page as shown, where y goes down.
class Letter {
  const Letter({
    required this.unicode,
    required this.index,
    required this.x,
    required this.y,
    required this.box,
    required this.isAfterSpace,
  });

  /// 0 when the file does not say which letter it is.
  final int unicode;

  /// Its number among the letters of the page, in the order in which PDFium reads them.
  final int index;

  /// Where it starts, on the line that letters stand on.
  final double x;
  final double y;

  /// Left, top, width and height. Of no size for spaces.
  final List<double> box;

  /// Whether PDFium finds that a word ends before it.
  final bool isAfterSpace;
}

/// What one instruction writes. Many files have only a letter or a few in each.
class TextPiece {
  TextPiece({
    required this.id,
    required this.x,
    required this.y,
    required this.angle,
    required this.isMirrored,
    required this.size,
    required this.box,
    required this.letters,
    required this.color,
    required this.look,
  });

  final int id;
  final double x;
  final double y;

  /// The way the text goes, clockwise from the right.
  final double angle;
  final bool isMirrored;

  /// Of the letters, in points.
  final double size;

  /// Null when there is nothing to see, as with spaces.
  final List<double>? box;
  final List<Letter> letters;
  final int color;
  final FontLook look;

  /// How far a point is along the line, and how far below it.
  double along(double px, double py) => px * cos(angle) + py * sin(angle);
  double across(double px, double py) => py * cos(angle) - px * sin(angle);

  late final double baseline = across(x, y);
  late final (double, double) _ends = rangeOf(box, along) ?? (along(x, y), along(x, y));
  double get start => _ends.$1;
  double get end => _ends.$2;

  bool get isBlank =>
      box == null && letters.every((letter) => letter.unicode <= 0x20 || letter.unicode == 0xa0);

  /// Whether it only adds to letters that are elsewhere. Browsers often write vowel signs on their own, and PDFium leaves
  /// out letters that are drawn twice to look bold.
  bool get isExtra => letters.every((letter) => isMark(letter.unicode));
}

(double, double)? rangeOf(List<double>? box, double Function(double, double) place) {
  if (box == null) return null;
  final [x, y, width, height] = box;
  final places = [place(x, y), place(x + width, y), place(x, y + height), place(x + width, y + height)];
  return (places.reduce(min), places.reduce(max));
}

class TextLine {
  TextLine(this.pieces);

  final List<TextPiece> pieces;

  Map<String, Object?> toAnswer() {
    final counts = <(int, FontLook), int>{};
    for (final piece in pieces) {
      counts.update(
        (piece.color, piece.look),
        (count) => count + piece.letters.length,
        ifAbsent: () {
          return piece.letters.length;
        },
      );
    }
    final (color, look) = counts.entries.reduce((a, b) => b.value > a.value ? b : a).key;
    final main = pieces.reduce((a, b) => b.letters.length > a.letters.length ? b : a);
    final (text, isRightToLeft) = textOf(this);
    final boxes = [for (final piece in pieces) ?piece.box];
    final left = boxes.map((box) => box[0]).reduce(min), top = boxes.map((box) => box[1]).reduce(min);
    return {
      'ids': [for (final piece in pieces) piece.id],
      'text': text,
      'isRightToLeft': isRightToLeft,
      'box': [
        left,
        top,
        boxes.map((box) => box[0] + box[2]).reduce(max) - left,
        boxes.map((box) => box[1] + box[3]).reduce(max) - top,
      ],
      'baseline': main.y,
      'isLevel': !main.isMirrored && main.angle.abs() < 0.01,
      'size': main.size,
      'color': color,
      'isBold': look.isBold,
      'isItalic': look.isItalic,
      'family': look.family,
    };
  }
}

/// More than any page has. A small file could otherwise keep the app busy for hours.
const mostLines = 5000, _mostInLine = 5000;

/// Puts together what a person sees as one line. The parts of a table that are far from each other stay apart. Null when
/// there are too many lines, or too many letters in one.
List<TextLine>? joinLines(List<TextPiece> pieces) {
  final groups = <List<TextPiece>>[];
  final whole = [
    for (final piece in pieces)
      if (!piece.isBlank && !piece.isExtra) piece,
  ];
  int quarter(TextPiece piece) => (piece.angle * 50).round();
  whole.sort((a, b) {
    final byAngle = quarter(a) - quarter(b);
    if (byAngle != 0) return byAngle;
    final byPlace = a.baseline.compareTo(b.baseline);
    return byPlace != 0 ? byPlace : a.id - b.id;
  });
  for (var i = 0; i < whole.length;) {
    // Those on the same height, whatever their order.
    var end = i + 1;
    while (end < whole.length &&
        quarter(whole[end]) == quarter(whole[i]) &&
        whole[end].isMirrored == whole[i].isMirrored &&
        whole[end].baseline - whole[i].baseline < 0.15 * min(whole[i].size, whole[end].size)) {
      end++;
    }
    final row = whole.sublist(i, end)..sort((a, b) => a.start.compareTo(b.start));
    i = end;
    final open = <_Open>[];
    for (final piece in row) {
      open.removeWhere((group) => group.isPassedBy(piece));
      final group = open.where((group) => group.takes(piece)).firstOrNull;
      if (group != null) {
        group.add(piece);
      } else {
        open.add(_Open(piece));
        groups.add(open.last.pieces);
      }
    }
  }
  if (groups.length > mostLines) return null;

  final alone = <TextPiece>[];
  final near = _Groups(groups);
  for (final piece in pieces) {
    if (!piece.isBlank && !piece.isExtra) continue;
    final group = near.nearest(piece);
    if (group != null) {
      group.add(piece);
    } else if (!piece.isBlank && piece.box != null) {
      alone.add(piece);
    }
  }
  groups.addAll(_joinUnread(alone));
  final isTooMuch =
      groups.length > mostLines ||
      groups.any((group) => group.fold(0, (count, piece) => count + piece.letters.length) > _mostInLine);
  if (isTooMuch) return null;
  final lines = [for (final group in groups) TextLine(group..sort((a, b) => a.id - b.id))];
  return lines..sort((a, b) => a.pieces.first.id - b.pieces.first.id);
}

/// A line that can go on with the next text at its height.
class _Open {
  _Open(TextPiece piece) : pieces = [piece], end = piece.end;

  final List<TextPiece> pieces;
  double end;

  static const _mostLarger = 1.7, _mostRoom = 1.3;

  /// The next text starts further along than all in [pieces].
  bool takes(TextPiece next) {
    final size = max(pieces.last.size, next.size), smaller = min(pieces.last.size, next.size);
    return size < smaller * _mostLarger && next.start - end < size * _mostRoom;
  }

  /// Whether it takes neither [next] nor what comes after that, whatever its size.
  bool isPassedBy(TextPiece next) => next.start - end >= pieces.last.size * _mostLarger * _mostRoom;

  void add(TextPiece next) {
    pieces.add(next);
    end = max(end, next.end);
  }
}

/// How many of [items] come before the first for which [isBefore] is false.
int _countBefore<T>(List<T> items, bool Function(T item) isBefore) {
  var low = 0, high = items.length;
  while (low < high) {
    final middle = (low + high) ~/ 2;
    isBefore(items[middle]) ? low = middle + 1 : high = middle;
  }
  return low;
}

typedef _Group = ({List<TextPiece> pieces, TextPiece first, double start, double end});

/// Lines in the order of their height, so that finding one near a place is quick on pages with very many.
class _Groups {
  _Groups(List<List<TextPiece>> groups)
    : _groups = [
        for (final group in groups)
          (
            pieces: group,
            first: group.first,
            start: group.map((piece) => piece.start).reduce(min),
            end: group.map((piece) => piece.end).reduce(max),
          ),
      ]..sort((a, b) => a.first.baseline.compareTo(b.first.baseline)),
      _largest = groups.fold(0, (size, group) => max(size, group.first.size));

  final List<_Group> _groups;
  final double _largest;

  /// The line that a vowel sign or a space is in.
  List<TextPiece>? nearest(TextPiece piece) {
    final reach = piece.isBlank ? 0.15 : 0.9;
    final low = _countBefore(_groups, (group) => group.first.baseline < piece.baseline - _largest * reach);
    List<TextPiece>? nearest;
    var distance = double.infinity;
    for (final (:pieces, :first, :start, :end) in _groups.skip(low)) {
      if (first.baseline > piece.baseline + _largest * reach) break;
      if ((first.angle - piece.angle).abs() > 0.02) continue;
      final middle = (piece.start + piece.end) / 2, room = first.size * (piece.isBlank ? 0.7 : 0.4);
      if (middle < start - room || middle > end + room) continue;
      final away = (piece.baseline - first.baseline).abs();
      // Only signs stand far above or below their line. Longer or smaller text without letters could be another line.
      final isSign =
          piece.letters.isNotEmpty ||
          piece.end - piece.start < first.size &&
              piece.size > first.size * 0.8 &&
              piece.size < first.size * 1.25;
      if (away < first.size * (isSign ? reach : 0.15) && away < distance) {
        nearest = pieces;
        distance = away;
      }
    }
    return nearest;
  }
}

/// Lines of letters for which PDFium gives no text at all.
List<List<TextPiece>> _joinUnread(List<TextPiece> pieces) {
  final groups = <List<TextPiece>>[];
  for (final piece in pieces) {
    final group = groups.lastOrNull;
    final isNext =
        group != null &&
        (group.last.angle - piece.angle).abs() < 0.02 &&
        (group.last.baseline - piece.baseline).abs() < 0.15 * piece.size &&
        max(piece.start, group.last.start) - min(piece.end, group.last.end) < piece.size * 1.3;
    isNext ? group.add(piece) : groups.add([piece]);
  }
  return groups;
}

// Text

bool isMark(int unicode) =>
    unicode >= 0x300 && unicode <= 0x36f ||
    unicode >= 0x591 && unicode <= 0x5c7 ||
    unicode >= 0x610 && unicode <= 0x61a ||
    unicode >= 0x64b && unicode <= 0x65f ||
    unicode == 0x670 ||
    unicode >= 0x6d6 && unicode <= 0x6ed ||
    unicode >= 0x7a6 && unicode <= 0x7b0;

bool _goesLeft(int unicode) =>
    unicode >= 0x590 && unicode <= 0x8ff && !_isDigit(unicode) ||
    unicode >= 0xfb1d && unicode <= 0xfdff ||
    unicode >= 0xfe70 && unicode <= 0xfeff;

bool _isDigit(int unicode) =>
    unicode >= 0x30 && unicode <= 0x39 ||
    unicode >= 0x660 && unicode <= 0x669 ||
    unicode >= 0x6f0 && unicode <= 0x6f9;

bool _goesRight(int unicode) =>
    unicode >= 0x41 && unicode <= 0x5a ||
    unicode >= 0x61 && unicode <= 0x7a ||
    unicode >= 0xc0 && unicode < 0x590 && unicode != 0xd7 && unicode != 0xf7 && !isMark(unicode) ||
    unicode >= 0x900 && unicode <= 0x1fff ||
    unicode >= 0x3040 && unicode < 0xe000 ||
    unicode >= 0x10000;

bool _isAlef(int unicode) => unicode == 0x627 || unicode == 0x622 || unicode == 0x623 || unicode == 0x625;

/// A letter with its vowel signs, and where it is along the line.
class _Place {
  factory _Place(Letter letter, TextPiece piece) {
    final (start, end) = _rangeOfLetter(letter, piece);
    return _Place._(letter, start, end, piece.id);
  }

  _Place._(this.letter, this.start, this.end, int id)
    : ids = [id],
      firstIndex = letter.index,
      lastIndex = letter.index,
      isAfterSpace = letter.isAfterSpace,
      units = [_cleaned(letter.unicode)];

  /// One shape can stand for several letters. PDFium then gives each of them a part of its box.
  void join(Letter other, TextPiece piece) {
    final (otherStart, otherEnd) = _rangeOfLetter(other, piece);
    start = min(start, otherStart);
    end = max(end, otherEnd);
    lastIndex = other.index;
    units.add(_cleaned(other.unicode));
    // Older versions of PDFium, as in browsers, give the letters of such a shape back to front.
    final isTurned =
        isMark(letter.unicode) && !isMark(other.unicode) || _isAlef(letter.unicode) && other.unicode == 0x644;
    if (!isTurned) return;
    letter = other;
    units.setAll(0, units.reversed.toList());
  }

  static (double, double) _rangeOfLetter(Letter letter, TextPiece piece) => switch (letter.box) {
    [_, _, final width, final height] when width > 0 || height > 0 => rangeOf(letter.box, piece.along)!,
    _ => (piece.along(letter.x, letter.y), piece.along(letter.x, letter.y)),
  };

  Letter letter;
  double start;
  double end;

  /// Of the texts that draw it.
  final List<int> ids;
  final int firstIndex;
  int lastIndex;
  final bool isAfterSpace;

  /// Whether a word starts here, in the order in which the line is read.
  bool isAfterGap = false;
  final List<int> units;

  double get middle => (start + end) / 2;
  bool get isSpace => letter.unicode == 0x20 || letter.unicode == 0xa0 || letter.unicode == 0x09;
}

int _cleaned(int unicode) => switch (unicode) {
  // PDFium's sign for a word that goes on in the next line.
  0xfffe || 0x02 || 0xad => 0x2d,
  0x09 || 0xa0 => 0x20,
  // The dot in front of list items, in the fonts that office programs use for it.
  0xf0b7 => 0x2022,
  _ => unicode,
};

bool _isKnown(int unicode) =>
    unicode >= 0x20 && !(unicode >= 0xe000 && unicode <= 0xf8ff) && unicode != 0xffff && unicode != 0xfffd;

/// The text of [line] in the order in which it is read, and whether that is from right to left. The text is empty when the
/// file does not say what the letters are.
(String, bool) textOf(TextLine line) {
  final (:places, :isRightToLeft, :isKnown) = _read(line);
  if (!isKnown) return ('', isRightToLeft);
  final text = StringBuffer();
  for (final place in places) {
    if (place.isAfterGap) text.write(' ');
    text.write(String.fromCharCodes(place.units));
  }
  return ('$text'.trim().replaceAll(RegExp(' {2,}'), ' '), isRightToLeft);
}

/// The letters of [line] that are known, in the order in which they are read, with the ids of the texts that draw them.
Iterable<({String text, bool isAfterGap, List<int> ids})> lettersOf(TextLine line) => _read(line).places
    .map((place) => (text: String.fromCharCodes(place.units), isAfterGap: place.isAfterGap, ids: place.ids));

/// Files keep letters in any order, so this goes by their places. The line is not known when too many of them are not.
({List<_Place> places, bool isRightToLeft, bool isKnown}) _read(TextLine line) {
  final pieces = [...line.pieces]..sort((a, b) => a.start.compareTo(b.start));
  final places = <_Place>[];
  for (final piece in pieces) {
    Letter? before;
    for (final letter in piece.letters) {
      final isSameShape =
          before != null && before.x == letter.x && before.y == letter.y && before.index == letter.index - 1;
      isSameShape ? places.last.join(letter, piece) : places.add(_Place(letter, piece));
      before = letter;
    }
  }
  final right = places.where((place) => _goesRight(place.letter.unicode)).length;
  final left = places.where((place) => _goesLeft(place.letter.unicode)).length;
  final isRightToLeft = left > right;
  final known = [
    for (final place in places)
      if (place.units.every(_isKnown)) place,
  ];
  final unread = line.pieces.any((piece) => piece.letters.isEmpty) && places.isEmpty;
  final isKnown = !unread && known.length >= places.length * 0.8;

  final size = line.pieces.map((piece) => piece.size).reduce(max);
  final List<_Place> ordered;
  if (left == 0) {
    ordered = known;
    for (var i = 1; i < known.length; i++) {
      known[i].isAfterGap = _hasGap(known[i - 1], known[i], size, isMixed: false);
    }
  } else {
    ordered = _inOrder(known, size, isRightToLeft: isRightToLeft);
  }
  return (places: ordered, isRightToLeft: isRightToLeft, isKnown: isKnown);
}

/// Whether a word ends between two letters that are next to each other. PDFium knows how wide each letter should be, so its
/// word counts where the file has them next to each other too. [isMixed] is for lines with words from right to left.
bool _hasGap(_Place a, _Place b, double size, {required bool isMixed}) {
  if (a.isSpace || b.isSpace) return false;
  final gap = max(a.start, b.start) - min(a.end, b.end);
  final (first, second) = a.firstIndex < b.firstIndex ? (a, b) : (b, a);
  if (second.firstIndex != first.lastIndex + 1) return gap > size * 0.25;
  // It loses count at brackets beside words from right to left.
  final isBesideBracket = [a, b].any((place) => turned(place.letter.unicode) != place.letter.unicode);
  if (isBesideBracket && isMixed) return gap > size * 0.2;
  return second.isAfterSpace && gap > size * 0.05;
}

/// Brackets in text from right to left look the other way around, and files tell what they look like.
int turned(int unicode) => switch (unicode) {
  0x28 => 0x29,
  0x29 => 0x28,
  0x5b => 0x5d,
  0x5d => 0x5b,
  0x7b => 0x7d,
  0x7d => 0x7b,
  0xab => 0xbb,
  0xbb => 0xab,
  _ => unicode,
};

int _byMiddle(_Place a, _Place b) {
  final byPlace = a.middle.compareTo(b.middle);
  return byPlace != 0 ? byPlace : a.firstIndex - b.firstIndex;
}

/// The letter that a vowel sign at [place] belongs to: one that reaches over it, or else the one with the least room
/// between. [bases] are in the order of their middles, and none is wider than [widest].
_Place _nearest(List<_Place> bases, double place, {required double widest}) {
  var right = _countBefore(bases, (base) => base.middle < place), left = right - 1;
  _Place? nearest;
  var room = double.infinity, distance = double.infinity;
  while (left >= 0 || right < bases.length) {
    final isLeft =
        right == bases.length || left >= 0 && place - bases[left].middle <= bases[right].middle - place;
    final base = bases[isLeft ? left-- : right++];
    final far = (base.middle - place).abs();
    // Those that follow are further away, and so are their edges.
    if (nearest != null && far - widest / 2 > room) break;
    final between = max(0.0, max(base.start - place, place - base.end));
    if (nearest == null || between < room || between == room && far < distance) {
      nearest = base;
      room = between;
      distance = far;
    }
  }
  return nearest!;
}

List<_Place> _inOrder(List<_Place> places, double size, {required bool isRightToLeft}) {
  final letters = [
    for (final place in places)
      if (!isMark(place.letter.unicode)) place,
  ];
  final signs = [
    for (final place in places)
      if (isMark(place.letter.unicode)) place,
  ];
  final bases = letters.where((place) => !place.isSpace).toList()..sort(_byMiddle);
  if (bases.isEmpty) return places;
  final widest = bases.map((base) => base.end - base.start).reduce(max);
  signs.sort((a, b) => a.firstIndex - b.firstIndex);
  for (final sign in signs) {
    final base = _nearest(bases, sign.middle, widest: widest);
    base.units.addAll(sign.units);
    base.ids.addAll(sign.ids);
  }

  // As seen, from left to right. Then each run that is read from right to left is turned around.
  letters.sort(_byMiddle);
  final ways = <bool?>[
    for (final place in letters)
      _goesLeft(place.letter.unicode)
          ? true
          : _goesRight(place.letter.unicode) || _isDigit(place.letter.unicode)
          ? false
          : null,
  ];
  // Signs such as a full stop go with the letters around them, or else with the line.
  for (var i = 0; i < ways.length; i++) {
    if (ways[i] != null) continue;
    var end = i;
    while (end < ways.length && ways[end] == null) {
      end++;
    }
    final before = i > 0 ? ways[i - 1] : isRightToLeft, after = end < ways.length ? ways[end] : isRightToLeft;
    ways.fillRange(i, end, before == after ? before : isRightToLeft);
    i = end - 1;
  }
  final runs = <({List<_Place> places, bool isAfterGap})>[];
  for (var i = 0; i < letters.length; i++) {
    final isLeft = ways[i]!;
    if (isLeft) letters[i].units[0] = turned(letters[i].units[0]);
    final hasGap = i > 0 && _hasGap(letters[i - 1], letters[i], size, isMixed: true);
    if (i == 0 || ways[i] != ways[i - 1]) {
      runs.add((places: [letters[i]], isAfterGap: hasGap));
    } else {
      (isLeft ? letters[i - 1] : letters[i]).isAfterGap = hasGap;
      isLeft ? runs.last.places.insert(0, letters[i]) : runs.last.places.add(letters[i]);
    }
  }
  // The gap in front of a run, as seen, is read after it when the line goes from right to left.
  for (var i = 1; i < runs.length; i++) {
    runs[isRightToLeft ? i - 1 : i].places.first.isAfterGap = runs[i].isAfterGap;
  }
  return [for (final run in isRightToLeft ? runs.reversed : runs) ...run.places];
}

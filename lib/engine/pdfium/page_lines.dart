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

  Letter asUnknown() => named(0);
  Letter named(int unicode) =>
      Letter(unicode: unicode, index: index, x: x, y: y, box: box, isAfterSpace: isAfterSpace);
  Letter filling(List<double> box) =>
      Letter(unicode: unicode, index: index, x: x, y: y, box: box, isAfterSpace: isAfterSpace);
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
  double along(double px, double py) => px * _across + py * _down;
  double across(double px, double py) => py * _across - px * _down;
  late final double _across = cos(angle), _down = sin(angle);

  late final double baseline = across(x, y);
  late final (double, double) _ends = rangeOf(box, along) ?? (along(x, y), along(x, y));
  double get start => _ends.$1;
  double get end => _ends.$2;

  /// The same without spaces.
  double get inkStart => _ink?.start ?? start;
  double get inkEnd => _ink?.end ?? end;

  /// The room between its letters, in parts of their size.
  List<double> get gaps => _ink?.gaps ?? const [];

  /// Where the first of its letters starts, with the room that belongs to that letter. Texts under each other share it.
  double get origin => _ink?.origin ?? start;

  late final ({double start, double end, double origin, List<double> gaps})? _ink = () {
    final seen = letters.where(_isSeen).toList();
    if (seen.isEmpty || size <= 0) return null;
    final places = [for (final letter in seen) rangeOf(letter.box, along)!]
      ..sort((a, b) => a.$1.compareTo(b.$1));
    var last = places.first.$2;
    final gaps = <double>[];
    for (final (from, to) in places.skip(1)) {
      gaps.add((from - last) / size);
      last = max(last, to);
    }
    final origin = seen.map((letter) => along(letter.x, letter.y)).reduce(min);
    return (start: places.first.$1, end: last, origin: origin, gaps: gaps);
  }();

  static bool _isSeen(Letter letter) =>
      letter.box[2] > 0 && letter.box[3] > 0 && letter.unicode != 0x20 && letter.unicode != 0xa0;

  bool get isBlank =>
      box == null && letters.every((letter) => letter.unicode <= 0x20 || letter.unicode == 0xa0);

  /// Whether the file does not say what some of its signs are, such as the boxes to tick in many forms.
  late final bool isUnread = letters.any((letter) => _isSeen(letter) && !_isKnown(_cleaned(letter.unicode)));

  /// Whether it only adds to letters that are elsewhere. Browsers often write vowel signs on their own, and PDFium leaves
  /// out letters that are drawn twice to look bold.
  bool get isExtra => letters.every((letter) => isMark(letter.unicode));

  /// Whether it is one letter with a vowel sign.
  late final bool isSign =
      box != null &&
      letters.length > 1 &&
      letters.any((letter) => isMark(letter.unicode)) &&
      letters.every((letter) => letter.x == letters.first.x && letter.y == letters.first.y);

  /// The same, with a letter that fills [whole].
  TextPiece filling(List<double> whole) => TextPiece(
    id: id,
    x: x,
    y: y,
    angle: angle,
    isMirrored: isMirrored,
    size: size,
    box: box,
    letters: [for (final letter in letters) letter.filling(whole)],
    color: color,
    look: look,
  );

  /// Whether it is Dhivehi. PDFium can give a letter the place of its vowel sign, a little above or below the line.
  late final bool isThaana = letters.any((letter) => letter.unicode >= 0x780 && letter.unicode <= 0x7b1);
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

  /// How much of it goes from right to left: nothing (null), less than goes from left to right (false), or more (true).
  late final bool? isMostlyLeftward = () {
    final units = pieces.expand((piece) => piece.letters).map((letter) => letter.unicode);
    final left = units.where(_goesLeft).length;
    return left == 0 ? null : left > units.where(_goesRight).length;
  }();

  late final bool hasWords = pieces.any((piece) => piece.letters.any((letter) => _isLetter(letter.unicode)));

  /// Whether it is a number, with no words.
  late final bool isNumber =
      !hasWords && pieces.any((piece) => piece.letters.any((letter) => _isDigit(letter.unicode)));

  /// Whether it is a number such as 1,250.00 or 12,50 and no date.
  late final bool isAmount = () {
    if (!isNumber) return false;
    final letters = [for (final piece in pieces) ...piece.letters]
      ..sort((a, b) => a.box[0].compareTo(b.box[0]));
    return _amount.hasMatch(String.fromCharCodes([for (final letter in letters) letter.unicode]));
  }();

  static final _amount = RegExp(r'^\D*(\d{1,3}([, ]?\d{3})*\.\d\d|\d{1,3}([. ]?\d{3})*,\d\d)\D*$');

  /// The one with the most letters, which says how the line lies.
  late final TextPiece main = pieces.reduce((a, b) => b.letters.length > a.letters.length ? b : a);

  bool get isLevel => !main.isMirrored && main.angle.abs() < 0.01;

  /// The left and the right end of what there is to see, on the page.
  late final (double, double)? ends = () {
    final boxes = [for (final piece in pieces) ?piece.box];
    return boxes.isEmpty
        ? null
        : (boxes.map((box) => box[0]).reduce(min), boxes.map((box) => box[0] + box[2]).reduce(max));
  }();

  /// Null when it says far more than any line does, or shows nothing. See [wayOf] for [way].
  Map<String, Object?>? toAnswer([LineWay? way]) {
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
    final (:text, :isRightToLeft, :ids) = _written(this, isLeftward: way == LineWay.leftward);
    if (text.length > _mostInText) return null;
    final boxes = [for (final piece in pieces) ?piece.box];
    // Letters without a shape are in no place that a person could tap.
    if (boxes.isEmpty) return null;
    final left = boxes.map((box) => box[0]).reduce(min), top = boxes.map((box) => box[1]).reduce(min);
    return {
      'ids': [for (final piece in pieces) piece.id],
      'text': text,
      'isRightToLeft': isRightToLeft,
      // Any other line keeps the side on which it starts.
      if (way == LineWay.endsInColumn) 'isRightAligned': true,
      'box': [
        left,
        top,
        boxes.map((box) => box[0] + box[2]).reduce(max) - left,
        boxes.map((box) => box[1] + box[3]).reduce(max) - top,
      ],
      'baseline': main.y,
      'isLevel': isLevel,
      'size': main.size,
      'color': color,
      'isBold': look.isBold,
      'isItalic': look.isItalic,
      'family': look.family,
      if (_runsOf(ids, color, look) case final runs when runs.isNotEmpty) 'runs': runs,
    };
  }

  /// A line with more words in another look than this is no ordinary one, and gets one look for all of them.
  static const _mostRuns = 200;

  /// The parts of the text that do not look like most of it: where each starts and ends, its colour, and whether it is bold
  /// and slanted. [ids] has the text that draws each letter, and null for room.
  List<List<Object>> _runsOf(List<int?> ids, int color, FontLook look) {
    final usual = (color, look.isBold, look.isItalic);
    final looks = {
      for (final piece in pieces) piece.id: (piece.color, piece.look.isBold, piece.look.isItalic),
    };
    if (looks.values.every((other) => other == usual)) return const [];
    final all = [for (final id in ids) id == null ? null : looks[id]];
    final runs = <List<Object>>[];
    (int, bool, bool)? before;
    for (var i = 0; i < all.length;) {
      var end = i + 1;
      while (end < all.length && all[end] == all[i]) {
        end++;
      }
      // Room belongs to the words around it when both look the same.
      final next = end < all.length ? all[end] : null;
      final here = all[i] ?? (before == next ? before : null) ?? usual;
      if (here != usual) {
        if (runs.isNotEmpty && runs.last[1] == i && here == before) {
          runs.last[1] = end;
        } else {
          runs.add([i, end, here.$1, here.$2, here.$3]);
        }
      }
      before = here;
      i = end;
    }
    return runs.length > _mostRuns ? const [] : runs;
  }
}

/// What the lines around a line tell about it.
enum LineWay {
  /// It goes from right to left, although most of its letters do not.
  leftward,

  /// It is a number in a column in which all end at the same place.
  endsInColumn,
}

/// What the lines around each of [lines] tell about it, for those about which they tell something.
Map<TextLine, LineWay> waysOf(List<TextLine> lines) {
  final level = [
    for (final line in lines)
      if (line.isLevel && line.ends != null) line,
  ]..sort((a, b) => a.main.baseline.compareTo(b.main.baseline));
  final numbers = [
    for (final line in level)
      if (line.isNumber) line,
  ];
  final words = [
    for (final line in level)
      if (line.hasWords) line,
  ];
  return {
    for (final (i, line) in numbers.indexed)
      if (_endsInColumn(numbers, i)) line: LineWay.endsInColumn,
    for (final (i, line) in words.indexed)
      if (line.isMostlyLeftward == false && _isAmongLeftward(words, i)) line: LineWay.leftward,
  };
}

/// The lines near the one at [index] in [lines], which are in the order of their heights, but not those at its own height.
Iterable<TextLine> _near(List<TextLine> lines, int index) sync* {
  final TextPiece(:baseline, :size) = lines[index].main;
  for (final step in const [-1, 1]) {
    // A small file could put thousands in one place.
    for (var i = index + step; i >= 0 && i < lines.length && (i - index).abs() <= 100; i += step) {
      final away = (lines[i].main.baseline - baseline).abs();
      if (away > size * 12) break;
      if (away > size * 0.5) yield lines[i];
    }
  }
}

/// Whether the number at [index] ends where others do that start elsewhere. Where more of them only start in the same
/// place, they are in a column from the left. When all are as wide as each other, only amounts of money are taken to end there.
bool _endsInColumn(List<TextLine> numbers, int index) {
  final line = numbers[index], size = line.main.size;
  final (left, right) = line.ends!;
  var ends = 0, starts = 0, both = 0;
  for (final other in _near(numbers, index)) {
    if ((other.main.size - size).abs() > size * 0.2) continue;
    final (otherLeft, otherRight) = other.ends!;
    // The last figures do not all reach as far.
    final hasStart = (otherLeft - left).abs() < size * 0.12;
    final hasEnd = (otherRight - right).abs() < size * 0.12;
    if (hasEnd && !hasStart) ends++;
    if (hasStart && !hasEnd) starts++;
    if (hasStart && hasEnd && other.isAmount) both++;
  }
  return ends > starts || ends == starts && both > 0 && line.isAmount;
}

/// Whether the line at [index], which has words of both kinds, begins at the right as the lines near it do. One of those must
/// have mostly words from right to left. Where as many begin at the left, no English line may be among them.
bool _isAmongLeftward(List<TextLine> words, int index) {
  final line = words[index], size = line.main.size;
  final (left, right) = line.ends!;
  var atRight = 0, atLeft = 0;
  var hasLeftward = false, hasEnglish = false;
  for (final other in _near(words, index)) {
    final (otherLeft, otherRight) = other.ends!;
    if ((otherRight - right).abs() < size * 0.2) {
      atRight++;
      hasLeftward = hasLeftward || (other.isMostlyLeftward ?? false);
    }
    if ((otherLeft - left).abs() < size * 0.2) {
      atLeft++;
      hasEnglish = hasEnglish || other.isMostlyLeftward == null;
    }
  }
  return hasLeftward && (atRight > atLeft || atRight == atLeft && !hasEnglish);
}

/// More than any page has. A small file could otherwise keep the app busy for hours.
/// The text of a line has spaces as well.
const mostLines = 5000, _mostInLine = 5000, _mostInText = 2 * _mostInLine;

/// Something drawn at a right angle to the text beside it, such as the line between two cells of a table. An edge of a
/// coloured area is no [isLine].
typedef Rule = ({double x1, double y1, double x2, double y2, bool isLine});

/// Puts together what a person sees as one line. Columns and the cells of a table stay apart, and so do signs that the
/// file does not explain, because a line that is typed in again would lose them. Null when there are too many lines, or
/// too many letters in one.
///
/// When it is not clear, the texts stay apart: that is a small nuisance, but words lost in the next column are not.
List<TextLine>? joinLines(List<TextPiece> all, {List<Rule> rules = const []}) {
  final pieces = _withWholeLetters(all);
  final groups = <List<TextPiece>>[];
  final whole = [
    for (final piece in pieces)
      if (!piece.isBlank && !piece.isExtra) piece,
  ];
  final order = {for (final (i, piece) in (whole..sort((a, b) => a.id - b.id)).indexed) piece: i};
  int quarter(TextPiece piece) => (piece.angle * 50).round();
  whole.sort((a, b) {
    final byAngle = quarter(a) - quarter(b);
    if (byAngle != 0) return byAngle;
    final byPlace = a.baseline.compareTo(b.baseline);
    return byPlace != 0 ? byPlace : a.id - b.id;
  });
  final rows = <_Row>[], drawnRules = _Rules(rules);
  for (var i = 0; i < whole.length;) {
    // Those on the same height, whatever their order.
    var end = i + 1;
    while (end < whole.length &&
        quarter(whole[end]) == quarter(whole[i]) &&
        whole[end].isMirrored == whole[i].isMirrored &&
        whole[end].baseline - whole[i].baseline <
            (whole[i].isThaana && whole[end].isThaana ? 0.3 : 0.15) * min(whole[i].size, whole[end].size)) {
      end++;
    }
    rows.add(_Row(whole.sublist(i, end)..sort((a, b) => a.inkStart.compareTo(b.inkStart)), order));
    i = end;
  }
  for (final i in Iterable<int>.generate(rows.length)) {
    groups.addAll(_joinRow(rows, i, drawnRules));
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

/// Some fonts draw a Dhivehi letter and its vowel sign as two texts, and PDFium gives both to only one of them. That one
/// gets the room of the other here, which would look like room between two words.
List<TextPiece> _withWholeLetters(List<TextPiece> pieces) {
  final boxes = <int, List<double>>{};
  for (final (i, piece) in pieces.indexed) {
    if (piece.letters.isNotEmpty || piece.box == null) continue;
    int? whole;
    var most = 0.0;
    for (final near in [i - 1, i + 1]) {
      if (near < 0 || near >= pieces.length || !pieces[near].isSign) continue;
      final (from, to) = rangeOf(pieces[near].box, piece.along)!;
      final shared = min(to, piece.end) - max(from, piece.start);
      if (shared > most) {
        most = shared;
        whole = near;
      }
    }
    if (whole != null) boxes[whole] = _around(boxes[whole] ?? pieces[whole].box!, piece.box!);
  }
  return boxes.isEmpty
      ? pieces
      : [for (final (i, piece) in pieces.indexed) boxes.containsKey(i) ? piece.filling(boxes[i]!) : piece];
}

List<double> _around(List<double> a, List<double> b) {
  final left = min(a[0], b[0]), top = min(a[1], b[1]);
  return [left, top, max(a[0] + a[2], b[0] + b[2]) - left, max(a[1] + a[3], b[1] + b[3]) - top];
}

/// Room between texts, in parts of the size of the letters. Words usually have 0.2 to 0.4 between them, and never more
/// than [_noSpace] when it is only a space. [_noticed] can be a justified line, but also two cells, and more than [_wide]
/// is hardly ever the room between two words.
const _narrow = 0.12, _noticed = 0.35, _noSpace = 0.45, _wide = 0.6, _mostRoom = 1.3;

/// The room between two texts: where the word before it starts and ends, and where the next text starts and ends.
typedef _Space = ({double word, bool isNumber, double end, double start, double next, double room});

/// All texts at one height, in the order of their places.
class _Row {
  _Row(this.pieces, Map<TextPiece, int> order) {
    final all = [for (final piece in pieces) ...piece.gaps];
    var end = pieces.first.inkEnd;
    for (final (i, piece) in pieces.indexed.skip(1)) {
      all.add((piece.inkStart - end) / max(pieces[i - 1].size, piece.size));
      end = max(end, piece.inkEnd);
    }
    all.sort();
    // Letters can be set apart, as in headings. Then words are too. Numbers are more likely in cells, and dots lead to one.
    final usual = all.length < 5 ? 0.0 : all[all.length ~/ 2];
    final letters = pieces
        .expand((piece) => piece.letters)
        .where((letter) => _goesRight(letter.unicode) || _goesLeft(letter.unicode));
    spacing = usual > 0.18 && usual < 0.8 && letters.length * 2 > all.length ? (usual - 0.1) * 2 : 0;
    isRightToLeft = letters.where((letter) => _goesLeft(letter.unicode)).length * 2 > letters.length;

    const far = double.infinity;
    final words = [
      [pieces.first],
    ];
    final ends = [pieces.first.inkEnd], rooms = [far];
    _rooms.addAll(roomsIn(pieces.first));
    for (final (i, piece) in pieces.indexed.skip(1)) {
      final room = roomBetween(pieces[i - 1], piece, ends.last);
      if (room < _narrow) {
        words.last.add(piece);
      } else {
        words.add([piece]);
        ends.add(ends.last);
        rooms.add(room);
      }
      _rooms
        ..add(room)
        ..addAll(roomsIn(piece));
      ends.last = max(ends.last, piece.inkEnd);
    }
    for (var i = 0; i <= words.length; i++) {
      final before = i > 0 ? words[i - 1] : null, next = i < words.length ? words[i] : null;
      final space = (
        word: before?.first.origin ?? -far,
        isNumber: before != null && _isNumber(before),
        end: before == null ? -far : ends[i - 1],
        start: next?.first.origin ?? far,
        next: next == null ? far : ends[i],
        room: next == null ? far : rooms[i],
      );
      if (next != null) _byStart.add(_before[next.first] = space);
      if (before != null) _byEnd.add(space);
    }
    _byStart.sort((a, b) => a.start.compareTo(b.start));
    _byEnd.sort((a, b) => a.end.compareTo(b.end));
    _rooms.sort();

    final drawn = [...pieces]..sort((a, b) => order[a]! - order[b]!);
    for (final (i, piece) in drawn.indexed) {
      _drawn[piece] = order[piece]! - i;
    }
  }

  final List<TextPiece> pieces;
  TextPiece get first => pieces.first;

  /// How much more room letters have than usual, on both sides of a space.
  late final double spacing;
  late final bool isRightToLeft;

  /// The places where a column could start or end, in the order of those.
  final _byStart = <_Space>[], _byEnd = <_Space>[];
  final _before = <TextPiece, _Space>{};

  /// What is before [piece], when that could be room between two words.
  _Space? spaceBefore(TextPiece piece) => _before[piece];

  /// Whether something starts in the same place as after [space], but for how numbers are rounded. In a narrow space that
  /// says little, unless there is more room here or both are after a number.
  bool hasStart(_Space space, double size) => _byStart
      .skip(_countBefore(_byStart, (other) => other.start < space.start - size * 0.02))
      .takeWhile((other) => other.start <= space.start + size * 0.02)
      .take(5)
      .any((other) {
        if (space.room >= _noSpace) return other.room >= _noticed;
        return (other.room >= _noticed || space.isNumber && other.isNumber) &&
            _isOtherWord(space, other, size) &&
            // Those from right to left start with the next one.
            !(isRightToLeft && (space.next - other.next).abs() <= size * 0.2);
      });

  /// Whether another number ends in the same place as the one before [space], as they do in a column.
  bool hasEnd(_Space space, double size) =>
      space.isNumber &&
      _byEnd
          .skip(_countBefore(_byEnd, (other) => other.end < space.end - size * 0.04))
          .takeWhile((other) => other.end <= space.end + size * 0.04)
          .take(5)
          .any((other) {
            if (space.room >= _noticed && other.room < _noticed) return false;
            return other.isNumber && _isOtherWord(space, other, size);
          });

  /// Lines can start with the same word, such as the steps of a list. That makes no columns.
  static bool _isOtherWord(_Space a, _Space b, double size) =>
      (a.word - b.word).abs() > size * 0.2 || (a.end - b.end).abs() > size * 0.2;

  static bool _isNumber(List<TextPiece> word) {
    bool has(bool Function(int unicode) test) =>
        word.any((piece) => piece.letters.any((letter) => test(letter.unicode)));
    return has(_isDigit) && !has(_goesRight) && !has(_goesLeft);
  }

  /// Whether a text stands between [from] and [to].
  bool hasBetween(double from, double to) => pieces
      .skip(_countBefore(pieces, (piece) => piece.inkStart < from))
      .takeWhile((piece) => piece.inkStart < to)
      .take(5)
      .any((piece) => piece.inkEnd <= to);

  final _rooms = <double>[];

  /// Whether several others are like [room], as in a justified line.
  bool isUsual(double room) =>
      _countBefore(_rooms, (other) => other <= room * 1.15) -
          _countBefore(_rooms, (other) => other < room * 0.85) >
      3;

  /// How many texts at other heights are drawn before each.
  final _drawn = <TextPiece, int>{};

  /// How many texts at other heights are drawn between two. A small number above the line is one too.
  int countDrawnBetween(TextPiece a, TextPiece b) => (_drawn[a]! - _drawn[b]!).abs();

  /// The room between [a], or what reaches further to [end], and [b], less what their letters need anyway.
  double roomBetween(TextPiece a, TextPiece b, double end) =>
      (b.inkStart - end) / max(a.size, b.size) -
      spacing -
      (_isFixed(a) && _isFixed(b) ? _fixedRoom : 0) -
      (_isHalfEmpty(a, b) ? 0.5 : 0);

  Iterable<double> roomsIn(TextPiece piece) =>
      piece.gaps.map((gap) => gap - spacing - (_isFixed(piece) ? _fixedRoom : 0));

  /// Where all letters are as wide as an m, a space is too.
  static const _fixedRoom = 0.35;
  static bool _isFixed(TextPiece piece) => piece.look.family == 'fixed';

  /// Chinese and Japanese signs such as the full stop fill only half of their place.
  static bool _isHalfEmpty(TextPiece a, TextPiece b) =>
      a.letters.isNotEmpty && '、。，．；：！？）」』】》'.contains(String.fromCharCode(a.letters.last.unicode)) ||
      b.letters.isNotEmpty && '（「『【《'.contains(String.fromCharCode(b.letters.first.unicode));
}

/// The lines in the row at [index].
List<List<TextPiece>> _joinRow(List<_Row> rows, int index, _Rules rules) {
  final row = rows[index];
  final found = <_Open>[], open = <_Open>[];
  for (final piece in row.pieces) {
    open.removeWhere((group) => group.isPassedBy(piece));
    final group = open.where((group) => group.takes(piece)).firstOrNull;
    if (group != null && !_isOtherColumn(rows, index, group, piece, rules)) {
      group.add(piece);
    } else {
      open.remove(group);
      found.add(_Open(row, piece));
      open.add(found.last);
    }
  }
  return [for (final group in found) ..._splitAtWideRoom(row, group.pieces)];
}

/// Whether the page shows that [piece] is in another column than the texts before it: by a line between them, by the
/// order in which it is drawn, or by lines above and below, where something starts in the same place.
bool _isOtherColumn(List<_Row> rows, int index, _Open group, TextPiece piece, _Rules rules) {
  final row = rows[index], last = group.pieces.last, size = max(last.size, piece.size);
  final room = row.roomBetween(last, piece, group.end);
  // One word can have a colour behind it. Next to that there is only the room of a space.
  if (rules.isBetween(piece, group.end, hasRoom: room >= _noSpace)) return true;
  if (_isAroundOther(rows, index, group.end, piece)) return true;
  if (room >= _noticed) {
    if (row.countDrawnBetween(last, piece) > (room >= _wide ? 0 : 5)) return true;
    if (room < _wide && row.isUsual(room)) return false;
  }
  final space = row.spaceBefore(piece);
  if (space == null) return false;
  var starts = 0, ends = 0, alike = 0;
  for (final step in const [-1, 1]) {
    for (var i = index + step; i >= 0 && i < rows.length && (i - index).abs() <= 3; i += step) {
      final other = rows[i];
      if ((other.first.angle - piece.angle).abs() > 0.02) break;
      if ((other.first.baseline - piece.baseline).abs() > size * 12) break;
      final hasStart = other.hasStart(space, size), hasEnd = other.hasEnd(space, size);
      if (hasStart) starts++;
      if (hasEnd) ends++;
      if (hasStart || hasEnd) alike++;
      // One can be there by chance, and in a narrow space even two.
      if (room >= _noticed ? starts == 2 || ends == 2 : alike == 3) return true;
    }
  }
  return false;
}

/// Whether a raised or lowered text stands between [end] and [next], such as the 2 in H2O. It would end up in the middle
/// of other words when the line is typed in again.
bool _isAroundOther(List<_Row> rows, int index, double end, TextPiece next) {
  final reach = next.size * 0.1;
  for (final step in const [-1, 1]) {
    // There are only few rows so close to each other.
    for (var i = index + step; i >= 0 && i < rows.length && (i - index).abs() <= 20; i += step) {
      final other = rows[i];
      if ((other.first.angle - next.angle).abs() > 0.02) break;
      if ((other.first.baseline - next.baseline).abs() > next.size * 0.6) break;
      if (other.hasBetween(end - reach, next.inkStart + reach)) return true;
    }
  }
  return false;
}

/// A justified line can have wide room between all of its words. Where only some of it is wide, something else starts.
List<List<TextPiece>> _splitAtWideRoom(_Row row, List<TextPiece> pieces) {
  final rooms = <double>[];
  var end = pieces.first.inkEnd;
  for (final (i, piece) in pieces.indexed.skip(1)) {
    rooms.add(row.roomBetween(pieces[i - 1], piece, end));
    end = max(end, piece.inkEnd);
  }
  if (rooms.every((room) => room < _wide)) return [pieces];
  List<double> betweenWords(Iterable<double> rooms) => rooms.where((room) => room > 0.25).toList()..sort();
  final here = betweenWords(rooms), inTexts = betweenWords(pieces.expand(row.roomsIn));
  int countFrom(List<double> rooms, double room) =>
      rooms.length - _countBefore(rooms, (other) => other < room);
  final found = [
    [pieces.first],
  ];
  for (final (i, room) in rooms.indexed) {
    // The one itself does not count. Room as wide in the middle of a text is surely between words.
    final count = here.length + inTexts.length - 1;
    final sure = countFrom(inTexts, room * 0.7), alike = countFrom(here, room * 0.7) + sure - 1;
    final areSame = count >= 2 && here.first > room * 0.9 && here.last < room * 1.1 && inTexts.isEmpty;
    final isUsual = areSame || (alike >= 3 || sure > 0) && alike * 3 >= count * 2;
    room < _wide || isUsual ? found.last.add(pieces[i + 1]) : found.add([pieces[i + 1]]);
  }
  return found;
}

/// A line that can go on with the next text at its height.
class _Open {
  _Open(this.row, TextPiece piece) : pieces = [piece], end = piece.inkEnd;

  final _Row row;
  final List<TextPiece> pieces;
  double end;

  static const _mostLarger = 1.7;

  /// The next text starts further along than all in [pieces].
  bool takes(TextPiece next) {
    final size = max(pieces.last.size, next.size), smaller = min(pieces.last.size, next.size);
    return next.isUnread == pieces.last.isUnread &&
        size < smaller * _mostLarger &&
        row.roomBetween(pieces.last, next, end) < _mostRoom;
  }

  /// Whether it takes neither [next] nor what comes after that, whatever its size. A sign that is not known ends the line
  /// too, so that it stays between the two parts.
  bool isPassedBy(TextPiece next) =>
      next.inkStart - end >= pieces.last.size * _mostLarger * (_mostRoom + row.spacing + 1) ||
      next.isUnread != pieces.last.isUnread && next.inkStart > end - next.size * 0.2;

  void add(TextPiece next) {
    pieces.add(next);
    end = max(end, next.inkEnd);
  }
}

/// The [Rule]s of a page, in the order of their places along the text.
class _Rules {
  _Rules(this._all);

  final List<Rule> _all;
  final _byAngle = <int, List<({double at, double top, double bottom, bool isLine})>>{};
  int _seen = 0;

  /// Whether one stands between [end] and the start of [next]. When there is only the edge of a coloured area, there has
  /// to be room as well, because words in a line can have a colour behind them.
  bool isBetween(TextPiece next, double end, {required bool hasRoom}) {
    if (_all.isEmpty || next.inkStart <= end) return false;
    // Far more than on any page.
    if (_seen > 10000000) return true;
    final rules = _byAngle[(next.angle * 50).round()] ??= [
      for (final Rule(:x1, :y1, :x2, :y2, :isLine) in _all)
        if ((next.along(x1, y1) - next.along(x2, y2)).abs() < 1)
          (
            at: next.along(x1, y1),
            top: min(next.across(x1, y1), next.across(x2, y2)),
            bottom: max(next.across(x1, y1), next.across(x2, y2)),
            isLine: isLine,
          ),
    ]..sort((a, b) => a.at.compareTo(b.at));
    var edges = 0;
    for (var i = _countBefore(rules, (rule) => rule.at < end - 0.5); i < rules.length; i++) {
      final (:at, :top, :bottom, :isLine) = rules[i];
      _seen++;
      if (at > next.inkStart + 0.5) return false;
      if (top > next.baseline - next.size * 0.5 || bottom < next.baseline - next.size * 0.15) continue;
      if (isLine || hasRoom || ++edges == 2) return true;
    }
    return false;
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
    unicode >= 0x590 && unicode <= 0x8ff && !_isDigit(unicode) && unicode != 0x60c && unicode != 0x66a ||
    unicode >= 0xfb1d && unicode <= 0xfdff ||
    unicode >= 0xfe70 && unicode <= 0xfeff;

/// Also the "²" of "m²" and the signs in Arabic numbers, which count as digits in the rules of Unicode.
bool _isDigit(int unicode) =>
    unicode >= 0x30 && unicode <= 0x39 ||
    unicode == 0xb2 ||
    unicode == 0xb3 ||
    unicode == 0xb9 ||
    unicode >= 0x660 && unicode <= 0x669 ||
    unicode == 0x66b ||
    unicode == 0x66c ||
    unicode >= 0x6f0 && unicode <= 0x6f9;

bool _goesRight(int unicode) =>
    unicode >= 0x41 && unicode <= 0x5a ||
    unicode >= 0x61 && unicode <= 0x7a ||
    unicode >= 0xc0 && unicode < 0x590 && unicode != 0xd7 && unicode != 0xf7 && !isMark(unicode) ||
    unicode >= 0x900 && unicode <= 0x1fff ||
    unicode >= 0x3040 && unicode < 0xe000 ||
    unicode >= 0x10000;

bool _isLetter(int unicode) => _goesLeft(unicode) || _goesRight(unicode);

bool _isArabic(int unicode) => unicode >= 0x620 && unicode <= 0x6d5 && !isMark(unicode) && !_isDigit(unicode);

/// Whether a letter is of one of the scripts that show the numbers after them as Arabic does. Hebrew does not.
bool _isOfArabicKind(int unicode) =>
    unicode >= 0x600 && unicode <= 0x8ff ||
    unicode >= 0xfb50 && unicode <= 0xfdff ||
    unicode >= 0xfe70 && unicode <= 0xfefc;

bool _isAlef(int unicode) => unicode == 0x627 || unicode == 0x622 || unicode == 0x623 || unicode == 0x625;

/// Whether an Arabic letter never touches the one after it, as alef, dal, reh and waw.
bool _isLastInShape(int unicode) =>
    unicode >= 0x621 && unicode <= 0x625 ||
    unicode >= 0x62f && unicode <= 0x632 ||
    const {0x627, 0x629, 0x648, 0x649, 0x688, 0x691, 0x698}.contains(unicode);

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

  /// One shape can stand for several letters. PDFium then gives each of them a part of its box, or all of them the whole.
  void join(Letter other, TextPiece piece) {
    final (otherStart, otherEnd) = _rangeOfLetter(other, piece);
    (_parts ??= [
      (unit: units.first, start: start, width: end - start),
    ]).add((unit: _cleaned(other.unicode), start: otherStart, width: otherEnd - otherStart));
    // [orderShapes] has seen to letters that have the whole box. With a vowel sign they can have it from [filling].
    final isSeenTo = otherStart == start && otherEnd == end && !units.any(isMark);
    start = min(start, otherStart);
    end = max(end, otherEnd);
    lastIndex = other.index;
    units.add(_cleaned(other.unicode));
    final isTurned =
        isMark(letter.unicode) && !isMark(other.unicode) ||
        _isAlef(letter.unicode) && other.unicode == 0x644 && !isSeenTo;
    if (!isTurned) return;
    letter = other;
    units.setAll(0, units.reversed.toList());
  }

  /// The parts of the box of an Arabic shape tell in which order it is read.
  void order() {
    final parts = _parts;
    if (parts == null || !parts.any((part) => _isArabic(part.unit))) return;
    if (parts.any((part) => (part.width - parts.first.width).abs() > 0.01)) return;
    if (parts.every((part) => part.start == parts.first.start)) return;
    parts.sort((a, b) => b.start.compareTo(a.start));
    final isFromLeft = isMark(parts.first.unit) && !isMark(parts.last.unit);
    units.setAll(0, [for (final part in isFromLeft ? parts.reversed : parts) part.unit]);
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

  /// The letter before it in the same text, when PDFium finds room for a space between the two.
  _Place? wordBefore;

  /// Whether a word starts here, in the order in which the line is read.
  bool isAfterGap = false;
  final List<int> units;
  List<({int unit, double start, double width})>? _parts;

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
/// file does not say what all of the letters are.
(String, bool) textOf(TextLine line) {
  final (:text, :isRightToLeft, ids: _) = _written(line, isLeftward: false);
  return (text, isRightToLeft);
}

/// See [textOf]. `ids` has the text that draws each letter, and null for room. [isLeftward] is for a line that goes from right
/// to left although its own words do not say so.
({String text, bool isRightToLeft, List<int?> ids}) _written(TextLine line, {required bool isLeftward}) {
  final (:places, :isRightToLeft, :isKnown) = _read(line, isLeftward: isLeftward);
  if (!isKnown) return (text: '', isRightToLeft: isRightToLeft, ids: const []);
  // One shape can stand for a space and a letter.
  bool isRoom(_Place place) => place.units.every((unit) => unit == 0x20);
  final spaces = _spacesIn(places.where((place) => !isRoom(place)).toList(), line);
  final text = StringBuffer(), ids = <int?>[];
  var hasSpace = false, count = 0;
  for (final place in places) {
    hasSpace = hasSpace || place.isAfterGap || isRoom(place);
    if (isRoom(place)) continue;
    if (count > 0) text.write(' ' * (spaces[count] ?? (hasSpace ? 1 : 0)));
    ids.addAll(List.filled(text.length - ids.length, null));
    text.write(String.fromCharCodes(place.units));
    ids.addAll(List.filled(text.length - ids.length, place.ids.first));
    hasSpace = false;
    count++;
  }
  // There are other kinds of room than a space.
  final whole = '$text', start = whole.length - whole.trimLeft().length, trimmed = whole.trim();
  return (
    text: trimmed,
    isRightToLeft: isRightToLeft,
    ids: trimmed.isEmpty ? const [] : ids.sublist(start, start + trimmed.length),
  );
}

/// How many spaces fill the wide room before some of [letters], by their number in the order in which they are read. One
/// text can hold a whole row of a table, and its cells would move together when it is typed in again.
Map<int, int> _spacesIn(List<_Place> letters, TextLine line) {
  if (letters.isEmpty) return const {};
  final size = line.pieces.map((piece) => piece.size).reduce(max);
  final asSeen = [...letters.indexed]..sort((a, b) => a.$2.start.compareTo(b.$2.start));
  final rooms = <double>[0];
  var end = asSeen.first.$2.end;
  for (final (_, letter) in asSeen.skip(1)) {
    rooms.add((letter.start - end) / size);
    end = max(end, letter.end);
  }
  if (!rooms.any((room) => room > _mostRoom)) return const {};

  // Words from left to right can be in a line from right to left. So this looks which two letters are on both sides.
  final places = List.filled(letters.length, 0);
  for (final (place, (number, _)) in asSeen.indexed) {
    places[number] = place;
  }
  final changes = List.filled(letters.length + 1, 0), sums = List.filled(letters.length + 1, 0);
  for (var i = 1; i < letters.length; i++) {
    final from = min(places[i - 1], places[i]) + 1, to = max(places[i - 1], places[i]) + 1;
    changes[from]++;
    changes[to]--;
    sums[from] += i;
    sums[to] -= i;
  }
  final width = line.pieces.first.look.family == 'fixed' ? 0.6 : 0.25;
  final found = <int, int>{};
  var count = 0, sum = 0, spaces = 0;
  for (final (place, room) in rooms.indexed) {
    count += changes[place];
    sum += sums[place];
    // A file can put the next letter as far away as it likes.
    if (room > _mostRoom && count == 1 && spaces <= _mostInText) {
      spaces += found[sum] = min(1000, room / width).round();
    }
  }
  return found;
}

/// The letters of [line] that are known, in the order in which they are read, with the ids of the texts that draw them.
Iterable<({String text, bool isAfterGap, List<double> box, List<int> ids})> lettersOf(TextLine line) =>
    _read(line).places.map((place) {
      return (
        text: String.fromCharCodes(place.units),
        isAfterGap: place.isAfterGap,
        box: place.letter.box,
        ids: place.ids,
      );
    });

/// Files keep letters in any order, so this goes by their places. The line is not known when one of them is not, because
/// that one would be lost when the line is typed in again.
({List<_Place> places, bool isRightToLeft, bool isKnown}) _read(TextLine line, {bool isLeftward = false}) {
  final pieces = [...line.pieces]..sort((a, b) => a.start.compareTo(b.start));
  final units = [
    for (final piece in pieces)
      for (final letter in piece.letters) letter.unicode,
  ];
  final right = units.where(_goesRight).length, left = units.where(_goesLeft).length;
  final places = <_Place>[];
  for (final piece in pieces) {
    Letter? before;
    _Place? wordBefore;
    for (final letter in piece.letters) {
      // PDFium puts a space between two letters of a text that are far apart, though others can stand between them.
      if (left > 0 && before != null && letter.unicode == 0x20 && letter.box[2] == 0) {
        wordBefore = places.last;
        continue;
      }
      // It can count letters of other texts between a letter and the vowel sign in the same shape.
      final isSameShape =
          before != null &&
          wordBefore == null &&
          before.x == letter.x &&
          before.y == letter.y &&
          (before.index == letter.index - 1 || isMark(before.unicode) || isMark(letter.unicode));
      isSameShape
          ? places.last.join(letter, piece)
          : places.add(_Place(letter, piece)..wordBefore = wordBefore);
      before = letter;
      wordBefore = null;
    }
  }
  for (final place in places) {
    place.order();
  }
  final size = line.pieces.map((piece) => piece.size).reduce(max);
  final turnedPair = _turnedPair(places, size);
  final isRightToLeft =
      left > right || left > 0 && (isLeftward || _startsWithNumber(places) || turnedPair.isNotEmpty);
  final known = [
    for (final place in places)
      if (place.units.every(_isKnown)) place,
  ];
  final isKnown = places.isNotEmpty && !line.pieces.any((piece) => piece.isUnread);
  final spaces = [
    for (final piece in line.pieces)
      if (piece.isBlank && piece.letters.isEmpty) piece.start,
  ]..sort();

  final List<_Place> ordered;
  if (left == 0) {
    ordered = known;
    for (final place in turnedPair) {
      place.units.first = turned(place.units.first);
    }
    for (var i = 1; i < known.length; i++) {
      known[i].isAfterGap = _hasGap(known[i - 1], known[i], size, isMixed: false);
    }
  } else {
    ordered = _inOrder(known, spaces, size, isRightToLeft: isRightToLeft);
  }
  return (places: ordered, isRightToLeft: isRightToLeft, isKnown: isKnown);
}

/// The brackets of a line such as "257-HR/2026)IUL(", or none. PDFium gives that for "(IUL)257-HR/2026" when the paragraph
/// goes from right to left. Letters touch both on the inside, and nothing one of them outside.
List<_Place> _turnedPair(List<_Place> places, double size) {
  final brackets = places.where((place) => _isBracket(place.units.first)).toList()..sort(_byMiddle);
  if (brackets.length != 2) return const [];
  final [first, second] = brackets;
  final sign = first.units.first;
  if (_brackets.indexOf(sign) > 5 || _isOpening(sign) || second.units.first != turned(sign)) return const [];
  final inOrder = [...places]..sort(_byMiddle);
  final a = inOrder.indexOf(first), b = inOrder.indexOf(second);
  // The letter beside a bracket, or null where there is room.
  int? beside(int i, int step) {
    final other = i + step;
    if (other < 0 || other == inOrder.length || inOrder[other].isSpace) return null;
    final (left, right) = step < 0 ? (inOrder[other], inOrder[i]) : (inOrder[i], inOrder[other]);
    return _hasGap(left, right, size, isMixed: true) ? null : inOrder[other].letter.unicode;
  }

  final isAround = [beside(a, 1), beside(b, -1)].every((letter) => letter != null && _goesRight(letter));
  final isBesideRoom = beside(a, -1) == null || beside(b, 1) == null;
  return isAround && isBesideRoom ? brackets : const [];
}

/// Whether a number is at the right end, beside a word from right to left. In a line from left to right it would be seen on
/// the other side of that word, so such a line starts with it. A word in brackets says nothing, because both kinds of
/// line look the same then: "Island (މާލެ) 2026".
bool _startsWithNumber(List<_Place> places) {
  final inOrder = [...places]..sort(_byMiddle);
  final last = inOrder.lastIndexWhere((place) => _isLetter(place.letter.unicode));
  if (last < 0 || !_goesLeft(inOrder[last].letter.unicode)) return false;
  final after = inOrder.skip(last + 1).map((place) => place.letter.unicode);
  final isInBrackets =
      after.where(_isBracket).length.isOdd &&
      inOrder.take(last).any((place) => _isBracket(place.letter.unicode));
  return after.any(_isDigit) && !isInBrackets;
}

/// Whether a word ends between two letters that are next to each other. PDFium knows how wide each letter should be, so its
/// word counts where the file has them next to each other too. [isMixed] is for lines with words from right to left.
bool _hasGap(_Place a, _Place b, double size, {required bool isMixed}) {
  if (a.isSpace || b.isSpace) return false;
  final gap = max(a.start, b.start) - min(a.end, b.end);
  final (first, second) = a.firstIndex < b.firstIndex ? (a, b) : (b, a);
  if (second.firstIndex != first.lastIndex + 1) return gap > size * 0.25;
  // It loses count at brackets beside words from right to left.
  final isBesideBracket = [a, b].any((place) => _isBracket(place.letter.unicode));
  if (isBesideBracket && isMixed) return gap > size * 0.2;
  return second.isAfterSpace && gap > size * (isMixed ? 0.1 : 0.05);
}

/// PDFium turns brackets and quotation marks that it reads with a word from right to left, which are all that come after
/// such a word. This changes them back in [units], the letters of a page. [placeOf] tells how far to the right one is.
void turnBack(List<int> units, double Function(int) placeOf) {
  for (var start = 0, end = 0; start < units.length; start = end + 1) {
    end = units.indexWhere((unit) => unit == 0x0a || unit == 0x0d, start);
    if (end < 0) end = units.length;
    if (!units.getRange(start, end).any(_goesLeft)) continue;
    bool? isLeft;
    for (var i = start; i < end; i++) {
      if (_goesLeft(units[i])) isLeft = true;
      if (_goesRight(units[i])) isLeft = false;
      final other = _otherIn(_otherPairs, turned(units[i]));
      if (other == units[i]) continue;
      // In front of all words it is read with the line.
      isLeft ??= placeOf(units.lastIndexWhere((unit) => unit != 0x20, end - 1)) < placeOf(i);
      if (isLeft) units[i] = other;
    }
  }
}

/// PDFium turns the letters of an Arabic shape around when the file names each of them, but not when it has one sign for
/// all, as Unicode has for some. This puts those in [letters], one of the texts on a page, in the order in which they are
/// read. A shape that could be either goes with the others on the page.
void orderShapes(Iterable<List<Letter>> texts) {
  final unsure = <(List<Letter>, int, int)>[];
  var most = 0;
  void turn((List<Letter>, int, int) shape) {
    final (letters, start, end) = shape;
    final units = [for (final letter in letters.getRange(start, end)) letter.unicode];
    for (var i = start; i < end; i++) {
      letters[i] = letters[i].named(units[end - 1 - i]);
    }
  }

  for (final letters in texts) {
    for (var start = 0, end = 0; start < letters.length; start = end) {
      final first = letters[start];
      end = start + 1;
      while (end < letters.length && _hasSameShape(first, letters[end])) {
        end++;
      }
      if (end == start + 1) continue;
      final units = [for (final letter in letters.getRange(start, end)) letter.unicode];
      if (!units.any(_isArabic)) continue;
      final isTurned = _isTurned(units);
      if (isTurned == null) unsure.add((letters, start, end));
      if (isTurned != null) most += isTurned ? 1 : -1;
      if (isTurned ?? false) turn((letters, start, end));
    }
  }
  if (most > 0) unsure.forEach(turn);
}

bool _hasSameShape(Letter a, Letter b) =>
    a.x == b.x && a.y == b.y && [for (var i = 0; i < 4; i++) a.box[i] == b.box[i]].every((isSame) => isSame);

/// Null when the letters of a shape make sense in both orders.
bool? _isTurned(List<int> units) {
  if (isMark(units.first) != isMark(units.last)) return isMark(units.first);
  final letters = [
    for (final unit in units)
      if (!isMark(unit)) unit,
  ];
  // The word Allah can be one shape, or all of it after the alef.
  if (letters.length > 2 && letters.first == 0x647) return true;
  if (letters.length > 2 && letters.last == 0x647) return false;
  final canStay = !letters.take(letters.length - 1).any(_isLastInShape);
  final canTurn = !letters.skip(1).any(_isLastInShape);
  return canStay == canTurn ? null : canTurn;
}

/// Each beside the one that looks the other way.
const _brackets = [0x28, 0x29, 0x5b, 0x5d, 0x7b, 0x7d, 0x3c, 0x3e, 0xab, 0xbb, 0x2039, 0x203a];

/// PDFium turns these too.
const _otherPairs = [0x2018, 0x2019, 0x201c, 0x201d, 0x2264, 0x2265];

bool _isBracket(int unicode) => _brackets.contains(unicode);
bool _isOpening(int unicode) => _isBracket(unicode) && _brackets.indexOf(unicode).isEven;
int turned(int unicode) => _otherIn(_brackets, unicode);
int _otherIn(List<int> pairs, int unicode) {
  final place = pairs.indexOf(unicode);
  return place < 0 ? unicode : pairs[place ^ 1];
}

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

/// The brackets that belong to each other, from left to right as they are seen. [opens] says which way one looks.
List<(int, int)> _pairsOf(List<_Place> letters, Iterable<int> brackets, bool Function(int) opens) {
  int kindOf(int i) => _brackets.indexOf(letters[i].units.first) ~/ 2;
  final open = <int>[], found = <(int, int)>[];
  for (final i in brackets) {
    if (opens(i)) {
      // Unicode gives up at the same number.
      if (open.length == 63) break;
      open.add(i);
      continue;
    }
    final at = open.lastIndexWhere((other) => kindOf(other) == kindOf(i));
    if (at < 0) continue;
    found.add((open[at], i));
    open.length = at;
  }
  return found;
}

/// Whether each of the [pairs] of brackets in an English line goes with the Dhivehi words beside it (true) or with the line
/// (false), as Unicode does it (UAX #9, N0). One with an English word in it goes with the line, and so does one that
/// has nothing from right to left in front of it, which would be at its right. [before] has the letter to the left.
Map<int, bool> _waysOfPairs(List<_Place> letters, List<(int, int)> pairs, List<int?> before) {
  final starts = {
    for (final (a, b) in pairs)
      if (letters
          .getRange(a, b)
          .any((place) => _isLetter(place.letter.unicode) || _isDigit(place.letter.unicode)))
        b: a,
  };
  final ways = <int, bool>{};
  // The last thing before the next English word at the right: true for a Dhivehi letter and false for a number.
  bool? isWord;
  var english = letters.length;
  final nextEnglish = List.filled(letters.length, 0);
  for (var i = letters.length - 1; i >= 0; i--) {
    nextEnglish[i] = english;
    if (_goesRight(letters[i].letter.unicode)) english = i;
  }
  for (var i = letters.length - 1; i >= 0; i--) {
    final unicode = letters[i].letter.unicode;
    final start = starts[i];
    if (start != null) {
      final isBesideWord = before[start] != null && _goesLeft(before[start]!);
      ways[i] = ways[start] = nextEnglish[start] > i && isWord != null && (isWord || isBesideWord);
    }
    if (_goesRight(unicode) || ways[i] == false) {
      isWord = null;
    } else if (_goesLeft(unicode) || _isDigit(unicode)) {
      isWord ??= _goesLeft(unicode);
    }
  }
  return ways;
}

/// Gives signs such as "$", "%" and "°" the way of the number that they touch, as the rules of Unicode for text in two
/// directions do (UAX #9, W5). [isPlain] says of which numbers.
void _joinToNumbers(
  List<_Place> letters,
  List<bool?> ways, {
  required List<bool> isPlain,
  required bool Function(_Place, _Place) isGap,
}) {
  for (final step in const [1, -1]) {
    var isJoined = false;
    for (var i = step > 0 ? 0 : letters.length - 1; i >= 0 && i < letters.length; i += step) {
      if (_isDigit(letters[i].letter.unicode)) {
        isJoined = isPlain[i];
        continue;
      }
      final last = i - step;
      isJoined =
          isJoined &&
          _isSignOfNumber(letters[i].units.first) &&
          !(step > 0 ? isGap(letters[last], letters[i]) : isGap(letters[i], letters[last]));
      if (isJoined) ways[i] = false;
    }
  }
}

/// Whether the sign at [i] keeps the numbers beside it in the order from left to right. "/" does, and "-" only where
/// [isPlain] says so: a date such as 2026-03-12 is seen as 12-03-2026 after a Dhivehi word (UAX #9, W4).
bool _isInNumber(
  List<_Place> letters,
  int i, {
  required List<bool> isPlain,
  required bool Function(_Place, _Place) isGap,
}) {
  if (i == 0 || i == letters.length - 1) return false;
  if (!_isDigit(letters[i - 1].letter.unicode) || !_isDigit(letters[i + 1].letter.unicode)) return false;
  if (isGap(letters[i - 1], letters[i]) || isGap(letters[i], letters[i + 1])) return false;
  final sign = letters[i].units.first;
  return const {0x2c, 0x2e, 0x2f, 0x3a, 0x60c, 0x2044}.contains(sign) ||
      const {0x2b, 0x2d, 0x2212}.contains(sign) && isPlain[i - 1] && isPlain[i + 1];
}

/// Signs that belong to the number beside them, such as those of currencies.
bool _isSignOfNumber(int unicode) =>
    unicode >= 0x23 && unicode <= 0x25 ||
    unicode >= 0xa2 && unicode <= 0xa5 ||
    unicode == 0xb0 ||
    unicode == 0xb1 ||
    unicode == 0x66a ||
    unicode >= 0x2030 && unicode <= 0x2034 ||
    unicode >= 0x20a0 && unicode <= 0x20cf;

List<_Place> _inOrder(List<_Place> places, List<double> spaces, double size, {required bool isRightToLeft}) {
  final letters = <_Place>[], signs = <_Place>[];
  for (final place in places) {
    (isMark(place.letter.unicode) ? signs : letters).add(place);
  }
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
  // A space can be a text of its own, of which PDFium says nothing. Where a line has spaces, what PDFium takes for room
  // between two words can be the place of a vowel sign.
  final hasSpaces = spaces.isNotEmpty || letters.any((place) => place.isSpace);
  bool isGap(_Place a, _Place b) {
    if (a.isSpace || b.isSpace) return false;
    if (a.wordBefore == b || b.wordBefore == a) return true;
    final next = _countBefore(spaces, (space) => space < a.middle);
    if (next < spaces.length && spaces[next] < b.middle) return true;
    return _hasGap(a, b, size, isMixed: true) && (!hasSpaces || b.start - a.end > size * 0.25);
  }

  // 0 for room beside a letter, 1 for a sign and 2 for a word.
  int beside(int i, int step) {
    final other = i + step;
    if (other < 0 || other == letters.length || letters[other].isSpace) return 0;
    if (step < 0 ? isGap(letters[other], letters[i]) : isGap(letters[i], letters[other])) return 0;
    return ways[other] == null ? 1 : 2;
  }

  final brackets = [
    for (final (i, place) in letters.indexed)
      if (_isBracket(place.units.first)) i,
  ];
  bool opens(int i) => _isOpening(letters[i].units.first);
  bool looksAway(int i) {
    final inside = opens(i) == isRightToLeft ? -1 : 1;
    return beside(i, inside) < beside(i, -inside);
  }

  // The way of the nearest letter at the left and at the right of each place, up to the ends of the line.
  final before = List<int?>.filled(letters.length, null), after = List<int?>.filled(letters.length, null);
  for (var i = 1; i < letters.length; i++) {
    before[i] = _isLetter(letters[i - 1].letter.unicode) ? letters[i - 1].letter.unicode : before[i - 1];
    final back = letters.length - 1 - i;
    after[back] = _isLetter(letters[back + 1].letter.unicode)
        ? letters[back + 1].letter.unicode
        : after[back + 1];
  }

  // Some files have the other bracket: those that say what each looks like, and those with a line from right to left that
  // has more letters from left to right. One alone says too little.
  // "<" is more often "less than" than a bracket.
  bool isAngle(int i) => const [0x3C, 0x3E].contains(letters[i].units.first);
  final telling = [
    for (final i in brackets)
      if (!isAngle(i) && [-1, 1].any((step) => beside(i, step) == 2 && ways[i + step]!)) i,
  ];
  if (isRightToLeft && telling.every(looksAway) && telling.any(opens) && !telling.every(opens)) {
    for (final i in brackets) {
      letters[i].units.first = turned(letters[i].units.first);
    }
  }
  final pairs = <(int, int)>[];
  if (!isRightToLeft) {
    // "<" is more often "less than" than a bracket.
    bool isOther(int i) => !const [0x3C, 0x3E].contains(letters[i].units.first) && looksAway(i);
    bool isNearWord(int i) => [before[i], after[i]].any((letter) => letter != null && _goesLeft(letter));
    final areOther = brackets.every(isOther);
    // Quotation marks are no pairs to Unicode, and neither are "<" and ">". They go with the letters around them.
    bool canPair(int i) => _brackets.indexOf(letters[i].units.first) < 6;
    // In English words only those that all look away can be the other ones.
    pairs.addAll(
      _pairsOf(letters, brackets.where(canPair), (i) => opens(i) != isOther(i)).where((pair) {
        final (a, b) = pair;
        return areOther || !isOther(a) && !isOther(b) || isNearWord(a) || isNearWord(b);
      }),
    );
    final paired = {
      for (final (a, b) in pairs) ...[a, b],
    };
    pairs.addAll(_pairsOf(letters, brackets.where((i) => canPair(i) && !paired.contains(i)), opens));
    final toTurn = [
      for (final (a, b) in pairs) ...[if (!opens(a)) a, if (opens(b)) b],
      for (final i in brackets)
        if (!canPair(i) && isOther(i) && (areOther || isNearWord(i))) i,
    ];
    for (final i in toTurn) {
      letters[i].units.first = turned(letters[i].units.first);
    }
  }
  // In a line from right to left one goes with an English word when it opens before it or closes after it.
  if (isRightToLeft) {
    final ends = <int, bool>{};
    for (final i in brackets) {
      // "<" and ">" beside a number go with the line, by the rules of Unicode.
      if (isAngle(i) &&
          [
            i - 1,
            i + 1,
          ].any((at) => at >= 0 && at < letters.length && _isDigit(letters[at].letter.unicode))) {
        continue;
      }
      final isBefore = beside(i, 1) == 2 && !ways[i + 1]!, isAfter = beside(i, -1) == 2 && !ways[i - 1]!;
      if (isBefore || isAfter) ends[i] = !(opens(i) ? isBefore : isAfter);
    }
    // Both of a pair go the same way, as in "(IUL)257-HR/2026" after a Dhivehi word. PDFium has them the other way around.
    final isPair = brackets.where((i) => _brackets.indexOf(letters[i].units.first) < 6);
    for (final (a, b) in _pairsOf(letters, isPair, (i) => !opens(i))) {
      if (ends[a] != null && ends[b] != null && ends[a] != ends[b]) ends[a] = ends[b] = true;
    }
    ends.forEach((i, isLeft) => ways[i] = isLeft);
  }
  // The whole line, or in an English one each stretch from a Dhivehi word to the last one before the next English word.
  final isLeftward = List.filled(letters.length, isRightToLeft);
  final isApartFromLine = isRightToLeft ? const <int, bool>{} : _waysOfPairs(letters, pairs, before);
  isApartFromLine.forEach((i, isLeft) => ways[i] = isLeft);
  // The numbers, with the signs that touch them, such as "$". After Arabic and Dhivehi words those do not go with them.
  final areOfNumber = [for (final place in letters) _isDigit(place.letter.unicode)];
  for (final step in const [1, -1]) {
    var isJoined = false;
    for (var i = step > 0 ? 0 : letters.length - 1; i >= 0 && i < letters.length; i += step) {
      if (_isDigit(letters[i].letter.unicode)) {
        isJoined = true;
        continue;
      }
      final last = i - step;
      isJoined =
          isJoined &&
          !(before[i] != null && _isOfArabicKind(before[i]!)) &&
          _isSignOfNumber(letters[i].units.first) &&
          !(step > 0 ? isGap(letters[last], letters[i]) : isGap(letters[i], letters[last]));
      if (isJoined) areOfNumber[i] = true;
    }
  }
  for (var i = 0, last = -1, isAfterPair = false; i < letters.length && !isRightToLeft; i++) {
    final unicode = letters[i].letter.unicode;
    if (_goesRight(unicode) || isApartFromLine[i] == false) {
      last = -1;
      // Numbers in or after such brackets still go with the Dhivehi word before them.
      isAfterPair = !_goesRight(unicode) && before[i] != null && _goesLeft(before[i]!);
    }
    if (ways[i] != true && !(isAfterPair && areOfNumber[i])) continue;
    if (last >= 0) isLeftward.fillRange(last, i, true);
    isLeftward[last = i] = true;
  }
  for (final i in brackets) {
    if (!isRightToLeft && isLeftward[i]) letters[i].units.first = turned(letters[i].units.first);
  }
  // Two numbers with room between them are read from right to left there as well, unless they are in English words.
  final areNumbers = List.filled(letters.length, false);
  for (var i = 0; i < ways.length; i++) {
    var end = i;
    while (end < ways.length && isLeftward[end] && ways[end] != true) {
      end++;
    }
    if (!letters.sublist(i, end).any((place) => _goesRight(place.letter.unicode))) {
      areNumbers.fillRange(i, end, true);
    }
    i = end;
  }
  // Numbers after Arabic or Dhivehi words keep fewer signs than others. What comes before is at the right here.
  final isPlain = List.filled(letters.length, true);
  bool? isAfterArabic;
  for (var i = letters.length - 1; i >= 0; i--) {
    final unicode = letters[i].letter.unicode;
    if (_isLetter(unicode)) isAfterArabic = _isOfArabicKind(unicode);
    if (!isLeftward[i]) isAfterArabic = null;
    final isAfter = isAfterArabic ?? (!isRightToLeft && before[i] != null && _isOfArabicKind(before[i]!));
    isPlain[i] = !(isAfter && areNumbers[i]) && !(unicode >= 0x660 && unicode <= 0x66c);
  }
  _joinToNumbers(letters, ways, isPlain: isPlain, isGap: isGap);
  // Signs such as a full stop go with the letters around them, or else with the line.
  for (var i = 0; i < ways.length; i++) {
    if (ways[i] != null) continue;
    var end = i;
    while (end < ways.length && ways[end] == null) {
      end++;
    }
    final wayBefore = i > 0 ? ways[i - 1] : isRightToLeft;
    final wayAfter = end < ways.length ? ways[end] : isRightToLeft;
    final isApart =
        areNumbers[i] && !(end == i + 1 && _isInNumber(letters, i, isPlain: isPlain, isGap: isGap));
    for (var sign = i; sign < end; sign++) {
      ways[sign] = wayBefore == wayAfter && !isApart ? wayBefore : isLeftward[sign];
    }
    i = end - 1;
  }
  final ordered = <_Place>[];
  for (var i = 0, end = 0; i < letters.length; i = end) {
    while (end < letters.length && isLeftward[end] == isLeftward[i]) {
      end++;
    }
    final runs = <List<_Place>>[];
    final gaps = <bool>[];
    for (var at = i; at < end; at++) {
      final isLeft = ways[at]!;
      final hasGap = at > 0 && isGap(letters[at - 1], letters[at]);
      if (at == i || isLeft != ways[at - 1] || hasGap && !isLeft && areNumbers[at]) {
        runs.add([letters[at]]);
        gaps.add(hasGap);
      } else {
        (isLeft ? letters[at - 1] : letters[at]).isAfterGap = hasGap;
        isLeft ? runs.last.insert(0, letters[at]) : runs.last.add(letters[at]);
      }
    }
    // The gap in front of a run, as seen, is read after it when they go from right to left.
    for (var run = 0; run < runs.length; run++) {
      runs[run].first.isAfterGap = gaps[isLeftward[i] ? (run + 1) % runs.length : run];
    }
    ordered.addAll((isLeftward[i] ? runs.reversed : runs).expand((run) => run));
  }
  return ordered;
}

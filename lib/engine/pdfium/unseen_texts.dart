import 'dart:math';

import 'page_lines.dart';

/// The texts on a page that people do not see, to find the copies of a line that goes. Without them, a search or copying
/// would still give its words.
///
/// Programs that recognise words put them there, unseen and near the words that people see: a text for each letter, word
/// or line, or for several lines that are side by side.
class UnseenTexts {
  /// [stay] are the lines that people go on seeing.
  UnseenTexts(this._pieces, {List<TextLine> stay = const []})
    : _stay = [for (final line in stay) _Spot(line)];

  final List<TextPiece> _pieces;
  final List<_Spot> _stay;
  late final _joined = joinLines(_pieces);
  late final _lines = _joined ?? const <TextLine>[];
  late final _words = _Words(_lines);
  late final _wordsOfLines = [
    for (final line in _lines) _Words([line]),
  ];
  late final _byId = {for (final piece in _pieces) piece.id: piece};
  late final int _count = _countLetters(_pieces);

  /// The lines that stay and have a text in their place.
  final _holders = <TextPiece, List<_Spot>>{};
  List<_Spot> _holdersOf(TextPiece piece) => _holders[piece] ??= _placesOf(piece, _stay);

  List<_Spot> _placesOf(TextPiece piece, List<_Spot> spots) {
    _spend(spots.length * (piece.letters.length + 5));
    return [
      for (final spot in spots)
        if (spot.holds(piece)) spot,
    ];
  }

  int _spent = 0;

  /// Counts what is compared. A small file could otherwise keep the app busy for hours.
  void _spend(int count) {
    _spent += count;
    if (_spent > 1000000000) throw const _TooMuch();
  }

  static int _countLetters(List<TextPiece> pieces) =>
      pieces.fold(0, (count, piece) => count + piece.letters.length);

  /// Whether there is a copy of [line], or too much text to find out in a short time.
  bool haveCopyOf(TextLine line) =>
      _pieces.isNotEmpty && line.pieces.isNotEmpty && (copiesOf(line)?.isNotEmpty ?? true);

  /// Whether one of them has its middle over [area] of the page.
  bool haveOneOver(List<double> area) => _pieces.any((piece) {
    if (piece.box case [final x, final y, final width, final height]) {
      final across = x + width / 2 - area[0], down = y + height / 2 - area[1];
      return across >= 0 && down >= 0 && across <= area[2] && down <= area[3];
    }
    return false;
  });

  /// The ids of the texts that are in the place of [line], whatever they say, and of those that say the same elsewhere.
  /// Null when there is far more text than on any page.
  Set<int>? copiesOf(TextLine line) {
    try {
      return _joined == null ? null : _copiesOf(line);
    } on _TooMuch {
      return null;
    }
  }

  Set<int> _copiesOf(TextLine line) {
    _spend(_count * _countLetters(line.pieces));
    final spot = _Spot(line);
    bool isOthers(TextPiece piece) => _holdersOf(piece).any((other) => other.isNearer(piece, spot));
    final here = [
      for (final piece in _pieces)
        if (_placesOf(piece, [spot]).isNotEmpty && !isOthers(piece)) piece,
    ];
    final found = {for (final piece in here) piece.id};
    // Reading a letter takes as long as comparing hundreds.
    _spend((here.length + _countLetters(here)) * 500);
    // PDFium gives no letters for a line that is over a copy of itself.
    for (final words in [spot.words, _Words(joinLines(here) ?? const [])]) {
      if (words.text.isEmpty) continue;
      for (final ids in _words.find(words.text, _spend)) {
        if (!_belongsToOther(ids, words.text)) found.addAll(ids);
      }
      // A part of the line, such as one of two rows into which another program has broken it.
      for (final (i, part) in _wordsOfLines.indexed) {
        if (part.text.length * 2 < words.text.length || words.find(part.text, _spend).isEmpty) continue;
        final ids = {for (final piece in _lines[i].pieces) piece.id};
        if (!_belongsToOther(ids, part.text)) found.addAll(ids);
      }
    }
    // Of a text that is there twice, a little apart, PDFium gives the letters only once.
    final gone = [...line.pieces, for (final id in found) _byId[id]!];
    for (final piece in _pieces) {
      if (piece.letters.isNotEmpty || found.contains(piece.id)) continue;
      _spend(gone.length);
      if (gone.any((other) => _areTogether(piece.box, other.box)) && !isOthers(piece)) found.add(piece.id);
    }
    return found;
  }

  /// Whether the texts [ids] are the copy of another line with the same [words], which people go on seeing.
  bool _belongsToOther(Set<int> ids, String words) {
    final [first, ...others] = [for (final id in ids) _holdersOf(_byId[id]!)];
    _spend(first.length * others.fold(1, (count, holders) => count + holders.length));
    return first.any((line) {
      if (!others.every((holders) => holders.contains(line))) return false;
      _spend(line.words.text.length * words.length);
      return line.words.text.contains(words);
    });
  }

  static bool _areTogether(List<double>? a, List<double>? b) {
    if (a == null || b == null) return false;
    final wide = min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0]);
    final high = min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1]);
    return high > 0 && wide > min(a[2], b[2]) / 2;
  }
}

class _TooMuch implements Exception {
  const _TooMuch();
}

/// The place of a line on the page.
class _Spot {
  _Spot(this.line) : main = line.pieces.reduce((a, b) => b.letters.length > a.letters.length ? b : a) {
    for (final piece in line.pieces) {
      final (from, to) = _rangeOf(piece);
      start = min(start, from);
      end = max(end, to);
    }
  }

  final TextLine line;
  final TextPiece main;
  double start = double.infinity, end = double.negativeInfinity;
  late final words = _Words([line]);
  late final int _count = line.pieces.fold(0, (count, piece) => count + _countIn(piece));

  (double, double) _rangeOf(TextPiece piece) =>
      rangeOf(piece.box, main.along) ?? (main.along(piece.x, piece.y), main.along(piece.x, piece.y));

  double _awayFrom(TextPiece piece) => (main.across(piece.x, piece.y) - main.baseline).abs();

  bool isNearer(TextPiece piece, _Spot other) => _awayFrom(piece) < other._awayFrom(piece);

  /// Whether [piece] is in this place, give or take a little, because recognised words are not quite where they are seen.
  bool holds(TextPiece piece) {
    final size = max(piece.size, main.size), smaller = min(piece.size, main.size);
    if (size > smaller * 2.5 || _awayFrom(piece) > smaller * 0.5) return false;
    if (cos(piece.angle - main.angle) < 0.98) return false;
    final (from, to) = _rangeOf(piece);
    final room = main.size * 0.3;
    final shared = min(to, end + room) - max(from, start - room);
    if (shared >= (to - from) * 0.5) return true;
    // A longer one, as for a row of a table. It can also have nothing to say here, but only beside this line.
    return shared >= (end - start) * 0.5 &&
        (piece.letters.isEmpty || _countIn(piece, isHere: true) * 2 >= _count);
  }

  /// How many letters and digits [piece] has, or only those in this place.
  int _countIn(TextPiece piece, {bool isHere = false}) => piece.letters.where((letter) {
    // Those that the file does not tell count too.
    if (letter.unicode != 0 && !_isWord(String.fromCharCode(letter.unicode))) return false;
    final place = main.along(letter.x, letter.y);
    return !isHere || place > start - main.size * 0.3 && place < end;
  }).length;
}

final _wordSign = RegExp(r'[\p{L}\p{N}\p{M}]', unicode: true);
final _known = <String, bool>{};
bool _isWord(String letter) => _known[letter] ??= _wordSign.hasMatch(letter);

/// What some lines say, one after the other and without the room between words, which programs write in many ways.
class _Words {
  _Words(Iterable<TextLine> lines) {
    final all = StringBuffer();
    var wasWord = false;
    for (final line in lines) {
      var isAfterRoom = true;
      for (final (text: letter, :isAfterGap, :ids, box: _) in lettersOf(line)) {
        isAfterRoom = isAfterRoom || isAfterGap;
        // Which of the two signs it is depends on the room beside it.
        final small = letter.trim().toLowerCase().replaceAll('\u201c', '\u201d');
        if (small.isEmpty) {
          isAfterRoom = true;
          continue;
        }
        final isWord = _isWord(small);
        for (var i = 0; i < small.length; i++) {
          _isEdge.add(i == 0 && (isAfterRoom || !isWord || !wasWord));
          _ids.add(ids);
        }
        all.write(small);
        wasWord = isWord;
        isAfterRoom = false;
      }
    }
    _isEdge.add(true);
    text = '$all';
  }

  late final String text;

  /// Whether a word can start or end in front of each letter, and the texts that draw it.
  final _isEdge = <bool>[];
  final _ids = <List<int>>[];

  /// The ids of the texts that say [words], for each time that they do. [spend] counts what is compared.
  Iterable<Set<int>> find(String words, void Function(int count) spend) sync* {
    if (words.isEmpty) return;
    spend(text.length * words.length);
    for (var at = text.indexOf(words); at >= 0; at = text.indexOf(words, at + 1)) {
      final end = at + words.length;
      if (!_isEdge[at] || !_isEdge[end]) continue;
      // Something as short as a number can also be in lines about other things.
      if (words.length < 4 && !(_isApart(at, spend) && _isApart(end, spend))) continue;
      final ids = [for (var i = at; i < end; i++) ..._ids[i]];
      // A set takes longer than comparing two letters.
      spend(ids.length * 20);
      yield ids.toSet();
    }
  }

  /// Whether another text starts in front of the letter [at].
  bool _isApart(int at, void Function(int count) spend) {
    if (at == 0 || at == text.length) return true;
    spend(_ids[at].length * _ids[at - 1].length);
    return !_ids[at].any(_ids[at - 1].contains);
  }
}

import 'dart:math';

import 'package:pdfrx/pdfrx.dart' show PdfPageRawText, PdfRect;

import 'text_language.dart';

/// A piece of a page that is spoken in one go.
class Sentence {
  const Sentence({required this.start, required this.end, required this.text, required this.language});

  /// Where it is in the text of the page.
  final int start;
  final int end;

  /// What the voice gets: no line breaks, hyphens at the end of a line or rows of dots.
  final String text;

  /// A language code such as `en` or `dv`.
  final String language;
}

/// Sentences are cut here. Voices refuse very long texts, and reading starts again at the start
/// of a sentence after a pause.
const longestSentence = 300;

/// The sentences of a page, in the order of its text. [deviceLanguages] decide in case of doubt.
List<Sentence> sentencesOf(PdfPageRawText page, {List<String> deviceLanguages = const []}) {
  final text = inReadingOrder(page);
  final languages = PageLanguages(text, deviceLanguages: deviceLanguages);
  return [
    for (final (:start, :end) in _split(text))
      if (_spoken(text.substring(start, end)) case final spoken when _letterOrDigit.hasMatch(spoken))
        Sentence(start: start, end: end, text: spoken, language: languages.of(spoken)),
  ];
}

/// The boxes around [sentence], one for each line of it.
List<PdfRect> linesOf(PdfPageRawText page, Sentence sentence) {
  final lines = <PdfRect>[];
  var isNewLine = true;
  for (var i = sentence.start; i < min(sentence.end, page.charRects.length); i++) {
    final rect = page.charRects[i];
    if (_isLineBreak(page.fullText.codeUnitAt(i))) isNewLine = true;
    if (rect.isEmpty || _isSpace(page.fullText.codeUnitAt(i))) continue;
    if (!isNewLine && min(rect.top, lines.last.top) > max(rect.bottom, lines.last.bottom)) {
      lines.last = lines.last.merge(rect);
    } else {
      lines.add(rect);
    }
    isNewLine = false;
  }
  return lines;
}

final _letterOrDigit = RegExp(r'[\p{L}\p{N}]', unicode: true);

/// PDFium marks a word that goes on in the next line with U+FFFE in place of the hyphen.
final _hyphens = RegExp('[\u00ad\ufffe\u0002]\\s*');
final _rows = RegExp(r'([._·•…=*–—-])(?:\s?\1){3,}');
final _spaces = RegExp(r'[\s\x00-\x1f]+');

String _spoken(String text) =>
    text.replaceAll(_hyphens, '').replaceAll(_rows, ' ').replaceAll(_spaces, ' ').trim();

// Order

/// The text of [page] with the letters of Arabic, Dhivehi and Hebrew words from right to left.
///
/// In many PDFs, such as those saved by browsers, PDFium gives such words back to front or puts a
/// vowel sign after the full stop. Their places on the page tell. Every word keeps its place in the text.
String inReadingOrder(PdfPageRawText page) {
  final text = page.fullText;
  if (page.charRects.length != text.length || !_rightToLeft.hasMatch(text)) return text;
  final result = StringBuffer();
  var start = 0;
  for (var i = 0; i <= text.length; i++) {
    if (i < text.length && !_isSpace(text.codeUnitAt(i))) continue;
    result.write(_wordInOrder(page, start, i));
    if (i < text.length) result.writeCharCode(text.codeUnitAt(i));
    start = i + 1;
  }
  return result.toString();
}

final _rightToLeft = RegExp('[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]');

/// Letters and digits that go from left to right, also inside right-to-left text, and halves of rare letters.
final _leftToRight = RegExp('[0-9A-Za-z\u00c0-\u058f\u0660-\u0669\u06f0-\u06f9\u0900-\u1fff\u3040-\udfff]');

String _wordInOrder(PdfPageRawText page, int start, int end) {
  final word = page.fullText.substring(start, end);
  if (!_rightToLeft.hasMatch(word) || _leftToRight.hasMatch(word)) return word;
  double middle(int i) => (page.charRects[i].left + page.charRects[i].right) / 2;
  final isWrong = Iterable<int>.generate(
    max(0, word.length - 1),
    (i) => start + i,
  ).any((i) => middle(i + 1) > page.charRects[i].right);
  if (!isWrong) return word;

  final letters = <({double middle, int index, List<int> units})>[];
  for (var i = start; i < end; i++) {
    final unit = page.fullText.codeUnitAt(i);
    final isOnLetter =
        _isVowelSign(unit) && letters.isNotEmpty && middle(i) >= page.charRects[letters.last.index].left;
    if (isOnLetter && middle(i) <= page.charRects[letters.last.index].right) {
      letters.last.units.add(unit);
    } else {
      letters.add((middle: middle(i), index: i, units: [unit]));
    }
  }
  letters.sort((a, b) {
    final byPlace = b.middle.compareTo(a.middle);
    return byPlace != 0 ? byPlace : a.index - b.index;
  });
  return String.fromCharCodes([for (final letter in letters) ...letter.units]);
}

bool _isVowelSign(int unit) =>
    unit >= 0x7a6 && unit <= 0x7b0 ||
    unit >= 0x64b && unit <= 0x65f ||
    unit >= 0x591 && unit <= 0x5c7 ||
    unit >= 0x610 && unit <= 0x61a ||
    unit >= 0x6d6 && unit <= 0x6ed ||
    unit == 0x670;

// Splitting

bool _isLineBreak(int unit) => unit == 0x0a || unit == 0x0d;

bool _isSpace(int unit) =>
    unit <= 0x20 || unit == 0xa0 || unit >= 0x2000 && unit <= 0x200b || unit == 0x3000 || unit == 0x2028;

const _enders = '.!?…؟۔।॥։。！？';
const _wideEnders = '。！？';
const _closers = '"\'”’»)]}›」』）';
const _commas = ',;:،؛、，；：';

/// One pass over the text, so that very long pages stay quick.
List<({int start, int end})> _split(String text) {
  final lineBreaks = _breaksAfterShortLines(text);
  final parts = <({int start, int end})>[];
  var start = 0;
  var afterSpace = 0;
  var afterComma = 0;

  void cut(int end) {
    parts.add((start: start, end: end));
    start = end;
  }

  var i = 0;
  while (i < text.length) {
    final unit = text.codeUnitAt(i);
    if (_isSpace(unit)) {
      i++;
      afterSpace = i;
      if (i > 1 && _commas.contains(text[i - 2])) afterComma = i;
      if (lineBreaks.contains(i - 1)) cut(i);
    } else if (_enders.contains(text[i])) {
      final ender = i;
      while (i < text.length && (_enders.contains(text[i]) || _closers.contains(text[i]))) {
        i++;
      }
      final isAtSpace = i == text.length || _isSpace(text.codeUnitAt(i));
      final isLoneDot = i == ender + 1 && text[ender] == '.';
      if (_wideEnders.contains(text[ender]) ||
          isAtSpace && !(isLoneDot && _isAbbreviation(text, start, ender))) {
        cut(i);
      }
    } else {
      i++;
    }
    if (i - start > longestSentence) {
      if (afterComma > start + longestSentence ~/ 3) {
        cut(afterComma);
      } else if (afterSpace > start) {
        cut(afterSpace);
      } else {
        // Never between the halves of a rare letter, or between a letter and its vowel sign.
        while (i < text.length && (_isSecondHalf(text.codeUnitAt(i)) || _isVowelSign(text.codeUnitAt(i)))) {
          i++;
        }
        cut(i);
      }
    }
  }
  if (start < text.length) cut(text.length);
  return parts;
}

bool _isSecondHalf(int unit) => unit >= 0xdc00 && unit <= 0xdfff;

const _abbreviations = {
  'mr', 'mrs', 'ms', 'dr', 'prof', 'st', 'no', 'nr', 'vs', 'fig', 'sec', 'art', 'vol', 'ed', 'p', 'pp', //
};

/// Whether the dot at [dot] belongs to `Dr.`, `e.g.`, an initial, the number of a list item or a row of dots.
bool _isAbbreviation(String text, int sentenceStart, int dot) {
  var start = dot;
  while (start > sentenceStart && dot - start < 12 && !_isSpace(text.codeUnitAt(start - 1))) {
    start--;
  }
  final word = text.substring(start, dot).toLowerCase().replaceFirst(RegExp(r'^[("“«\[]+'), '');
  if (word.isEmpty || word.contains('.') || _abbreviations.contains(word)) return true;
  if (word.length == 1 && _hasCase(word)) return true;
  final isFirst = text.substring(sentenceStart, start).trim().isEmpty;
  if (isFirst && word.length <= 3 && int.tryParse(word) != null) return true;
  return _startsSmall(text, dot + 1);
}

bool _hasCase(String letter) => letter.toUpperCase() != letter.toLowerCase();

/// Whether the next word after [index] starts with a small letter.
bool _startsSmall(String text, int index) {
  while (index < text.length && _isSpace(text.codeUnitAt(index))) {
    index++;
  }
  if (index >= text.length) return false;
  return _hasCase(text[index]) && text[index] == text[index].toLowerCase();
}

/// Headings and list items have no full stop, but their lines are short.
Set<int> _breaksAfterShortLines(String text) {
  final lines = <({int length, int end})>[];
  var start = 0;
  for (var i = 0; i < text.length; i++) {
    if (text.codeUnitAt(i) != 0x0a) continue;
    lines.add((length: text.substring(start, i).trim().length, end: i));
    start = i + 1;
  }
  final lengths = [for (final line in lines) line.length, text.substring(start).trim().length]..sort();
  // Nearly the longest, because one long line in a table says little about the others.
  final usual = lengths[(lengths.length * 0.8).floor()];
  return {
    for (final line in lines)
      if (line.length < usual * 0.6 && !_startsSmall(text, line.end)) line.end,
  };
}

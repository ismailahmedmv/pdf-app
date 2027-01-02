import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'page_geometry.dart';
import 'page_lines.dart';
import 'page_pieces.dart';
import 'page_stream.dart';

/// A letter with its vowel signs, and where it is, in points on the page as shown.
typedef WrittenLetter = ({String text, double left, double right, bool isRightToLeft});

/// The words of a line that is on the page as a picture.
///
/// They go into the page twice: as unseen text over the picture, which search and copying find, and in the name of
/// the part of the page that holds both, so that the line can be typed in again exactly as it was.
class WrittenLine {
  const WrittenLine({
    required this.text,
    required this.box,
    required this.baseline,
    required this.size,
    required this.color,
    required this.family,
    required this.isBold,
    required this.isItalic,
    required this.isRightToLeft,
    required this.isRightAligned,
    this.runs = const [],
    this.letters = const [],
  });

  factory WrittenLine.fromRequest(Object? request) {
    final map = request! as Map;
    double number(Object? value) => (value! as num).toDouble();
    return WrittenLine(
      text: map['text']! as String,
      box: [for (final value in map['box']! as List) number(value)],
      baseline: number(map['baseline']),
      size: number(map['size']),
      color: (map['color']! as num).toInt(),
      family: map['family']! as String,
      isBold: map['isBold']! as bool,
      isItalic: map['isItalic']! as bool,
      isRightToLeft: map['isRightToLeft']! as bool,
      isRightAligned: map['isRightAligned']! as bool,
      runs: [
        for (final run in map['runs']! as List)
          if (run case [
            final num start,
            final num end,
            final num color,
            final bool isBold,
            final bool isItalic,
          ])
            [start.toInt(), end.toInt(), color.toInt(), isBold, isItalic],
      ],
      letters: [
        for (final letter in map['letters']! as List)
          (
            text: (letter! as List)[0]! as String,
            left: number(letter[1]),
            right: number(letter[2]),
            isRightToLeft: letter[3]! as bool,
          ),
      ],
    );
  }

  final String text;

  /// Left, top, width and height of the words. The picture is a little larger.
  final List<double> box;
  final double baseline;
  final double size;
  final int color;
  final String family;
  final bool isBold;
  final bool isItalic;
  final bool isRightToLeft;

  /// Whether the right end stays where it is when the line gets longer.
  final bool isRightAligned;

  /// The parts of [text] that look different: where each starts and ends, its colour, and whether it is bold and slanted.
  final List<List<Object>> runs;
  final List<WrittenLetter> letters;
}

/// How the part of a page is marked that holds the picture and the unseen text of a line.
const _mark = 'EditedLine';

/// A font with only codes of one byte has room for this many.
const _mostCodes = 255;

const _families = ['plain', 'serif', 'fixed'];

/// A font that draws nothing. [names] says which letters its codes stand for, and [shapes] how large each of them is.
typedef UnseenFont = ({Map<String, Object?> dictionary, Uint8List names, List<String> shapes});

/// The instructions that stand before and after the picture of [line], which fills [picture] on the page.
///
/// Everything is told as a part of the picture, because other programs can move or scale the page. There are no strings
/// in it, because these can be written in several ways.
({String before, String after}) writeLine(
  WrittenLine line,
  List<double> picture,
  PageGeometry geometry,
  String Function(UnseenFont font) addFont,
) {
  final [left, top, width, height] = picture;
  final [x, y, wide, high] = line.box;
  String part(double value) => value.toStringAsFixed(6);
  final facts = [
    '/Text [${_shown(line.text).codeUnits.join(' ')}]',
    '/Box [${[(x - left) / width, (y - top) / height, wide / width, high / height].map(part).join(' ')}]',
    '/Baseline ${part((line.baseline - top) / height)}',
    '/Size ${part(line.size / height)}',
    '/Color ${line.color & 0xffffffff}',
    '/Look [${_families.indexOf(line.family)} ${[line.isBold, line.isItalic, line.isRightToLeft, line.isRightAligned].map((isSo) => isSo ? 1 : 0).join(' ')}]',
    // Apart from the others, because the app for iPhone and iPad and older versions of this one read those.
    if (line.runs.isNotEmpty && _shown(line.text).length == line.text.length)
      '/Runs [${[
        for (final run in line.runs) ...[for (final value in run) switch (value) {
            final bool isSo => isSo ? 1 : 0,
            final int number => number & 0xffffffff,
            _ => 0,
          }],
      ].join(' ')}]',
  ];
  final unseen = StringBuffer();
  final codes = _codesOf(line);
  for (var i = 0; i < codes.length; i += _mostCodes) {
    final some = codes.sublist(i, min(i + _mostCodes, codes.length));
    final name = addFont(_fontOf(line, some));
    final matrix = geometry
        .pictureMatrix(some.first.start, line.baseline - 1, 1, 1)
        .map((value) => value.toStringAsFixed(4));
    final shown = [for (var code = 1; code <= some.length; code++) code.toRadixString(16).padLeft(2, '0')]
        .join();
    unseen.write(
      'q BT 3 Tr /$name ${line.size.toStringAsFixed(4)} Tf ${matrix.join(' ')} Tm <$shown> Tj ET Q\n',
    );
  }
  return (before: '/$_mark <<${facts.join(' ')}>> BDC\n', after: '${unseen}EMC\n');
}

/// [text] without signs that nobody sees, such as a bell, and without halves of letters.
String _shown(String text) => String.fromCharCodes([
  for (final unicode in text.runes)
    if (unicode >= 0xd800 && unicode <= 0xdfff) 0xfffd else if (!_isHidden(unicode)) unicode,
]);

bool _isHidden(int unicode) =>
    unicode < 0x20 || unicode >= 0x7f && unicode <= 0x9f || unicode == 0x2028 || unicode == 0x2029;

/// How many texts [writeLine] makes for [line].
int unseenTexts(WrittenLine line) => (_codesOf(line).length / _mostCodes).ceil();

typedef _Code = ({int unicode, double start, double width});

/// One code for each letter and sign, from left to right as seen. That is how files have words from right to left too,
/// so programs turn those around when they read them.
List<_Code> _codesOf(WrittenLine line) {
  final letters = [...line.letters.indexed]
    ..sort((a, b) {
      final byPlace = (a.$2.left + a.$2.right).compareTo(b.$2.left + b.$2.right);
      return byPlace != 0 ? byPlace : a.$1 - b.$1;
    });
  final codes = <_Code>[];
  for (final (index, (_, letter)) in letters.indexed) {
    final next = index + 1 < letters.length ? letters[index + 1].$2.left : letter.right;
    final width = max(next - letter.left, 0.0);
    var units = [..._shown(letter.text).runes];
    // PDFium turns the two halves of such letters around, as if they were two.
    if (letter.isRightToLeft && units.any((unicode) => unicode > 0xffff)) units = [0x20];
    // The sign that is read last comes first, and has no room of its own.
    final ordered = letter.isRightToLeft ? units.reversed.map(turned).toList() : units;
    final wide = letter.isRightToLeft ? ordered.length - 1 : 0;
    var start = letter.left;
    for (final (i, unicode) in ordered.indexed) {
      codes.add((unicode: unicode, start: start, width: i == wide ? width : 0));
      if (i == wide) start += width;
    }
  }
  return codes;
}

UnseenFont _fontOf(WrittenLine line, List<_Code> codes) {
  String thousandths(double value) => (value / line.size * 1000).toStringAsFixed(1);
  final [_, top, _, height] = line.box;
  final down = thousandths(line.baseline - top - height), up = thousandths(line.baseline - top);
  final widest = codes.map((code) => code.width).reduce(max);
  final dictionary = {
    'Type': '/Font',
    'Subtype': '/Type3',
    'FontBBox': ['0', down, thousandths(widest), up],
    'FontMatrix': const ['0.001', '0', '0', '0.001', '0', '0'],
    'Resources': const <String, Object?>{},
    'Encoding': {
      'Type': '/Encoding',
      'Differences': ['1', for (var code = 1; code <= codes.length; code++) '/u$code'],
    },
    'FirstChar': '1',
    'LastChar': '${codes.length}',
    'Widths': [for (final code in codes) thousandths(code.width)],
  };
  String hex(int value, int digits) => value.toRadixString(16).padLeft(digits, '0').toUpperCase();
  final rows = [
    for (final (i, code) in codes.indexed)
      '<${hex(i + 1, 2)}> <${[for (final unit in String.fromCharCode(code.unicode).codeUnits) hex(unit, 4)].join()}>',
  ];
  final names = StringBuffer(
    '/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n'
    '/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n',
  );
  // A list may have no more than 100 rows.
  for (var i = 0; i < rows.length; i += 100) {
    final some = rows.sublist(i, min(i + 100, rows.length));
    names.write('${some.length} beginbfchar\n${some.join('\n')}\nendbfchar\n');
  }
  names.write('endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n');
  return (
    dictionary: dictionary,
    names: latin1.encode('$names'),
    // PDFium takes the size from here to mark found words, but not when it is nothing.
    shapes: [
      for (final code in codes)
        if (max(1, (code.width / line.size * 1000).round()) case final width)
          '$width 0 0 $down $width $up d1',
    ],
  );
}

bool isWrittenLine(PageStream stream, Instruction mark) =>
    mark.name == 'BDC' && mark.operands.length > 1 && stream.textOf(mark.operands.first) == '/$_mark';

/// The part of the page that holds a line, from its mark to the end of it.
///
/// `mark` is the place of its first instruction in the list of instructions.
typedef WrittenPart = ({
  List<int> ids,
  int mark,
  int start,
  int end,
  WrittenLine Function(List<double> picture) line,
});

/// The lines on the page that [writeLine] wrote, with the ids of their pieces. The picture comes first.
List<WrittenPart> writtenLines(PageDrawing drawing) {
  final PageDrawing(:stream, :pieces) = drawing;
  final parts = <int, List<int>>{};
  final isLine = <int, bool>{};
  for (final (id, piece) in pieces.indexed) {
    for (final mark in piece.marks) {
      if (isLine[mark] ??= isWrittenLine(stream, stream.instructions[mark])) (parts[mark] ??= []).add(id);
    }
  }
  return [
    for (final MapEntry(key: mark, value: ids) in parts.entries)
      // Another program could have put something else there.
      if (!pieces[ids.first].isText && ids.skip(1).every((id) => pieces[id].isText))
        if (_factsOf(stream, stream.instructions[mark].operands.last) case final line?)
          if (_endOf(stream, mark) case final end?)
            (ids: ids, mark: mark, start: stream.instructions[mark].start, end: end, line: line),
  ];
}

/// Where the part that starts with [mark] ends. Null when something in it goes on after it.
int? _endOf(PageStream stream, int mark) {
  var kept = 0, isInText = false;
  for (final Instruction(:name, :end) in stream.instructions.skip(mark + 1)) {
    switch (name) {
      case 'q':
        kept++;
      case 'Q':
        if (--kept < 0) return null;
      case 'BT' || 'ET':
        isInText = name == 'BT';
      case 'BMC' || 'BDC':
        return null;
      case 'EMC':
        return kept == 0 && !isInText ? end : null;
      case _ when kept == 0:
        return null;
    }
  }
  return null;
}

WrittenLine Function(List<double> picture)? _factsOf(PageStream stream, Operand operand) {
  if (operand.kind != OperandKind.dictionary) return null;
  final facts = {
    for (var i = 0; i + 1 < operand.items.length; i += 2)
      stream.textOf(operand.items[i]): operand.items[i + 1],
  };
  List<double> numbers(String key) => [
    for (final item in facts[key]?.items ?? const <Operand>[]) stream.numberOf(item),
  ];
  double number(String key) => facts[key] == null ? 0 : stream.numberOf(facts[key]!);
  final text = numbers('/Text'), box = numbers('/Box'), look = numbers('/Look');
  final baseline = number('/Baseline'), size = number('/Size');
  final color = number('/Color');
  // Any program can write anything there. Comparing is false for what is not a number.
  final isWhole =
      text.isNotEmpty &&
      text.every((unit) => unit >= 0x20 && unit <= 0xffff) &&
      box.length == 4 &&
      box.every((value) => value > -2 && value < 2) &&
      box[2] > 0 &&
      box[3] > 0 &&
      baseline > -2 &&
      baseline < 2 &&
      size > 0 &&
      size < 1000 &&
      color >= 0 &&
      color <= 0xffffffff &&
      look.length == 5 &&
      look[0] >= 0 &&
      look[0] < _families.length;
  if (!isWhole) return null;
  final words = String.fromCharCodes([for (final unit in text) unit.toInt()]);
  if (words != _shown(words)) return null;
  final runs = _runsFrom(numbers('/Runs'), words.length);
  // Without what was lost in writing it down.
  double rounded(double value) => (value * 1000).roundToDouble() / 1000;
  return (picture) {
    final [left, top, width, height] = picture;
    return WrittenLine(
      text: words,
      box: [left + box[0] * width, top + box[1] * height, box[2] * width, box[3] * height],
      baseline: top + baseline * height,
      size: rounded(size * height),
      color: color.toInt(),
      family: _families[look[0].toInt()],
      isBold: look[1] == 1,
      isItalic: look[2] == 1,
      isRightToLeft: look[3] == 1,
      isRightAligned: look[4] == 1,
      runs: runs,
    );
  };
}

/// See [WrittenLine.runs]. None when [numbers] make no sense for a text of [length], because any program can write anything.
List<List<Object>> _runsFrom(List<double> numbers, int length) {
  const inEach = 5;
  if (numbers.length % inEach != 0) return const [];
  final runs = <List<Object>>[];
  var last = 0;
  for (var i = 0; i < numbers.length; i += inEach) {
    final [start, end, color, bold, italic] = numbers.sublist(i, i + inEach);
    // Comparing is false for what is not a number.
    if (!(start >= last && end > start && end <= length && color >= 0 && color <= 0xffffffff)) {
      return const [];
    }
    if (start != start.truncate() || end != end.truncate()) return const [];
    runs.add([start.toInt(), last = end.toInt(), color.toInt(), bold == 1, italic == 1]);
  }
  return runs;
}

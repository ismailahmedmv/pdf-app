import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../sign/text_direction.dart';
import 'letter_looks.dart';

/// A line that was on the page already, with other words or another look. Never changes. All sizes are in points.
class EditedLine {
  EditedLine({
    required this.page,
    required this.line,
    required this.pageWidth,
    required this.text,
    required this.family,
    required this.isBold,
    required this.size,
    this.runs = const [],
    this.toType,
    this.next,
    this.isRemoved = false,
  });

  /// As it is on the page, as closely as the app can write it.
  EditedLine.of(PageLine line, {required int page, required double pageWidth, double? next})
    : this(
        page: page,
        line: line,
        pageWidth: pageWidth,
        text: line.text,
        family: line.family,
        isBold: line.isBold,
        size: line.size,
        runs: line.runs,
        next: next,
      );

  final int page;
  final PageLine line;
  final double pageWidth;
  final String text;
  final LetterFamily family;

  /// Whether most of it is bold. Parts of it can be different: see [runs].
  final bool isBold;

  /// The parts that do not look like [usual], in their order.
  final List<LookRun> runs;

  /// How the next letters look, when others were just deleted there.
  final LookToType? toType;

  LetterLook get usual => (color: line.color, isBold: isBold, isItalic: line.isItalic);

  /// Whether every letter is bold.
  bool get isAllBold {
    bool isOther(LookRun run) => !run.look.isBold && text.substring(run.start, run.end).trim().isNotEmpty;
    if (isBold) return !runs.any(isOther);
    if (runs.isEmpty || runs.any(isOther)) return false;
    var end = 0;
    for (final run in [...runs, (start: text.length, end: text.length, look: usual)]) {
      if (text.substring(end, run.start).trim().isNotEmpty) return false;
      end = run.end;
    }
    return true;
  }

  /// The size that was chosen, as the file counts it. The letters are smaller when the line is full. See also [_fit].
  final double size;

  /// Where the words or the picture beside it begin, on the side to which it gets longer. Null when nothing is there.
  final double? next;

  static const smallestSize = 4.0, largestSize = 144.0;

  /// Letters can stand out a little on both sides, such as slanted ones. They must not be cut off.
  double get _room => shownSize * _fit * 0.3;

  /// Whether the whole line was taken out in one go. The file does not always tell the words, so they can be empty before.
  final bool isRemoved;

  bool get isDeleted => isRemoved || text.trim().isEmpty;

  /// Whether nothing is different from the page. Another look for a line that nobody has typed yet changes nothing.
  bool get isUnchanged =>
      !isRemoved &&
      text == line.text &&
      (text.isEmpty ||
          family == line.family && isBold == line.isBold && size == line.size && listEquals(runs, line.runs));

  static final _letter = RegExp(r'\p{L}', unicode: true);
  static final _leftward = RegExp('[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]');

  bool get isRightToLeft {
    // A line with words of both kinds must not turn around, whichever comes first.
    final hasLeft = text.contains(_leftward), hasRight = text.replaceAll(_leftward, '').contains(_letter);
    if (line.text.isNotEmpty && (line.isRightToLeft ? hasLeft || !hasRight : hasRight || !hasLeft)) {
      return line.isRightToLeft;
    }
    return hasLeft || hasRight ? directionOf(text) == TextDirection.rtl : line.isRightToLeft;
  }

  TextDirection get direction => isRightToLeft ? TextDirection.rtl : TextDirection.ltr;

  /// From the side where the line starts on the page to what is [next] or to the edge of the page, without touching that.
  double get _longest => min(_toEdge, _toNext);

  /// Whether it is [next] that keeps the line from getting longer, and not the edge of the page.
  bool get isHeldByNext => _toNext < _toEdge;

  double get _toEdge {
    const margin = 4.0;
    return max(20.0, (line.isRightAligned ? line.box.right : pageWidth - line.box.left) - margin);
  }

  double get _toNext {
    if (next == null) return double.infinity;
    final free = max(0.0, line.isRightAligned ? line.box.left - next! : next! - line.box.right);
    // With less between them, two columns would be one line the next time. Where there is less already, letters that are a
    // little wider than those of the file still get some of it.
    return line.box.width + free - min(line.size * 0.8, free * 0.75);
  }

  /// Whether the line reaches what is beside it, so that its letters are smaller than [size].
  bool get isFull => shownSize < size;

  /// The letters of this device can be wider than those of the file. On Android, those with serifs are by about a fifth.
  /// All sizes are multiplied by this, so that the old words would be as wide as they were.
  late final double _fit = () {
    // The person chose other letters, or they are the app's own from the last time.
    if (family != line.family || line.text.isEmpty || line.area != line.box) return 1.0;
    final painter = _painterOf(
      spanOf(line.text, _styleOf(line.look, line.family, line.size), line.runs),
      line.isRightToLeft ? TextDirection.rtl : TextDirection.ltr,
    );
    final width = painter.width;
    painter.dispose();
    // Not every file tells its words rightly.
    return width <= 0 ? 1.0 : (line.box.width / width).clamp(0.75, 1.0);
  }();

  late final double shownSize = _fittingSize();

  double _fittingSize() {
    final wide = _paintedAt(size), width = wide.width;
    wide.dispose();
    if (width <= _longest) return size;
    // Not every font gets narrower by just as much as it gets smaller.
    var fitting = size * _longest / width;
    for (var i = 0; i < 4; i++) {
      final painter = _paintedAt(fitting), width = painter.width;
      painter.dispose();
      if (width <= _longest + 0.01) break;
      fitting *= 0.99 * _longest / width;
    }
    return fitting;
  }

  /// Whether the letters still look like those around them, and can be read. Smaller ones only come from the buttons.
  bool get hasRoom => shownSize >= max(size * 0.7, min(smallestSize, line.size));

  static TextStyle _styleOf(LetterLook look, LetterFamily family, double size) {
    final (name, others) = switch (family) {
      LetterFamily.plain => ('Arial', const ['Helvetica', 'Liberation Sans', 'Roboto']),
      LetterFamily.serif => (
        'serif',
        const ['Times New Roman', 'Times', 'Noto Serif', 'Liberation Serif', 'DejaVu Serif'],
      ),
      LetterFamily.fixed => (
        'monospace',
        const ['Courier New', 'Courier', 'Noto Sans Mono', 'Liberation Mono', 'DejaVu Sans Mono'],
      ),
    };
    return TextStyle(
      inherit: false,
      color: Color(look.color),
      fontSize: size,
      fontFamily: name,
      fontFamilyFallback: [...others, ...scriptFonts],
      fontWeight: look.isBold ? FontWeight.bold : FontWeight.normal,
      fontStyle: look.isItalic ? FontStyle.italic : FontStyle.normal,
      textBaseline: TextBaseline.alphabetic,
    );
  }

  TextStyle get style => _styleAt(shownSize);
  TextStyle _styleAt(double size) => _styleOf(usual, family, size * _fit);

  /// [text] in [style], but for its [runs]. What is [underlined] is a word that the keyboard has not finished. Only room is
  /// kept for letters that are not [isVisible].
  static TextSpan spanOf(
    String text,
    TextStyle style,
    List<LookRun> runs, {
    TextRange underlined = TextRange.empty,
    bool isVisible = true,
  }) {
    final hasLine = underlined.isValid && !underlined.isCollapsed && underlined.end <= text.length;
    if (runs.isEmpty && !hasLine) return TextSpan(text: text, style: style);
    final edges = {
      0,
      text.length,
      for (final run in runs) ...[run.start, run.end],
      if (hasLine) ...[underlined.start, underlined.end],
    }.toList()..sort();
    return TextSpan(
      style: style,
      children: [
        for (final (i, start) in edges.take(edges.length - 1).indexed)
          TextSpan(
            text: text.substring(start, edges[i + 1]),
            style:
                TextStyle(
                  decoration: hasLine && start >= underlined.start && start < underlined.end
                      ? TextDecoration.underline
                      : null,
                ).merge(switch (runs.where((run) => run.start <= start && start < run.end).firstOrNull) {
                  null => null,
                  (start: _, end: _, :final look) => TextStyle(
                    color: isVisible ? Color(look.color) : null,
                    fontWeight: look.isBold ? FontWeight.bold : FontWeight.normal,
                    fontStyle: look.isItalic ? FontStyle.italic : FontStyle.normal,
                  ),
                }),
          ),
      ],
    );
  }

  static TextPainter _painterOf(TextSpan text, TextDirection direction) =>
      TextPainter(text: text, textDirection: direction, maxLines: 1)..layout();

  TextPainter _paintedAt(double size) => _painterOf(spanOf(text, _styleAt(size), runs), direction);

  late final TextPainter _painter = _paintedAt(shownSize);

  /// Where the words are, so that they stand where the old ones stood. A line without any still has room for a cursor.
  late final Rect textBox = () {
    final width = max(_painter.width, 1.0);
    final top = line.baseline - _painter.computeDistanceToActualBaseline(TextBaseline.alphabetic);
    final left = line.isRightAligned ? line.box.right - width : line.box.left;
    return Rect.fromLTWH(left, top, width, _painter.height);
  }();

  /// Everything that is drawn.
  Rect get area => Rect.fromLTRB(
    textBox.left - _room,
    textBox.top - _room / 2,
    textBox.right + _room,
    textBox.bottom + _room / 2,
  );

  /// The line as it is on the page from now on.
  PageLine get asWritten => PageLine(
    ids: const {},
    text: text,
    box: textBox,
    baseline: line.baseline,
    // With room again, the letters can be as large as they were meant to be. From now on they are the app's own.
    size: size * _fit,
    color: line.color,
    isRightToLeft: isRightToLeft,
    isRightAligned: line.isRightAligned,
    isBold: isBold,
    isItalic: line.isItalic,
    family: family,
    runs: runs,
  );

  /// Where each letter is, for [asWritten].
  List<PlacedLetter> get letters {
    final found = <PlacedLetter>[];
    var start = 0;
    for (final letter in text.characters) {
      final boxes = _painter.getBoxesForSelection(
        TextSelection(baseOffset: start, extentOffset: start + letter.length),
      );
      start += letter.length;
      // Letters that take no room stay with those before them.
      final last = found.lastOrNull;
      final left = boxes.isEmpty
          ? last?.right ?? textBox.left
          : textBox.left + boxes.map((box) => box.left).reduce(min);
      final right = boxes.isEmpty ? left : textBox.left + boxes.map((box) => box.right).reduce(max);
      final isLeftward = boxes.isEmpty ? isRightToLeft : boxes.first.direction == TextDirection.rtl;
      found.add((text: letter, left: left, right: right, isRightToLeft: isLeftward));
    }
    return found;
  }

  /// Draws the words so that the corner of [area] is at 0, 0.
  void paint(Canvas canvas) => _painter.paint(canvas, textBox.topLeft - area.topLeft);

  /// The place in the text that is nearest to [point] on the page.
  TextPosition positionAt(Offset point) {
    // Until something is typed, the person taps the letters of the file. They can be wider or narrower than these.
    final x = isUnchanged && line.box.width > 0
        ? (point.dx - line.box.left) / line.box.width * textBox.width
        : point.dx - textBox.left;
    return _painter.getPositionForOffset(Offset(x, _painter.height / 2));
  }

  /// Where the cursor stands at [offset] in the text, on the page.
  Rect cursorAt(int offset) {
    final place = _painter.getOffsetForCaret(TextPosition(offset: offset.clamp(0, text.length)), Rect.zero);
    return Rect.fromLTWH(textBox.left + place.dx, textBox.top, 1, textBox.height);
  }

  /// With [next] instead of [text]. See [looksAfter] for [cursor].
  EditedLine typed(String next, {required int cursor}) {
    final (:runs, :toType) = looksAfter(
      text: text,
      next: next,
      runs: this.runs,
      usual: usual,
      cursor: cursor,
      toType: this.toType,
    );
    return copyWith(text: next, runs: runs, toType: () => toType);
  }

  /// All of it, with the colours that it has.
  EditedLine inBold({required bool isBold}) {
    LetterLook changed(LetterLook look) => (color: look.color, isBold: isBold, isItalic: look.isItalic);
    return copyWith(
      isBold: isBold,
      runs: tidy([
        for (final run in runs) (start: run.start, end: run.end, look: changed(run.look)),
      ], changed(usual)),
      toType: () => null,
    );
  }

  EditedLine copyWith({
    bool isRemoved = false,
    String? text,
    LetterFamily? family,
    bool? isBold,
    double? size,
    List<LookRun>? runs,
    LookToType? Function()? toType,
    double? Function()? next,
  }) => EditedLine(
    page: page,
    line: line,
    pageWidth: pageWidth,
    text: text ?? this.text,
    family: family ?? this.family,
    isBold: isBold ?? this.isBold,
    size: size ?? this.size,
    runs: runs ?? this.runs,
    toType: toType == null ? this.toType : toType(),
    next: next == null ? this.next : next(),
    isRemoved: isRemoved,
  );
}

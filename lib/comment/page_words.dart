import 'dart:math';

import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../read_aloud/reading_text.dart';

/// The text of a page and where each letter is, in points from the top left of the page as the person sees it.
class PageWords {
  PageWords._(this._text, this._boxes);

  static Future<PageWords> load(PdfPage page) async {
    final text = await page.loadStructuredText();
    return PageWords._(inReadingOrder(PdfPageRawText(text.fullText, text.charRects)), [
      for (final box in text.charRects) box.toRect(page: page),
    ]);
  }

  final String _text;
  final List<Rect> _boxes;

  int get _length => min(_text.length, _boxes.length);
  bool _isSpace(int i) => _text[i].trim().isEmpty;
  bool get isEmpty => _text.trim().isEmpty;

  /// The letter nearest to [point], within [reach] points.
  int? letterAt(Offset point, {double reach = double.infinity}) {
    int? found;
    var shortest = double.infinity;
    for (var i = 0; i < _length; i++) {
      if (_isSpace(i)) continue;
      final box = _boxes[i];
      final across = max(0.0, max(box.left - point.dx, point.dx - box.right));
      final down = max(0.0, max(box.top - point.dy, point.dy - box.bottom));
      if (max(across, down) > reach) continue;
      // Beside the end of a short line, that line counts, and not a longer one below it.
      final distance = across + down * 4;
      if (distance < shortest) {
        found = i;
        shortest = distance;
      }
    }
    return found;
  }

  /// One box for each line from the letter [a] to the letter [b], in any order.
  ///
  /// With [wholeWords], as a finger is not exact. Right-to-left words are always marked as a whole, because the
  /// order of their letters in a PDF is often wrong.
  List<Rect> linesBetween(int a, int b, {bool wholeWords = false}) {
    var (start, end) = (min(a, b), max(a, b));
    if (wholeWords || _isRightToLeft.hasMatch(_wordAt(start))) {
      while (start > 0 && !_isSpace(start - 1)) {
        start--;
      }
    }
    if (wholeWords || _isRightToLeft.hasMatch(_wordAt(end))) {
      while (end + 1 < _length && !_isSpace(end + 1)) {
        end++;
      }
    }
    final lines = <Rect>[];
    var isNewLine = true;
    for (var i = start; i <= end; i++) {
      if (_isSpace(i)) {
        isNewLine |= _text[i] == '\n' || _text[i] == '\r';
      } else if (isNewLine) {
        lines.add(_boxes[i]);
        isNewLine = false;
      } else {
        lines.last = lines.last.expandToInclude(_boxes[i]);
      }
    }
    return _withRoom(lines.where((line) => !line.isEmpty).toList());
  }

  static final _isRightToLeft = RegExp('[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]');

  String _wordAt(int i) {
    var (start, end) = (i, i + 1);
    while (start > 0 && !_isSpace(start - 1)) {
      start--;
    }
    while (end < _length && !_isSpace(end)) {
      end++;
    }
    return _text.substring(start, end);
  }

  /// The boxes end where the letters end, so a line under them would touch them.
  static List<Rect> _withRoom(List<Rect> lines) {
    final result = <Rect>[];
    for (final line in lines) {
      // Lines on their side stand upright.
      final isUpright = line.height > line.width * 2;
      var box = isUpright
          ? EdgeInsets.symmetric(horizontal: line.width * 0.15).inflateRect(line)
          : EdgeInsets.symmetric(vertical: line.height * 0.15).inflateRect(line);
      if (result.isNotEmpty && !isUpright) {
        final last = result.last;
        // Where two boxes lie over each other, a highlight would be darker.
        if (box.overlaps(last) && last.top < box.top) {
          final middle = (last.bottom + box.top) / 2;
          result.last = Rect.fromLTRB(last.left, last.top, last.right, middle);
          box = Rect.fromLTRB(box.left, middle, box.right, box.bottom);
        }
      }
      result.add(box);
    }
    return result;
  }

  /// What is written inside [lines].
  String textIn(List<Rect> lines) {
    final result = StringBuffer();
    var last = -1;
    for (var i = 0; i < _length; i++) {
      if (_isSpace(i) || !lines.any((line) => line.contains(_boxes[i].center))) continue;
      if (last >= 0 && last != i - 1) result.write(' ');
      result.write(_text[i]);
      last = i;
    }
    return '$result';
  }
}

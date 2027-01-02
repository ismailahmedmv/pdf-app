import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/edit/letter_looks.dart';
import 'package:pdf_app/engine/pdf_editor.dart';

const LetterLook _plain = (color: 0xFF000000, isBold: false, isItalic: false);
const LetterLook _bold = (color: 0xFF000000, isBold: true, isItalic: false);
const LetterLook _red = (color: 0xFFCC0000, isBold: false, isItalic: false);

/// A text with `*bold*` and `_red_` words.
({String text, List<LookRun> runs}) _read(String marked) {
  final text = StringBuffer(), runs = <LookRun>[];
  for (final part in RegExp(r'\*[^*]*\*|_[^_]*_|[^*_]+').allMatches(marked).map((match) => match[0]!)) {
    final look = switch (part[0]) {
      '*' => _bold,
      '_' => _red,
      _ => null,
    };
    final start = text.length;
    text.write(look == null ? part : part.substring(1, part.length - 1));
    if (look != null) runs.add((start: start, end: text.length, look: look));
  }
  return (text: '$text', runs: runs);
}

/// The other way round.
String _write(String text, List<LookRun> runs) {
  final marked = StringBuffer();
  var end = 0;
  for (final run in runs) {
    final sign = run.look == _bold ? '*' : '_';
    marked.write('${text.substring(end, run.start)}$sign${text.substring(run.start, run.end)}$sign');
    end = run.end;
  }
  return '$marked${text.substring(end)}';
}

/// Types one after the other, with the cursor at the `|` in each of [steps].
String _type(String marked, List<String> steps) {
  var (:text, :runs) = _read(marked);
  LookToType? toType;
  for (final step in steps) {
    final cursor = step.indexOf('|'), next = step.replaceFirst('|', '');
    (:runs, :toType) = looksAfter(
      text: text,
      next: next,
      runs: runs,
      usual: _plain,
      cursor: cursor,
      toType: toType,
    );
    text = next;
  }
  return _write(text, runs);
}

void main() {
  for (final (what, before, steps, after) in [
    ('other words change', 'Pay *500* now', ['Pay 500 later|'], 'Pay *500* later'),
    ('words come in front', 'Pay *500* now', ['Please pay| 500 now'], 'Please pay *500* now'),
    ('one of two words changes', '*Total* of _300_', ['Total for| 300'], '*Total* for _300_'),
    ('a bold word gets longer', '*Total* of 3', ['Totals| of 3'], '*Totals* of 3'),
    ('a bold word is replaced', 'Pay *500* now', ['Pay 750| now'], 'Pay *750* now'),
    (
      'it is deleted first, letter by letter',
      'Pay *500* now',
      ['Pay 50| now', 'Pay 5| now', 'Pay | now', 'Pay 7| now', 'Pay 75| now'],
      'Pay *75* now',
    ),
    (
      'somebody types elsewhere after a word was deleted',
      'Pay *500* now',
      ['Pay | now', 'Pay  now!|'],
      'Pay  now!',
    ),
    ('words of several looks are replaced', 'Pay *500* now', ['Nothing|'], 'Nothing'),
    ('everything is deleted', '*Pay* 500', ['|', 'New|'], 'New'),
    ('the new letter is like the one beside it', 'a*a*', ['a|aa'], 'aa*a*'),
    ('a letter of two halves changes', 'ab *😀* c', ['ab 😁| c'], 'ab *😁* c'),
  ]) {
    test('when $what', () => expect(_type(before, steps), after));
  }

  test('parts never overlap or reach out of the text, whatever is typed', () {
    const texts = ['', 'a', 'aa', 'aba', 'abab', 'b a b', 'aaaa', 'ba', '  ', 'a b'];
    for (final text in texts) {
      for (final next in texts) {
        for (var cursor = -1; cursor <= next.length; cursor++) {
          for (var start = 0; start < text.length; start++) {
            final runs = looksAfter(
              text: text,
              next: next,
              runs: [(start: start, end: text.length, look: _bold)],
              usual: _plain,
              cursor: cursor,
            ).runs;
            var end = 0;
            for (final run in runs) {
              expect(run.start, greaterThanOrEqualTo(end));
              expect(run.end, greaterThan(run.start));
              end = run.end;
            }
            expect(end, lessThanOrEqualTo(next.length));
          }
        }
      }
    }
  });
}

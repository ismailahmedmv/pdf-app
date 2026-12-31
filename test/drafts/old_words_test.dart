import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/drafts/old_words.dart';

/// That a changed text is kept without the words of the file. `edit_draft_test.dart` has lines as people change them.
void main() {
  test('no three letters in a row of any old text are written down, and the new one comes back', () {
    final random = Random(7);
    String some(int most, String letters) =>
        [for (var i = random.nextInt(most); i > 0; i--) letters[random.nextInt(letters.length)]].join();
    for (var i = 0; i < 3000; i++) {
      final letters = i.isEven ? 'ab' : 'abcdefgh ';
      final old = some(60, letters);
      final from = random.nextInt(old.length + 1), to = from + random.nextInt(old.length - from + 1);
      final text = switch (i % 3) {
        0 => some(60, letters),
        1 => old.replaceRange(from, to, some(6, letters)),
        _ => old.substring(from, to) + some(6, letters) + old.substring(0, from),
      };
      final parts = withoutOldWords(text, old);
      expect(withOldWords(parts, old), text);
      for (final part in parts.whereType<String>()) {
        for (var at = 0; at + 3 <= part.length; at++) {
          expect(old, isNot(contains(part.substring(at, at + 3))), reason: '"$text" instead of "$old"');
        }
      }
      expect(KnownWords(old).areIn(text), needsOldWords(parts));
    }
  });

  // Looking at every place for every letter would take minutes.
  test('a very long text is quick', timeout: const Timeout(Duration(seconds: 20)), () {
    const count = 200000;
    final random = Random(7);
    String words(int most) =>
        [for (var i = 0; i < count ~/ 5; i++) 'w${1000 + random.nextInt(most)}'].join(' ');
    final same = 'a' * count, ordinary = words(9000), middle = ordinary.length ~/ 2;
    for (final (what, old, text, mostParts) in [
      ('a letter between equal ones', same, same.replaceRange(count ~/ 2, count ~/ 2, 'b'), 3),
      (
        'two places changed in an ordinary one',
        ordinary,
        ordinary.replaceRange(middle, middle + 9, 'late').replaceRange(50, 50, 'soon'),
        30,
      ),
      ('all new', ordinary, words(9000), count),
      ('nothing old', '', ordinary, 1),
    ]) {
      final parts = withoutOldWords(text, old);
      expect(withOldWords(parts, old), text, reason: what);
      expect(parts.length, lessThanOrEqualTo(mostParts), reason: what);
    }
  });
}

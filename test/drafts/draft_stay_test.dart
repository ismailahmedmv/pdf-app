import 'dart:convert';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/drafts/draft_stay.dart';

/// Unfinished work with what is written beside it, for as long as it is there.
class _Work {
  _Work(this.changed);
  DateTime changed;
  String _notes = '{}';
  bool isGone = false;

  /// The app starts, and the person looks at the home screen unless they do not. Gives the text that they see: the days
  /// that are left, 0 for the next start, and null when it says nothing.
  int? start(DateTime now, {bool isSeen = true}) {
    final notes = StayNotes.fromJson(jsonDecode(_notes) as Map<String, Object?>);
    final stay = DraftStay(changed: changed, notes: notes, now: now);
    if (stay.isOver) {
      isGone = true;
      return null;
    }
    _notes = jsonEncode(isSeen ? stay.seen : stay.kept);
    return stay.lastDay == null ? null : stay.lastDay! - dayOf(now);
  }

  void goOn(DateTime now) => _notes = jsonEncode(StayNotes(since: now));
}

void main() {
  final first = DateTime(2026, 3, 1, 22, 30);

  /// [days] later, at another time of the day.
  DateTime day(int days, [int hour = 9]) => DateTime(2026, 3, 1 + days, hour);

  test('goes after 30 days, and says so from a week before', () {
    final work = _Work(first);
    final said = <int, int?>{};
    for (var i = 0; !work.isGone; i++) {
      final left = work.start(day(i, i == 0 ? 23 : 9));
      if (left != null || work.isGone) said[i] = left;
    }
    expect(said, {23: 7, 24: 6, 25: 5, 26: 4, 27: 3, 28: 2, 29: 1, 30: null});
  });

  test('several starts on one day are one day', () {
    final work = _Work(first);
    for (var hour = 0; hour < 24; hour++) {
      expect(work.start(day(23, hour)), 7);
    }
    for (var hour = 0; hour < 24; hour++) {
      expect(work.start(day(29, hour)), 1);
    }
    work.start(day(30, 0));
    expect(work.isGone, isTrue);
  });

  test('never goes at the first start after a long time', () {
    final work = _Work(first);
    expect(work.start(day(5)), isNull);
    expect(work.start(day(65)), 7);
    expect(work.start(day(71)), 1);
    work.start(day(72));
    expect(work.isGone, isTrue);

    // The person comes back only every two months.
    final rare = _Work(first);
    expect([rare.start(day(60)), rare.start(day(120))], [7, 1]);
    rare.start(day(180));
    expect(rare.isGone, isTrue);
  });

  test('a start at which the person does not see the home screen does not count', () {
    final work = _Work(first);
    for (var i = 20; i < 60; i++) {
      work.start(day(i), isSeen: false);
    }
    expect(work.isGone, isFalse);
    expect(work.start(day(60)), 7);
    // They saw that it goes, but not that it goes tomorrow.
    for (var i = 61; i < 90; i++) {
      work.start(day(i), isSeen: false);
    }
    expect(work.start(day(90)), 1);
    work.start(day(91));
    expect(work.isGone, isTrue);
  });

  test('going on starts the days again, and so does a change', () {
    final work = _Work(first);
    for (var i = 23; i < 30; i++) {
      work.start(day(i));
    }
    work.goOn(day(29, 12));
    expect([work.start(day(30)), work.start(day(51)), work.start(day(52))], [null, null, 7]);
    work.changed = day(53);
    expect([work.start(day(54)), work.start(day(75)), work.start(day(76))], [null, null, 7]);
  });

  test('work from a clock that was ahead starts its days now', () {
    final work = _Work(DateTime(2035));
    expect(work.start(day(0)), isNull);
    expect([work.start(day(22)), work.start(day(23)), work.start(day(29))], [null, 7, 1]);
    work.start(day(30));
    expect(work.isGone, isTrue);
  });

  test('a clock that jumps ahead deletes nothing that was not announced for the next day', () {
    for (final last in [0, 10, 23, 25, 28]) {
      final work = _Work(first);
      for (var i = 0; i <= last; i++) {
        work.start(day(i));
      }
      work.start(DateTime(2031));
      expect(work.isGone, isFalse, reason: 'after $last days');
      // What was written then means nothing once the clock is right again.
      final left = work.start(day(last + 1));
      expect((work.isGone, left), (false, last + 1 < 23 ? null : 29 - last), reason: 'after $last days');
    }
  });

  test('a clock that is set back waits, and goes on when it is right again', () {
    final work = _Work(first);
    for (var i = 20; i <= 25; i++) {
      work.start(day(i));
    }
    // Such as a phone whose battery was empty. A second jump looks like many years, and gets the whole week too.
    expect([work.start(DateTime(1970)), work.start(DateTime(2000))], [null, 7]);
    expect(work.start(day(26)), 7, reason: 'more time is better than less');
    for (var i = 27; i < 33; i++) {
      work.start(day(i));
    }
    work.start(day(33));
    expect(work.isGone, isTrue);
  });

  test('damaged notes say nothing', () {
    expect(StayNotes.fromJson({'since': 'soon', 'told': null, 'x': 1}), const StayNotes());
  });

  test('whatever the clock and the person do, work goes only after a day that was announced', () {
    final random = Random(7);
    for (var life = 0; life < 2000; life++) {
      final work = _Work(first);
      // The real days, and by how much the clock is wrong at the moment.
      var wrong = 0;
      final said = <int, int?>{};
      var hasJumped = false;
      for (var real = 0; real < 400 && !work.isGone; real += 1 + random.nextInt(random.nextBool() ? 2 : 40)) {
        if (life.isOdd && random.nextInt(6) == 0) {
          wrong = random.nextBool() ? 0 : random.nextInt(4000) - 2000;
          hasJumped = true;
        }
        final isSeen = random.nextInt(4) > 0;
        final left = work.start(day(real + wrong), isSeen: isSeen);
        if (isSeen && left != null) said[real] = left;
        if (work.isGone) {
          expect(said.values, contains(1), reason: 'life $life');
          if (!hasJumped) {
            expect(real, greaterThanOrEqualTo(30));
            expect(real - said.keys.first, greaterThanOrEqualTo(7), reason: 'life $life');
          }
        }
      }
    }
  });
}

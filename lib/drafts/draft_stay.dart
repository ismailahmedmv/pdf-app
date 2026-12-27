import 'dart:math';

/// The time, for everything about how old unfinished work is. Tests may replace it.
DateTime Function() draftClock = DateTime.now;

/// The number of the day on which [time] is. Days are counted as people do, from midnight to midnight.
int dayOf(DateTime time) =>
    DateTime.utc(time.year, time.month, time.day).millisecondsSinceEpoch ~/ Duration.millisecondsPerDay;

/// What is kept beside unfinished work about its end. Each time may be missing.
class StayNotes {
  const StayNotes({this.since, this.told, this.toldLast});

  factory StayNotes.fromJson(Map<String, Object?> json) {
    DateTime? time(String name) => switch (json[name]) {
      final int time => DateTime.fromMillisecondsSinceEpoch(time),
      _ => null,
    };
    return StayNotes(since: time('since'), told: time('told'), toldLast: time('toldLast'));
  }

  /// When the days started again without a change to the work.
  final DateTime? since;

  /// When the person first saw that the work goes, and when they first saw that it goes on the next day.
  final DateTime? told, toldLast;

  Map<String, Object?> toJson() => {
    'since': ?since?.millisecondsSinceEpoch,
    'told': ?told?.millisecondsSinceEpoch,
    'toldLast': ?toldLast?.millisecondsSinceEpoch,
  };

  @override
  bool operator ==(Object other) =>
      other is StayNotes && (other.since, other.told, other.toldLast) == (since, told, toldLast);
  @override
  int get hashCode => Object.hash(since, told, toldLast);
}

/// How long unfinished work stays that nobody touches.
///
/// It goes after [days], but never before the person has seen that on an earlier day, [warning] days ahead, and again on
/// the day before it goes. So nothing is lost when the app was not opened for months, or when the clock of the device
/// jumps: a time that is still to come was written by a wrong clock, and does not count.
class DraftStay {
  factory DraftStay({required DateTime changed, required StayNotes notes, required DateTime now}) {
    DateTime? past(DateTime? time) => time == null || time.isAfter(now) ? null : time;
    DateTime? after(DateTime? time, DateTime start) => time == null || time.isBefore(start) ? null : time;

    final starts = [?past(changed), ?past(notes.since)];
    final start = starts.isEmpty ? now : starts.reduce((a, b) => a.isAfter(b) ? a : b);
    final since = starts.isEmpty ? now : past(notes.since);
    final today = dayOf(now);
    var end = dayOf(start) + days;
    if (end - today > warning) {
      final kept = StayNotes(since: since);
      return DraftStay._(kept, kept, null, false);
    }
    final told = after(past(notes.told), start);
    end = max(end, dayOf(told ?? now) + warning);
    final isNear = end - today <= 1;
    final toldLast = isNear && told != null ? after(past(notes.toldLast), told) : null;
    if (isNear) end = max(end, dayOf(toldLast ?? now) + 1);
    final kept = StayNotes(since: since, told: told, toldLast: toldLast);
    final seen = StayNotes(since: since, told: told ?? now, toldLast: isNear ? toldLast ?? now : null);
    return DraftStay._(kept, seen, end, end <= today);
  }

  const DraftStay._(this.kept, this.seen, this.lastDay, this.isOver);

  static const days = 30, warning = 7;

  /// What to keep, whether the person sees something or not.
  final StayNotes kept;

  /// What to keep as soon as the person has seen when the work goes.
  final StayNotes seen;

  /// The day on which the work goes, as [dayOf] counts them. Null while that is too far away to speak of it.
  final int? lastDay;

  /// Whether the work goes the next time that the app starts.
  final bool isOver;
}

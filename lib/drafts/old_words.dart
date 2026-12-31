import 'dart:math';
import 'dart:typed_data';

// Unfinished work is kept beside a file that may have a password. What a person typed stands in it as it is, but nobody
// should find words of the file there. So those are only named by their place.

/// Finds the words of one text in others, as quickly in a long one as in a short one.
class KnownWords {
  KnownWords(this._known);
  final String _known;

  /// Fewer letters in a row are in many words.
  static const _fewest = 3;

  /// With so many in a row, there is no need to look for more elsewhere.
  static const _enough = 32;

  /// How many places with the same letters are looked at. All of them would take minutes in a long text of equal letters.
  static const _mostPlaces = 16;

  /// The last place of each run of [_fewest] letters, and for each place the one before with the same run.
  late final _places = () {
    final last = <int, int>{}, before = Int32List(max(0, _known.length - _fewest + 1));
    for (var at = 0; at < before.length; at++) {
      final run = _runAt(_known, at);
      before[at] = last[run] ?? -1;
      last[run] = at;
    }
    return (last: last, before: before);
  }();

  static int _runAt(String text, int at) =>
      (text.codeUnitAt(at) * 0x10000 + text.codeUnitAt(at + 1)) * 0x10000 + text.codeUnitAt(at + 2);

  /// [text] in parts: what is new as it is, and for what is known, only from where to where. No [_fewest] letters in a row
  /// of what is new are known.
  List<Object> leftOutOf(String text) {
    final parts = <Object>[];
    final typed = StringBuffer();
    void endTyped() {
      if (typed.isNotEmpty) parts.add(typed.toString());
      typed.clear();
    }

    // Where the last part ended, and how many letters are new since then.
    var end = 0, added = 0;
    for (var at = 0; at < text.length;) {
      var start = 0, longest = 0;
      void look(int from) {
        if (from < 0) return;
        var length = 0;
        while (at + length < text.length &&
            from + length < _known.length &&
            text.codeUnitAt(at + length) == _known.codeUnitAt(from + length)) {
          length++;
        }
        if (length > longest) (start, longest) = (from, length);
      }

      // It mostly goes on after the letters that were put in or replaced, up to the end.
      look(end);
      look(end + added);
      look(_known.length - text.length + at);
      if (longest < _enough && at + _fewest <= text.length) {
        var from = _places.last[_runAt(text, at)] ?? -1;
        for (var i = 0; i < _mostPlaces && from >= 0; i++) {
          look(from);
          from = _places.before[from];
        }
      }
      if (longest < _fewest) {
        typed.writeCharCode(text.codeUnitAt(at++));
        added++;
        continue;
      }
      endTyped();
      parts.add([start, start + longest]);
      at += longest;
      (end, added) = (start + longest, 0);
    }
    endTyped();
    return parts;
  }

  /// Whether [text] has any of them, so that [leftOutOf] finds a part.
  bool areIn(String text) {
    for (var at = 0; at + _fewest <= text.length; at++) {
      if (_places.last.containsKey(_runAt(text, at))) return true;
    }
    return false;
  }
}

/// One [text] in parts, without the words of the [old] one. See [KnownWords.leftOutOf].
List<Object> withoutOldWords(String text, String old) => KnownWords(old).leftOutOf(text);

/// Whether only the file can tell some of the words of [parts].
bool needsOldWords(Object? parts) => parts is List<Object?> && parts.any((part) => part is List<Object?>);

/// The other way round. Null when [parts] make no sense.
String? withOldWords(Object? parts, String old) {
  if (parts is! List<Object?>) return null;
  final text = StringBuffer();
  for (final part in parts) {
    switch (part) {
      case String():
        text.write(part);
      case [final int start, final int end] when start >= 0 && start <= end && end <= old.length:
        text.write(old.substring(start, end));
      default:
        return null;
    }
  }
  return text.toString();
}

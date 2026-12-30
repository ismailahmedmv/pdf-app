// Unfinished work is kept beside a file that may have a password. What a person typed stands in it as it is, but nobody
// should find words of the file there. So those are only named by their place.

/// [text] in parts: what is new as it is, and for what is in the [old] one already, only from where to where.
List<Object> withoutOldWords(String text, String old) {
  // Fewer letters in a row are in many words.
  const fewest = 3;
  final parts = <Object>[];
  final typed = StringBuffer();
  void endTyped() {
    if (typed.isNotEmpty) parts.add(typed.toString());
    typed.clear();
  }

  for (var at = 0; at < text.length;) {
    var start = 0, longest = 0;
    for (var from = 0; from + longest < old.length; from++) {
      var length = 0;
      while (at + length < text.length &&
          from + length < old.length &&
          text.codeUnitAt(at + length) == old.codeUnitAt(from + length)) {
        length++;
      }
      if (length > longest) (start, longest) = (from, length);
    }
    if (longest < fewest) {
      typed.writeCharCode(text.codeUnitAt(at++));
      continue;
    }
    endTyped();
    parts.add([start, start + longest]);
    at += longest;
  }
  endTyped();
  return parts;
}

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

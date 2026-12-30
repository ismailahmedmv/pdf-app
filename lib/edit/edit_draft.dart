import 'dart:convert';

import 'package:crypto/crypto.dart';

import '../engine/pdf_editor.dart';
import 'edited_line.dart';

/// [line] to keep on disk, without any words of the file. That may have a password, and then nobody else should read
/// them. [was] is the [checksumOf] its page.
Map<String, Object?> writeLineDraft(EditedLine line, {required int was}) => {
  'page': line.page,
  'id': line.line.ids.first,
  'was': was,
  if (line.isRemoved)
    'isRemoved': true
  else ...{
    'text': withoutOldWords(line.text, line.line.text),
    'family': line.family.name,
    'isBold': line.isBold,
    'size': line.size,
  },
};

/// The other way round, for the [line] that has its number in [json]. Null when that makes no sense.
EditedLine? readLineDraft(
  Map<String, Object?> json,
  PageLine line, {
  required int page,
  required double pageWidth,
}) {
  final old = EditedLine.of(line, page: page, pageWidth: pageWidth);
  if (json['isRemoved'] == true) return old.copyWith(isRemoved: true);
  final text = withOldWords(json['text'], line.text), size = json['size'];
  if (text == null || size is! num) return null;
  return old.copyWith(
    text: text,
    family: LetterFamily.values.asNameMap()[json['family']],
    isBold: json['isBold'] == true,
    size: size == line.size
        ? line.size
        : size.toDouble().clamp(EditedLine.smallestSize, EditedLine.largestSize),
  );
}

/// Tells whether the words of a page are still read as they were when the draft was written.
///
/// It is made from the whole page and is short on purpose. With one for each line, somebody could try out which sum or
/// name stood there.
int checksumOf(PageItems items) {
  final words = jsonEncode([for (final line in items.lines) line.text]);
  final bytes = sha256.convert(utf8.encode(words)).bytes;
  return bytes[0] << 8 | bytes[1];
}

/// [text] in parts: what is new as it is, and for what stood in the [old] line already, only from where to where.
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

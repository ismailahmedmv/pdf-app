import 'dart:convert';

import 'package:crypto/crypto.dart';

import '../drafts/old_words.dart';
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
    'next': ?line.next,
  },
};

/// The other way round, for the [line] that has its number in [json]. Null when that makes no sense.
EditedLine? readLineDraft(
  Map<String, Object?> json,
  PageLine line, {
  required int page,
  required double pageWidth,
}) {
  final next = json['next'];
  final old = EditedLine.of(
    line,
    page: page,
    pageWidth: pageWidth,
    next: next is num ? next.toDouble() : null,
  );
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

import 'dart:math';
import 'dart:ui';

import '../core/pdf_file.dart';
import '../drafts/old_words.dart';
import '../workspace/tool_work.dart';
import 'ink_color.dart';
import 'placed_item.dart';
import 'sign_session.dart';
import 'signature_art.dart';

/// Signatures never change, so each is turned into JSON only once.
final _known = Expando<Map<String, Object?>>();

/// [content] to keep on disk. Every signature is in it once, however often it is on the pages, and the picture of one
/// is a file beside it. [valueOf] is what one of the [fields] has in the file, and those words are not kept.
ToolDraft writeSignDraft(
  SignContent content, {
  required Iterable<String> fields,
  required String Function(String id) valueOf,
}) {
  final placed = KnownWords(
    [
      for (final item in content.items)
        if (item is TextItem) item.text,
    ].join('\n'),
  );
  // An answer that did not fit in its field was put on the page. The field can have another one by now, or its old one
  // again, so it does not matter which fields are changed.
  final moved = {
    for (final id in fields)
      if (valueOf(id) case final value when placed.areIn(value)) id: value.length,
  };
  final movedWords = KnownWords(_movedWords(moved.keys, valueOf));
  final arts = <Map<String, Object?>>[];
  final files = <PdfFile>[];
  final places = <SignatureArt, int>{};

  int placeOf(SignatureArt art) => places.putIfAbsent(art, () {
    if (art is PictureSignature) {
      arts.add({'kind': 'picture', 'file': files.length});
      files.add(PdfFile(name: 'signature', bytes: art.data));
    } else {
      arts.add(_known[art] ??= art.toJson());
    }
    return arts.length - 1;
  });

  return (
    content: {
      'items': [
        for (final item in content.items)
          // A text without words goes away by itself.
          if (item is! TextItem || item.text.trim().isNotEmpty)
            {
              'page': item.page,
              'x': item.position.dx,
              'y': item.position.dy,
              ...switch (item) {
                TextItem(:final isDate, :final text, :final fontSize, :final ink, :final width) => {
                  'kind': isDate ? 'date' : 'text',
                  'text': movedWords.leftOutOf(text),
                  'fontSize': fontSize,
                  'ink': ink.name,
                  'width': ?width,
                },
                MarkItem(:final mark, :final side, :final ink) => {
                  'kind': mark.name,
                  'width': side,
                  'ink': ink.name,
                },
                SignatureItem(:final art, :final width) => {
                  'kind': 'signature',
                  'width': width,
                  'art': placeOf(art),
                },
              },
            },
      ],
      'arts': arts,
      if (moved.isNotEmpty) 'moved': moved,
      'texts': content.texts.map((id, text) => MapEntry(id, withoutOldWords(text, valueOf(id)))),
      'checks': content.checks,
    },
    files: files,
  );
}

String _movedWords(Iterable<String> fields, String Function(String id) valueOf) =>
    fields.map(valueOf).join('\n');

/// Whether [draft] has words that only the fields in the file can tell.
bool needsFieldsInFile(Map<String, Object?> draft) => [
  if (draft['texts'] case final Map<String, Object?> texts) ...texts.values,
  for (final item in _listIn(draft['items']))
    if (item is Map<String, Object?>) item['text'],
].any(needsOldWords);

/// The other way round. Leaves out what makes no sense, and keeps the rest.
Future<({List<PlacedItem> items, Map<String, String> texts, Map<String, bool> checks})> readSignDraft(
  ToolDraft draft, {
  required int Function() newId,
  required Size Function(int page) pageSize,
  required String Function(String id) valueOf,
}) async {
  final texts = _mapIn<Object>(draft.content['texts']);
  // Version 0.1.0 has written whole texts.
  String? read(Object? text, String old) => text is String ? text : withOldWords(text, old);
  final moved = _mapIn<int>(draft.content['moved']);
  // Other words in the file would give another text.
  final isSame = moved.entries.every((field) => valueOf(field.key).length == field.value);
  final movedWords = isSame ? _movedWords(moved.keys, valueOf) : '';
  final arts = <SignatureArt?>[];
  for (final json in _listIn(draft.content['arts'])) {
    try {
      arts.add(await _readArt(json! as Map<String, Object?>, draft.files));
    } on Object {
      arts.add(null);
    }
  }
  final items = <PlacedItem>[];
  for (final json in _listIn(draft.content['items'])) {
    try {
      final item = json! as Map<String, Object?>;
      items.add(_readItem(item, read(item['text'], movedWords), arts, newId(), pageSize));
    } on Object {
      // See above.
    }
  }
  return (
    items: items,
    texts: {for (final MapEntry(key: id, value: text) in texts.entries) id: ?read(text, valueOf(id))},
    checks: _mapIn<bool>(draft.content['checks']),
  );
}

/// Whether the [content] of a draft has something for the pages, and not only answers for the fields.
bool hasPlacedItems(Map<String, Object?> content) => _listIn(content['items']).isNotEmpty;

/// How many things on the pages and texts of fields the [content] of a draft has.
int countWritten(Map<String, Object?> content) =>
    _listIn(content['items']).length + _mapIn<Object>(content['texts']).length;

List<Object?> _listIn(Object? json) => json is List<Object?> ? json : const [];

Map<String, T> _mapIn<T extends Object>(Object? json) => {
  if (json is Map<String, Object?>)
    for (final MapEntry(:key, :value) in json.entries)
      if (value is T) key: value,
};

Future<SignatureArt> _readArt(Map<String, Object?> json, List<PdfFile> files) => json['kind'] == 'picture'
    ? PictureSignature.decode(files[json['file']! as int].bytes)
    : SignatureArt.fromJson(json);

PlacedItem _readItem(
  Map<String, Object?> json,
  String? text,
  List<SignatureArt?> arts,
  int id,
  Size Function(int page) pageSize,
) {
  double number(String key) => (json[key]! as num).toDouble();
  InkColor ink() => InkColor.values.byName(json['ink']! as String);
  final page = json['page']! as int;
  final position = Offset(number('x'), number('y'));
  final limit = pageSize(page);
  final kind = json['kind'];
  switch (kind) {
    case 'text' || 'date':
      return TextItem(
        id: id,
        page: page,
        position: position,
        text: text!,
        fontSize: number('fontSize').clamp(1, TextItem.maxFontSize),
        ink: ink(),
        maxWidth: limit.width,
        width: json['width'] == null ? null : min(number('width'), limit.width),
        isDate: kind == 'date',
      );
    case 'signature':
      final width = number('width');
      return SignatureItem(
        id: id,
        page: page,
        position: position,
        art: arts[json['art']! as int]!,
        width: width,
      ).resizedTo(Size(width, 0), limit);
    default:
      final side = number('width');
      return MarkItem(
        id: id,
        page: page,
        position: position,
        mark: Mark.values.byName(kind! as String),
        side: side,
        ink: ink(),
      ).resizedTo(Size.square(side), limit);
  }
}

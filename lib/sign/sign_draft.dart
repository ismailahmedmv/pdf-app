import 'dart:math';
import 'dart:ui';

import '../core/pdf_file.dart';
import '../workspace/tool_work.dart';
import 'ink_color.dart';
import 'placed_item.dart';
import 'sign_session.dart';
import 'signature_art.dart';

/// Signatures never change, so each is turned into JSON only once.
final _known = Expando<Map<String, Object?>>();

/// [content] to keep on disk. Every signature is in it once, however often it is on the pages, and the picture of one
/// is a file beside it.
ToolDraft writeSignDraft(SignContent content) {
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
                  'text': text,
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
      'texts': content.texts,
      'checks': content.checks,
    },
    files: files,
  );
}

/// The other way round. Leaves out what makes no sense, and keeps the rest.
Future<({List<PlacedItem> items, Map<String, String> texts, Map<String, bool> checks})> readSignDraft(
  ToolDraft draft, {
  required int Function() newId,
  required Size Function(int page) pageSize,
}) async {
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
      items.add(_readItem(json! as Map<String, Object?>, arts, newId(), pageSize));
    } on Object {
      // See above.
    }
  }
  return (
    items: items,
    texts: _mapIn<String>(draft.content['texts']),
    checks: _mapIn<bool>(draft.content['checks']),
  );
}

/// Whether the [content] of a draft has something for the pages, and not only answers for the fields.
bool hasPlacedItems(Map<String, Object?> content) => _listIn(content['items']).isNotEmpty;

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
        text: json['text']! as String,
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

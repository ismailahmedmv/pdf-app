import 'dart:ui';

import '../drafts/old_words.dart';
import '../engine/pdf_editor.dart';

/// What is new, by the id of the comment in the file.
typedef CommentChanges = ({List<PdfComment> added, Map<String, String> texts, Set<String> removed});

/// Lines never change, and a drawing can have very many, so each is written down only once.
final _known = Expando<List<double>>();

/// The words of the comments [inFile] that are changed or removed. A new text can have some of them, and so can a comment
/// that has taken the place of another, as with a new colour.
String _oldWords(List<PdfComment> inFile, Iterable<String> texts, Iterable<String> removed) {
  final ids = {...texts, ...removed};
  return [
    for (final comment in inFile)
      if (ids.contains(comment.id)) comment.text,
  ].join('\n');
}

/// [changes] to keep on disk, without any words of the comments [inFile].
Map<String, Object?> writeCommentDraft(CommentChanges changes, {required List<PdfComment> inFile}) {
  final old = _oldWords(inFile, changes.texts.keys, changes.removed);
  return {
    'old': old.length,
    'added': [
      for (final comment in changes.added)
        {
          'id': comment.id,
          'page': comment.page,
          'kind': comment.kind.name,
          'rect': _sides(comment.rect),
          if (comment.lines.isNotEmpty) 'lines': [for (final line in comment.lines) _sides(line)],
          if (comment.strokes.isNotEmpty)
            'strokes': [for (final stroke in comment.strokes) _known[stroke] ??= _numbers(stroke)],
          'color': comment.color,
          'width': comment.strokeWidth,
          'text': withoutOldWords(comment.text, old),
        },
    ],
    'texts': changes.texts.map((id, text) => MapEntry(id, withoutOldWords(text, old))),
    'removed': [...changes.removed],
  };
}

/// Whether [draft] has words that only the comments in the file can tell.
bool needsOldWords(Map<String, Object?> draft) {
  final texts = draft['texts'];
  return [
    if (texts is Map<String, Object?>) ...texts.values,
    for (final comment in _listIn(draft['added']))
      if (comment is Map<String, Object?>) comment['text'],
  ].any((parts) => _listIn(parts).any((part) => part is List<Object?>));
}

/// The other way round, for a file with [pageCount] pages and the comments [inFile]. Leaves out what makes no sense, and
/// keeps the rest.
CommentChanges readCommentDraft(
  Map<String, Object?> draft, {
  required int pageCount,
  required List<PdfComment> inFile,
}) {
  final texts = switch (draft['texts']) {
    final Map<String, Object?> texts => texts,
    _ => const <String, Object?>{},
  };
  final removed = _listIn(draft['removed']).whereType<String>().toSet();
  final old = _oldWords(inFile, texts.keys, removed);
  // Version 0.1.0 has written whole texts.
  String? read(Object? text) =>
      text is String ? text : withOldWords(text, draft['old'] == old.length ? old : '');
  return (
    added: [for (final json in _listIn(draft['added'])) ?_read(json, pageCount, read)],
    texts: {for (final MapEntry(:key, :value) in texts.entries) key: ?read(value)},
    removed: removed,
  );
}

List<Object?> _listIn(Object? json) => json is List<Object?> ? json : const [];

PdfComment? _read(Object? json, int pageCount, String? Function(Object? text) readText) {
  try {
    final map = json! as Map<String, Object?>;
    final comment = PdfComment(
      id: map['id']! as String,
      page: map['page']! as int,
      kind: CommentKind.values.byName(map['kind']! as String),
      rect: _box(map['rect']),
      lines: [for (final line in _listIn(map['lines'])) _box(line)],
      strokes: [
        for (final stroke in _listIn(map['strokes']))
          if (_points(stroke) case final points when points.isNotEmpty) points,
      ],
      color: map['color']! as int,
      strokeWidth: (map['width']! as num).toDouble(),
      text: readText(map['text'])!,
    );
    final isWhole = switch (comment.kind) {
      CommentKind.drawing => comment.strokes.isNotEmpty,
      CommentKind.note => !comment.rect.isEmpty,
      CommentKind.other => false,
      _ => comment.lines.isNotEmpty,
    };
    return isWhole && comment.page >= 0 && comment.page < pageCount ? comment : null;
  } on Object {
    return null;
  }
}

List<double> _sides(Rect box) => [box.left, box.top, box.right, box.bottom];

Rect _box(Object? json) {
  final [left, top, right, bottom] = (json! as List<Object?>).cast<num>();
  return Rect.fromLTRB(left.toDouble(), top.toDouble(), right.toDouble(), bottom.toDouble());
}

/// One number after the other, exact to a hundredth of a point. A finger is not, and more digits only take room.
List<double> _numbers(List<Offset> stroke) => [
  for (final Offset(:dx, :dy) in stroke) ...[
    (dx * 100).roundToDouble() / 100,
    (dy * 100).roundToDouble() / 100,
  ],
];

List<Offset> _points(Object? json) {
  final numbers = (json! as List<Object?>).cast<num>();
  return [
    for (var i = 0; i + 1 < numbers.length; i += 2) Offset(numbers[i].toDouble(), numbers[i + 1].toDouble()),
  ];
}

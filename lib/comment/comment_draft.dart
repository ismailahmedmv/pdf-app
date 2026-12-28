import 'dart:ui';

import '../engine/pdf_editor.dart';

/// What is new, by the id of the comment in the file.
typedef CommentChanges = ({List<PdfComment> added, Map<String, String> texts, Set<String> removed});

/// Lines never change, and a drawing can have very many, so each is written down only once.
final _known = Expando<List<double>>();

/// [changes] to keep on disk.
Map<String, Object?> writeCommentDraft(CommentChanges changes) => {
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
        'text': comment.text,
      },
  ],
  'texts': changes.texts,
  'removed': [...changes.removed],
};

/// The other way round, for a file with [pageCount] pages. Leaves out what makes no sense, and keeps the rest.
CommentChanges readCommentDraft(Map<String, Object?> draft, {required int pageCount}) {
  final texts = draft['texts'];
  return (
    added: [for (final json in _listIn(draft['added'])) ?_read(json, pageCount)],
    texts: {
      if (texts is Map<String, Object?>)
        for (final MapEntry(:key, :value) in texts.entries)
          if (value is String) key: value,
    },
    removed: {..._listIn(draft['removed']).whereType<String>()},
  );
}

List<Object?> _listIn(Object? json) => json is List<Object?> ? json : const [];

PdfComment? _read(Object? json, int pageCount) {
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
      text: map['text']! as String,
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

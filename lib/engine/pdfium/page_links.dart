import 'dart:math';

import 'page_geometry.dart';
import 'page_lines.dart';
import 'page_stream.dart';
import 'saved_file.dart';
import 'written_line.dart';

/// What people see on a page that is about to change. Boxes are left, top, width and height on the page as shown.
class SeenOnPage {
  SeenOnPage({
    required List<TextPiece> goneTexts,
    required this.gonePictures,
    required List<List<Letter>> stayingTexts,
    required this.stayingPictures,
  }) : goneLines = joinLines(goneTexts) ?? const [],
       goneLetters = _boxesOf(goneTexts.map((piece) => piece.letters)),
       stayingLetters = _boxesOf(stayingTexts);

  final List<TextLine> goneLines;
  late final _words = {
    for (final line in goneLines) line: [...lettersOf(line)],
  };
  final List<List<double>> goneLetters, gonePictures, stayingLetters, stayingPictures;

  /// How long it takes to look at everything. The area of a picture takes longer than the middle of a letter.
  late final int size =
      goneLetters.length +
      stayingLetters.length +
      (gonePictures.length + stayingPictures.length + goneLines.length) * 5;

  static List<List<double>> _boxesOf(Iterable<List<Letter>> texts) => [
    for (final letters in texts)
      for (final Letter(:box) in letters)
        if (box[2] > 0 && box[3] > 0) box,
  ];
}

/// Takes the links off the words and pictures that go, because they would still lead to the old address. A link that is
/// also on something else gets smaller. One whose words or address are in a changed line as before goes with them.
///
/// The new list of annotations is put in [page], or in [changed] when it is an object of its own. Only links are looked
/// at: comments and form fields are never taken out.
///
/// [file] is what is written, and can be locked. [plain] says the same without the lock.
void changeLinks({
  required SavedFile plain,
  required SavedFile file,
  required int number,
  required Map<String, Object?> page,
  required Map<int, Object?> changed,
  required PageGeometry geometry,
  required SeenOnPage Function() see,
  required List<WrittenLine> newLines,
}) {
  final listed = page['Annots'], annotations = file.follow(listed);
  if (annotations is! List) return;
  final asPlain = plain.follow((plain[number]! as Map)['Annots'])! as List;
  final links = <int, List<_Quad>>{
    for (final (i, item) in asPlain.indexed)
      if (plain.follow(item) case final Map<String, Object?> link when link['Subtype'] == '/Link')
        i: _quadsOf(plain, link, geometry),
  }..removeWhere((_, quads) => quads.isEmpty);
  if (links.isEmpty) return;
  final seen = see();
  var spent = 0;
  // Far more than on any page. A small file could otherwise keep the app busy for hours.
  void spend(int count) {
    spent += count;
    if (spent > 50000000) throw const UnknownStream('It has too many links.');
  }

  final result = <Object?>[...annotations];
  var isSame = true;
  links.forEach((i, quads) {
    final link = file.follow(annotations[i])! as Map<String, Object?>;
    final now = _changed(
      plain,
      plain.follow(asPlain[i])! as Map<String, Object?>,
      quads,
      seen,
      newLines,
      spend,
    );
    if (now == null) return;
    isSame = false;
    final Map<String, Object?>? object = now.isEmpty
        ? null
        : ({...link, 'Rect': _rectOf(now, geometry)}..remove('QuadPoints'));
    if (object != null && now.every((quad) => quad.points != null)) {
      object['QuadPoints'] = [for (final quad in now) ...quad.points!];
    }
    switch (annotations[i]) {
      case Ref(number: final place):
        // Something else can point to it, such as the structure for screen readers. Then it is empty.
        changed[place] = object;
        if (object == null) result[i] = null;
      case _:
        result[i] = object;
    }
  });
  if (isSame) return;
  result.removeWhere((item) => item == null);
  listed is Ref ? changed[listed.number] = result : page['Annots'] = result;
}

/// A part of the area of a link. It has [points] when they are in the file, for a link on several lines.
typedef _Quad = ({List<double> box, List<Object?>? points});

List<_Quad> _quadsOf(SavedFile file, Map<String, Object?> link, PageGeometry geometry) {
  List<double>? numbers(Object? value) => switch (file.follow(value)) {
    final List<Object?> list => switch ([for (final item in list) ?double.tryParse('${file.follow(item)}')]) {
      final numbers when numbers.length == list.length && numbers.every((number) => number.isFinite) =>
        numbers,
      _ => null,
    },
    _ => null,
  };
  List<double> boxOf(List<double> points) {
    final across = [for (var i = 0; i < points.length; i += 2) points[i]];
    final up = [for (var i = 1; i < points.length; i += 2) points[i]];
    return geometry.displayRect(across.reduce(min), up.reduce(min), across.reduce(max), up.reduce(max));
  }

  final rect = numbers(link['Rect']);
  if (rect == null || rect.length != 4) return const [];
  final whole = boxOf(rect), points = numbers(link['QuadPoints']);
  if (points == null || points.isEmpty || points.length % 8 != 0) return [(box: whole, points: null)];
  final quads = [
    for (var i = 0; i < points.length; i += 8)
      (
        box: boxOf(points.sublist(i, i + 8)),
        points: (file.follow(link['QuadPoints'])! as List).sublist(i, i + 8),
      ),
  ];
  // Programs do not look at them when one is outside the area.
  final [x, y, width, height] = whole;
  final areInside = quads.every((quad) {
    final [left, top, wide, high] = quad.box;
    return left > x - 2 && top > y - 2 && left + wide < x + width + 2 && top + high < y + height + 2;
  });
  return areInside ? quads : [(box: whole, points: null)];
}

/// Where [link] is after the change. Empty when it goes, and null when it stays as it is.
List<_Quad>? _changed(
  SavedFile file,
  Map<String, Object?> link,
  List<_Quad> quads,
  SeenOnPage seen,
  List<WrittenLine> newLines,
  void Function(int count) spend,
) {
  spend(quads.length * seen.size + newLines.length);
  bool holds(List<double> box) => quads.any((quad) => _isOver(quad.box, box));
  final goneLetters = seen.goneLetters.where(holds).toList();
  final gonePictures = seen.gonePictures.where((box) => quads.any((quad) => _sharedOf(box, quad.box) > 0.5));
  final isOnGone = seen.gonePictures.any((box) => quads.every((quad) => _sharedOf(quad.box, box) > 0.5));
  if (goneLetters.isEmpty && gonePictures.isEmpty && !isOnGone) return null;

  final staying = seen.stayingLetters.where(holds).toList();
  final pictures = [
    for (final box in seen.stayingPictures)
      // Not the background of the page.
      if (quads.any((quad) => _sharedOf(box, quad.box) > 0.5)) box,
  ];
  // An area is often a little too large, and reaches into the next word.
  if (pictures.isNotEmpty || staying.length * 10 > goneLetters.length + staying.length) {
    if (gonePictures.isEmpty && goneLetters.length * 10 <= goneLetters.length + staying.length) return null;
    return _cut(quads, [...staying, ...pictures]);
  }
  if (goneLetters.isEmpty) return const [];

  final lines = [
    for (final line in seen.goneLines)
      if (line.pieces.any((piece) => piece.letters.any((letter) => holds(letter.box)))) line,
  ];
  final places = [
    for (final line in lines)
      for (final piece in line.pieces) ?piece.box,
  ];
  if (places.isEmpty) return const [];
  final old = _around(places);
  final inPlace = [
    for (final line in newLines)
      if (_areaShared(line.box, old) > 0) line,
  ]..sort((a, b) => _areaShared(b.box, old).compareTo(_areaShared(a.box, old)));
  if (inPlace.isEmpty) return const [];
  final action = file.follow(link['A']);
  // It leads to another place in this file, and that is still there.
  if (action is Map ? action['S'] == '/GoTo' : link.containsKey('Dest')) return null;
  final address = action is Map ? _addressOf(file.follow(action['URI'])) : null;
  final isRead = !lines.any((line) => line.pieces.any((piece) => piece.isUnread));
  final words = !isRead
      ? ''
      : [
          for (final line in lines)
            for (final (:text, :isAfterGap, :box, ids: _) in seen._words[line]!)
              if (holds(box)) '${isAfterGap ? ' ' : ''}$text',
        ].join();
  for (final wanted in [words, ?address]) {
    spend(wanted.length * inPlace.first.letters.length);
    if (_placeOf(wanted, inPlace.first) case final box?) return [(box: box, points: null)];
  }
  return const [];
}

/// The parts of [quads] that hold something in [staying], or else the area around that.
List<_Quad>? _cut(List<_Quad> quads, List<List<double>> staying) {
  final kept = [
    for (final quad in quads)
      if (staying.any((box) => _isOver(quad.box, box) || _sharedOf(box, quad.box) > 0.5)) quad,
  ];
  if (quads.length > 1 && kept.isNotEmpty) return kept.length < quads.length ? kept : null;
  final [left, top, width, height] = _around(staying);
  final [x, y, wide, high] = _around([for (final quad in quads) quad.box]);
  final x1 = max(left - 1, x), y1 = max(top - 1, y);
  final x2 = min(left + width + 1, x + wide), y2 = min(top + height + 1, y + high);
  return [
    (box: [x1, y1, x2 - x1, y2 - y1], points: null),
  ];
}

/// Where [line] says [words], as whole words and not as a part of a longer address.
List<double>? _placeOf(String words, WrittenLine line) {
  final parts = words.trim().split(RegExp(r'\s+')).where((part) => part.isNotEmpty).map(RegExp.escape);
  if (parts.isEmpty) return null;
  final text = StringBuffer(), letters = <int>[];
  for (final (i, letter) in line.letters.indexed) {
    text.write(letter.text);
    letters.addAll(List.filled(letter.text.length, i));
  }
  final match = RegExp(
    r'(?<![\p{L}\p{N}\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?'
    '${parts.join(r'\s*')}'
    r'(?!/?[\p{L}\p{N}\p{M}@_%+=&#~-]|[.:?][\p{L}\p{N}])',
    caseSensitive: false,
    unicode: true,
  ).firstMatch('$text');
  if (match == null) return null;
  final found = line.letters.sublist(letters[match.start], letters[match.end - 1] + 1);
  final left = found.map((letter) => letter.left).reduce(min);
  return [left, line.box[1], found.map((letter) => letter.right).reduce(max) - left, line.box[3]];
}

/// As people write it in a text.
String? _addressOf(Object? value) {
  if (value is! String || value.length < 2) return null;
  final inside = value.substring(1, value.length - 1);
  final text = value.startsWith('<')
      ? String.fromCharCodes([
          for (final digits in RegExp('[0-9a-fA-F]{2}').allMatches(inside)) int.parse(digits[0]!, radix: 16),
        ])
      : inside.replaceAllMapped(RegExp(r'\\([0-7]{1,3}|.)', dotAll: true), (match) {
          final code = int.tryParse(match[1]!, radix: 8);
          return code == null ? match[1]! : String.fromCharCode(code);
        });
  return text
      .replaceFirst(RegExp('^(https?://|mailto:)', caseSensitive: false), '')
      .replaceFirst(RegExp(r'/$'), '');
}

/// Left, bottom, right and top on the page as it is in the file.
List<String> _rectOf(List<_Quad> quads, PageGeometry geometry) {
  final [left, top, width, height] = _around([for (final quad in quads) quad.box]);
  final (x1, y1) = geometry.toPage(left, top);
  final (x2, y2) = geometry.toPage(left + width, top + height);
  return [
    for (final value in [min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2)]) value.toStringAsFixed(3),
  ];
}

/// Whether the middle of [box] is in [area].
bool _isOver(List<double> area, List<double> box) {
  final x = box[0] + box[2] / 2 - area[0], y = box[1] + box[3] / 2 - area[1];
  return x >= 0 && y >= 0 && x <= area[2] && y <= area[3];
}

double _areaShared(List<double> a, List<double> b) =>
    max(0, min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0])) *
    max(0, min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1]));

/// How much of [box] is in [area], from 0 to 1.
double _sharedOf(List<double> box, List<double> area) {
  final size = box[2] * box[3];
  return size == 0 ? 0 : _areaShared(box, area) / size;
}

List<double> _around(List<List<double>> boxes) {
  final left = boxes.map((box) => box[0]).reduce(min), top = boxes.map((box) => box[1]).reduce(min);
  return [
    left,
    top,
    boxes.map((box) => box[0] + box[2]).reduce(max) - left,
    boxes.map((box) => box[1] + box[3]).reduce(max) - top,
  ];
}

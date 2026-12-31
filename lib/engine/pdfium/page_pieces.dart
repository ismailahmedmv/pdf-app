import 'dart:math';
import 'dart:typed_data';

import 'page_stream.dart';
import 'saved_file.dart';

/// The numbers of the pages in [file], in order.
List<int> pageNumbers(SavedFile file) {
  final pages = <int>[], seen = <int>{};
  final waiting = [(file.follow(file.trailer['Root'])! as Map)['Pages']];
  while (waiting.isNotEmpty) {
    final next = waiting.removeLast();
    if (next is! Ref || !seen.add(next.number)) continue;
    final object = file[next.number];
    if (object is! Map) continue;
    if (file.follow(object['Kids']) case final List<Object?> kids) {
      waiting.addAll(kids.reversed);
    } else {
      pages.add(next.number);
    }
  }
  return pages;
}

/// The fonts, pictures and the like that a page can use. They can stand in a group that the page is in.
Map<String, Object?> listsOf(SavedFile file, Map<Object?, Object?> page) {
  Object? group = page;
  for (var depth = 0; group is Map && depth < 100; depth++) {
    if (file.follow(group['Resources']) case final Map<String, Object?> lists) return lists;
    group = file.follow(group['Parent']);
  }
  return const {};
}

/// A `BDC` instruction by its place in the list of instructions, and the one around it. A page can have very many, so
/// each knows only the next one.
class Mark {
  Mark(this.place, this.outer) : depth = (outer?.depth ?? 0) + 1;

  final int place;
  final Mark? outer;
  final int depth;
}

/// An instruction that shows text or a picture. PDFium makes one object of each.
class Piece {
  const Piece({
    required this.instruction,
    required this.isText,
    this.scale = 1,
    this.lead = 0,
    this.leadAfter = 0,
    this.hasFollower = false,
    this.isDownward = false,
    this.mark,
    this.name,
    this.font,
  });

  final Instruction instruction;
  final bool isText;

  /// How much wider than usual the letters are.
  final double scale;

  /// The numbers in front of the first letter, in thousandths of the size of the letters.
  final double lead;

  /// The numbers between this text and the next.
  final double leadAfter;

  /// Whether the place of the next text follows from the width of this one.
  final bool hasFollower;

  /// Whether its lines go from top to bottom.
  final bool isDownward;

  /// The innermost part of the page that it is in, if any.
  final Mark? mark;

  /// The places of the `BDC` instructions around it, in the list of instructions. The outermost is the first.
  Iterable<int> get marks => [for (var part = mark; part != null; part = part.outer) part.place].reversed;

  /// The name of a picture in the lists of the page.
  final String? name;

  /// The name of the font of a text, in the same way.
  final String? font;
}

/// The stream of one page with the pieces in it, in the order in which PDFium finds them.
class PageDrawing {
  PageDrawing._(
    this.stream,
    this.pieces, {
    required this.lists,
    required this.openings,
    required this.endings,
  });

  /// Throws [UnknownStream] when the page is stored in a way that is not known here. [lists] are those of the page, if
  /// they have been read already.
  factory PageDrawing.read(SavedFile file, int page, {Map<String, Object?>? lists}) {
    final dictionary = file[page]! as Map;
    final contents = file.follow(dictionary['Contents']);
    final parts = <int>[
      if (contents is List<Object?>)
        for (final part in contents)
          if (part is Ref && file[part.number] is Map)
            part.number
          else
            throw const UnknownStream('A part is missing.')
      else if (dictionary['Contents'] case Ref(:final number) when contents != null)
        number,
    ];
    final bytes = BytesBuilder();
    const most = 1 << 25;
    for (final part in parts) {
      bytes.add(unpackStream(file, part, limit: max(0, most - bytes.length)));
      bytes.addByte(0x0a);
    }
    return _Reader(file, lists ?? listsOf(file, dictionary), PageStream(bytes.takeBytes())).read();
  }

  final PageStream stream;
  final List<Piece> pieces;
  final Map<String, Object?> lists;

  /// What has to come before the stream, and after it, so that nothing it sets goes on for what is added.
  final String openings;
  final String endings;
}

/// The settings that `q` keeps and `Q` brings back.
typedef _State = ({double scale, bool isDownward, String? font});

class _Reader {
  _Reader(this.file, this.lists, this.stream);

  final SavedFile file;
  final Map<String, Object?> lists;
  final PageStream stream;

  /// With these, the next text starts where it says and not after the last one.
  static const _moves = {'Td', 'TD', 'Tm', 'T*', "'", '"', 'BT', 'ET'};

  // Reading a list takes time, and a page can ask for the same one at each word or picture.
  late final Object? _fonts = file.follow(lists['Font']), _drawings = file.follow(lists['XObject']);
  final _areDownward = <String, bool>{}, _arePictures = <String, bool>{};

  Object? _listed(Object? list, String name) => list is Map ? file.follow(list[name.substring(1)]) : null;

  bool _isDownward(String font) => _areDownward[font] ??= () {
    final listed = _listed(_fonts, font);
    final encoding = listed is Map ? file.follow(listed['Encoding']) : null;
    return '$encoding'.endsWith('-V') || encoding is Map && encoding['WMode'] == '1';
  }();

  bool _isPicture(String name) => _arePictures[name] ??= switch (_listed(_drawings, name)) {
    {'Subtype': '/Image'} => true,
    _ => false,
  };

  PageDrawing read() {
    final pieces = <Piece>[];
    final instructions = stream.instructions;
    final kept = <_State>[];
    Mark? mark;
    _State state = (scale: 1, isDownward: false, font: null);
    var missing = 0, isInText = false;

    for (final (index, instruction) in instructions.indexed) {
      final Instruction(:name, :operands) = instruction;
      final last = operands.lastOrNull;
      switch (name) {
        case 'q':
          kept.add(state);
        case 'Q' when kept.isEmpty:
          missing++;
        case 'Q':
          state = kept.removeLast();
        case 'BT':
          isInText = true;
        case 'ET':
          isInText = false;
        case 'Tz' when last != null:
          state = (scale: stream.numberOf(last) / 100, isDownward: state.isDownward, font: state.font);
        case 'Tf' when operands.length > 1 && operands[operands.length - 2].kind == OperandKind.name:
          final fontName = stream.textOf(operands[operands.length - 2]);
          state = (scale: state.scale, isDownward: _isDownward(fontName), font: fontName.substring(1));
        case 'BMC' || 'BDC':
          mark = Mark(index, mark);
          if (mark.depth > 201) throw const TooMuchInStream('Marks are too deep.');
        case 'EMC':
          mark = mark?.outer;
        case 'Tj' || "'" || '"' || 'TJ' when last != null && _showsText(last):
          final (after, hasFollower) = _follower(index);
          pieces.add(
            Piece(
              instruction: instruction,
              isText: true,
              scale: state.scale,
              lead: _lead(last),
              leadAfter: after,
              hasFollower: hasFollower,
              isDownward: state.isDownward,
              mark: mark,
              font: state.font,
            ),
          );
        case 'BI':
          pieces.add(Piece(instruction: instruction, isText: false, mark: mark));
        case 'Do' when last?.kind == OperandKind.name:
          final picture = stream.textOf(last!);
          if (_isPicture(picture)) {
            pieces.add(
              Piece(instruction: instruction, isText: false, mark: mark, name: picture.substring(1)),
            );
          }
      }
    }
    return PageDrawing._(
      stream,
      pieces,
      lists: lists,
      openings: 'q\n' * (missing + 1),
      endings: '\n${isInText ? 'ET\n' : ''}${'EMC\n' * (mark?.depth ?? 0)}${'Q\n' * (kept.length + 1)}',
    );
  }

  bool _showsText(Operand operand) =>
      operand.kind == OperandKind.list ? operand.items.any(stream.hasLetters) : stream.hasLetters(operand);

  double _lead(Operand shown) {
    if (shown.kind != OperandKind.list) return 0;
    return shown.items
        .takeWhile((item) => !stream.hasLetters(item))
        .fold(0, (sum, item) => sum + stream.numberOf(item));
  }

  /// The numbers up to the next text after the instruction at [index], and whether that follows on from it.
  (double, bool) _follower(int index) {
    var lead = 0.0;
    for (final Instruction(:name, :operands) in stream.instructions.skip(index + 1)) {
      if (_moves.contains(name)) return (0, false);
      if ((name != 'Tj' && name != 'TJ') || operands.isEmpty) continue;
      lead += _lead(operands.last);
      if (_showsText(operands.last)) return (lead, true);
    }
    return (0, false);
  }
}

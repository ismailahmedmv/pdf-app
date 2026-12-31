import 'dart:convert';
import 'dart:typed_data';

import 'package:archive/archive.dart';

import 'saved_file.dart';

/// A stream that is not made as it should be, or is stored in a way that is not known here.
class UnknownStream implements Exception {
  const UnknownStream(this.what);
  final String what;

  @override
  String toString() => what;
}

/// A stream with far more in it than any page has. PDFium could take very long to read that page.
class TooMuchInStream extends UnknownStream {
  const TooMuchInStream(super.what);
}

enum OperandKind { number, name, string, list, dictionary, other }

/// What stands in front of an instruction, such as a number or a string.
class Operand {
  const Operand(this.kind, this.start, this.end, [this.items = const []]);
  final OperandKind kind;
  final int start;
  final int end;

  /// What is in a list. In a dictionary, names and values by turns.
  final List<Operand> items;
}

/// One of the instructions that draw a page, such as `(Hello) Tj`, and where it is.
class Instruction {
  const Instruction(this.name, this.operands, this.start, this.end);

  /// `BI` stands for a whole picture that is in the page itself, up to its `EI`.
  final String name;
  final List<Operand> operands;
  final int start;
  final int end;
}

/// Takes the stream of a page apart. Only the places of things are kept, so that a change leaves all else as it was.
class PageStream {
  PageStream(this.bytes);

  final Uint8List bytes;
  int _at = 0;

  /// Those that matter for finding text and pictures. The others can be very many, as in maps.
  late final List<Instruction> instructions = _readAll();

  String textOf(Operand operand) => latin1.decode(Uint8List.sublistView(bytes, operand.start, operand.end));

  /// 0 for what is not a number.
  double numberOf(Operand operand) =>
      operand.kind == OperandKind.number ? double.tryParse(textOf(operand)) ?? 0 : 0;

  /// Whether a string has something to show.
  bool hasLetters(Operand operand) {
    if (operand.kind != OperandKind.string) return false;
    if (bytes[operand.start] == _round) return operand.end - operand.start > 2;
    for (var i = operand.start + 1; i < operand.end - 1; i++) {
      if (!_isSpace(bytes[i])) return true;
    }
    return false;
  }

  static const _round = 0x28, _roundEnd = 0x29, _square = 0x5b, _squareEnd = 0x5d;
  static const _angle = 0x3c, _angleEnd = 0x3e, _slash = 0x2f, _percent = 0x25;

  static bool _isSpace(int byte) =>
      byte == 0x20 || byte == 0x0a || byte == 0x0d || byte == 0x09 || byte == 0x0c || byte == 0;

  static bool _endsWord(int byte) => switch (byte) {
    _round || _roundEnd || _square || _squareEnd || _angle || _angleEnd || _slash || _percent => true,
    _ => _isSpace(byte),
  };

  bool get _isAtEnd => _at >= bytes.length;

  static const _kept = {
    ...{'q', 'Q', 'BT', 'ET', 'Tz', 'Tf', 'BMC', 'BDC', 'EMC', 'Td', 'TD', 'Tm', 'T*'},
    ...{'Tj', 'TJ', "'", '"', 'BI', 'Do'},
  };

  /// Far more than any page has. A small file could otherwise fill the memory.
  static const _mostKept = 2000000, _mostInFront = 1000000;
  int _count = 0;

  List<Instruction> _readAll() {
    final found = <Instruction>[];
    var operands = <Operand>[];
    while (true) {
      _skipSpace();
      if (_isAtEnd) return found;
      final start = _at;
      final operand = _operand(0);
      if (operand != null) {
        if (operands.length > _mostInFront) {
          throw const TooMuchInStream('Too much is in front of an instruction.');
        }
        operands.add(operand);
        continue;
      }
      // Nothing was read when a bracket ends here that never started.
      if (_at == start) _at++;
      final name = latin1.decode(Uint8List.sublistView(bytes, start, _at));
      if (name == 'BI') _skipPicture();
      if (_kept.contains(name)) {
        _count += 1 + operands.length;
        if (_count > _mostKept) throw const TooMuchInStream('It has too many instructions.');
        found.add(Instruction(name, operands, operands.isEmpty ? start : operands.first.start, _at));
      }
      operands = [];
    }
  }

  /// Null when an instruction has its name here. That is read then.
  Operand? _operand(int depth) {
    if (depth > 60) throw const TooMuchInStream('Lists are too deep.');
    final start = _at;
    switch (bytes[_at]) {
      case _slash:
        _at++;
        _skipWord();
        return Operand(OperandKind.name, start, _at);
      case _round:
        _skipString();
        return Operand(OperandKind.string, start, _at);
      case _square:
        _at++;
        final items = _itemsUntil(_squareEnd, depth);
        return Operand(OperandKind.list, start, _at, items);
      case _angle when _at + 1 < bytes.length && bytes[_at + 1] == _angle:
        _at += 2;
        final items = _itemsUntil(_angleEnd, depth);
        if (!_isAtEnd && bytes[_at] == _angleEnd) _at++;
        return Operand(OperandKind.dictionary, start, _at, items);
      case _angle:
        final end = bytes.indexOf(_angleEnd, _at);
        if (end < 0) throw const UnknownStream('A string has no end.');
        _at = end + 1;
        return Operand(OperandKind.string, start, _at);
    }
    _skipWord();
    if (_at == start) return null;
    final first = bytes[start];
    final isNumber = first >= 0x30 && first <= 0x39 || first == 0x2b || first == 0x2d || first == 0x2e;
    if (isNumber) return Operand(OperandKind.number, start, _at);
    final word = latin1.decode(Uint8List.sublistView(bytes, start, _at));
    return const {'true', 'false', 'null'}.contains(word) ? Operand(OperandKind.other, start, _at) : null;
  }

  List<Operand> _itemsUntil(int end, int depth) {
    final items = <Operand>[];
    while (true) {
      _skipSpace();
      if (_isAtEnd) throw const UnknownStream('A list has no end.');
      if (bytes[_at] == end) {
        _at++;
        return items;
      }
      final start = _at, item = _operand(depth + 1);
      if (_at == start) throw const UnknownStream('A list has a wrong bracket.');
      if (++_count > _mostKept) throw const TooMuchInStream('Its lists are too long.');
      items.add(item ?? Operand(OperandKind.other, start, _at));
    }
  }

  void _skipSpace() {
    while (!_isAtEnd) {
      if (bytes[_at] == _percent) {
        while (!_isAtEnd && bytes[_at] != 0x0a && bytes[_at] != 0x0d) {
          _at++;
        }
      } else if (_isSpace(bytes[_at])) {
        _at++;
      } else {
        return;
      }
    }
  }

  void _skipWord() {
    while (!_isAtEnd && !_endsWord(bytes[_at])) {
      _at++;
    }
  }

  void _skipString() {
    var depth = 0;
    while (!_isAtEnd) {
      final byte = bytes[_at++];
      if (byte == 0x5c) _at++;
      if (byte == _round) depth++;
      if (byte == _roundEnd && --depth == 0) return;
    }
    throw const UnknownStream('A string has no end.');
  }

  /// Goes from after `BI` to after `EI`. The picture between them can hold any bytes, also those of an `EI`.
  void _skipPicture() {
    while (true) {
      _skipSpace();
      if (_isAtEnd) throw const UnknownStream('A picture has no end.');
      if (bytes[_at] == 0x49 && _at + 1 < bytes.length && bytes[_at + 1] == 0x44) break;
      final start = _at;
      _operand(0);
      if (_at == start) _at++;
    }
    for (_at += 3; _at + 1 < bytes.length; _at++) {
      final isEnd =
          bytes[_at] == 0x45 &&
          bytes[_at + 1] == 0x49 &&
          _isSpace(bytes[_at - 1]) &&
          (_at + 2 == bytes.length || _isSpace(bytes[_at + 2])) &&
          _isPlainText(_at + 2, 12);
      if (!isEnd) continue;
      _at += 2;
      return;
    }
    throw const UnknownStream('A picture has no end.');
  }

  bool _isPlainText(int from, int count) {
    for (var i = from; i < from + count && i < bytes.length; i++) {
      final byte = bytes[i];
      if (byte > 0x7e || byte < 0x20 && !_isSpace(byte) || byte == 0) return false;
    }
    return true;
  }
}

/// More than any page needs. A small damaged file could otherwise fill the memory.
const _largestStream = 1 << 25;

/// What the stream [number] holds, without the ways it was made smaller.
Uint8List unpackStream(SavedFile file, int number, {int limit = _largestStream}) {
  final dictionary = file[number];
  if (dictionary is! Map) throw const UnknownStream('This is not a stream.');
  List<Object?> listOf(String key) => switch (file.follow(dictionary[key])) {
    null => const [],
    final List<Object?> list => [for (final item in list) file.follow(item)],
    final item => [item],
  };
  if (dictionary.containsKey('F')) throw const UnknownStream('It is in another file.');
  final settings = listOf('DecodeParms');
  var bytes = file.streamOf(number);
  for (final (index, name) in listOf('Filter').indexed) {
    final setting = settings.elementAtOrNull(index);
    if (setting is Map && !const {null, '1'}.contains(file.follow(setting['Predictor']))) {
      throw const UnknownStream('It is packed like a picture.');
    }
    bytes = switch (name) {
      '/FlateDecode' || '/Fl' => _inflate(bytes, limit),
      '/ASCIIHexDecode' || '/AHx' => _fromHex(bytes),
      '/ASCII85Decode' || '/A85' => _fromBase85(bytes),
      _ => throw UnknownStream('It is packed with $name.'),
    };
  }
  if (bytes.length > limit) throw const TooMuchInStream('It is too large.');
  return bytes;
}

Uint8List _inflate(Uint8List bytes, int limit) {
  try {
    final result = const ZLibDecoder().decodeBytes(bytes, maxOutputSize: limit);
    if (result.isEmpty && bytes.length > 16) throw const UnknownStream('It is damaged.');
    return result;
  } on UnknownStream {
    rethrow;
  } on ArchiveLimitException {
    throw const TooMuchInStream('It is too large.');
  } catch (error) {
    throw UnknownStream('It is damaged: $error');
  }
}

Uint8List deflate(Uint8List bytes) => const ZLibEncoder().encodeBytes(bytes);

Uint8List _fromHex(Uint8List bytes) {
  final digits = [
    for (final byte in bytes.takeWhile((byte) => byte != 0x3e))
      if (!PageStream._isSpace(byte))
        int.tryParse(String.fromCharCode(byte), radix: 16) ??
            (throw const UnknownStream('This is not a hex digit.')),
  ];
  if (digits.length.isOdd) digits.add(0);
  return Uint8List.fromList([for (var i = 0; i < digits.length; i += 2) digits[i] * 16 + digits[i + 1]]);
}

Uint8List _fromBase85(Uint8List bytes) {
  final result = BytesBuilder();
  final group = <int>[];
  void write() {
    final count = group.length;
    if (count == 1) throw const UnknownStream('The last letters are missing.');
    while (group.length < 5) {
      group.add(84);
    }
    var value = 0;
    for (final digit in group) {
      value = value * 85 + digit;
    }
    result.add([
      for (var i = 0; i < count - 1; i++) value ~/ const [1 << 24, 1 << 16, 1 << 8, 1][i] % 256,
    ]);
    group.clear();
  }

  for (final byte in bytes) {
    if (byte == 0x7e) break;
    if (PageStream._isSpace(byte)) continue;
    if (byte == 0x7a && group.isEmpty) {
      result.add(const [0, 0, 0, 0]);
    } else if (byte < 0x21 || byte > 0x75) {
      throw const UnknownStream('This is not base 85.');
    } else {
      group.add(byte - 0x21);
      if (group.length == 5) write();
    }
  }
  if (group.isNotEmpty) write();
  return result.takeBytes();
}

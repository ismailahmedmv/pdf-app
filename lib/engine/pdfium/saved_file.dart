import 'dart:convert';
import 'dart:typed_data';

import 'page_stream.dart' show UnknownStream;

/// Points to another object in the file.
class Ref {
  const Ref(this.number);
  final int number;
}

/// A PDF as PDFium writes it, taken apart so that single objects can be swapped.
///
/// PDFium itself can only swap a picture by writing the whole page again, and
/// then loses its gradients and patterns. It always writes files in the same
/// plain form, with one table of objects and nothing packed, so this reads only
/// that form.
///
/// Dictionaries are maps with [Ref]s, lists and other maps inside. Names,
/// numbers and strings are kept as the text that is in the file.
class SavedFile {
  SavedFile(this.bytes) {
    final tail = latin1.decode(Uint8List.sublistView(bytes, bytes.length < 64 ? 0 : bytes.length - 64));
    final table = int.parse(
      tail.substring(tail.lastIndexOf('startxref') + 9).trim().split(RegExp(r'\s')).first,
    );
    final reader = _Reader(bytes, table)..word();
    for (var word = reader.word(); word != 'trailer'; word = reader.word()) {
      final first = int.parse(word), count = int.parse(reader.word());
      for (var i = 0; i < count; i++) {
        final start = int.parse(reader.word());
        reader.word();
        if (reader.word() == 'n') _starts[first + i] = start;
      }
    }
    trailer = reader.value()! as Map<String, Object?>;
    final inOrder = _starts.entries.toList()..sort((a, b) => a.value.compareTo(b.value));
    for (var i = 0; i < inOrder.length; i++) {
      _ends[inOrder[i].key] = i + 1 < inOrder.length ? inOrder[i + 1].value : table;
    }
  }

  final Uint8List bytes;
  final _starts = <int, int>{};
  final _ends = <int, int>{};
  late final Map<String, Object?> trailer;

  Iterable<int> get numbers => _starts.keys;

  /// The object with this number. For a stream, its dictionary.
  Object? operator [](int number) => _starts.containsKey(number) ? _readerOf(number).value() : null;

  /// What [value] points to, or [value] itself when it is there directly.
  Object? follow(Object? value) => value is Ref ? this[value.number] : value;

  /// Throws [UnknownStream] when it has none. In a damaged file, something can take an ordinary object for a stream.
  Uint8List streamOf(int number) {
    final reader = _readerOf(number)..value();
    final isStream = reader.word() == 'stream';
    final start = reader.at + '\r\n'.length;
    final end = _ends[number]! - '\r\nendstream\r\nendobj\r\n'.length;
    if (!isStream || end < start) throw const UnknownStream('This is not a stream.');
    return Uint8List.sublistView(bytes, start, end);
  }

  /// The object exactly as it is in the file.
  Uint8List rawOf(int number) => Uint8List.sublistView(bytes, _starts[number]!, _ends[number]!);

  /// Adds the numbers of all objects that [value] needs, however far away, to [found].
  ///
  /// Stops at pages, which some objects point back to, and at what is in [found] already.
  void findNeeded(Object? value, Set<int> found) {
    final waiting = [value];
    while (waiting.isNotEmpty) {
      final next = waiting.removeLast();
      if (next is Ref) {
        if (found.contains(next.number)) continue;
        final object = this[next.number];
        final isPage = object is Map && const ['/Page', '/Pages'].contains(object['Type']);
        if (isPage) continue;
        found.add(next.number);
        waiting.add(object);
      } else if (next is Map) {
        waiting.addAll(next.values);
      } else if (next is List) {
        waiting.addAll(next);
      }
    }
  }

  _Reader _readerOf(int number) => _Reader(bytes, _starts[number]!)
    ..word()
    ..word()
    ..word();
}

/// Puts together a file from objects in the form that [SavedFile] reads.
class FileWriter {
  final _objects = <int, List<Uint8List>>{};

  void addRaw(int number, Uint8List object) => _objects[number] = [object];

  void add(int number, Object? value, [Uint8List? stream]) => _objects[number] = [
    latin1.encode('$number 0 obj\r\n'),
    latin1.encode(asText(value)),
    if (stream != null) ...[latin1.encode('stream\r\n'), stream, latin1.encode('\r\nendstream')],
    latin1.encode('\r\nendobj\r\n'),
  ];

  /// Everything in [file], with some objects [changed], by number.
  void addAll(SavedFile file, Map<int, Object?> changed) {
    for (final number in file.numbers) {
      changed.containsKey(number) ? add(number, changed[number]) : addRaw(number, file.rawOf(number));
    }
  }

  Uint8List write(Map<String, Object?> trailer) {
    final file = BytesBuilder(copy: false)..add(latin1.encode('%PDF-1.7\r\n%\u00a1\u00b3\u00c5\u00d7\r\n'));
    final numbers = _objects.keys.toList()..sort();
    final table = StringBuffer('xref\r\n0 1\r\n0000000000 65535 f\r\n');
    for (var i = 0; i < numbers.length; i++) {
      if (i == 0 || numbers[i] != numbers[i - 1] + 1) {
        var end = i + 1;
        while (end < numbers.length && numbers[end] == numbers[end - 1] + 1) {
          end++;
        }
        table.write('${numbers[i]} ${end - i}\r\n');
      }
      table.write('${'${file.length}'.padLeft(10, '0')} 00000 n\r\n');
      _objects[numbers[i]]!.forEach(file.add);
    }
    final start = file.length;
    table.write('trailer\r\n${asText({...trailer, 'Size': '${numbers.last + 1}'})}\r\n');
    table.write('startxref\r\n$start\r\n%%EOF\r\n');
    file.add(latin1.encode('$table'));
    return file.takeBytes();
  }
}

String asText(Object? value) => switch (value) {
  Ref(:final number) => '$number 0 R',
  Map() => '<<${[for (final MapEntry(:key, :value) in value.entries) '/$key ${asText(value)}'].join()}>>',
  List() => '[${value.map(asText).join(' ')}]',
  _ => '$value',
};

/// Whether [value] points to one of [numbers].
bool pointsTo(Object? value, Map<int, int> numbers) => switch (value) {
  Ref(:final number) => numbers.containsKey(number),
  Map() => value.values.any((item) => pointsTo(item, numbers)),
  List() => value.any((item) => pointsTo(item, numbers)),
  _ => false,
};

/// [value] with every number in [numbers] exchanged for another.
Object? redirect(Object? value, Map<int, int> numbers) => switch (value) {
  Ref(:final number) => Ref(numbers[number] ?? number),
  Map() => value.map((key, item) => MapEntry(key as String, redirect(item, numbers))),
  List() => [for (final item in value) redirect(item, numbers)],
  _ => value,
};

class _Reader {
  _Reader(this._bytes, this.at);

  final Uint8List _bytes;
  int at;

  static bool _isSpace(int byte) => byte == 0x20 || byte == 0x0d || byte == 0x0a || byte == 0x09 || byte == 0;
  static bool _isDelimiter(int byte) => switch (byte) {
    0x28 || 0x29 || 0x2f || 0x3c || 0x3e || 0x5b || 0x5d => true,
    _ => false,
  };

  int _next() {
    while (_isSpace(_bytes[at])) {
      at++;
    }
    return _bytes[at];
  }

  String _textFrom(int start) => latin1.decode(Uint8List.sublistView(_bytes, start, at));

  /// A number, a name or a word such as `stream`.
  String word() {
    _next();
    final start = at++;
    while (at < _bytes.length && !_isSpace(_bytes[at]) && !_isDelimiter(_bytes[at])) {
      at++;
    }
    return _textFrom(start);
  }

  Object? value() {
    switch (String.fromCharCode(_next())) {
      case '<' when _bytes[at + 1] == 0x3c:
        at += 2;
        final map = <String, Object?>{};
        while (_next() != 0x3e) {
          final key = word().substring(1);
          map[key] = value();
        }
        at += 2;
        return map;
      case '[':
        at++;
        final list = <Object?>[];
        while (_next() != 0x5d) {
          list.add(value());
        }
        at++;
        return list;
      case '<':
        final start = at;
        at = _bytes.indexOf(0x3e, at) + 1;
        return _textFrom(start);
      case '(':
        return _string();
      default:
        final text = word();
        final number = int.tryParse(text), after = at;
        if (number == null) return text;
        if (word() == '0' && word() == 'R') return Ref(number);
        at = after;
        return text;
    }
  }

  String _string() {
    final start = at;
    var depth = 0;
    do {
      final byte = _bytes[at++];
      if (byte == 0x5c) at++;
      if (byte == 0x28) depth++;
      if (byte == 0x29) depth--;
    } while (depth > 0);
    return _textFrom(start);
  }
}

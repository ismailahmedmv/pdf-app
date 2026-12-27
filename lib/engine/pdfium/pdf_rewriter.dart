import 'dart:typed_data';

import 'open_pdf.dart';
import 'protection.dart';

/// Writes [file] again, with every string and stream locked by [protection] if there is one.
///
/// [file] must be a whole document as PDFium saves it: numbered objects, never packed together, and a plain
/// table of where they are. PDFium keeps two things from the original that are of no more use, and those are
/// left out here: the original's own packed table, and the lock of its old password.
Uint8List rewritePdf(Uint8List file, Protection? protection) => _PdfRewriter(file, protection).run();

/// Where the values of a dictionary start and end, by key.
typedef _Entries = Map<String, (int, int)>;

class _PdfRewriter {
  _PdfRewriter(this._file, this._protection);

  final Uint8List _file;
  final Protection? _protection;
  final _output = BytesBuilder();

  /// Where each object starts in [_file], by number.
  final _places = <int, int>{};

  /// The parts of the current object to replace: from, to, and what comes there.
  final _changes = <(int, int, Uint8List)>[];

  /// Where reading goes on.
  int _at = 0;

  Uint8List run() {
    final trailer = _readTable();
    final root = _textOf(trailer['Root']), info = _textOf(trailer['Info']), id = _textOf(trailer['ID']);
    if (root.isEmpty || id.isEmpty) _fail();
    final newPlaces = <int, int>{};
    // Version 1.7 can say that it has the newer kind of lock. PDFium would later turn 2.0 into 1.0.
    _write('%PDF-1.7\r\n%\xE2\xE3\xCF\xD3\r\n');
    for (final number in _places.keys) {
      final place = _output.length;
      if (_writeObject(number, isRoot: root == '$number 0 R')) newPlaces[number] = place;
    }

    final start = _output.length, size = newPlaces.keys.last + 1;
    final table = StringBuffer('xref\r\n0 $size\r\n');
    for (var number = 0; number < size; number++) {
      final place = newPlaces[number];
      table.write(place == null ? '0000000000 65535 f\r\n' : '${'$place'.padLeft(10, '0')} 00000 n\r\n');
    }
    // The lock is not an object of its own, because the file may refer to numbers that it does not have.
    final protection = _protection;
    table
      ..write('trailer\r\n<</Size $size/Root $root')
      ..write(info.endsWith('R') ? '/Info $info' : '')
      ..write('/ID$id')
      ..write(protection == null ? '' : '/Encrypt${protection.dictionary}')
      ..write('>>\r\nstartxref\r\n$start\r\n%%EOF\r\n');
    _write('$table');
    return _output.takeBytes();
  }

  /// Fills [_places] and returns the trailer.
  _Entries _readTable() {
    final end = String.fromCharCodes(_file, _file.length < 100 ? 0 : _file.length - 100);
    final start = RegExp(r'startxref\s+(\d+)\s+%%EOF\s*$').firstMatch(end)?[1];
    if (start == null) _fail();
    _at = int.parse(start);
    _expect('xref');
    for (var word = _word(); word != 'trailer'; word = _word()) {
      final first = int.parse(word), count = int.parse(_word());
      for (var number = first; number < first + count; number++) {
        final place = int.parse(_word());
        _word();
        if (_word() == 'n') _places[number] = place;
      }
    }
    return _dictionary();
  }

  /// Writes one object, unless it is of no more use.
  bool _writeObject(int number, {required bool isRoot}) {
    _changes.clear();
    _at = _places[number]!;
    _expect('$number');
    _expect('0');
    _expect('obj');
    _skipSpace();
    final start = _at, isDictionary = _isDictionary;
    final entries = isDictionary ? _dictionary() : const <String, (int, int)>{};
    if (!isDictionary) _value();
    final end = _at, isStream = _word() == 'stream';
    final type = _textOf(entries['Type']), filter = _textOf(entries['Filter']);
    if (isStream && type == '/XRef') return false;
    if (filter == '/Standard' && entries.containsKey('U')) {
      // Attachments with a lock of their own are still locked, and nothing could open them any more.
      if (entries.containsKey('EFF') && _textOf(entries['EFF']) != _textOf(entries['StmF'])) _refuse();
      return false;
    }

    void addEntry(String entry) => _changes.insert(0, (start + 2, start + 2, _bytes(entry)));
    if (isRoot && _protection != null && !entries.containsKey('Extensions')) {
      addEntry('/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>');
    }
    if (!isStream) {
      _write('$number 0 obj\r\n');
      _copy(start, end);
      _write('\r\nendobj\r\n');
      return true;
    }

    // Such a stream has a lock of its own, which PDFium does not know.
    if (filter.contains('/Crypt')) _refuse();
    final from = _at + 2, length = entries['Length'];
    if (length == null) _fail();
    var data = Uint8List.sublistView(_file, from, from + _wholeNumber(length));
    _at = from + data.length;
    _expect('endstream');
    // PDFium forgets to say how metadata is packed. Plain metadata starts with a '<' or a space.
    if (type == '/Metadata' && filter.isEmpty && data.isNotEmpty) {
      if (data[0] == 0x78) addEntry('/Filter/FlateDecode');
      if (data[0] == 0x33) addEntry('/Filter/ASCIIHexDecode');
    }
    data = _protection?.lock(data) ?? data;
    _changes
      ..add((length.$1, length.$2, _bytes('${data.length}')))
      ..sort((a, b) => a.$1.compareTo(b.$1));
    _write('$number 0 obj\r\n');
    _copy(start, end);
    _write('stream\r\n');
    _output.add(data);
    _write('\r\nendstream\r\nendobj\r\n');
    return true;
  }

  /// Writes a part of [_file] with the [_changes] made.
  void _copy(int start, int end) {
    var from = start;
    for (final (changeStart, changeEnd, text) in _changes) {
      _output
        ..add(Uint8List.sublistView(_file, from, changeStart))
        ..add(text);
      from = changeEnd;
    }
    _output.add(Uint8List.sublistView(_file, from, end));
  }

  void _write(String text) => _output.add(_bytes(text));

  static Uint8List _bytes(String text) => Uint8List.fromList(text.codeUnits);

  /// A number, which may be an object of its own.
  int _wholeNumber((int, int) span) {
    final words = _textOf(span).split(' ');
    if (words.length == 1) return int.parse(words[0]);
    final now = _at;
    _at = _places[int.parse(words[0])] ?? _fail();
    _expect(words[0]);
    _expect('0');
    _expect('obj');
    final number = int.parse(_word());
    _at = now;
    return number;
  }

  String _textOf((int, int)? span) => span == null ? '' : String.fromCharCodes(_file, span.$1, span.$2);

  // Reading. Each of these starts at [_at] and leaves it after what was read.

  _Entries _dictionary() {
    final _Entries entries = {};
    _skipSpace();
    if (!_isDictionary) _fail();
    _at += 2;
    for (_skipSpace(); _file[_at] != _greater; _skipSpace()) {
      if (_file[_at] != _slash) _fail();
      final key = _word().substring(1);
      _skipSpace();
      final start = _at;
      _value();
      entries[key] = (start, _at);
    }
    _at += 2;
    // The one string that stays as it is: the signature in a certificate signature.
    final signature = entries['Contents'];
    if (signature != null &&
        (entries.containsKey('ByteRange') ||
            const {'/Sig', '/DocTimeStamp'}.contains(_textOf(entries['Type'])))) {
      _changes.removeWhere((change) => change.$1 == signature.$1);
    }
    return entries;
  }

  /// Reads past a value, and notes each string in it as a change.
  void _value() {
    _skipSpace();
    final first = _file[_at], start = _at;
    if (first == _open || first == _less && !_isDictionary) {
      final isLiteral = first == _open, text = isLiteral ? _literalString() : _hexString();
      final locked = _protection?.lock(text);
      if (locked != null) {
        _changes.add((start, _at, isLiteral ? _literalBytes(locked) : _bytes(hexString(locked))));
      }
    } else if (first == _less) {
      _dictionary();
    } else if (first == _openList) {
      _at++;
      for (_skipSpace(); _file[_at] != _closeList; _skipSpace()) {
        _value();
      }
      _at++;
    } else {
      final word = _word();
      if (word.isEmpty) _fail();
      // A reference to another object looks like two numbers and an R.
      if (first < 0x30 || first > 0x39) return;
      final afterNumber = _at;
      if (_word() != '0' || _word() != 'R') _at = afterNumber;
    }
  }

  Uint8List _hexString() {
    final bytes = <int>[];
    int? half;
    for (_at++; _file[_at] != _greater; _at++) {
      if (_isSpace(_file[_at])) continue;
      final digit = int.parse(String.fromCharCode(_file[_at]), radix: 16);
      if (half == null) {
        half = digit;
      } else {
        bytes.add(half << 4 | digit);
        half = null;
      }
    }
    _at++;
    if (half != null) bytes.add(half << 4);
    return Uint8List.fromList(bytes);
  }

  Uint8List _literalString() {
    final bytes = <int>[];
    var depth = 1;
    for (_at++; ; _at++) {
      final byte = _file[_at];
      if (byte == _open) depth++;
      if (byte == _close && --depth == 0) break;
      if (byte == _backslash) {
        _at++;
        _escape(bytes);
      } else if (byte == _return) {
        if (_file[_at + 1] == _newLine) _at++;
        bytes.add(_newLine);
      } else {
        bytes.add(byte);
      }
    }
    _at++;
    return Uint8List.fromList(bytes);
  }

  /// The opposite of [_literalString].
  static Uint8List _literalBytes(Uint8List text) => Uint8List.fromList([
    _open,
    for (final byte in text) ...[
      if (byte == _open || byte == _close || byte == _backslash || byte == _return) _backslash,
      byte == _return ? _letterR : byte,
    ],
    _close,
  ]);

  /// Reads what comes after a backslash, up to its last byte.
  void _escape(List<int> bytes) {
    final byte = _file[_at];
    bool isOctal(int byte) => byte >= 0x30 && byte < 0x38;
    if (isOctal(byte)) {
      var value = byte - 0x30;
      for (var i = 0; i < 2 && isOctal(_file[_at + 1]); i++) {
        value = value * 8 + _file[++_at] - 0x30;
      }
      bytes.add(value & 0xFF);
    } else if (byte == _return) {
      if (_file[_at + 1] == _newLine) _at++;
    } else if (byte != _newLine) {
      bytes.add(switch (String.fromCharCode(byte)) {
        'n' => _newLine,
        'r' => _return,
        't' => 0x09,
        'b' => 0x08,
        'f' => 0x0C,
        _ => byte,
      });
    }
  }

  /// A number, a name with its slash, or a word such as `obj`. Empty before anything else.
  String _word() {
    _skipSpace();
    final start = _at;
    if (_file[_at] == _slash) _at++;
    while (!_isSpace(_file[_at]) && !_delimiters.contains(_file[_at])) {
      _at++;
    }
    return String.fromCharCodes(_file, start, _at);
  }

  void _expect(String word) {
    if (_word() != word) _fail();
  }

  void _skipSpace() {
    while (_isSpace(_file[_at])) {
      _at++;
    }
  }

  bool get _isDictionary => _file[_at] == _less && _file[_at + 1] == _less;

  static bool _isSpace(int byte) =>
      byte == 0x20 || byte == _return || byte == _newLine || byte == 0 || byte == 9 || byte == 12;

  static Never _refuse() =>
      throw const EngineFailure('This PDF uses a kind of protection that is not supported.');

  static Never _fail() => throw const EngineFailure('The changed PDF could not be written.');

  static const _open = 0x28, _close = 0x29, _slash = 0x2F, _less = 0x3C, _greater = 0x3E;
  static const _openList = 0x5B, _backslash = 0x5C, _closeList = 0x5D, _newLine = 0x0A, _return = 0x0D;
  static const _letterR = 0x72;
  static const _delimiters = {_open, _close, _slash, _less, _greater, _openList, _closeList};
}

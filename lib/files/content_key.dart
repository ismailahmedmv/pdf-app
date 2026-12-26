import 'dart:typed_data';

final _known = Expando<Future<String>>();
final _calculated = Expando<String>();

/// Tells files apart by what is in them, whatever their names are.
///
/// Good for recognising a file again, not for safety: someone could make two files with the same key.
Future<String> contentKey(Uint8List bytes) =>
    _known[bytes] ??= _calculate(bytes).then((key) => _calculated[bytes] = key);

/// The same at once, when it has been worked out for these bytes before.
String? knownContentKey(Uint8List bytes) => _calculated[bytes];

Future<String> _calculate(Uint8List bytes) async {
  final data = ByteData.sublistView(bytes);
  var a = 0x2f0b4c47;
  var b = 0x9d3f7a21;
  void mix(int word) {
    a = _times(_turn(a ^ _times(word, 0xcc9e2d51), 13), 5) + 0x3a8f05c5 & _mask;
    b = _times(_turn(b ^ _times(word, 0x1b873593), 17), 9) + 0x52dce729 & _mask;
  }

  final wholeWords = bytes.length & ~3;
  for (var start = 0; start < wholeWords; start += _slice) {
    // A large file takes a moment. The screen must not stand still for it.
    if (start > 0) await Future<void>.delayed(Duration.zero);
    final end = start + _slice < wholeWords ? start + _slice : wholeWords;
    for (var at = start; at < end; at += 4) {
      mix(data.getUint32(at, Endian.little));
    }
  }
  var rest = 0;
  for (var at = wholeWords; at < bytes.length; at++) {
    rest = rest << 8 | bytes[at];
  }
  mix(rest);
  mix(bytes.length & _mask);
  // Spreads the last words over all digits.
  mix(0);
  mix(0);
  String digits(int number) => number.toRadixString(16).padLeft(8, '0');
  return '${digits(a)}${digits(b)}-${bytes.length}';
}

const _slice = 4 * 1024 * 1024;
const _mask = 0xffffffff;

int _turn(int number, int bits) => (number << bits | number >>> (32 - bits)) & _mask;

/// The low 32 bits of a product, in steps that browsers calculate exactly too.
int _times(int number, int factor) =>
    (number & 0xffff) * factor + (((number >>> 16) * factor & 0xffff) << 16) & _mask;

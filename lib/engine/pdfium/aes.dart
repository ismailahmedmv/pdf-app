import 'dart:typed_data';

/// The encrypting half of AES (FIPS 197), which is all that protecting a file needs.
class AesEncrypter {
  /// [key] has 16 or 32 bytes.
  factory AesEncrypter(Uint8List key) => AesEncrypter._(_expand(key));

  AesEncrypter._(this._keys);

  /// Four words for each round.
  final Uint32List _keys;

  /// Encrypts [data] in place, by chaining its blocks of 16 bytes (CBC).
  /// The first block is the starting value and stays as it is.
  void encrypt(Uint8List data) {
    final keys = _keys, end = keys.length - 4;
    final substitutes = _substitutes;
    final [t0, t1, t2, t3] = _tables;
    var a = _word(data, 0), b = _word(data, 4), c = _word(data, 8), d = _word(data, 12);
    for (var at = 16; at < data.length; at += 16) {
      a ^= _word(data, at) ^ keys[0];
      b ^= _word(data, at + 4) ^ keys[1];
      c ^= _word(data, at + 8) ^ keys[2];
      d ^= _word(data, at + 12) ^ keys[3];
      for (var i = 4; i < end; i += 4) {
        final a1 = t0[a >> 24] ^ t1[b >> 16 & 255] ^ t2[c >> 8 & 255] ^ t3[d & 255] ^ keys[i];
        final b1 = t0[b >> 24] ^ t1[c >> 16 & 255] ^ t2[d >> 8 & 255] ^ t3[a & 255] ^ keys[i + 1];
        final c1 = t0[c >> 24] ^ t1[d >> 16 & 255] ^ t2[a >> 8 & 255] ^ t3[b & 255] ^ keys[i + 2];
        d = t0[d >> 24] ^ t1[a >> 16 & 255] ^ t2[b >> 8 & 255] ^ t3[c & 255] ^ keys[i + 3];
        a = a1;
        b = b1;
        c = c1;
      }
      int last(int w, int x, int y, int z) =>
          substitutes[w >> 24] << 24 |
          substitutes[x >> 16 & 255] << 16 |
          substitutes[y >> 8 & 255] << 8 |
          substitutes[z & 255];
      final a1 = last(a, b, c, d) ^ keys[end];
      final b1 = last(b, c, d, a) ^ keys[end + 1];
      final c1 = last(c, d, a, b) ^ keys[end + 2];
      d = last(d, a, b, c) ^ keys[end + 3];
      a = a1;
      b = b1;
      c = c1;
      _setWord(data, at, a);
      _setWord(data, at + 4, b);
      _setWord(data, at + 8, c);
      _setWord(data, at + 12, d);
    }
  }

  static int _word(Uint8List data, int at) =>
      data[at] << 24 | data[at + 1] << 16 | data[at + 2] << 8 | data[at + 3];

  static void _setWord(Uint8List data, int at, int word) {
    data[at] = word >> 24;
    data[at + 1] = word >> 16;
    data[at + 2] = word >> 8;
    data[at + 3] = word;
  }

  static Uint32List _expand(Uint8List key) {
    final length = key.length ~/ 4;
    if (length != 4 && length != 8) throw ArgumentError.value(key.length, 'key length');
    int substitute(int word) =>
        _substitutes[word >> 24] << 24 |
        _substitutes[word >> 16 & 255] << 16 |
        _substitutes[word >> 8 & 255] << 8 |
        _substitutes[word & 255];
    final keys = Uint32List(4 * (length + 7));
    var constant = 1;
    for (var i = 0; i < keys.length; i++) {
      if (i < length) {
        keys[i] = _word(key, i * 4);
        continue;
      }
      var word = keys[i - 1];
      if (i % length == 0) {
        word = substitute(_turned(word, 24)) ^ constant << 24;
        constant = _double(constant);
      } else if (length == 8 && i % 8 == 4) {
        word = substitute(word);
      }
      keys[i] = keys[i - length] ^ word;
    }
    return keys;
  }

  /// The S-box: each byte's inverse in AES's arithmetic, with its bits mixed.
  static final Uint8List _substitutes = () {
    final powers = Uint8List(256);
    for (var i = 0, power = 1; i < 256; i++) {
      powers[i] = power;
      power ^= _double(power);
    }
    final table = Uint8List(256)..[0] = 0x63;
    for (var i = 0; i < 255; i++) {
      final inverse = powers[255 - i] * 0x101;
      table[powers[i]] = inverse ^ inverse >> 4 ^ inverse >> 5 ^ inverse >> 6 ^ inverse >> 7 ^ 0x63;
    }
    return table;
  }();

  /// A round's substitution and mixing in one step, for each of the four bytes of a word.
  static final List<Uint32List> _tables = [
    for (var i = 0; i < 4; i++)
      Uint32List.fromList([
        for (final s in _substitutes) _turned(_double(s) << 24 | s << 16 | s << 8 | _double(s) ^ s, 8 * i),
      ]),
  ];

  static int _double(int byte) => (byte << 1 ^ (byte >> 7) * 0x11b) & 255;

  /// [word] with its bits moved to the right, and those that fall off put back on the left.
  static int _turned(int word, int bits) => (word >> bits | word << 32 - bits) & 0xffffffff;
}

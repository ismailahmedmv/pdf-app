import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:crypto/crypto.dart';

import 'aes.dart';

/// Locks a PDF with a password the way PDF 2.0 describes: AES with a key of 256 bits, "revision 6".
class Protection {
  factory Protection(String password) {
    final fileKey = _randomBytes(32), secret = utf8.encode(password);

    // Each entry proves a password, and its companion holds the file's key, locked with that password.
    (Uint8List, Uint8List) makeEntries([List<int> userEntry = const []]) {
      final salt = _randomBytes(8), keySalt = _randomBytes(8);
      final entry = Uint8List.fromList([..._hash(secret, salt, userEntry), ...salt, ...keySalt]);
      final keyLock = AesEncrypter(_hash(secret, keySalt, userEntry));
      return (entry, _encrypted(keyLock, Uint8List(16), fileKey));
    }

    final (user, userKey) = makeEntries();
    // The owner password is the same one, so that whoever can open the file can also change or remove its
    // password in any app. Another one would have to be shown, or nobody would ever know it.
    final (owner, ownerKey) = makeEntries(user);
    final cipher = AesEncrypter(fileKey);
    // Everything is allowed: -4 has all the bits that mean something. The rest is fixed by the standard.
    final permissions = [0xFC, for (var i = 1; i < 8; i++) 0xFF, ...'Tadb'.codeUnits, ..._randomBytes(4)];
    return Protection._(
      cipher,
      '<</Filter/Standard/V 5/R 6/Length 256/P -4'
      '/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF'
      '/U${hexString(user)}/UE${hexString(userKey)}/O${hexString(owner)}/OE${hexString(ownerKey)}'
      '/Perms${hexString(_encrypted(cipher, Uint8List(16), permissions))}>>',
    );
  }

  Protection._(this._cipher, this.dictionary);

  final AesEncrypter _cipher;

  /// The file's Encrypt dictionary. It must not be locked itself.
  final String dictionary;

  /// Locks one string or stream.
  Uint8List lock(Uint8List data) {
    final padding = 16 - data.length % 16, start = _randomBytes(16);
    final blocks = Uint8List(16 + data.length + padding)
      ..setAll(0, start)
      ..setAll(16, data)
      ..fillRange(16 + data.length, 16 + data.length + padding, padding);
    _cipher.encrypt(blocks);
    return blocks;
  }

  static Uint8List _encrypted(AesEncrypter cipher, Uint8List start, List<int> data) {
    final blocks = Uint8List.fromList([...start, ...data]);
    cipher.encrypt(blocks);
    return blocks.sublist(16);
  }

  /// The standard's slow hash (algorithm 2.B), which makes guessing passwords expensive.
  static Uint8List _hash(List<int> password, List<int> salt, List<int> userEntry) {
    var hash = Uint8List.fromList(sha256.convert([...password, ...salt, ...userEntry]).bytes);
    for (var round = 1; ; round++) {
      final once = [...password, ...hash, ...userEntry];
      final mixed = _encrypted(
        AesEncrypter(Uint8List.sublistView(hash, 0, 16)),
        Uint8List.sublistView(hash, 16, 32),
        [for (var i = 0; i < 64; i++) ...once],
      );
      // The remainder of the first 16 bytes as one large number is that of their sum.
      final choice = mixed.take(16).reduce((sum, byte) => sum + byte) % 3;
      hash = Uint8List.fromList([sha256, sha384, sha512][choice].convert(mixed).bytes);
      if (round >= 64 && mixed.last <= round - 32) return hash.sublist(0, 32);
    }
  }

  static final _random = Random.secure();

  static Uint8List _randomBytes(int count) =>
      Uint32List.fromList([for (var i = 0; i < count; i += 4) _random.nextInt(0x100000000)]).buffer
          .asUint8List();
}

/// [bytes] as a PDF writes them in text.
String hexString(Uint8List bytes) {
  const digits = '0123456789ABCDEF';
  final text = StringBuffer('<');
  for (final byte in bytes) {
    text
      ..write(digits[byte >> 4])
      ..write(digits[byte & 15]);
  }
  return (text..write('>')).toString();
}

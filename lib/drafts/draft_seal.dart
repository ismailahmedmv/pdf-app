import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:crypto/crypto.dart';

import '../engine/pdfium/aes.dart';
import '../engine/pdfium/protection.dart';

/// Locks what an open tool has done to a file with a password, so that nobody can read on the disk what was typed.
///
/// A key made by chance locks the work. That key is kept beside it, locked with each password by which the person has
/// opened the file, so that any of them brings the work back.
class DraftSeal {
  DraftSeal._(this._key, this._locks);
  factory DraftSeal() => DraftSeal._(randomBytes(_keySize), []);

  static const _keySize = 32, _saltSize = 16, _startSize = 16, _proofSize = 32;

  final Uint8List _key;

  /// For each password a salt, and [_key] locked with what the password and that salt give.
  final List<Uint8List> _locks;

  /// The passwords that are known to open it, which never leave the memory.
  final _passwords = <String>{};

  /// What to keep beside the work.
  List<String> get locks => [for (final lock in _locks) base64Encode(lock)];

  /// Opens what [locks] has given. Null when [password] is none of those that were added.
  static DraftSeal? open(List<String> locks, String password) {
    final all = [for (final lock in locks) base64Decode(lock)];
    for (final lock in all) {
      final key = unlock(
        Uint8List.sublistView(lock, _saltSize),
        _keyOf(password, Uint8List.sublistView(lock, 0, _saltSize)),
      );
      if (key != null) return DraftSeal._(key, all).._passwords.add(password);
    }
    return null;
  }

  /// From now on [password] opens it too.
  void add(String password) {
    if (!_passwords.add(password)) return;
    final salt = randomBytes(_saltSize);
    _locks.add(Uint8List.fromList([...salt, ...lock(_key, _keyOf(password, salt))]));
  }

  /// A copy of the key for [lock] and [unlock], which may run in another isolate.
  Uint8List get key => Uint8List.fromList(_key);

  static Uint8List _keyOf(String password, Uint8List salt) => slowHash(utf8.encode(password), salt);

  /// [data] behind a random start, and with a proof that nobody has changed it.
  static Uint8List lock(Uint8List data, Uint8List key) {
    final end = _startSize + data.length;
    final locked = Uint8List(end + _proofSize)..setAll(0, randomBytes(_startSize));
    _mix(data, locked, Uint8List.sublistView(locked, _startSize, end), key);
    return locked..setAll(end, _proofOf(Uint8List.sublistView(locked, 0, end), key));
  }

  /// Null when [key] is another one, or [locked] is no longer whole.
  static Uint8List? unlock(Uint8List locked, Uint8List key) {
    final end = locked.length - _proofSize;
    if (end < _startSize) return null;
    final proof = _proofOf(Uint8List.sublistView(locked, 0, end), key);
    var difference = 0;
    for (var i = 0; i < _proofSize; i++) {
      difference |= proof[i] ^ locked[end + i];
    }
    if (difference != 0) return null;
    final data = Uint8List(end - _startSize);
    _mix(Uint8List.sublistView(locked, _startSize, end), locked, data, key);
    return data;
  }

  /// Mixes [from] into [to] with a stream that the cipher makes from the first bytes of [start] (the mode OFB of NIST SP
  /// 800-38A). Doing it again gives the same as before, so that no second half of the cipher is needed.
  static void _mix(Uint8List from, Uint8List start, Uint8List to, Uint8List key) {
    final cipher = AesEncrypter(_part(key, 'lock'));
    // Large files go in pieces, because the stream needs as much room as they do.
    final stream = Uint8List(_startSize + min(_pieceSize, (from.length + 15) & ~15))
      ..setRange(0, _startSize, start);
    for (var at = 0; at < from.length; at += _pieceSize) {
      stream.fillRange(_startSize, stream.length, 0);
      cipher.encrypt(stream);
      final count = min(_pieceSize, from.length - at);
      for (var i = 0; i < count; i++) {
        to[at + i] = from[at + i] ^ stream[_startSize + i];
      }
      // The next piece goes on after the last block.
      stream.setRange(0, _startSize, stream, stream.length - _startSize);
    }
  }

  static const _pieceSize = 64 * 1024;

  static List<int> _proofOf(Uint8List data, Uint8List key) =>
      Hmac(sha256, _part(key, 'proof')).convert(data).bytes;

  /// The cipher and the proof never use the same key.
  static Uint8List _part(Uint8List key, String use) =>
      Uint8List.fromList(Hmac(sha256, key).convert(utf8.encode(use)).bytes);
}

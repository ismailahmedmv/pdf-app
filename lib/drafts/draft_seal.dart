import 'dart:convert';
import 'dart:math';

import 'package:crypto/crypto.dart';
import 'package:flutter/foundation.dart';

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

  /// The passwords that are known to open it, which never leave the memory, and when each is ready.
  final _passwords = <String, Future<void>>{};

  /// What to keep beside the work.
  List<String> get locks => [for (final lock in _locks) base64Encode(lock)];

  /// Opens what [locks] has given. Null when [password] is none of those that were added.
  ///
  /// Another isolate does this and [add], because the hash is slow on purpose and the screen would stand still.
  static Future<DraftSeal?> open(List<String> locks, String password) async {
    final all = [for (final lock in locks) ?_decode(lock)];
    final key = await compute(_findKey, (all, password));
    return key == null ? null : (DraftSeal._(key, all).._passwords[password] = Future.value());
  }

  /// Null when it is damaged. Another one may be whole.
  static Uint8List? _decode(String lock) {
    try {
      final bytes = base64Decode(lock);
      return bytes.length < _saltSize ? null : bytes;
    } on FormatException {
      return null;
    }
  }

  static Uint8List? _findKey((List<Uint8List>, String) task) {
    final (locks, password) = task;
    for (final lock in locks) {
      final key = unlock(
        Uint8List.sublistView(lock, _saltSize),
        _keyOf(password, Uint8List.sublistView(lock, 0, _saltSize)),
      );
      if (key != null) return key;
    }
    return null;
  }

  /// When this is done, [password] opens it too.
  Future<void> add(String password) => _passwords[password] ??= _add(password);

  Future<void> _add(String password) async {
    try {
      _locks.add(await compute(_lockKey, (_key, password)));
    } on Object {
      // The next attempt tries again.
      _passwords.remove(password)?.ignore();
      rethrow;
    }
  }

  static Uint8List _lockKey((Uint8List, String) task) {
    final (key, password) = task;
    final salt = randomBytes(_saltSize);
    return Uint8List.fromList([...salt, ...lock(key, _keyOf(password, salt))]);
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

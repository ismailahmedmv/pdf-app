import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/drafts/draft_seal.dart';

void main() {
  test('each password that was added brings the key back, and no other one', () async {
    final seal = DraftSeal();
    // The last two at the same time.
    await seal.add('Correct-Horse-7');
    await [seal.add('ދިވެހި'), seal.add('ދިވެހި')].wait;
    expect(seal.locks, hasLength(2));
    for (final password in ['Correct-Horse-7', 'ދިވެހި']) {
      final again = (await DraftSeal.open(seal.locks, password))!;
      expect(again.key, seal.key);
      await again.add(password);
      expect(again.locks, seal.locks);
    }
    expect(await DraftSeal.open(seal.locks, 'correct-Horse-7'), isNull);
    expect(await DraftSeal.open(seal.locks, ''), isNull);
    expect(DraftSeal().key, isNot(seal.key));
  });

  test('a lock that was cut short opens nothing, and the others still do', () async {
    final seal = DraftSeal();
    await seal.add('Correct-Horse-7');
    final whole = base64Decode(seal.locks.single);
    for (final length in [0, 3, 15, 16, 40, whole.length - 1]) {
      final short = base64Encode(whole.sublist(0, length));
      expect(await DraftSeal.open([short], 'Correct-Horse-7'), isNull, reason: '$length');
      final again = await DraftSeal.open([short, ...seal.locks], 'Correct-Horse-7');
      expect(again?.key, seal.key, reason: '$length');
    }
  });

  test('a lock that is no longer one at all does no harm either', () async {
    final seal = DraftSeal();
    await seal.add('Correct-Horse-7');
    final whole = seal.locks.single;
    for (final broken in ['abc', '', '%%%%', whole.substring(0, whole.length - 3)]) {
      expect(await DraftSeal.open([broken], 'Correct-Horse-7'), isNull, reason: broken);
      expect((await DraftSeal.open([broken, whole], 'Correct-Horse-7'))?.key, seal.key, reason: broken);
    }
  });

  test('unlocks what it has locked, of every length', () {
    final key = DraftSeal().key;
    for (final length in [0, 1, 15, 16, 17, 65535, 65536, 65537, 200001]) {
      final data = Uint8List.fromList([for (var i = 0; i < length; i++) i * 7 & 255]);
      expect(DraftSeal.unlock(DraftSeal.lock(data, key), key), data, reason: '$length');
    }
  });

  test('never uses the same stream twice', () {
    final key = DraftSeal().key;
    final seen = <String>{};
    for (var i = 0; i < 2; i++) {
      // Of zeros, only the stream is left.
      final locked = DraftSeal.lock(Uint8List(200000), key);
      for (var at = 0; at < 16 + 200000; at += 16) {
        expect(seen.add(String.fromCharCodes(locked, at, at + 16)), isTrue, reason: '$at');
      }
    }
  });

  test('gives nothing for another key or after any change', () {
    final key = DraftSeal().key;
    final locked = DraftSeal.lock(Uint8List(40), key);
    expect(DraftSeal.unlock(locked, DraftSeal().key), isNull);
    expect(DraftSeal.unlock(Uint8List.sublistView(locked, 1), key), isNull);
    expect(DraftSeal.unlock(Uint8List(10), key), isNull);
    for (var at = 0; at < locked.length; at++) {
      locked[at] ^= 1;
      expect(DraftSeal.unlock(locked, key), isNull, reason: '$at');
      locked[at] ^= 1;
    }
    expect(DraftSeal.unlock(locked, key), Uint8List(40));
  });
}

import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/aes.dart';
import 'package:pdf_app/engine/pdfium/open_pdf.dart' show EngineFailure;
import 'package:pdf_app/engine/pdfium/pdf_rewriter.dart';
import 'package:pdf_app/engine/pdfium/protection.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

Uint8List hex(String digits) => Uint8List.fromList([
  for (var i = 0; i < digits.length; i += 2) int.parse(digits.substring(i, i + 2), radix: 16),
]);

/// The bytes as text, to look for things in a file that is not locked.
String raw(PdfFile file) => String.fromCharCodes(file.bytes);

Future<PdfFile> withPassword(PdfFile file, String? password) async =>
    result(await pdfEditor.setPassword(file, password), password: password);

Matcher refusedWith(String part) =>
    throwsA(isA<PdfEditException>().having(englishWords.problem, 'message', contains(part)));

/// A file laid out as PDFium saves one. The first object is the catalog.
Uint8List plainFile(List<String> objects) {
  final text = StringBuffer('%PDF-1.7\r\n%\xA1\xB3\xC5\xD7\r\n');
  final places = [
    for (final (index, object) in objects.indexed)
      () {
        final place = text.length;
        text.write('${index + 1} 0 obj\r\n$object\r\nendobj\r\n');
        return place;
      }(),
  ];
  final start = text.length;
  text.write('xref\r\n0 ${objects.length + 1}\r\n0000000000 65535 f\r\n');
  for (final place in places) {
    text.write('${'$place'.padLeft(10, '0')} 00000 n\r\n');
  }
  text.write(
    'trailer\r\n<</Root 1 0 R /Size ${objects.length + 1}/ID[<00><01>]>>\r\n'
    'startxref\r\n$start\r\n%%EOF\r\n',
  );
  return Uint8List.fromList('$text'.codeUnits);
}

void main() {
  setUpAll(pdfrxInitialize);
  final fixtures = [
    for (final file in Directory('test/fixtures').listSync(recursive: true).whereType<File>())
      if (file.path.endsWith('.pdf')) file.path.replaceAll(r'\', '/').substring('test/fixtures/'.length),
  ]..sort();
  const limited = {
    'engine/limited.pdf',
    'engine/restricted.pdf',
    'engine/comments_only.pdf',
    'edit/limited.pdf',
  };
  const passwords = {
    'locked.pdf': 'secret',
    'engine/packed.pdf': 'open',
    'engine/locked_pictures.pdf': 'secret',
    'edit/locked.pdf': 'secret',
    'edit/locked_old.pdf': 'secret',
  };

  group('AES gives the answers that NIST publishes', () {
    const text =
        '6bc1bee22e409f96e93d7e117393172aae2d8a571e03ac9c9eb76fac45af8e51'
        '30c81c46a35ce411e5fbc1191a0a52eff69f2445df4f9b17ad2b417be66c3710';
    for (final (source, key, start, input, output) in const [
      (
        'FIPS 197, C.1',
        '000102030405060708090a0b0c0d0e0f',
        '00000000000000000000000000000000',
        '00112233445566778899aabbccddeeff',
        '69c4e0d86a7b0430d8cdb78070b4c55a',
      ),
      (
        'FIPS 197, C.3',
        '000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f',
        '00000000000000000000000000000000',
        '00112233445566778899aabbccddeeff',
        '8ea2b7ca516745bfeafc49904b496089',
      ),
      (
        'SP 800-38A, F.2.1',
        '2b7e151628aed2a6abf7158809cf4f3c',
        '000102030405060708090a0b0c0d0e0f',
        text,
        '7649abac8119b246cee98e9b12e9197d5086cb9b507219ee95db113a917678b2'
            '73bed6b8e3c1743b7116e69e222295163ff1caa1681fac09120eca307586e1a7',
      ),
      (
        'SP 800-38A, F.2.5',
        '603deb1015ca71be2b73aef0857d77811f352c073b6108d72d9810a30914dff4',
        '000102030405060708090a0b0c0d0e0f',
        text,
        'f58c4c04d6e5f1ba779eabfb5f7bfbd69cfc4e967edb808d679f777bc6702c7d'
            '39f23369a9d9bacfa530e26304231461b2eb05e2c39be9fcda6c19078c6a9d1b',
      ),
    ]) {
      test(source, () {
        final data = hex(start + input);
        AesEncrypter(hex(key)).encrypt(data);
        expect(data, hex(start + output));
      });
    }
  });

  for (final name in fixtures) {
    // Those in the folder have a test of their own.
    if (name == 'broken.pdf' || limited.contains(name) || name.startsWith('limits/')) continue;
    test('$name comes back whole from a copy with a password', () async {
      isSound = !const {'engine/missing.pdf', 'edit/pictures.pdf'}.contains(name);
      addTearDown(() => isSound = true);
      final original = fixture(name, password: passwords[name]);
      final locked = await withPassword(original, 'Open sesame 1');
      for (final wrong in [null, 'Open sesame 2', 'open sesame 1']) {
        await expectLater(
          pdfEditor.inspect(locked.withPassword(wrong)),
          refusedWith(wrong == null ? 'needs a password' : 'not correct'),
        );
      }
      final facts = await pdfEditor.inspect(locked);
      expect((facts.isEncrypted, facts.allowsNewPassword, facts.allowsPrinting), (true, true, true));
      expect(await texts(locked), await texts(original));
      for (final page in [0, facts.pageCount - 1]) {
        expect((await draw(locked, page)).sameAs(await draw(original, page)), isTrue);
      }

      // PDFium opens the lock here, so this compares every object with what was locked.
      String content(PdfFile file) =>
          raw(file).split('\nxref').first.replaceFirst(RegExp('/Extensions<<.*?>>>>'), '');
      expect(content(await withPassword(locked, null)), content(await withPassword(original, null)));
    });
  }

  test('nothing that can be read is left in the locked copy', () async {
    final locked = await withPassword(fixture('engine/everything.pdf'), 'x');
    for (final secret in ['note.txt', 'three', 'Signer', 'Attached', '41 74 74', '<x:xmpmeta']) {
      expect(raw(locked), isNot(contains(secret)));
    }
    // By the standard, a certificate signature is not locked.
    expect(raw(locked), contains('/Contents<5369676E6564>'));
    // The file refers to an object 14 that it does not have. It must not get one.
    expect(raw(locked), allOf(contains('/Missing 14 0 R'), isNot(contains('\n14 0 obj'))));
  });

  test('the form still works in a locked copy, and it stays locked', () async {
    final fields = fixture('engine/fields.pdf');
    final locked = await withPassword(fields, 'x');
    List<Object> facts(List<PdfField> fields) => [
      for (final field in fields) (field.id, field.name, field.value, field.isChecked, field.options.join()),
    ];
    expect(facts(await pdfEditor.readFields(locked)), facts(await pdfEditor.readFields(fields)));
    final filled = result(
      await pdfEditor.fill(locked, values: const [FieldValue.text('0:0', 'Fehi')]),
      password: 'x',
    );
    expect((await pdfEditor.readFields(filled)).first.value, 'Fehi');
    await expectLater(pdfEditor.inspect(filled.withPassword(null)), refusedWith('needs a password'));
  });

  test('the contents list is kept', () async {
    await withDocument(await withPassword(fixture('form.pdf'), 'x'), (document) async {
      final outline = await document.loadOutline();
      expect(outline.map((node) => node.title), ['Chapter 1', 'Chapter 2', 'Chapter 3']);
    });
  });

  test('a new password replaces the old one, and none takes it away', () async {
    final old = fixture('locked.pdf', password: 'secret');
    final changed = await withPassword(old, 'other');
    await expectLater(pdfEditor.inspect(changed.withPassword('secret')), refusedWith('not correct'));
    expect(await titles(changed), ['Beta page 1', 'Beta page 2']);
    for (final file in [old, changed, fixture('engine/packed.pdf', password: 'open')]) {
      final open = await withPassword(file, null);
      expect((await pdfEditor.inspect(open)).isEncrypted, isFalse);
      // The old lock would help someone to guess the old password.
      expect(raw(open), isNot(anyOf(contains('/Standard'), contains('/XRef'))));
    }
  });

  test('metadata can still be read, and says so when it is packed', () async {
    final start = RegExp(r'<</Length (\d+)/Subtype/XML/Type/Metadata>>stream\r\n');
    for (final file in [fixture('engine/everything.pdf'), fixture('engine/packed.pdf', password: 'open')]) {
      final text = raw(await withPassword(file, null)), match = start.firstMatch(text)!;
      expect(
        text.substring(match.end, match.end + int.parse(match[1]!)),
        allOf(startsWith('<x:xmpmeta'), contains('Title in the metadata'), endsWith('</x:xmpmeta>')),
      );
    }
    // As the PDFium of the web leaves it.
    final packed = String.fromCharCodes(zlib.encode('<x:xmpmeta/>'.codeUnits));
    for (final (data, filter) in [(packed, 'FlateDecode'), ('3C3F>', 'ASCIIHexDecode')]) {
      final metadata = '<</Length ${data.length}/Subtype/XML/Type/Metadata>>stream\r\n$data\r\nendstream';
      final plain = plainFile(['<</Metadata 2 0 R /Type/Catalog>>', metadata]);
      expect(
        String.fromCharCodes(rewritePdf(plain, null)),
        contains('/Filter/$filter/Length ${data.length}'),
      );
    }
  });

  test('locking twice never gives the same bytes', () async {
    final file = fixture('engine/everything.pdf');
    final [first, second] = [
      for (var i = 0; i < 2; i++) RegExp(r'/Bytes(<\w+>)').firstMatch(raw(await withPassword(file, 'x')))![1],
    ];
    expect(first, isNot(second));
  });

  group('limits set by the author', () {
    for (final name in limited) {
      test('$name is refused, unless it is open with the owner password', () async {
        final file = fixture(name);
        expect((await pdfEditor.inspect(file)).allowsNewPassword, isFalse);
        for (final password in [null, 'x']) {
          await expectLater(
            pdfEditor.setPassword(file, password),
            refusedWith('The owner of this PDF limits'),
          );
        }
        final owned = fixture(name, password: 'owner');
        expect((await pdfEditor.inspect(owned)).allowsNewPassword, isTrue);
        expect((await pdfEditor.inspect(await withPassword(owned, null))).isEncrypted, isFalse);
        // A new password for the readers does not lift them without a word.
        final locked = await withPassword(owned, 'x');
        for (final (now, before) in [(locked, file), (locked.withPassword('owner'), owned)]) {
          final (facts, old) = (await pdfEditor.inspect(now), await pdfEditor.inspect(before));
          expect(
            (facts.allowsPrinting, facts.allowsCopying, facts.allowsArranging, facts.allowsNewPassword),
            (old.allowsPrinting, old.allowsCopying, old.allowsArranging, old.allowsNewPassword),
          );
        }
      });
    }
  });

  group('passwords', () {
    final beta = fixture('beta.pdf');

    test('of every length and with accents, Greek and Cyrillic open the file', () async {
      for (final password in ['1', ' ', 'a' * 32, '~' * 127, 'Pässwörd Ñß', 'Κωδικός', 'пароль']) {
        final locked = await withPassword(beta, password);
        expect(await titles(locked), ['Beta page 1', 'Beta page 2'], reason: password);
        await expectLater(pdfEditor.inspect(locked.withPassword('$password ')), refusedWith('not correct'));
      }
    });

    test('that other apps may read in another way are refused', () async {
      for (final password in ['ދިވެހި', 'كلمة', 'e\u0301', 'ﬁne', 'a\tb', 'a\u00A0b', '①', '😀', 'x\n']) {
        await expectLater(pdfEditor.setPassword(beta, password), refusedWith('letters from A to Z'));
      }
      await expectLater(pdfEditor.setPassword(beta, ''), refusedWith('Type a password'));
      for (final password in ['a' * 128, 'é' * 64]) {
        await expectLater(pdfEditor.setPassword(beta, password), refusedWith('too long'));
      }
    });

    test('of any kind lock a copy that only this app will open', () async {
      isSound = false;
      addTearDown(() => isSound = true);
      for (final password in ['ދިވެހި ބަސް', 'e\u0301', '😀', 'a' * 128, 'ދިވެހި' * 60, 'x' * 1000]) {
        final bytes = await pdfEditor.setPassword(beta, password, onlyForThisApp: true);
        final locked = result(bytes, password: password);
        expect(await titles(locked), ['Beta page 1', 'Beta page 2'], reason: password);
        // The end of a long one counts too.
        final other = '${password.substring(0, password.length - 1)}?';
        for (final wrong in [null, other]) {
          await expectLater(
            pdfEditor.inspect(locked.withPassword(wrong)),
            refusedWith(wrong == null ? 'needs a password' : 'not correct'),
          );
        }
        final open = await pdfEditor.setPassword(locked, null);
        expect((await pdfEditor.inspect(result(open))).isEncrypted, isFalse);
      }
    });
  });

  group('rewriting', () {
    const pages = '<</Kids[]/Count 0/Type/Pages>>';

    test('reads every way to write a string', () async {
      // It has no pages.
      isSound = false;
      addTearDown(() => isSound = true);
      const catalog =
          r'<</Pages 2 0 R /Type/Catalog/S[(\101\60\7x)(a\'
          '\r\n'
          r'b\q\(\))((in)(side))(line'
          '\r'
          r'line\r)<4 1 4>()]>>';
      final locked = result(rewritePdf(plainFile([catalog, pages]), Protection('x')), password: 'x');
      expect(raw(locked), isNot(contains('side')));
      expect(
        raw(await withPassword(locked, null)),
        contains('/S[(A0\x07x)(abq\\(\\))(\\(in\\)\\(side\\))(line\\nline\\r)<4140>()]'),
      );
    });

    test('refuses protection inside protection', () {
      const lock = '/Filter/Standard/V 5/R 6/O<00>/U<00>/P -4/StrF/Identity/StmF/Identity';
      for (final object in [
        '<<$lock/EFF/StdCF>>',
        '<</Filter[/Crypt/FlateDecode]/Length 1>>stream\r\nx\r\nendstream',
      ]) {
        expect(
          () => rewritePdf(plainFile(['<</Pages 2 0 R /Type/Catalog>>', pages, object]), null),
          throwsA(
            isA<EngineFailure>().having(
              (failure) => failure.reason,
              'reason',
              PdfEditReason.unknownProtection,
            ),
          ),
        );
      }
      final open = rewritePdf(plainFile(['<</Pages 2 0 R /Type/Catalog>>', pages, '<<$lock>>']), null);
      expect(String.fromCharCodes(open), isNot(contains('/Standard')));
    });

    test('stops at anything unexpected instead of writing a broken file', () {
      for (final object in ['<</A', '<</Length 5>>stream\r\nx\r\nendstream', '(open', '<<(a)(b)>>']) {
        expect(
          () => rewritePdf(plainFile(['<</Pages 2 0 R /Type/Catalog>>', pages, object]), Protection('x')),
          throwsA(anyOf(isA<EngineFailure>(), isA<RangeError>())),
        );
      }
    });
  });
}

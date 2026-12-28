import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

Matcher refusedWith(String part) =>
    throwsA(isA<PdfEditException>().having(englishWords.problem, 'problem', contains(part)));

/// What the person may do with [file], in the order print, copy, arrange, fill in, comment and change the password.
Future<List<bool>> rights(PdfFile file) async {
  final facts = await pdfEditor.inspect(file);
  return [
    facts.allowsPrinting,
    facts.allowsCopying,
    facts.allowsArranging,
    facts.allowsFilling,
    facts.allowsCommenting,
    facts.allowsNewPassword,
  ];
}

const all = [true, true, true, true, true, true];

/// The author of a file has another password than its readers, and allows them less.
void main() {
  setUpAll(pdfrxInitialize);

  // Everything that changes a file.
  final changes = <String, Future<Uint8List> Function(PdfFile file)>{
    'turning pages': (file) => pdfEditor.arrange(
      sources: [file],
      pages: const [PagePick(source: 0, page: 1, quarterTurns: 1), PagePick(source: 0, page: 0)],
    ),
    'filling in': (file) => pdfEditor.fill(
      file,
      values: const [FieldValue.text('0:0', 'Aishath')],
      stamps: [PictureStamp(page: 0, rect: const Rect.fromLTWH(10, 10, 20, 20), picture: quarters())],
    ),
    'commenting': (file) => pdfEditor.changeComments(
      file,
      added: const [
        PdfComment(
          page: 0,
          kind: CommentKind.highlight,
          rect: Rect.zero,
          lines: [Rect.fromLTWH(40, 40, 90, 12)],
          text: 'Mine',
        ),
      ],
    ),
    'cropping': (file) => pdfEditor.crop(file, const {0: Rect.fromLTWH(20, 20, 200, 300)}),
    'making smaller': (file) => pdfEditor.shrink(file, PictureQuality.low),
  };

  for (final kind in ['rc4_40', 'rc4_128', 'aes_128', 'aes_256']) {
    for (final needsPassword in [true, false]) {
      final name = 'limits/${needsPassword ? '' : 'unlocked_'}$kind.pdf';
      final reader = needsPassword ? 'open' : null;

      group(name, () {
        // The oldest kind of lock lets commenting stand for filling in, and qpdf leaves both on here.
        final limited = [false, false, false, kind == 'rc4_40', kind == 'rc4_40', false];

        /// That nobody has gained or lost anything with [bytes].
        Future<void> checkLock(Uint8List bytes) async {
          final copy = result(bytes, password: 'owner');
          expect(await rights(copy.withPassword(reader)), limited);
          expect(await rights(copy.withPassword('owner')), all);
          await expectLater(rights(copy.withPassword('other')), refusedWith('not correct'));
          if (!needsPassword) return;
          await expectLater(rights(copy.withPassword(null)), refusedWith('needs a password'));
        }

        test('is limited for readers, and not for the owner', () async {
          await checkLock(fixture(name).bytes);
          for (final password in [reader, 'owner']) {
            final facts = await pdfEditor.inspect(fixture(name, password: password));
            expect((facts.limitsReaders, facts.needsPassword), (true, needsPassword));
          }
          await expectLater(
            pdfEditor.setPassword(fixture(name, password: reader), 'new'),
            refusedWith('limits'),
          );
        });

        changes.forEach((what, change) {
          test('keeps its lock after $what', () async {
            for (final password in [reader, 'owner']) {
              final original = fixture(name, password: password);
              final changed = await change(original);
              expect(changed, isNot(original.bytes));
              await checkLock(changed);
              expect(await titles(PdfFile(name: '', bytes: changed, password: 'owner')), hasLength(2));
            }
          });
        });

        test('gets another password for its readers, and keeps the limits', () async {
          final original = fixture(name, password: 'owner');
          final copy = result(await pdfEditor.setPassword(original, 'new'), password: 'owner');
          expect(await rights(copy.withPassword('new')), limited);
          expect(await rights(copy.withPassword('owner')), all);
          for (final old in ['open', null]) {
            await expectLater(
              rights(copy.withPassword(old)),
              refusedWith(old == null ? 'needs' : 'not correct'),
            );
          }
          expect(await texts(copy.withPassword('new')), await texts(original));
          final facts = await pdfEditor.inspect(copy.withPassword('owner'));
          expect((facts.limitsReaders, facts.needsPassword), (true, true));
          await expectLater(
            pdfEditor.setPassword(original, 'owner'),
            refusedWith('This is the owner password.'),
          );
        });

        test('is free of everything when the owner removes the password', () async {
          final copy = result(await pdfEditor.setPassword(fixture(name, password: 'owner'), null));
          final facts = await pdfEditor.inspect(copy);
          expect((facts.isEncrypted, facts.limitsReaders, facts.needsPassword), (false, false, false));
          expect(await rights(copy), all);
        });
      });
    }
  }

  test('a file without limits says so', () async {
    for (final (file, needsPassword) in [
      (fixture('beta.pdf'), false),
      (fixture('locked.pdf', password: 'secret'), true),
    ]) {
      final facts = await pdfEditor.inspect(file);
      expect((facts.limitsReaders, facts.needsPassword), (false, needsPassword));
    }
  });

  test('one limit is not taken for another', () async {
    /// Also whether the pages can be changed.
    Future<List<bool>> read(String name) async {
      final file = fixture('limits/$name.pdf');
      final facts = await pdfEditor.inspect(file);
      expect(facts.limitsReaders, isTrue);
      final owned = await pdfEditor.inspect(file.withPassword('owner'));
      expect((owned.allowsNewPassword, owned.allowsChanging), (true, true));
      return [...await rights(file), facts.allowsChanging];
    }

    expect(await read('no_printing'), [false, true, true, true, true, false, true]);
    // The app has no prints of low quality.
    expect(await read('low_printing'), [false, true, true, true, true, false, true]);
    expect(await read('no_comments'), [true, true, true, false, false, false, true]);
    // Cropping and making a file smaller are more than arranging its pages.
    expect(await read('only_assembly'), [true, true, true, false, false, false, false]);
    // Filling in the fields is less than putting something on the pages.
    expect(await read('only_fields'), [true, true, false, true, false, false, false]);
    for (final name in ['only_fields', 'no_comments', 'only_assembly', 'no_printing']) {
      final facts = await pdfEditor.inspect(fixture('limits/$name.pdf'));
      expect(facts.allowsOnlyFields, name == 'only_fields', reason: name);
    }
  });

  group('the pages of a limited file', () {
    final refused = refusedWith('does not allow this change');
    final beta = fixture('beta.pdf');
    final first = [const PagePick(source: 0, page: 0)];

    /// Page 1 of [file] in a new document, and between those of another file.
    List<Future<Uint8List>> takeOut(PdfFile file) => [
      pdfEditor.arrange(sources: [file], pages: first, keepDocument: false),
      pdfEditor.arrange(sources: [beta, file], pages: [...first, const PagePick(source: 1, page: 0)]),
      pdfEditor.arrange(
        sources: [beta, file],
        pages: [...first, const PagePick(source: 1, page: 0)],
        keepDocument: false,
      ),
    ];

    for (final (name, reader) in [
      ('engine/limited.pdf', null),
      ('limits/rc4_40.pdf', 'open'),
      ('limits/aes_256.pdf', 'open'),
      ('limits/no_printing.pdf', null),
      ('limits/no_comments.pdf', null),
      ('limits/only_assembly.pdf', null),
      ('limits/only_fields.pdf', null),
    ]) {
      test('of $name leave it only with the owner password', () async {
        for (final copy in takeOut(fixture(name, password: reader))) {
          await expectLater(copy, refused);
        }
        final copies = await Future.wait(takeOut(fixture(name, password: 'owner')));
        expect([for (final copy in copies) (await titles(result(copy))).length], [1, 2, 2]);
      });
    }

    test('stay in it when they are moved, also beside others', () async {
      final file = fixture('engine/limited.pdf');
      final moved = await pdfEditor.arrange(
        sources: [file, beta],
        pages: [const PagePick(source: 1, page: 0), ...first],
      );
      expect((await pdfEditor.inspect(result(moved))).limitsReaders, isTrue);
      // None of its pages is in this one.
      final other = await pdfEditor.arrange(
        sources: [beta, file],
        pages: [const PagePick(source: 0, page: 1), ...first],
      );
      expect(await titles(result(other)), hasLength(2));
    });

    test('of a file that only has a password may leave it', () async {
      final copies = await Future.wait(takeOut(fixture('locked.pdf', password: 'secret')));
      expect([for (final copy in copies) (await titles(result(copy))).length], [1, 2, 2]);
    });

    test('go to a printer when the owner allows prints', () async {
      for (final name in ['no_comments', 'only_assembly', 'only_fields']) {
        final file = fixture('limits/$name.pdf');
        final copy = result(await pdfEditor.copyForPrinter(file));
        expect((await pdfEditor.inspect(copy)).isEncrypted, isFalse);
        expect(await titles(copy), await titles(file));
      }
      for (final (name, reader) in [
        ('engine/limited.pdf', null),
        ('limits/no_printing.pdf', null),
        ('limits/low_printing.pdf', null),
        ('limits/rc4_40.pdf', 'open'),
      ]) {
        await expectLater(pdfEditor.copyForPrinter(fixture(name, password: reader)), refused);
        expect(await pdfEditor.copyForPrinter(fixture(name, password: 'owner')), isNotEmpty);
      }
    });
  });

  test('a lock that a copy would lose is left alone', () async {
    for (final password in ['open', 'owner']) {
      final file = fixture('limits/no_id.pdf', password: password);
      expect(await titles(file), hasLength(2));
      for (final change in changes.values) {
        await expectLater(change(file), refusedWith('locked in an unusual way'));
      }
    }
    final file = fixture('limits/no_id.pdf', password: 'owner');
    expect((await pdfEditor.inspect(result(await pdfEditor.setPassword(file, null)))).isEncrypted, isFalse);
    final locked = result(await pdfEditor.setPassword(file, 'new'), password: 'new');
    for (final password in ['new', 'owner']) {
      expect(await titles(locked.withPassword(password)), hasLength(2));
    }
  });
}

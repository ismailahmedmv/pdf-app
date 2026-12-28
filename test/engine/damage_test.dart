import 'dart:io';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'damaged_files.dart';
import 'engine_test_tools.dart';

Matcher _hasDamage({List<int> pages = const [], bool isIncomplete = false}) => isA<PdfFacts>()
    .having((facts) => facts.damagedPages, 'damaged pages', pages)
    .having((facts) => facts.isIncomplete, 'is incomplete', isIncomplete)
    .having((facts) => facts.isDamaged, 'is damaged', pages.isNotEmpty || isIncomplete);

Future<PdfFacts> _inspect(Uint8List bytes) => pdfEditor.inspect(PdfFile(name: 'x.pdf', bytes: bytes));

void main() {
  setUpAll(pdfrxInitialize);
  final form = fixture('form.pdf'), linear = fixture('engine/linear.pdf');

  group('A whole file is not called damaged:', () {
    test('any of the samples', () async {
      for (final sample in Directory('test/fixtures').listSync(recursive: true).whereType<File>()) {
        if (!sample.path.endsWith('.pdf') || sample.path.endsWith('broken.pdf')) continue;
        PdfFacts? facts;
        for (final password in [null, 'open', 'secret']) {
          try {
            facts ??= await pdfEditor.inspect(
              PdfFile(name: '', bytes: sample.readAsBytesSync(), password: password),
            );
          } on PdfEditException {
            // It has another password.
          }
        }
        expect(facts, _hasDamage(), reason: sample.path);
      }
    });

    for (final sample in [form, linear]) {
      for (final MapEntry(key: how, value: bytes) in oddFiles(sample.bytes).entries) {
        test('${sample.name} $how', () async {
          final facts = await _inspect(bytes);
          expect(facts, _hasDamage());
          expect(facts.pageCount, sample == form ? 3 : 6);
        });
      }
    }
  });

  test('a page that cannot be read is found', () async {
    for (final page in [0, 1, 2]) {
      expect(await _inspect(withBrokenPage(form.bytes, page)), _hasDamage(pages: [page]));
    }
  });

  test('pages that are not there are found', () async {
    final facts = await _inspect(withTooManyPages(form.bytes));
    expect(facts, _hasDamage(pages: [3, 4, 5, 6, 7, 8]));
  });

  test('a file whose end is missing is found, wherever it was cut off', () async {
    var opened = 0;
    for (var part = 0.1; part < 0.96; part += 0.05) {
      final PdfFacts facts;
      try {
        facts = await _inspect(cutOff(linear.bytes, part));
      } on PdfEditException {
        // Without what readers need first, it does not open at all.
        continue;
      }
      opened++;
      expect(facts.isIncomplete, isTrue, reason: 'cut at $part');
      if (part < 0.8) expect(facts.damagedPages.last, 5, reason: 'cut at $part');
    }
    expect(opened, greaterThan(10));
    // The new part of a file that was changed.
    final change = '\n900 0 obj\n<<>>\nendobj\n901 0 obj\n<</Length 5000>>\nstream\nabc'.codeUnits;
    expect(await _inspect(Uint8List.fromList([...form.bytes, ...change])), _hasDamage(isIncomplete: true));
  });

  test('a part that was never written is found', () async {
    final whole = Uint8List.fromList(linear.bytes);
    expect((await _inspect(withHole(whole, block: 1))).isIncomplete, isTrue);
    final facts = await _inspect(withHole(whole, block: 2));
    expect(facts, _hasDamage(pages: [3, 4], isIncomplete: true));
    expect(whole, linear.bytes);
  });

  test('the other pages can still be used', () async {
    isSound = false;
    addTearDown(() => isSound = true);
    final file = PdfFile(name: 'x.pdf', bytes: withBrokenPage(form.bytes, 1));
    final fields = await pdfEditor.readFields(file);
    expect(fields.map((field) => field.name), ['name', 'ok']);
    expect(await pdfEditor.readComments(file), isEmpty);

    final filled = result(await pdfEditor.fill(file, values: [FieldValue.text(fields.first.id, 'Aishath')]));
    final commented = result(
      await pdfEditor.changeComments(
        filled,
        added: const [
          PdfComment(
            page: 2,
            kind: CommentKind.highlight,
            rect: Rect.zero,
            lines: [Rect.fromLTWH(40, 40, 90, 12)],
            text: 'Mine',
          ),
        ],
      ),
    );
    expect(await pdfEditor.inspect(commented), _hasDamage(pages: [1]));
    expect((await pdfEditor.readFields(commented)).first.value, 'Aishath');
    expect((await pdfEditor.readComments(commented)).single.text, 'Mine');
    expect((await draw(commented, 0)).ink(), greaterThan((await draw(form, 0)).ink()));
  });

  test('looking for damage takes no time worth mentioning', () async {
    final watch = Stopwatch()..start();
    final many = await pdfEditor.arrange(
      sources: [form],
      pages: [for (var i = 0; i < 1000; i++) PagePick(source: 0, page: i % 3)],
      keepDocument: false,
    );
    // Every computer has its own speed, so this is measured by other work on the same pages.
    final other = watch.elapsed;
    watch.reset();
    expect(await _inspect(many), _hasDamage());
    expect(watch.elapsed, lessThan(other ~/ 10));
  });
}

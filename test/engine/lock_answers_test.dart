import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/page_pieces.dart' show pageNumbers;
import 'package:pdf_app/engine/pdfium/page_stream.dart' show unpackStream;
import 'package:pdf_app/engine/pdfium/pdf_rewriter.dart';
import 'package:pdf_app/engine/pdfium/protection.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

Matcher refusedFor(PdfEditReason reason) =>
    throwsA(isA<PdfEditException>().having((problem) => problem.reason, 'reason', reason));

Future<PdfFile> lock(PdfFile file) async =>
    result(await pdfEditor.lockAnswers(file), password: file.password);

/// A file of which every object can be read.
Future<SavedFile> opened(PdfFile file) async => SavedFile(await pdfEditor.setPassword(file, null));

/// [file] with some of its objects [changed], and new ones, which can be streams.
PdfFile withObjects(
  SavedFile file,
  Map<int, Object?> changed, [
  Map<int, (Map<String, Object?>, String)> streams = const {},
]) {
  final writer = FileWriter()..addAll(file, changed);
  for (final MapEntry(key: number, :value) in changed.entries) {
    if (!file.numbers.contains(number)) writer.add(number, value);
  }
  streams.forEach((number, stream) {
    final (facts, content) = stream;
    writer.add(number, {...facts, 'Length': '${content.length}'}, latin1.encode(content));
  });
  return PdfFile(name: 'made.pdf', bytes: writer.write(file.trailer));
}

Map<String, Object?> rootOf(SavedFile file) => file.follow(file.trailer['Root'])! as Map<String, Object?>;

bool has(Object? object, String key, String value) => object is Map && object[key] == value;

/// All that the objects of [file] say, with the streams unpacked.
String allIn(SavedFile file) => [
  for (final number in file.numbers) ...[
    asText(file[number]),
    if (file[number] case {'Length': _}) latin1.decode(unpackStream(file, number)),
  ],
].join('\n');

/// The values of the fields, without what the pages show.
String unseenOf(SavedFile file) => [for (final number in file.numbers) asText(file[number])].join('\n');

void main() {
  setUpAll(pdfrxInitialize);
  final fields = fixture('engine/fields.pdf');
  final form = fixture('form.pdf');

  Future<PdfFile> filled(PdfFile file) async {
    final first = (await pdfEditor.readFields(file))
        .firstWhere((field) => field.kind == PdfFieldKind.text && !field.isReadOnly);
    final bytes = await pdfEditor.fill(file, values: [FieldValue.text(first.id, 'Zahid')]);
    return file.copyWith(bytes: bytes);
  }

  test('the answers are text on the page, and nothing of the form is left', () async {
    final before = await filled(fields);
    final after = await lock(before);
    expect(await pdfEditor.readFields(after), isEmpty);
    expect((await texts(after)).first, stringContainsInOrder(['Fields page 1', 'Zahid', 'Locked in']));
    expect((await texts(after)).last, contains('Page two value'));
    final file = await opened(after);
    expect(rootOf(file).containsKey('AcroForm'), isFalse);
    final said = unseenOf(file);
    for (final gone in ['/Widget', '/AcroForm', '/FT', '(Zahid)', '(hdh)', '(male)', 'Kulhudhuffushi']) {
      expect(said, isNot(contains(gone)));
    }
    expect(said, contains('https://example.com/'), reason: 'a link is no field');
    await expectLater(pdfEditor.lockAnswers(after), refusedFor(PdfEditReason.noFields));
    await expectLater(pdfEditor.lockAnswers(fixture('beta.pdf')), refusedFor(PdfEditReason.noFields));
  });

  test('the instructions of the pages stay as they were', () async {
    final before = await opened(form), after = await opened(await lock(form));
    List<Uint8List> contents(SavedFile file, int page) {
      final list = (file[page]! as Map)['Contents'];
      return [
        for (final part in list is List ? list : [list]) unpackStream(file, (part as Ref).number),
      ];
    }

    final old = pageNumbers(before), now = pageNumbers(after);
    expect(now, hasLength(old.length));
    for (final (index, page) in old.indexed) {
      expect(contents(after, now[index]), containsAllInOrder(contents(before, page)));
    }
  });

  test('gradients and patterns below the fields stay', () async {
    final file = await opened(form);
    final page = pageNumbers(file).first, free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final facts = file[page]! as Map<String, Object?>;
    final lists = file.follow(facts['Resources'])! as Map<String, Object?>;
    final colourful = withObjects(
      file,
      {
        page: {
          ...facts,
          'Contents': Ref(free),
          'Resources': {
            ...lists,
            'Shading': {'S': Ref(free + 1)},
            'Pattern': {'D': Ref(free + 2)},
          },
        },
        free + 1: {
          'ShadingType': '2',
          'ColorSpace': '/DeviceRGB',
          'Coords': ['0', '0', '595', '0'],
          'Function': {
            'FunctionType': '2',
            'Domain': ['0', '1'],
            'C0': ['1', '0.4', '0'],
            'C1': ['0', '0.4', '1'],
            'N': '1',
          },
        },
      },
      {
        // Leaves settings behind that would move and hide whatever comes after it.
        free: (
          const {},
          'q 0 400 595 400 re W n /S sh Q /Pattern cs /D scn 20 20 260 200 re f '
              '0.5 0 0 0.5 90 90 cm 0 0 5 5 re W n q',
        ),
        free + 2: (
          const {
            'Type': '/Pattern',
            'PatternType': '1',
            'PaintType': '1',
            'TilingType': '1',
            'BBox': ['0', '0', '10', '10'],
            'XStep': '10',
            'YStep': '10',
            'Resources': <String, Object?>{},
          },
          '0 0.5 0 rg 0 0 5 5 re f',
        ),
      },
    );
    final before = await filled(colourful);
    final after = await lock(before);
    final old = await draw(before), now = await draw(after);
    expect(now.sameAs(old), isTrue);
    expect(now.at(10, 200), isNot(now.at(580, 200)));
    expect((await texts(after)).first, contains('Zahid'));
  });

  test('fields without a look of their own become pictures', () async {
    // Both boxes of one field on the first page have none, and a hidden one has a secret.
    final file = await opened(fixture('engine/shared.pdf'));
    final hidden = file.numbers.firstWhere((number) => has(file[number], 'T', '(private)'));
    final before = withObjects(file, {
      hidden: {...file[hidden]! as Map<String, Object?>, 'F': '2'},
    });
    final after = await lock(before);
    expect((await draw(after)).ink(), greaterThan((await draw(before)).ink() ~/ 2));
    final said = allIn(await opened(after));
    expect(said, isNot(contains('Private value')));
    expect(said, isNot(contains('Open value')));
    expect(said, contains('/Image'));
    final drawings = await drawAll(after), old = await drawAll(before);
    for (final (index, drawing) in drawings.indexed) {
      expect(drawing.ink(), closeTo(old[index].ink(), old[index].ink() * 0.15), reason: '$index');
    }
  });

  test('a field for a certificate signature stays, with the form around it', () async {
    final file = await opened(await filled(form));
    final page = pageNumbers(file).first, free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final facts = file[page]! as Map<String, Object?>;
    final root = rootOf(file), rootNumber = (file.trailer['Root']! as Ref).number;
    final old = file.follow(root['AcroForm'])! as Map<String, Object?>;
    final text = (file.follow(old['Fields'])! as List).first as Ref;
    final withSignature = withObjects(file, {
      page: {
        ...facts,
        'Annots': [...file.follow(facts['Annots'])! as List, Ref(free)],
      },
      rootNumber: {
        ...root,
        'AcroForm': {
          ...old,
          'SigFlags': '3',
          'NeedAppearances': 'false',
          // A group with a signature and an answer.
          'Fields': [...(file.follow(old['Fields'])! as List).skip(1), Ref(free + 1)],
        },
      },
      text.number: {...file[text.number]! as Map<String, Object?>, 'Parent': Ref(free + 1)},
      free: {
        'Type': '/Annot',
        'Subtype': '/Widget',
        'FT': '/Sig',
        'T': '(signature)',
        'Rect': ['50', '50', '150', '100'],
        'F': '4',
        'P': Ref(page),
        'Parent': Ref(free + 1),
      },
      free + 1: {
        'T': '(group)',
        'Kids': [text, Ref(free)],
      },
    });
    final after = await lock(withSignature);
    expect(await pdfEditor.readFields(after), isEmpty);
    final count = (await pdfEditor.inspect(withSignature)).certificateSignatures;
    expect((await pdfEditor.inspect(after)).certificateSignatures, count);
    final saved = await opened(after);
    final left = saved.follow(rootOf(saved)['AcroForm'])! as Map<String, Object?>;
    expect(left.containsKey('NeedAppearances'), isFalse);
    final group = saved.follow((saved.follow(left['Fields'])! as List).single)! as Map;
    expect(saved.follow((saved.follow(group['Kids'])! as List).single), containsPair('FT', '/Sig'));
    expect((await texts(after)).first, contains('Zahid'));
    await expectLater(
      pdfEditor.lockAnswers(fixture('engine/signed.pdf')),
      refusedFor(PdfEditReason.noFields),
      reason: 'it has nothing else',
    );
  });

  test('what points to a field points to nothing', () async {
    final file = await opened(await filled(form));
    final free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final widget = file.numbers.firstWhere((number) => has(file[number], 'V', '(Zahid)'));
    final tagged = withObjects(file, {
      (file.trailer['Root']! as Ref).number: {...rootOf(file), 'StructTreeRoot': Ref(free)},
      free: {
        'Type': '/StructTreeRoot',
        'K': {
          'Type': '/StructElem',
          'S': '/Form',
          'K': {'Type': '/OBJR', 'Obj': Ref(widget)},
        },
      },
    });
    final said = allIn(await opened(await lock(tagged)));
    expect(said, contains('/OBJR'));
    expect(said, isNot(contains('/V (Zahid)')));
    expect(said, isNot(contains('/V(Zahid)')));
  });

  test('fields that lead back to themselves come to an end', () async {
    final file = await opened(await filled(form));
    final free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final fields = file.follow(rootOf(file)['AcroForm'])! as Map<String, Object?>;
    final endless = withObjects(file, {
      (file.trailer['Root']! as Ref).number: {
        ...rootOf(file),
        'AcroForm': {
          ...fields,
          'Fields': [
            ...file.follow(fields['Fields'])! as List<Object?>,
            {'Kids': Ref(free)},
          ],
        },
      },
      free: [
        {'Subtype': '/Widget'},
        {'Kids': Ref(free)},
        {'Kids': Ref(free)},
      ],
    });
    expect(await pdfEditor.readFields(await lock(endless)), isEmpty);
  }, timeout: const Timeout(Duration(seconds: 30)));

  test('a field that is only on paper stays there', () async {
    final file = await opened(await filled(form));
    final widget = file.numbers.firstWhere((number) => has(file[number], 'V', '(Zahid)'));
    final facts = file[widget]! as Map<String, Object?>;
    for (final (flags, stays) in [('36', true), ('32', false), ('38', false)]) {
      final after = await opened(
        await lock(
          withObjects(file, {
            widget: {...facts, 'F': flags},
          }),
        ),
      );
      final stamps = [
        for (final number in after.numbers)
          if (has(after[number], 'Subtype', '/Stamp')) after[number]! as Map<String, Object?>,
      ];
      expect(stamps, hasLength(stays ? 1 : 0), reason: flags);
      if (!stays) continue;
      expect(stamps.single.keys, isNot(contains('V')));
      final look = (after.follow(stamps.single['AP'])! as Map)['N'] as Ref;
      expect(latin1.decode(unpackStream(after, look.number)), contains('Zahid'));
    }
  });

  test('fields that need more memory than a dozen pages are refused', () async {
    final file = await opened(form);
    final free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final page = pageNumbers(file).first;
    const box = ['0', '0', '595', '842'];
    final large = withObjects(
      file,
      {
        page: {
          ...file[page]! as Map<String, Object?>,
          'Annots': [for (var i = 1; i <= 16; i++) Ref(free + i)],
        },
        for (var i = 1; i <= 16; i++)
          free + i: {
            'Type': '/Annot',
            'Subtype': '/Widget',
            'FT': '/Tx',
            'T': '(f$i)',
            'F': '4',
            'Rect': box,
            'AP': {'N': Ref(free)},
          },
      },
      {
        free: ({'Type': '/XObject', 'Subtype': '/Form', 'BBox': box}, '1 0 0 rg 0 0 595 842 re f'),
      },
    );
    await expectLater(pdfEditor.lockAnswers(large), refusedFor(PdfEditReason.pageUnchangeable));
  });

  test('a field that is only on paper and has an unusual look is not lost in silence', () async {
    final file = await opened(await filled(form));
    final widget = file.numbers.firstWhere((number) => has(file[number], 'V', '(Zahid)'));
    final facts = {...file[widget]! as Map<String, Object?>}..remove('AP');
    await expectLater(
      pdfEditor.lockAnswers(
        withObjects(file, {
          widget: {...facts, 'F': '36'},
        }),
      ),
      refusedFor(PdfEditReason.pageUnchangeable),
    );
    // Without an answer nothing is lost.
    final empty = await lock(
      withObjects(file, {
        widget: {...facts, 'F': '36'}..remove('V'),
      }),
    );
    expect(await pdfEditor.readFields(empty), isEmpty);
    // Nobody can see this one in any way.
    final after = await lock(
      withObjects(file, {
        widget: {...facts, 'F': '2'},
      }),
    );
    expect(await pdfEditor.readFields(after), isEmpty);
  });

  /// The form with [count] empty fields as large as the page on each of its [pages]. They have no look that can be used.
  Future<PdfFile> withBlankFields({required int pages, required int count}) async {
    final file = await opened(form);
    final free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final numbers = pageNumbers(file);
    const box = ['0', '0', '595', '842'];
    return withObjects(
      file,
      {
        for (var page = 0; page < pages; page++)
          numbers[page]: {
            ...file[numbers[page]]! as Map<String, Object?>,
            'Annots': [for (var i = 1; i <= count; i++) Ref(free + page * count + i)],
          },
        for (var i = 1; i <= pages * count; i++)
          free + i: {
            'Type': '/Annot',
            'Subtype': '/Widget',
            'FT': '/Tx',
            'T': '(f$i)',
            'F': '4',
            'Rect': box,
            'AP': {'N': Ref(free)},
          },
      },
      {
        free: ({'Type': '/XObject', 'Subtype': '/Form', 'BBox': box}, 'q Q'),
      },
    );
  }

  test('blank fields as large as the page count too, and those of all pages together', () async {
    expect(await pdfEditor.readFields(await lock(await withBlankFields(pages: 1, count: 2))), isEmpty);
    await expectLater(
      pdfEditor.lockAnswers(await withBlankFields(pages: 1, count: 1000)),
      refusedFor(PdfEditReason.pageUnchangeable),
    );
    // A long form gets less sharp pictures before it is refused.
    expect(await pdfEditor.readFields(await lock(await withBlankFields(pages: 3, count: 2))), isEmpty);
    // Each page alone would be small enough.
    expect(await pdfEditor.readFields(await lock(await withBlankFields(pages: 1, count: 4))), isEmpty);
    await expectLater(
      pdfEditor.lockAnswers(await withBlankFields(pages: 3, count: 4)),
      refusedFor(PdfEditReason.pageUnchangeable),
    );
  }, timeout: const Timeout(Duration(seconds: 60)));

  test('groups of fields that are too deep are refused', () async {
    final file = await opened(await filled(form));
    final free = file.numbers.reduce((a, b) => a > b ? a : b) + 1;
    final fields = file.follow(rootOf(file)['AcroForm'])! as Map<String, Object?>;
    PdfFile deep(int depth) => withObjects(file, {
      (file.trailer['Root']! as Ref).number: {
        ...rootOf(file),
        'AcroForm': {
          ...fields,
          'Fields': [...file.follow(fields['Fields'])! as List<Object?>, Ref(free)],
        },
      },
      for (var i = 0; i < depth; i++)
        free + i: {
          'T': '(g$i)',
          'Kids': [Ref(free + i + 1)],
        },
      free + depth: {'FT': '/Tx', 'T': '(last)', 'V': '(Deep secret)'},
    });
    expect(allIn(await opened(await lock(deep(50)))), isNot(contains('Deep secret')));
    await expectLater(pdfEditor.lockAnswers(deep(150)), refusedFor(PdfEditReason.pageUnchangeable));
  });

  test('a file with a password whose answers nobody sees on the screen can be locked', () async {
    final file = await opened(await filled(form));
    final widgets = file.numbers.where((number) => has(file[number], 'Subtype', '/Widget')).toList();
    final answered = widgets.firstWhere((number) => has(file[number], 'V', '(Zahid)'));
    for (final (flags, stays) in [('2', false), ('36', true)]) {
      final plain = withObjects(file, {
        for (final number in widgets)
          number: {...file[number]! as Map<String, Object?>, 'F': number == answered ? flags : '2'},
      });
      const password = 'Correct-Horse-7';
      final after = await lock(
        plain.copyWith(bytes: await pdfEditor.setPassword(plain, password), password: password),
      );
      expect((await pdfEditor.inspect(after)).isEncrypted, isTrue, reason: flags);
      expect(await pdfEditor.readFields(after), isEmpty);
      final said = allIn(await opened(after));
      expect(said, isNot(contains('/AcroForm')));
      expect(said.contains('/Stamp'), stays, reason: flags);
    }
  });

  test('a form that is there twice keeps neither', () async {
    final after = await lock(fixture('engine/second_form.pdf'));
    expect(allIn(await opened(after)), isNot(contains('/XF')));
    await expectLater(
      pdfEditor.lockAnswers(fixture('engine/dynamic_form.pdf')),
      refusedFor(PdfEditReason.formNotFillable),
    );
  });

  for (final name in ['rc4_40', 'rc4_128', 'aes_128', 'aes_256']) {
    test('the lock of a file stays: $name', () async {
      final file = await filled(fixture('limits/$name.pdf', password: 'owner'));
      final after = await lock(file);
      expect((await pdfEditor.inspect(after)).isEncrypted, isTrue);
      expect(await pdfEditor.readFields(after), isEmpty);
      expect((await draw(after)).sameAs(await draw(file)), isTrue);
      expect(await texts(after), contains(contains('Zahid')));
      expect(latin1.decode(after.bytes), isNot(contains('Zahid')));
    });
  }

  test('someone who may only comment needs the password of the owner', () async {
    final plain = await pdfEditor.setPassword(await filled(form), null);
    final bytes = rewritePdf(plain, Protection('', owner: 'owner', permissions: onlyComments));
    final limited = PdfFile(name: 'limited.pdf', bytes: bytes);
    final facts = await pdfEditor.inspect(limited);
    expect((facts.allowsCommenting, facts.allowsChanging), (true, false));
    await expectLater(pdfEditor.lockAnswers(limited), refusedFor(PdfEditReason.notAllowed));
    expect(await pdfEditor.readFields(await lock(limited.copyWith(password: 'owner'))), isEmpty);
  });

  test('someone who may only fill in fields needs the password of the owner', () async {
    await expectLater(
      pdfEditor.lockAnswers(fixture('limits/only_fields.pdf')),
      refusedFor(PdfEditReason.notAllowed),
    );
    expect(
      await pdfEditor.readFields(await lock(fixture('limits/only_fields.pdf', password: 'owner'))),
      isEmpty,
    );
  });
}

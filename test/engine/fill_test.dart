import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/stamp_drawing.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

final refused = throwsA(isA<PdfEditException>());

Future<PdfFile> fill(
  PdfFile file, {
  List<FieldValue> values = const [],
  List<PictureStamp> stamps = const [],
}) async => result(
  await pdfEditor.fill(file, values: values, stamps: stamps),
  password: file.password,
);

Future<Map<String, PdfField>> fieldsById(PdfFile file) async => {
  for (final field in await pdfEditor.readFields(file)) field.id: field,
};

/// Photos are stored as JPEG, which can move a colour a little.
Matcher closeColour(Color wanted) => predicate<Color>(
  (colour) => [
    colour.r - wanted.r,
    colour.g - wanted.g,
    colour.b - wanted.b,
  ].every((difference) => difference.abs() < 0.03),
  'close to $wanted',
);

/// The problem that saving [values] runs into.
Future<PdfEditException> problemWith(PdfFile file, List<FieldValue> values) async {
  try {
    await pdfEditor.fill(file, values: values);
  } on PdfEditException catch (problem) {
    return problem;
  }
  throw TestFailure('There was no problem.');
}

PictureStamp stampAt(double x, double y) =>
    PictureStamp(page: 0, rect: Rect.fromLTWH(x, y, 20, 20), picture: quarters());

void main() {
  setUpAll(pdfrxInitialize);
  final form = fixture('form.pdf');
  final fields = fixture('engine/fields.pdf');

  group('inspect', () {
    test('tells pages, passwords and permissions', () async {
      final plain = await pdfEditor.inspect(form);
      expect(
        (
          plain.pageCount,
          plain.isEncrypted,
          plain.certificateSignatures,
          plain.allowsArranging,
          plain.allowsFilling,
        ),
        (3, false, 0, true, true),
      );
      final locked = await pdfEditor.inspect(fixture('locked.pdf', password: 'secret'));
      expect((locked.pageCount, locked.isEncrypted), (2, true));
      final restricted = await pdfEditor.inspect(fixture('engine/restricted.pdf'));
      expect(
        (restricted.isEncrypted, restricted.allowsArranging, restricted.allowsFilling),
        (true, false, false),
      );
      final owner = await pdfEditor.inspect(fixture('engine/restricted.pdf', password: 'owner'));
      expect((owner.allowsArranging, owner.allowsFilling), (true, true));
    });

    test('tells what may be done with the pages, and which forms are only a stand-in', () async {
      final limited = await pdfEditor.inspect(fixture('engine/limited.pdf'));
      expect(
        (limited.allowsArranging, limited.allowsFilling, limited.allowsPrinting, limited.allowsCopying),
        (true, true, false, false),
      );
      final plain = await pdfEditor.inspect(form);
      expect((plain.allowsPrinting, plain.allowsCopying, plain.isDynamicForm), (true, true, false));
      expect((await pdfEditor.inspect(fixture('engine/second_form.pdf'))).isDynamicForm, isFalse);
      expect((await pdfEditor.inspect(fixture('engine/dynamic_form.pdf'))).isDynamicForm, isTrue);
    });

    test('counts certificate signatures', () async {
      expect((await pdfEditor.inspect(fixture('engine/signed.pdf'))).certificateSignatures, 1);
    });

    test('refuses what it cannot open', () async {
      await expectLater(pdfEditor.inspect(fixture('broken.pdf')), refused);
      await expectLater(pdfEditor.inspect(fixture('locked.pdf')), refused);
      await expectLater(pdfEditor.inspect(fixture('locked.pdf', password: 'wrong')), refused);
      await expectLater(pdfEditor.inspect(PdfFile(name: '', bytes: Uint8List(0))), refused);
      final cut = Uint8List.sublistView(form.bytes, 0, 300);
      await expectLater(pdfEditor.inspect(PdfFile(name: '', bytes: cut)), refused);
    });
  });

  group('readFields', () {
    test('describes every kind of field', () async {
      final found = await pdfEditor.readFields(fields);
      expect(found.map((field) => (field.name, field.kind, field.page)), [
        ('limited', PdfFieldKind.text, 0),
        ('fixed', PdfFieldKind.text, 0),
        ('notes', PdfFieldKind.text, 0),
        ('agree', PdfFieldKind.checkBox, 0),
        ('frozen', PdfFieldKind.checkBox, 0),
        ('colour', PdfFieldKind.radioButton, 0),
        ('colour', PdfFieldKind.radioButton, 0),
        ('colour', PdfFieldKind.radioButton, 0),
        ('island', PdfFieldKind.comboBox, 0),
        ('meal', PdfFieldKind.listBox, 0),
        ('second', PdfFieldKind.text, 1),
      ]);
      expect(found.map((field) => field.id).toSet(), hasLength(found.length));
      expect(found[0].maxLength, 5);
      expect((found[1].isReadOnly, found[1].value), (true, 'Locked in'));
      expect((found[2].isMultiline, found[2].isReadOnly), (true, false));
      expect(found.sublist(3, 8).map((field) => field.isChecked), [true, false, true, false, false]);
      expect(found[4].isReadOnly, isTrue);
      expect(found[8].options, ['Male', 'Kulhudhuffushi', 'Fuvahmulah']);
      expect(found[8].value, 'Kulhudhuffushi');
      expect(found[9].options, ['Fish', 'Rice', 'Roshi']);
      expect(found[9].value, 'Fish');
      expect(found.map((field) => field.fontSize), [12, 12, 12, null, null, null, null, null, 12, 12, 12]);
      expect((await pdfEditor.readFields(fixture('engine/covered.pdf'))).first.fontSize, isNull);
      expect(await pdfEditor.readFields(fixture('beta.pdf')), isEmpty);
    });

    test('finds a limit set on the parent field, without changing the values', () async {
      final found = await pdfEditor.readFields(fixture('engine/shared.pdf'));
      expect(found.map((field) => (field.name, field.value, field.maxLength)), [
        ('both', '', 6),
        ('group.open', 'Open value', null),
        ('both', '', 6),
        ('group.private', 'Private value', null),
      ]);
    });

    test('gives places as seen on turned pages', () async {
      final found = await pdfEditor.readFields(fixture('engine/turned.pdf'));
      expect(found.map((field) => field.rect), const [
        Rect.fromLTWH(40, 70, 120, 30),
        Rect.fromLTWH(300, 40, 30, 120),
        Rect.fromLTWH(140, 300, 120, 30),
        Rect.fromLTWH(70, 140, 30, 120),
      ]);
    });
  });

  group('field values', () {
    test('are saved and drawn', () async {
      final file = await fill(
        form,
        values: const [FieldValue.text('0:0', 'Ibrahim Ünï'), FieldValue.checked('0:1', true)],
      );
      final after = await fieldsById(file);
      expect((after['0:0']!.value, after['0:1']!.isChecked), ('Ibrahim Ünï', true));
      final before = await draw(form), drawing = await draw(file);
      for (final field in after.values) {
        expect(drawing.ink(field.rect), greaterThan(before.ink(field.rect) + 20), reason: field.name);
      }
      expect(await titles(file), ['Alpha page 1', 'Alpha page 2', 'Alpha page 3']);
    });

    test('can be cleared again', () async {
      final filled = await fill(
        form,
        values: const [FieldValue.text('0:0', 'Ibrahim'), FieldValue.checked('0:1', true)],
      );
      final cleared = await fill(
        filled,
        values: const [FieldValue.text('0:0', ''), FieldValue.checked('0:1', false)],
      );
      final after = await fieldsById(cleared);
      expect((after['0:0']!.value, after['0:1']!.isChecked), ('', false));
      expect((await draw(cleared)).ink(), closeTo((await draw(form)).ink(), 10));
    });

    test('get plain punctuation, which every reader can show', () async {
      final file = await fill(form, values: const [FieldValue.text('0:0', '“O’Brien” – ok…')]);
      expect((await fieldsById(file))['0:0']!.value, '"O\'Brien" - ok...');
      expect(latin1.decode(file.bytes), isNot(contains('GBK-EUC')));
      final copied = await fill(
        form,
        values: const [FieldValue.text('0:0', '\u202a+960 7771234\u202c\u200f')],
      );
      expect((await fieldsById(copied))['0:0']!.value, '+960 7771234');
    });

    test('are the only answers left when the form is there twice', () async {
      final file = await fill(
        fixture('engine/second_form.pdf'),
        values: const [FieldValue.text('0:0', 'New answer')],
      );
      expect((await fieldsById(file))['0:0']!.value, 'New answer');
      expect(latin1.decode(file.bytes), isNot(contains('/XFA')));
      await expectLater(fill(fixture('engine/dynamic_form.pdf'), stamps: [stampAt(10, 10)]), refused);
    });

    test('follow boxes that share a name', () async {
      final boxes = fixture('engine/boxes.pdf');
      final before = await pdfEditor.readFields(boxes);
      expect(before.map((field) => field.tickValue), ['A', 'B', 'Yes', 'Yes']);
      for (final (tapped, expected) in [
        ([1], [false, true, false, false]),
        ([0], [false, false, false, false]),
        ([2], [true, false, true, true]),
        ([3, 1, 2], [false, true, false, false]),
      ]) {
        final session = SignSession(fields: before, pageSize: (_) => const Size(300, 400));
        for (final index in tapped) {
          session.toggle(before[index]);
        }
        expect(before.map(session.isChecked), expected);
        final file = await fill(boxes, values: SignSession.fieldValues(session.content));
        expect((await pdfEditor.readFields(file)).map((field) => field.isChecked), expected);
      }
    });

    test('keep line breaks in fields with several lines only', () async {
      final file = await fill(
        fields,
        values: const [FieldValue.text('0:2', 'one\ntwo\r\nthree'), FieldValue.text('1:0', 'one\ntwo')],
      );
      final after = await fieldsById(file);
      expect(after['0:2']!.value.split(RegExp(r'\r\n|\r|\n')), ['one', 'two', 'three']);
      expect(after['1:0']!.value, 'one two');
    });

    test('choose from radio buttons, combo and list boxes', () async {
      for (final values in [
        [const FieldValue.checked('0:6', true), const FieldValue.checked('0:5', false)],
        [
          const FieldValue.checked('0:5', false),
          const FieldValue.checked('0:6', true),
          const FieldValue.checked('0:7', false),
        ],
      ]) {
        final file = await fill(
          fields,
          values: [
            ...values,
            const FieldValue.text('0:8', 'Fuvahmulah'),
            const FieldValue.text('0:9', 'Roshi'),
          ],
        );
        final after = await fieldsById(file);
        expect(
          [
            for (final id in ['0:5', '0:6', '0:7']) after[id]!.isChecked,
          ],
          [false, true, false],
        );
        expect((after['0:8']!.value, after['0:9']!.value), ('Fuvahmulah', 'Roshi'));
      }
    });

    test('show in every box of a field, also on other pages', () async {
      final shared = fixture('engine/shared.pdf');
      final file = await fill(shared, values: const [FieldValue.text('0:0', 'Mariya')]);
      final after = await fieldsById(file);
      expect((after['0:0']!.value, after['1:0']!.value), ('Mariya', 'Mariya'));
      for (final id in ['0:0', '1:0']) {
        expect((await draw(file, after[id]!.page)).ink(after[id]!.rect), greaterThan(30));
      }
    });

    test('work on turned pages', () async {
      final turned = fixture('engine/turned.pdf');
      final file = await fill(
        turned,
        values: [for (var i = 0; i < 4; i++) FieldValue.text('$i:0', 'Fehi $i')],
      );
      for (final (index, field) in (await pdfEditor.readFields(file)).indexed) {
        expect(field.value, 'Fehi $index');
        expect((await draw(file, index)).ink(field.rect), greaterThan(30));
      }
    });

    test('keep the password', () async {
      final restricted = fixture('engine/restricted.pdf', password: 'owner');
      final file = await fill(restricted, values: const [FieldValue.text('0:0', 'abc')]);
      expect((await pdfEditor.inspect(file)).isEncrypted, isTrue);
      final reopened = PdfFile(name: '', bytes: file.bytes);
      expect((await fieldsById(reopened))['0:0']!.value, 'abc');
      expect((await pdfEditor.inspect(reopened)).allowsFilling, isFalse);
    });

    test('that are not allowed are refused', () async {
      for (final value in const [
        FieldValue.text('0:1', 'read-only'),
        FieldValue.checked('0:4', true),
        FieldValue.text('0:0', 'longer than five'),
        FieldValue.text('0:8', 'Not a choice'),
        FieldValue.checked('0:5', false),
        FieldValue.text('0:3', 'not a text field'),
        FieldValue.checked('0:0', true),
        FieldValue.text('0:99', 'no such field'),
        FieldValue.text('nonsense', 'no such field'),
        FieldValue.text('0:2', 'އިސްމާޢީލް'),
        FieldValue.text('0:2', '😀'),
        FieldValue.text('0:2', 'Łódź'),
        FieldValue.text('0:2', 'Иван'),
        FieldValue.text('0:2', '5 €'),
      ]) {
        await expectLater(fill(fields, values: [value]), refused, reason: '${value.fieldId} ${value.text}');
      }
      await expectLater(
        fill(fixture('engine/shared.pdf'), values: const [FieldValue.text('1:0', 'too long')]),
        refused,
      );
      await expectLater(
        fill(fixture('beta.pdf'), values: const [FieldValue.text('0:0', 'no form')]),
        refused,
      );
    });
  });

  group('text that fields cannot show', () {
    const dhivehi = 'އިސްމާޢީލް އަޙްމަދު', arabic = 'محمد عبد الله';

    setUpAll(() async {
      for (final script in ['Thaana', 'Arabic']) {
        final font = File('assets/fonts/NotoSans$script-Regular.ttf').readAsBytesSync();
        await loadFontFromList(font, fontFamily: 'Noto Sans $script');
      }
    });

    test('is found in all of them at once', () async {
      final problem = await problemWith(fields, const [
        FieldValue.text('0:0', dhivehi),
        FieldValue.checked('0:3', false),
        FieldValue.text('0:2', 'plain'),
        FieldValue.text('1:0', '中文'),
      ]);
      expect(problem.reason, PdfEditReason.letters);
      expect(problem.fieldIds, ['0:0', '1:0']);
    });

    test('is told apart from other problems, which come first', () async {
      for (final (value, id, reason) in [
        (const FieldValue.text('0:1', 'read-only'), '0:1', PdfEditReason.fieldReadOnly),
        (const FieldValue.text('0:0', 'too long'), '0:0', PdfEditReason.tooManyLetters),
        (const FieldValue.text('0:8', arabic), '0:8', PdfEditReason.unexpected),
      ]) {
        final problem = await problemWith(fields, [const FieldValue.text('0:2', dhivehi), value]);
        expect((problem.reason, problem.fieldIds.single), (reason, id));
      }
    });

    test('goes on the page over the field, which is then empty', () async {
      for (final name in ['fields', 'cropped_form', 'covered', 'turned', 'shared']) {
        final file = fixture('engine/$name.pdf');
        final found = await fieldsById(file);
        final pages = await sizes(file);
        final session = SignSession(fields: [...found.values], pageSize: (page) => pages[page]);
        for (final field in session.editableFields) {
          if (field.kind != PdfFieldKind.text || field.name.startsWith('group')) continue;
          session.setText(field, field.page.isEven ? dhivehi : arabic);
        }
        final typed = session.content.texts.keys.toSet();
        final problem = await problemWith(file, SignSession.fieldValues(session.content));
        expect(problem.fieldIds.toSet(), typed, reason: name);
        expect(session.moveToPage(problem.fieldIds), isNull, reason: name);
        final filled = await fill(
          file,
          values: SignSession.fieldValues(session.content),
          stamps: await drawStamps(session.items),
        );

        final after = await fieldsById(filled);
        for (final id in typed) {
          expect(after[id]?.value ?? '', '', reason: '$name $id');
        }
        for (var page = 0; page < pages.length; page++) {
          final before = await draw(file, page), drawing = await draw(filled, page);
          final placed = [
            for (final item in session.items)
              if (item.page == page) item.rect,
          ];
          for (final rect in placed) {
            // Small letters are thin, and so not all dark.
            expect(drawing.ink(rect), greaterThan(3), reason: '$name page $page');
          }
          // Nothing else has changed, not even the look of the field around the text.
          final changed = [
            ...placed,
            for (final field in found.values)
              if (field.page == page && typed.contains(field.id) && field.value.isNotEmpty) field.rect,
          ];
          for (var y = 0; y < drawing.height; y++) {
            for (var x = 0; x < drawing.width; x++) {
              final point = Offset(x + 0.5, y + 0.5);
              if (changed.any((rect) => rect.inflate(1).contains(point))) continue;
              if (drawing.at(x, y) != before.at(x, y)) fail('$name page $page at $point');
            }
          }
        }
      }
    });
  });

  group('stamps', () {
    const red = Color(0xffff0000),
        green = Color(0xff00ff00),
        blue = Color(0xff0000ff),
        white = Color(0xffffffff);

    test('sit upright where they were put, on any page', () async {
      const rect = Rect.fromLTWH(30, 220, 60, 40);
      for (final (name, pages) in [
        ('engine/turned.pdf', 4),
        ('engine/offset.pdf', 2),
        ('engine/nested.pdf', 0),
      ]) {
        final file = fixture(name);
        for (var page = 0; page < pages; page++) {
          final stamped = await fill(
            file,
            stamps: [PictureStamp(page: page, rect: rect, picture: quarters())],
          );
          final drawing = await draw(stamped, page);
          expect(
            [
              drawing.at(35, 225),
              drawing.at(85, 225),
              drawing.at(35, 255),
              drawing.at(85, 255),
              drawing.at(25, 225),
              drawing.at(95, 225),
              drawing.at(35, 215),
              drawing.at(35, 265),
            ],
            [red, green, blue, white, white, white, white, white],
            reason: '$name page $page',
          );
        }
      }
    });

    test('leave the other pages alone', () async {
      final nested = fixture('engine/nested.pdf');
      final stamped = await fill(
        nested,
        stamps: [PictureStamp(page: 0, rect: const Rect.fromLTWH(200, 20, 50, 50), picture: quarters())],
      );
      expect(await titles(stamped), await titles(nested));
      for (var page = 1; page < 4; page++) {
        expect((await draw(stamped, page)).sameAs(await draw(nested, page)), isTrue);
      }
    });

    test('are seen on pages that hide what is added, and on top of fields', () async {
      const red = Color(0xffff0000);
      final clipped = await fill(fixture('engine/clipped.pdf'), stamps: [stampAt(200, 50), stampAt(20, 350)]);
      final drawing = await draw(clipped);
      expect((drawing.at(205, 55), drawing.at(25, 355)), (red, red));

      final covered = await fill(fixture('engine/covered.pdf'), stamps: [stampAt(60, 75), stampAt(60, 200)]);
      final field = await draw(covered);
      expect((field.at(65, 80), field.at(65, 205)), (red, red));
      final copied = result(
        await pdfEditor.arrange(
          sources: [covered],
          pages: const [PagePick(source: 0, page: 0, quarterTurns: 1)],
          keepDocument: false,
        ),
      );
      expect((await draw(copied)).at(400 - 80, 65), red);
    });

    test('leave the fields around them in the form, and what is in the field below', () async {
      final file = await fill(
        form,
        values: const [FieldValue.text('0:0', 'Ibrahim')],
        stamps: [stampAt(290, 139)],
      );
      final drawing = await draw(file);
      expect(drawing.at(295, 144), red);
      expect(drawing.ink(const Rect.fromLTWH(74, 137, 60, 23)), greaterThan(30));
      final again = await fill(file, values: const [FieldValue.checked('0:1', true)]);
      expect((await fieldsById(again))['0:1']!.isChecked, isTrue);
    });

    test('that show the same picture are in the file once, and look the same', () async {
      const rect = Rect.fromLTWH(30, 220, 60, 40);
      final random = Random(1);
      final pixels = Uint8List.fromList(
        List.generate(100 * 100 * 4, (i) => i % 4 == 3 ? 255 : random.nextInt(256)),
      );
      final noise = RgbaPicture(pixels: pixels, width: 100, height: 100);
      final turned = fixture('engine/turned.pdf');
      Future<PdfFile> stamped(Iterable<int> pages, RgbaPicture picture) => fill(
        turned,
        stamps: [for (final page in pages) PictureStamp(page: page, rect: rect, picture: picture)],
      );
      final one = await stamped([0], noise), four = await stamped([0, 1, 2, 3], noise);
      expect(one.bytes.length, greaterThan(turned.bytes.length + 20000));
      expect(four.bytes.length, lessThan(one.bytes.length + 3000));

      // Old pages, which draw with what only the page lists, keep their text.
      final borrowed = fixture('engine/borrowed.pdf');
      final both = await fill(
        borrowed,
        stamps: [
          for (final page in [0, 1]) PictureStamp(page: page, rect: rect, picture: noise),
        ],
      );
      expect(await texts(both), await texts(borrowed));
      expect(both.bytes.length, lessThan(one.bytes.length));

      final shared = await stamped([0, 1, 2, 3], quarters());
      for (var page = 0; page < 4; page++) {
        final together = await draw(shared, page),
            alone = await draw(await stamped([page], quarters()), page);
        expect([together.at(35, 225), together.at(85, 225), together.at(35, 255)], [red, green, blue]);
        for (var y = 0; y < alone.height; y++) {
          for (var x = 0; x < alone.width; x++) {
            if (together.at(x, y) != alone.at(x, y)) fail('Page $page is not the same at $x, $y.');
          }
        }
      }
    });

    test('blend with what is below', () async {
      final pixels = Uint8List.fromList([255, 0, 0, 128]);
      final stamped = await fill(
        form,
        stamps: [
          PictureStamp(
            page: 0,
            rect: const Rect.fromLTWH(400, 400, 50, 50),
            picture: RgbaPicture(pixels: pixels, width: 1, height: 1),
          ),
        ],
      );
      final color = (await draw(stamped)).at(425, 425);
      expect((color.r * 255).round(), 255);
      expect((color.g * 255).round(), closeTo(127, 3));
    });

    test('that are partly over a covering field are drawn once', () async {
      final pixels = Uint8List.fromList([255, 0, 0, 128]);
      // Both have the same place on their page, one under a field and one beside its middle.
      final stamped = await fill(
        fixture('engine/covered.pdf'),
        stamps: [
          for (var page = 0; page < 2; page++)
            PictureStamp(
              page: page,
              rect: const Rect.fromLTWH(60, 80, 40, 60),
              picture: RgbaPicture(pixels: pixels, width: 1, height: 1),
            ),
        ],
      );
      for (var page = 0; page < 2; page++) {
        final drawing = await draw(stamped, page);
        final onField = drawing.at(80, 90), beside = drawing.at(80, 120);
        expect((onField.r, onField.b), (1, 0));
        expect((onField.g * 255).round(), closeTo(127, 3));
        expect((beside.g * 255).round(), closeTo(127, 3));
      }
    });

    test('go together with values', () async {
      final file = await fill(
        form,
        values: const [FieldValue.text('0:0', 'Ibrahim')],
        stamps: [
          for (var page = 0; page < 3; page++)
            PictureStamp(page: page, rect: const Rect.fromLTWH(300, 700, 40, 40), picture: quarters()),
          PictureStamp(page: 0, rect: const Rect.fromLTWH(400, 700, 40, 40), picture: quarters()),
        ],
      );
      expect((await fieldsById(file))['0:0']!.value, 'Ibrahim');
      for (var page = 0; page < 3; page++) {
        expect((await draw(file, page)).at(305, 705), red);
      }
      expect((await draw(file)).at(405, 705), red);
    });

    test('that make no sense are refused', () async {
      for (final stamp in [
        PictureStamp(page: 3, rect: const Rect.fromLTWH(0, 0, 9, 9), picture: quarters()),
        PictureStamp(page: 0, rect: Rect.zero, picture: quarters()),
        PictureStamp(
          page: 0,
          rect: const Rect.fromLTWH(0, 0, 9, 9),
          picture: RgbaPicture(pixels: Uint8List(3), width: 1, height: 1),
        ),
      ]) {
        await expectLater(fill(form, stamps: [stamp]), refused);
      }
    });
  });

  group('pictureToPdf', () {
    test('fills one page of the given size', () async {
      final file = result(await pdfEditor.pictureToPdf(quarters(), width: 200, height: 100));
      expect(await sizes(file), [const Size(200, 100)]);
      final drawing = await draw(file);
      expect(drawing.at(2, 2), closeColour(const Color(0xffff0000)));
      expect(drawing.at(197, 2), closeColour(const Color(0xff00ff00)));
      expect(drawing.at(2, 97), closeColour(const Color(0xff0000ff)));
      expect(drawing.at(197, 97), closeColour(const Color(0xffffffff)));
    });

    test('leaves the rest of a larger page white', () async {
      final file = result(
        await pdfEditor.pictureToPdf(quarters(), width: 200, height: 100, page: const Size(200, 300)),
      );
      expect(await sizes(file), [const Size(200, 300)]);
      final drawing = await draw(file);
      expect(drawing.at(2, 97), closeColour(const Color(0xffffffff)));
      expect(drawing.at(2, 103), closeColour(const Color(0xffff0000)));
      expect(drawing.at(2, 197), closeColour(const Color(0xff0000ff)));
      expect(drawing.at(2, 203), closeColour(const Color(0xffffffff)));
    });

    test('can then be joined to other pages', () async {
      final page = result(await pdfEditor.pictureToPdf(quarters(), width: 200, height: 100));
      final file = result(
        await pdfEditor.arrange(
          sources: [form, page],
          pages: const [PagePick(source: 0, page: 0), PagePick(source: 1, page: 0)],
        ),
      );
      expect((await sizes(file)).last, const Size(200, 100));
      expect((await draw(file, 1)).at(2, 2), closeColour(const Color(0xffff0000)));
    });

    test('stores a photo small, and clear parts as white', () async {
      const side = 1000;
      final pixels = Uint8List(side * side * 4);
      for (var i = 0; i < side * side; i++) {
        final light = (i % side + i ~/ side) ~/ 8;
        pixels.setAll(i * 4, [light, 255 - light, 128, i < side * side / 2 ? 255 : 0]);
      }
      final photo = RgbaPicture(pixels: pixels, width: side, height: side);
      final file = result(await pdfEditor.pictureToPdf(photo, width: 200, height: 200));
      expect(file.bytes.length, lessThan(200000));
      expect((await draw(file)).at(100, 190), closeColour(const Color(0xffffffff)));
    });

    test('refuses a page without a size', () async {
      await expectLater(pdfEditor.pictureToPdf(quarters(), width: 0, height: 10), refused);
      await expectLater(pdfEditor.pictureToPdf(quarters(), width: double.nan, height: 10), refused);
      for (final page in const [Size(9, 20), Size(20, double.nan), Size(20, double.infinity)]) {
        await expectLater(pdfEditor.pictureToPdf(quarters(), width: 10, height: 10, page: page), refused);
      }
    });
  });
}

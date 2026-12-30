// Runs the editor in a real browser. See run.mjs in this folder.
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:flutter/widgets.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';
import 'package:web/web.dart' as web;

import 'password_checks.dart';
import 'files_checks.dart';
import 'comments_checks.dart';
import 'edit_checks.dart';
import 'field_checks.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await pdfrxFlutterInitialize();
  runApp(const SizedBox());
  final lines = <String>[];
  var hasFailed = false;
  void check(String name, Object? actual, Object? expected) {
    final passed = '$actual' == '$expected';
    hasFailed = hasFailed || !passed;
    lines.add(passed ? 'pass $name' : 'FAIL $name: $actual, not $expected');
  }

  try {
    await _runChecks(check);
  } catch (error, stack) {
    hasFailed = true;
    lines.add('FAIL $error\n$stack');
  }
  lines.add(hasFailed ? 'SOME CHECKS FAILED' : 'ALL CHECKS PASSED');
  globalContext['engineReport'] = lines.join('\n').toJS;
}

Future<void> _runChecks(void Function(String name, Object? actual, Object? expected) check) async {
  final form = await _fixture('form.pdf');
  final beta = await _fixture('beta.pdf');
  final fields = await _fixture('engine/fields.pdf');

  Future<bool> isRefused(Future<Object?> Function() action) async {
    try {
      await action();
      return false;
    } on PdfEditException {
      return true;
    }
  }

  final facts = await pdfEditor.inspect(form);
  check('inspect', (facts.pageCount, facts.isEncrypted, facts.allowsFilling), (3, false, true));
  check(
    'locked needs password',
    await isRefused(() async => pdfEditor.inspect(await _fixture('locked.pdf'))),
    true,
  );
  check(
    'broken is refused',
    await isRefused(() async => pdfEditor.inspect(await _fixture('broken.pdf'))),
    true,
  );
  final locked = (await _fixture('locked.pdf')).copyWith(password: 'secret');
  check('locked opens', (await pdfEditor.inspect(locked)).isEncrypted, true);

  const picks = [
    PagePick(source: 0, page: 2),
    PagePick(source: 1, page: 1, quarterTurns: 1),
    PagePick(source: 0, page: 0),
    PagePick(source: 0, page: 2),
  ];
  for (final keep in [true, false]) {
    final file = _result(
      'arrange-$keep',
      await pdfEditor.arrange(sources: [form, locked], pages: picks, keepDocument: keep),
    );
    check('arrange $keep', await _titles(file), [
      'Alpha page 3',
      'Beta page 2',
      'Alpha page 1',
      'Alpha page 3',
    ]);
    check('arrange $keep fields', (await pdfEditor.readFields(file)).length, keep ? 2 : 0);
  }
  final nested = await _fixture('engine/nested.pdf');
  final reversed = await pdfEditor.arrange(
    sources: [nested],
    pages: [
      for (final page in [3, 2, 1, 0]) PagePick(source: 0, page: page),
    ],
  );
  check('arrange nested', await _titles(_result('nested', reversed)), [
    for (final page in [4, 3, 2, 1]) 'Nested page $page',
  ]);
  check(
    'no pages is refused',
    await isRefused(() => pdfEditor.arrange(sources: [form], pages: const [])),
    true,
  );

  final found = await pdfEditor.readFields(fields);
  check(
    'readFields',
    found.map((field) => field.kind.name).join(' '),
    'text text text checkBox checkBox radioButton radioButton radioButton comboBox listBox text',
  );
  check('readFields limit', found.first.maxLength, 5);
  check('readFields place', found[3].rect.topLeft.dx, 72.0);
  final filled = _result(
    'filled',
    await pdfEditor.fill(
      fields,
      values: const [
        FieldValue.text('0:0', 'Fehi'),
        FieldValue.text('0:2', 'one\ntwo'),
        FieldValue.checked('0:3', false),
        FieldValue.checked('0:7', true),
        FieldValue.text('0:8', 'Male'),
        FieldValue.text('0:9', 'Roshi'),
      ],
      stamps: [PictureStamp(page: 1, rect: const Rect.fromLTWH(100, 200, 80, 40), picture: _twoColours())],
    ),
  );
  final after = await pdfEditor.readFields(filled);
  check(
    'fill',
    [for (final field in after) field.value.replaceAll(RegExp(r'[\r\n]+'), '/')].join(','),
    'Fehi,Locked in,one/two,,,,,,Male,Roshi,Page two value',
  );
  check(
    'fill ticks',
    [
      for (final field in after)
        if (field.isChecked) field.id,
    ],
    ['0:7'],
  );
  check('stamp left', await _colorAt(filled, 1, 110, 220), 'ff0000');
  check('stamp right', await _colorAt(filled, 1, 170, 220), '0000ff');
  check(
    'read-only is refused',
    await isRefused(() => pdfEditor.fill(fields, values: const [FieldValue.text('0:1', 'x')])),
    true,
  );
  check(
    'letters without a font are refused',
    await isRefused(() => pdfEditor.fill(fields, values: const [FieldValue.text('0:2', '中文')])),
    true,
  );

  final repeated = _twoColours();
  final everywhere = _result(
    'repeated',
    await pdfEditor.fill(
      fields,
      stamps: [
        for (var page = 0; page < 2; page++)
          PictureStamp(page: page, rect: const Rect.fromLTWH(500, 700, 80, 40), picture: repeated),
      ],
    ),
  );
  for (var page = 0; page < 2; page++) {
    check('repeated on page $page', await _colorAt(everywhere, page, 510, 720), 'ff0000');
  }

  final boxes = await pdfEditor.readFields(await _fixture('engine/boxes.pdf'));
  check('tick values', [for (final box in boxes) box.tickValue], ['A', 'B', 'Yes', 'Yes']);
  for (final (name, y) in [('clipped', 60.0), ('covered', 75.0)]) {
    final stamp = PictureStamp(page: 0, rect: Rect.fromLTWH(160, y, 20, 20), picture: _twoColours());
    final stamped = await pdfEditor.fill(await _fixture('engine/$name.pdf'), stamps: [stamp]);
    check('stamp on $name page', await _colorAt(_result(name, stamped), 0, 163, y.toInt() + 10), 'ff0000');
  }
  final borrowed = _result(
    'borrowed',
    await pdfEditor.fill(
      await _fixture('engine/borrowed.pdf'),
      stamps: [PictureStamp(page: 0, rect: const Rect.fromLTWH(20, 20, 20, 20), picture: _twoColours())],
    ),
  );
  // In the letters. PDFium finds the words also when the page has lost its font, but draws them with another one.
  for (final (x, y) in [(37, 183), (149, 181), (234, 183)]) {
    check('a stamp leaves the letter at $x as it is', await _colorAt(borrowed, 0, x, y), '000000');
  }
  final limited = await pdfEditor.inspect(await _fixture('engine/limited.pdf'));
  check(
    'permissions',
    (limited.allowsArranging, limited.allowsPrinting, limited.allowsCopying),
    (true, false, false),
  );

  await checkPasswords(check, _fixture, _result);

  final picture = _result('picture', await pdfEditor.pictureToPdf(_twoColours(), width: 300, height: 150));
  check(
    'pictureToPdf',
    // Stored as JPEG, so the last digits may differ.
    [
      for (final (x, y) in [(5, 5), (295, 145)])
        [
          for (final part in RegExp('..').allMatches(await _colorAt(picture, 0, x, y)))
            (int.parse(part[0]!, radix: 16) / 255).round(),
        ],
    ],
    [
      [1, 0, 0],
      [0, 0, 1],
    ],
  );
  final onPaper = _result(
    'paper',
    await pdfEditor.pictureToPdf(_twoColours(), width: 300, height: 150, page: const Size(300, 400)),
  );
  check(
    'pictureToPdf on a larger page',
    [
      for (final y in [5, 395]) await _colorAt(onPaper, 0, 5, y),
    ],
    ['ffffff', 'ffffff'],
  );

  await checkComments(check, fixture: _fixture, result: _result, colorAt: _colorAt);
  await runFieldChecks(check, _fixture, _result);

  // Larger than the memory PDFium starts with, several at once.
  const side = 3000;
  final large = RgbaPicture(
    pixels: Uint8List(side * side * 4)..fillRange(0, side * side * 4, 255),
    width: side,
    height: side,
  );
  final pages = await Future.wait([
    for (var i = 0; i < 3; i++) pdfEditor.pictureToPdf(large, width: 99, height: 99),
  ]);
  check(
    'large pictures',
    [for (final bytes in pages) (await pdfEditor.inspect(_result('large', bytes))).pageCount],
    [1, 1, 1],
  );
  final kept = await _fixture('edit/browser.pdf');
  await pdfEditor.readPageItems(kept, 0);
  final interrupted = isRefused(() => pdfEditor.inspect(form));
  globalContext.callMethod('breakLastWorker'.toJS);
  check('a crash is reported', await interrupted, true);
  check('Edit goes on after it', (await pdfEditor.readPageItems(kept, 0)).lines.length, 8);
  check('and work goes on after it', (await pdfEditor.inspect(form)).pageCount, 3);
  check('inputs unchanged', await _titles(beta), ['Beta page 1', 'Beta page 2']);
  await runEditChecks(check, _fixture, _result, _colorAt);
  await runFilesChecks(check, _fixture, _result, _colorAt);
}

PdfFile _result(String name, Uint8List bytes) {
  globalContext['engine-$name'] = bytes.toJS;
  return PdfFile(name: name, bytes: bytes);
}

Future<PdfFile> _fixture(String name) async {
  final response = await web.window.fetch('/fixtures/$name'.toJS).toDart;
  return PdfFile(name: name, bytes: (await response.arrayBuffer().toDart).toDart.asUint8List());
}

Future<List<String>> _titles(PdfFile file) async {
  final document = await PdfDocument.openData(file.bytes, passwordProvider: () => 'secret');
  try {
    return [
      for (final page in document.pages)
        RegExp(r'(Alpha|Beta|Nested|Borrowed) page \d').stringMatch((await page.loadText())!.fullText)!,
    ];
  } finally {
    await document.dispose();
  }
}

Future<String> _colorAt(PdfFile file, int page, int x, int y) async {
  final document = await PdfDocument.openData(file.bytes);
  final image = (await document.pages[page].render(backgroundColor: 0xffffffff))!;
  final i = (y * image.width + x) * 4;
  final [blue, green, red] = image.pixels.sublist(i, i + 3);
  image.dispose();
  await document.dispose();
  return [red, green, blue].map((value) => value.toRadixString(16).padLeft(2, '0')).join();
}

RgbaPicture _twoColours() =>
    RgbaPicture(pixels: Uint8List.fromList([255, 0, 0, 255, 0, 0, 255, 255]), width: 2, height: 1);

import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

Future<PdfFile> crop(PdfFile file, Map<int, Rect> areas) async =>
    result(await pdfEditor.crop(file, areas), password: file.password);

/// Checks that page [index] of [after] shows just [area] of the page before.
Future<void> expectPart(PdfFile before, PdfFile after, int index, Rect area) async {
  final whole = await draw(before, index), part = await draw(after, index);
  expect((part.width, part.height), (area.width, area.height));
  for (var y = 0; y < part.height; y++) {
    for (var x = 0; x < part.width; x++) {
      final expected = whole.at(area.left + x, area.top + y), actual = part.at(x, y);
      if ((expected.computeLuminance() - actual.computeLuminance()).abs() > 0.05) {
        fail('Page $index differs at $x, $y: $actual, not $expected');
      }
    }
  }
}

void main() {
  setUpAll(pdfrxInitialize);

  test('shows the chosen part of pages, however they are turned', () async {
    final turned = result(
      await pdfEditor.fill(
        fixture('engine/turned.pdf'),
        values: [for (var i = 0; i < 4; i++) FieldValue.text('$i:0', 'Answer $i')],
      ),
    );
    const areas = {
      0: Rect.fromLTWH(30, 50, 200, 180),
      1: Rect.fromLTWH(150, 30, 220, 200),
      2: Rect.fromLTWH(20, 150, 250, 230),
      3: Rect.fromLTWH(40, 100, 180, 190),
    };
    final file = await crop(turned, areas);
    for (final MapEntry(key: page, value: area) in areas.entries) {
      expect((await draw(file, page)).ink(), greaterThan(100));
      await expectPart(turned, file, page, area);
    }
  });

  test('works on pages that are cropped already, do not start at 0,0 or share their size', () async {
    for (final (name, areas) in [
      ('offset', const {0: Rect.fromLTWH(20, 30, 100, 90), 1: Rect.fromLTWH(10, 5, 120, 60)}),
      ('cropped_form', const {0: Rect.fromLTWH(15, 10, 250, 300), 1: Rect.fromLTWH(200, 10, 230, 300)}),
      ('nested', const {1: Rect.fromLTWH(20, 200, 200, 150), 2: Rect.fromLTWH(40, 10, 100, 300)}),
    ]) {
      final before = fixture('engine/$name.pdf');
      final after = await crop(before, areas);
      final all = await sizes(before), changed = await sizes(after);
      for (var page = 0; page < all.length; page++) {
        final area = areas[page];
        expect(changed[page], area?.size ?? all[page], reason: '$name $page');
        if (area != null) await expectPart(before, after, page, area);
      }
    }
  });

  test('can crop again, from what is seen then', () async {
    final before = fixture('engine/turned.pdf');
    final once = await crop(before, const {1: Rect.fromLTWH(100, 20, 250, 250)});
    final twice = await crop(once, const {1: Rect.fromLTWH(30, 40, 100, 120)});
    await expectPart(before, twice, 1, const Rect.fromLTWH(130, 60, 100, 120));
  });

  test('keeps to the page when an area sticks out', () async {
    final before = fixture('engine/turned.pdf');
    final file = await crop(before, const {
      0: Rect.fromLTRB(-50, -20, 200, 150),
      1: Rect.fromLTRB(100, 50, 900, 900),
      2: Rect.fromLTRB(-10, -10, 1000, 1000),
    });
    expect((await sizes(file)).take(3), const [Size(200, 150), Size(300, 250), Size(300, 400)]);
    await expectPart(before, file, 0, const Rect.fromLTWH(0, 0, 200, 150));
    await expectPart(before, file, 1, const Rect.fromLTWH(100, 50, 300, 250));

    // What was hidden before stays hidden.
    final cropped = fixture('engine/cropped_form.pdf');
    final again = await crop(cropped, const {1: Rect.fromLTRB(-20, -30, 300, 900)});
    expect((await sizes(cropped))[1], const Size(450, 350));
    await expectPart(cropped, again, 1, const Rect.fromLTWH(0, 0, 300, 350));
  });

  test('keeps the form, links, contents list and password', () async {
    final fields = fixture('engine/fields.pdf');
    final file = await crop(fields, const {0: Rect.fromLTWH(50, 60, 400, 700)});
    final before = await pdfEditor.readFields(fields), after = await pdfEditor.readFields(file);
    expect(after.map((field) => field.id), before.map((field) => field.id));
    for (final (i, field) in after.indexed) {
      final moved = field.page == 0 ? before[i].rect.translate(-50, -60) : before[i].rect;
      expect((field.rect.topLeft - moved.topLeft).distance, lessThan(0.01), reason: field.id);
      expect((field.value, field.isChecked), (before[i].value, before[i].isChecked));
    }
    final links = await withDocument(file, (document) => document.pages.first.loadLinks());
    expect(links.map((link) => '${link.url}'), contains('https://example.com/'));

    final form = await crop(fixture('form.pdf'), const {1: Rect.fromLTWH(50, 60, 400, 700)});
    final outline = await withDocument(form, (document) => document.loadOutline());
    expect(outline.map((node) => node.dest?.pageNumber), [1, 2, 3]);

    final locked = await crop(fixture('locked.pdf', password: 'secret'), const {
      0: Rect.fromLTWH(50, 60, 90, 80),
    });
    expect((await pdfEditor.inspect(locked)).isEncrypted, isTrue);
    expect((await sizes(locked)).first, const Size(90, 80));
  });

  test('refuses impossible requests', () async {
    final turned = fixture('engine/turned.pdf');
    const area = Rect.fromLTWH(10, 10, 100, 100);
    for (final (file, areas) in [
      (turned, const {4: area}),
      (turned, const {-1: area}),
      (turned, const {0: Rect.fromLTWH(10, 10, 100, 1)}),
      (turned, const {0: Rect.fromLTWH(10, 10, -100, 100)}),
      (turned, const {0: Rect.fromLTWH(500, 10, 100, 100)}),
      (turned, const {0: Rect.fromLTWH(double.nan, 10, 100, 100)}),
      (fixture('engine/dynamic_form.pdf'), const {0: area}),
      (fixture('broken.pdf'), const {0: area}),
      (fixture('locked.pdf'), const {0: area}),
    ]) {
      await expectLater(crop(file, areas), throwsA(isA<PdfEditException>()), reason: '$areas');
    }
  });
}

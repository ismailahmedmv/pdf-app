import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

/// Each letter of Courier takes 6 points here, so the word at letter n starts at 20 + 6n.
const _courier = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>';
String _write(double y, String text) => 'BT /F1 10 Tf 20 $y Td ($text) Tj ET ';

const _address = 'https://www.harbour.example/rules';
String _link(String rect, {String more = '', String address = _address}) =>
    '<< /Type /Annot /Subtype /Link /Rect [$rect] /Border [0 0 0] $more /A << /S /URI /URI ($address) >> >>';

/// A page with "Read www.harbour.example/rules now" above "Another line", and [annotations].
PdfFile _page(String annotations, {String content = '', String facts = '', List<String> more = const []}) =>
    page(
      '${_write(300, 'Read www.harbour.example/rules now')}${_write(280, 'Another line of words')}$content',
      font: _courier,
      facts: '$annotations $facts',
      more: more,
    );
const _onWords = '50 298 200 309';

Future<PageLine> _line(PdfFile file, String start) async =>
    (await pdfEditor.readPageItems(file, 0)).lines.firstWhere((line) => line.text.startsWith(start));

Future<PdfFile> _delete(PdfFile file, String start) async {
  final line = await _line(file, start);
  final after = await pdfEditor.editPages(file, [PageEdit(page: 0, removed: line.ids)]);
  return result(after, password: file.password);
}

/// Puts [text] in the place of a line, in letters that are 6 points wide.
Future<PdfFile> _change(PdfFile file, String start, String text) async {
  final old = await _line(file, start);
  final box = Rect.fromLTWH(old.box.left, old.box.top, 6.0 * text.length, old.box.height);
  final after = await pdfEditor.editPages(file, [
    PageEdit(
      page: 0,
      removed: old.ids,
      added: [
        PictureStamp(
          page: 0,
          rect: box,
          picture: quarters(),
          line: PageLine(ids: const {}, text: text, box: box, baseline: old.baseline, size: old.size),
          letters: [
            for (var i = 0; i < text.length; i++)
              (text: text[i], left: box.left + 6 * i, right: box.left + 6 * (i + 1), isRightToLeft: false),
          ],
        ),
      ],
    ),
  ]);
  return result(after, password: file.password);
}

/// The left, bottom, right and top of each link on the page, in whole points, and where it leads.
Future<List<List<Object>>> _links(PdfFile file) => withDocument(file, (document) async {
  return [
    for (final link in await document.pages.single.loadLinks(enableAutoLinkDetection: false))
      for (final PdfRect(:left, :bottom, :right, :top) in link.rects)
        [
          for (final value in [left, bottom, right, top]) value.round(),
          '${link.url ?? link.dest?.pageNumber}',
        ],
  ];
});

void main() {
  setUpAll(pdfrxInitialize);

  group('a link goes with its deleted words', () {
    final link = _link(_onWords, more: '/Contents (Opens $_address)');
    for (final (name, file) in [
      ('as an object', _page('/Annots [5 0 R]', more: [link])),
      ('in the page', _page('/Annots [$link]')),
      ('from a list of its own', _page('/Annots 5 0 R', more: ['[6 0 R]', link])),
      (
        'that has its address elsewhere',
        _page(
          '/Annots [<< /Subtype /Link /Rect [$_onWords] /A 5 0 R >>]',
          more: ['<< /S /URI /URI ($_address) >>'],
        ),
      ),
      ('on a turned page', _page('/Annots [$link]', facts: '/Rotate 90')),
      ('also when it reaches into the next word', _page('/Annots [${_link('50 298 208 309')}]')),
      (
        'that something else points to',
        _page('/Annots [5 0 R]', facts: '/Tabs /S /Other [<< /Type /OBJR /Obj 5 0 R >>]', more: [link]),
      ),
    ]) {
      test(name, () async {
        expect(await _links(file), hasLength(1));
        final after = await _delete(file, 'Read');
        expect(everythingIn(after), isNot(contains('harbour')));
        expect(await _links(after), isEmpty);
        // The other line has nothing to do with it.
        expect(await _links(await _delete(file, 'Another')), await _links(file));
      });
    }

    test('and with a deleted picture', () async {
      final file = _page(
        '/Annots [${_link('210 90 290 170')}]',
        content: 'q 80 0 0 80 210 90 cm BI /W 1 /H 1 /BPC 8 /CS /G ID a EI Q',
      );
      final picture = (await pdfEditor.readPageItems(file, 0)).pictures.single;
      final after = await pdfEditor.editPages(file, [
        PageEdit(page: 0, removed: {picture.id}),
      ]);
      expect(everythingIn(result(after)), isNot(contains(_address)));
    });

    test('in a locked file', () async {
      final plain = _page(
        '/Annots 5 0 R',
        more: ['[$link ${_link('20 278 100 289', address: 'mailto:a@b.example')}]'],
      );
      final file = result(await pdfEditor.setPassword(plain, 'secret'), password: 'secret');
      final after = await _delete(file, 'Read');
      expect((await _links(after)).single.last, 'mailto:a@b.example');
      final open = PdfFile(name: 'open.pdf', bytes: await pdfEditor.setPassword(after, null));
      expect(everythingIn(open), isNot(contains('harbour')));
    });
  });

  test('comments and form fields in the place of a deleted line stay', () async {
    final kinds = {
      'Text': '/Contents (Note)',
      'FreeText': '/Contents (Words) /DA (/Helv 10 Tf)',
      'Highlight': '/QuadPoints [50 309 200 309 50 298 200 298]',
      'Underline': '/QuadPoints [50 309 200 309 50 298 200 298]',
      'Ink': '/InkList [[50 298 200 309]]',
      'Stamp': '/Name /Draft',
      'Widget': '/FT /Tx /T (Name) /V (Ali) /DA (/Helv 10 Tf)',
    };
    final file = _page(
      '/Annots [5 0 R ${_link(_onWords)} ${[for (var i = 6; i < kinds.length + 5; i++) '$i 0 R'].join(' ')}]',
      more: [
        for (final MapEntry(key: kind, value: facts) in kinds.entries)
          '<< /Type /Annot /Subtype /$kind /Rect [$_onWords] /F 4 $facts >>',
      ],
    );
    for (final after in [await _delete(file, 'Read'), await _change(file, 'Read', 'Something else')]) {
      final all = everythingIn(after);
      expect(all, isNot(contains('/Link')));
      for (final MapEntry(key: kind, value: facts) in kinds.entries) {
        expect('/Subtype /$kind'.allMatches(all), hasLength(1), reason: kind);
        expect(all.replaceAll(' ', ''), contains(facts.split(RegExp(r' (?=/)')).first.replaceAll(' ', '')));
      }
    }
  });

  group('in a changed line', () {
    final file = _page('/Annots [${_link(_onWords)}]');
    for (final (text, place) in [
      ('Read www.dock.example/rules now', null),
      ('Read this now', null),
      ('Read www.harbour.example/rules/2027 now', null),
      ('Read www.harbour.example.org now', null),
      // The link moves with its words.
      ('Please read www.harbour.example/rules, now', [92, 242]),
      ('Read https://www.harbour.example/rules.', [50, 248]),
    ]) {
      test('"$text" ${place == null ? 'loses the link' : 'keeps the link'}', () async {
        final after = await _change(file, 'Read', text);
        if (place == null) {
          expect(everythingIn(after), isNot(contains(_address)));
          expect(await _links(after), isEmpty);
        } else {
          expect((await _links(after)).single, [
            place[0],
            inInclusiveRange(296, 300),
            place[1],
            inInclusiveRange(306, 311),
            _address,
          ]);
          // It also goes when that line is deleted later.
          expect(everythingIn(await _delete(after, text)), isNot(contains(_address)));
        }
      });
    }

    test('words that say something else than the address keep their link', () async {
      final file = _page('/Annots [${_link('20 278 92 289')}]');
      expect((await _links(await _change(file, 'Another', 'So: another line it is'))).single.first, 44);
      expect(await _links(await _change(file, 'Another', 'Another lines')), isEmpty);
    });

    test('a link to another page stays, as in a list of contents', () async {
      final file = _page('/Annots [<< /Subtype /Link /Rect [20 278 146 289] /Dest [3 0 R /Fit] >>]');
      expect(await _links(await _change(file, 'Another', 'New words')), await _links(file));
      expect(await _links(await _delete(file, 'Another')), isEmpty);
    });
  });

  group('a link that is also on something else', () {
    test('keeps the part of its area that is there', () async {
      const quads = '/QuadPoints [50 309 200 309 50 298 200 298 20 289 92 289 20 278 92 278]';
      final file = _page('/Annots [${_link('20 278 200 309', more: quads)}]');
      expect((await _links(await _delete(file, 'Read'))).single, [20, 278, 92, 289, _address]);
      expect((await _links(await _delete(file, 'Another'))).single, [50, 298, 200, 309, _address]);
    });

    test('gets smaller', () async {
      final file = _page('/Annots [${_link('15 270 240 315')}]');
      expect((await _links(await _delete(file, 'Read'))).single, [
        inInclusiveRange(15, 21),
        inInclusiveRange(270, 281),
        inInclusiveRange(140, 150),
        inInclusiveRange(284, 292),
        _address,
      ]);
    });

    test('stays on a picture', () async {
      final file = _page(
        '/Annots [${_link('15 295 295 395')}]',
        content: 'q 80 0 0 80 210 310 cm BI /W 1 /H 1 /BPC 8 /CS /G ID a EI Q',
      );
      expect((await _links(await _delete(file, 'Read'))).single, [209, 309, 291, 391, _address]);
    });

    test('goes when that is only the background', () async {
      final file = _page(
        '/Annots [${_link(_onWords)}]',
        content: 'q 300 0 0 400 0 0 cm BI /W 1 /H 1 /BPC 8 /CS /G ID a EI Q',
      );
      expect(everythingIn(await _delete(file, 'Read')), isNot(contains(_address)));
    });
  });

  test('very many links do not keep the app busy', () async {
    PdfFile many(int links) => _page(
      '/Annots [${'$_someLink ' * links}]',
      content: [for (var i = 0; i < 20; i++) _write(260 - i * 12, 'a' * 46)].join(),
    );
    final watch = Stopwatch()..start();
    expect(everythingIn(await _delete(many(10000), 'Read')), isNot(contains('harbour')));
    await expectLater(
      _delete(many(60000), 'Read'),
      throwsA(isA<PdfEditException>().having((it) => it.reason, 'reason', PdfEditReason.pageUnchangeable)),
    );
    expect(watch.elapsed, lessThan(const Duration(seconds: 30)));
  });
}

final _someLink = _link(_onWords);

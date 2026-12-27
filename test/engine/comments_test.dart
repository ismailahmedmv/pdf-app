import 'dart:convert';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

final refused = throwsA(isA<PdfEditException>());

Future<PdfFile> change(
  PdfFile file, {
  List<PdfComment> added = const [],
  Map<String, String> texts = const {},
  Set<String> removed = const {},
}) async => result(
  await pdfEditor.changeComments(file, added: added, texts: texts, removed: removed),
  password: file.password,
);

Future<Map<String, PdfComment>> commentsById(PdfFile file) async => {
  for (final comment in await pdfEditor.readComments(file)) comment.id: comment,
};

/// Everything but the id. Numbers in a PDF are not kept to the last digit.
String describe(PdfComment comment) {
  String number(double value) => value.toStringAsFixed(1);
  String box(Rect rect) => [rect.left, rect.top, rect.width, rect.height].map(number).join(' ');
  return [
    comment.page,
    comment.kind.name,
    box(comment.rect),
    comment.lines.map(box),
    [
      for (final stroke in comment.strokes)
        [for (final point in stroke) '${number(point.dx)} ${number(point.dy)}'],
    ],
    comment.color.toRadixString(16),
    if (comment.kind == CommentKind.drawing) number(comment.strokeWidth),
    comment.text,
    comment.author,
    comment.changedAt,
  ].join('; ');
}

int count(PdfFile file, String text) => text.allMatches(latin1.decode(file.bytes)).length;

const red = 0xffff0000, green = 0xff00ff00, blue = 0xff0000ff, yellow = 0xffffd400, white = 0xffffffff;

/// One comment of each kind. Text marks have a [Rect] around their lines, and drawings around their strokes.
List<PdfComment> oneOfEach(int page) => [
  PdfComment(
    page: page,
    kind: CommentKind.highlight,
    rect: const Rect.fromLTRB(30, 60, 130, 110),
    lines: const [Rect.fromLTWH(30, 60, 100, 20), Rect.fromLTWH(30, 90, 60, 20)],
    author: 'Reader',
    changedAt: DateTime(2026, 2, 28, 23, 59, 58),
  ),
  PdfComment(
    page: page,
    kind: CommentKind.underline,
    rect: const Rect.fromLTRB(30, 120, 130, 160),
    lines: const [Rect.fromLTWH(30, 120, 100, 40)],
    color: blue,
    text: 'Check (this)\n<and> \\ this',
    changedAt: DateTime(2026),
  ),
  PdfComment(
    page: page,
    kind: CommentKind.strikeThrough,
    rect: const Rect.fromLTRB(30, 170, 130, 210),
    lines: const [Rect.fromLTWH(30, 170, 100, 40)],
    color: red,
    changedAt: DateTime(2026),
  ),
  PdfComment(
    page: page,
    kind: CommentKind.drawing,
    rect: const Rect.fromLTRB(147, 57, 213, 103),
    strokes: const [
      [Offset(150, 60), Offset(180, 60), Offset(210, 60)],
      [Offset(150, 100)],
    ],
    color: green,
    strokeWidth: 6,
    changedAt: DateTime(2026),
  ),
  PdfComment(
    page: page,
    kind: CommentKind.note,
    rect: const Rect.fromLTWH(160, 120, 40, 40),
    color: red,
    text: 'ދިވެހި ބަސް\nنص عربي\nLatin é 😀',
    author: 'ކިޔާ މީހާ',
    changedAt: DateTime(2026),
  ),
];

void main() {
  setUpAll(pdfrxInitialize);
  final commented = fixture('engine/commented.pdf');
  final turned = fixture('engine/turned.pdf');
  final offset = fixture('engine/offset.pdf');

  group('readComments', () {
    test('finds what other apps have written, without the parts that are not comments', () async {
      final found = await commentsById(commented);
      expect(
        [for (final comment in found.values) (comment.id, comment.kind, comment.text, comment.answerTo)],
        [
          ('0:2', CommentKind.highlight, 'Look\nhere', ''),
          ('0:4', CommentKind.note, 'I agree', '0:2'),
          ('0:8', CommentKind.note, 'Answer to a tick', '0:2'),
          ('0:9', CommentKind.other, 'other words', ''),
          ('0:11', CommentKind.other, 'Written on the page', ''),
          ('0:12', CommentKind.drawing, '', ''),
          ('0:13', CommentKind.other, 'No look of its own', ''),
          ('0:14', CommentKind.note, 'Plain', ''),
          ('0:15', CommentKind.note, 'Locked', ''),
          ('1:0', CommentKind.note, 'ދިވެހި', ''),
          ('1:2', CommentKind.underline, '', ''),
        ],
      );
      final mark = found['0:2']!;
      expect((mark.author, mark.changedAt), ('Reader one', DateTime.utc(2024, 2, 29, 5, 15, 30).toLocal()));
      expect(mark.rect, const Rect.fromLTRB(40, 45, 150, 95));
      expect(mark.lines, const [Rect.fromLTWH(40, 45, 110, 20), Rect.fromLTWH(40, 75, 80, 20)]);
      expect(found['0:4']!.changedAt, DateTime(2024, 3));
      expect(
        [
          for (final id in ['0:2', '0:9', '0:14', '1:2']) found[id]!.color,
        ],
        [0xff7fff7f, blue, red, 0xff000000],
      );
      final drawing = found['0:12']!;
      expect((drawing.color, drawing.strokeWidth), (red, 3));
      expect(drawing.strokes, const [
        [Offset(42, 198), Offset(70, 162), Offset(98, 198)],
        [Offset(42, 162), Offset(98, 162)],
      ]);
      expect(
        [
          for (final comment in found.values)
            if (!comment.canChangeText) comment.id,
        ],
        ['0:11', '0:15'],
      );
      expect(
        [
          for (final comment in found.values)
            if (!comment.canRemove) comment.id,
        ],
        ['0:15'],
      );
      expect(await pdfEditor.readComments(fixture('beta.pdf')), isEmpty);
    });

    test('the width of a drawing is found in a look of any length', () async {
      final look = '0 0 1 RG ${'1' * 200000} 4 w 10 10 m 90 90 l S';
      final objects = [
        '<</Type/Catalog/Pages 2 0 R>>',
        '<</Type/Pages/Count 1/Kids[3 0 R]>>',
        '<</Type/Page/Parent 2 0 R/MediaBox[0 0 100 100]/Annots[4 0 R]>>',
        '<</Type/Annot/Subtype/Ink/Rect[0 0 100 100]/InkList[[10 10 90 90]]/AP<</N 5 0 R>>>>',
        '<</Type/XObject/Subtype/Form/BBox[0 0 100 100]/Length ${look.length}>>stream\n$look\nendstream',
      ];
      final text = StringBuffer('%PDF-1.7\n');
      for (final (index, object) in objects.indexed) {
        text.write('${index + 1} 0 obj$object\nendobj\n');
      }
      text.write('trailer<</Root 1 0 R>>');
      final file = PdfFile(name: 'long.pdf', bytes: latin1.encode('$text'));
      expect((await pdfEditor.readComments(file)).single.strokeWidth, 4);
    });

    test('gives places as seen on a turned and cropped page', () async {
      final found = await commentsById(commented);
      expect((found['1:0']!.rect, found['1:0']!.changedAt), (const Rect.fromLTWH(150, 50, 20, 20), null));
      expect(found['1:2']!.lines, const [Rect.fromLTWH(30, 100, 220, 20)]);
    });

    test('leaves out signatures that this app has put on top', () async {
      final stamp = PictureStamp(page: 0, rect: const Rect.fromLTWH(160, 60, 20, 20), picture: quarters());
      final signed = await pdfEditor.fill(fixture('engine/clipped.pdf'), stamps: [stamp]);
      expect(count(result(signed), '/Subtype/Stamp'), 1);
      expect(await pdfEditor.readComments(result(signed)), isEmpty);
    });
  });

  group('new comments', () {
    test('come back as they were given, on any page', () async {
      for (final (file, pages) in [(turned, 4), (offset, 2)]) {
        final added = [for (var page = 0; page < pages; page++) ...oneOfEach(page)];
        final changed = await change(file, added: added);
        expect((await pdfEditor.readComments(changed)).map(describe), added.map(describe));
      }
    });

    test('are drawn where they were put, on any page', () async {
      for (final (file, pages) in [(turned, 4), (offset, 2)]) {
        for (var page = 0; page < pages; page++) {
          final before = await draw(file, page);
          final after = await draw(await change(file, added: oneOfEach(page)), page);
          bool isPlain(num x, num y) => before.at(x, y).toARGB32() == white;
          for (final (name, x, y, color) in const [
            ('first line', 32, 62, yellow),
            ('first line', 128, 78, yellow),
            ('second line', 88, 108, yellow),
            ('beside the second line', 95, 100, white),
            ('underline', 31, 156.5, blue),
            ('underline', 128, 156.5, blue),
            ('above the underline', 60, 150, white),
            ('strike-through', 31, 192, red),
            ('strike-through', 128, 192, red),
            ('stroke', 152, 60, green),
            ('stroke', 208, 60, green),
            ('dot', 150, 100, green),
            ('between the strokes', 180, 80, white),
            ('note', 166, 140, red),
            ('note', 194, 132, red),
            ('beside the tip of the note', 196, 157, white),
          ]) {
            if (!isPlain(x, y)) continue;
            expect(after.at(x, y).toARGB32(), color, reason: '$name on page $page of ${file.name}');
          }
        }
      }
    });

    test('that highlight leave the text as dark as it was', () async {
      final form = fixture('form.pdf');
      final page = await draw(form);
      final area = Rect.fromLTWH(0, 0, page.width.toDouble(), 200);
      final marked = await change(
        form,
        added: [
          PdfComment(page: 0, kind: CommentKind.highlight, rect: area, lines: [area]),
        ],
      );
      final drawing = await draw(marked);
      expect(page.ink(area), greaterThan(200));
      expect(drawing.ink(area), greaterThanOrEqualTo(page.ink(area)));
      expect(drawing.at(5, 5).toARGB32(), yellow);
    });

    test('hold their own look, for readers that do not make one', () async {
      final file = await change(fixture('beta.pdf'), added: oneOfEach(0));
      expect(count(file, '/Type/Annot'), 5);
      expect(count(file, '/AP<</N '), 5);
      expect(count(file, '/BM/Multiply'), 1);
    });

    test('leave everything else in the file as it was', () async {
      final before = await commentsById(commented);
      final file = await change(commented, added: [...oneOfEach(0), ...oneOfEach(1)]);
      final after = await commentsById(file);
      expect([for (final id in before.keys) describe(after[id]!)], before.values.map(describe));
      expect(after, hasLength(before.length + 10));
      // The square and the underline that had no look still have none.
      expect(count(file, '/AP<</N '), 4 + 10);
      expect((count(file, '/Subtype/Link'), count(file, '/Subtype/Popup')), (1, 2));
      expect((await pdfEditor.readFields(file)).single.value, 'Kept');
      expect(await titles(file), await titles(commented));
    });

    test('get the time of saving when they have none', () async {
      const note = PdfComment(page: 0, kind: CommentKind.note, rect: Rect.fromLTWH(9, 9, 20, 20));
      final file = await change(fixture('beta.pdf'), added: [note]);
      final age = DateTime.now().difference((await pdfEditor.readComments(file)).single.changedAt!);
      expect(age, lessThan(const Duration(minutes: 1)));
    });

    test('that cannot be placed are refused', () async {
      const box = Rect.fromLTWH(9, 9, 20, 20);
      for (final comment in const [
        PdfComment(page: 2, kind: CommentKind.note, rect: box),
        PdfComment(page: 0, kind: CommentKind.other, rect: box, lines: [box]),
        PdfComment(page: 0, kind: CommentKind.note, rect: Rect.zero),
        PdfComment(page: 0, kind: CommentKind.highlight, rect: box),
        PdfComment(page: 0, kind: CommentKind.underline, rect: box, lines: [box, Rect.zero]),
        PdfComment(page: 0, kind: CommentKind.drawing, rect: box),
        PdfComment(
          page: 0,
          kind: CommentKind.drawing,
          rect: box,
          strokes: [
            [Offset(double.nan, 1)],
          ],
        ),
      ]) {
        await expectLater(change(fixture('beta.pdf'), added: [comment]), refused);
      }
      const note = PdfComment(page: 0, kind: CommentKind.note, rect: box);
      await expectLater(change(fixture('engine/dynamic_form.pdf'), added: [note]), refused);
    });
  });

  group('comments that are there', () {
    test('get a new text, also where other apps keep a second one', () async {
      final before = await commentsById(commented);
      final file = await change(commented, texts: const {'0:14': 'އާ & <new>\nline', '1:2': 'Words'});
      final after = await commentsById(file);
      expect(after.keys, before.keys);
      expect((after['0:14']!.text, after['1:2']!.text), ('އާ & <new>\nline', 'Words'));
      expect(after['1:0']!.changedAt, isNull);
      expect(DateTime.now().difference(after['0:14']!.changedAt!), lessThan(const Duration(minutes: 1)));
      expect((count(commented, '<b>Plain</b>'), count(file, '<b>Plain</b>')), (1, 0));
      expect(describe(after['0:2']!), describe(before['0:2']!));
    });

    test('are removed with their answers and windows, and nothing else', () async {
      final before = await commentsById(commented);
      final file = await change(commented, removed: const {'0:2'});
      final after = await pdfEditor.readComments(file);
      expect(after.map(describe), [
        for (final comment in before.values)
          if (comment.id != '0:2' && comment.answerTo.isEmpty) describe(comment),
      ]);
      expect((count(file, '/Subtype/Link'), count(file, '/Subtype/Popup')), (1, 0));
      for (final text in ['Reader one', 'I agree', 'Hidden answer', '/StateModel']) {
        expect((count(commented, text), count(file, text)), (1, 0), reason: text);
      }
      expect((await pdfEditor.readFields(file)).single.value, 'Kept');
      expect((await draw(file)).at(145, 64).toARGB32(), white);

      final answer = await change(commented, removed: const {'0:4'});
      expect(count(answer, '/Subtype/Popup'), 1);
      expect((await commentsById(answer)).values.map((comment) => comment.text), contains('Look\nhere'));
    });

    test('take their other half along', () async {
      final file = await change(commented, removed: const {'0:9'});
      expect((count(commented, '/StrikeOut'), count(file, '/StrikeOut')), (1, 0));
    });

    test('leave no words behind, even where the file still points to them', () async {
      final file = await change(commented, removed: const {'0:9'});
      expect((count(file, '/OBJR'), count(file, '/Caret')), (1, 1));
      expect((count(commented, 'other words'), count(file, 'other words')), (1, 0));
    });

    test('can be changed, removed and added at once', () async {
      final file = await change(
        commented,
        added: oneOfEach(0),
        texts: const {'0:12': 'Tick', '0:2': 'Not kept'},
        removed: const {'0:2', '0:13', '1:0'},
      );
      expect(
        [
          for (final comment in await pdfEditor.readComments(file))
            (comment.page, comment.kind, comment.text),
        ],
        [
          (0, CommentKind.other, 'other words'),
          (0, CommentKind.other, 'Written on the page'),
          (0, CommentKind.drawing, 'Tick'),
          (0, CommentKind.note, 'Plain'),
          (0, CommentKind.note, 'Locked'),
          for (final comment in oneOfEach(0)) (0, comment.kind, comment.text),
          (1, CommentKind.underline, ''),
        ],
      );
    });

    test('are left alone when that is not possible', () async {
      for (final id in ['0:15', '0:1', '0:0', '0:99', '0:-1', '1:1', '9:0', 'nonsense', '']) {
        await expectLater(change(commented, removed: {id}), refused, reason: 'remove $id');
        await expectLater(change(commented, texts: {id: 'New'}), refused, reason: 'change $id');
      }
      await expectLater(change(commented, texts: const {'0:11': 'New'}), refused);
    });
  });

  group('protected files', () {
    test('take comments when their author allows only that, and stay protected', () async {
      final only = fixture('engine/comments_only.pdf');
      final facts = await pdfEditor.inspect(only);
      expect((facts.allowsCommenting, facts.allowsArranging, facts.allowsCopying), (true, false, false));
      expect((await pdfEditor.inspect(fixture('engine/restricted.pdf'))).allowsCommenting, isFalse);
      final file = await change(
        only,
        added: oneOfEach(0),
        texts: const {'0:14': 'ބަދަލު'},
        removed: const {'0:2'},
      );
      final found = await pdfEditor.readComments(file);
      expect(found.skip(6).take(5).map(describe), oneOfEach(0).map(describe));
      expect(found.map((comment) => comment.text), contains('ބަދަލު'));
      expect((await pdfEditor.readFields(file)).single.value, 'Kept');
      final after = await pdfEditor.inspect(file);
      expect((after.isEncrypted, after.allowsCommenting, after.allowsArranging), (true, true, false));
    });

    test('keep their password', () async {
      final file = await change(fixture('locked.pdf', password: 'secret'), added: oneOfEach(1));
      expect((await pdfEditor.readComments(file)).map(describe), oneOfEach(1).map(describe));
      await expectLater(pdfEditor.inspect(PdfFile(name: '', bytes: file.bytes)), refused);
    });
  });
}

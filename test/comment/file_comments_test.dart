import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/widgets.dart';
import 'package:pdf_app/comment/file_comments.dart';
import 'package:pdf_app/comment/page_words.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import '../engine/engine_test_tools.dart';

void main() {
  setUpAll(pdfrxInitialize);

  group('commentAt', () {
    late List<PdfComment> comments;
    setUpAll(() async => comments = await pdfEditor.readComments(fixture('engine/commented.pdf')));
    String? at(double x, double y, {int page = 0, double reach = 0}) =>
        commentAt(comments, page, Offset(x, y), reach: reach)?.id;

    test('goes by what is drawn and not by the box around it', () {
      expect(at(60, 55), '0:2');
      // Beside the shorter second line of the highlight.
      expect(at(140, 85), isNull);
      expect(at(130, 85, reach: 12), '0:2');
      // On a line of the drawing, and between its lines.
      expect(at(56, 180), '0:12');
      expect(at(70, 185), isNull);
      expect(at(60, 55, page: 1), isNull);
    });

    test('finds the comment itself and not the answers over it', () {
      expect(at(50, 55), '0:2');
      expect(answersTo(comments.first, comments).map((answer) => answer.id), ['0:4', '0:8']);
    });

    test('finds the one on top, or the nearest', () {
      PdfComment mark(String id, double top) => PdfComment(
        id: id,
        page: 0,
        kind: CommentKind.highlight,
        rect: Rect.fromLTWH(0, top, 100, 20),
        lines: [Rect.fromLTWH(0, top, 100, 20)],
      );
      final marks = [mark('below', 0), mark('above', 10), mark('far', 50)];
      expect(commentAt(marks, 0, const Offset(50, 15))?.id, 'above');
      expect(commentAt(marks, 0, const Offset(50, 44), reach: 20)?.id, 'far');
    });

    test('takes the line that is on top where several are near, unless another is clearly nearer', () {
      PdfComment line(String id, Offset from, Offset to) => PdfComment(
        id: id,
        page: 0,
        kind: CommentKind.drawing,
        rect: Rect.zero,
        strokes: [
          [from, to],
        ],
        strokeWidth: 2,
      );
      final lines = [
        line('below', const Offset(0, 50), const Offset(100, 50)),
        line('above', const Offset(50, 0), const Offset(50, 100)),
      ];
      String? at(double x, double y) => commentAt(lines, 0, Offset(x, y), reach: 3, lineReach: 24)?.id;
      expect(at(50, 50), 'above');
      // Nearer to the lower one, but a finger cannot tell.
      expect(at(56, 52), 'above');
      expect(at(70, 52), 'below');
      expect(at(120, 50), 'below');
      expect(at(130, 50), isNull);
      expect(commentAt(lines, 0, const Offset(20, 60), reach: 3), isNull);
    });
  });

  group('PageWords', () {
    Future<List<Rect>> marked(String name, int page, String from, String to) =>
        withDocument(fixture(name), (document) async {
          final words = await PageWords.load(document.pages[page]);
          final text = (await document.pages[page].loadStructuredText()).fullText;
          final lines = words.linesBetween(text.indexOf(from), text.indexOf(to) + to.length - 1);
          final marked = words.textIn(lines).replaceAll(RegExp(r'\s+'), ' ');
          expect(
            marked,
            text.substring(text.indexOf(from), text.indexOf(to) + to.length).split(RegExp(r'\s+')).join(' '),
          );
          return lines;
        });

    test('gives one box for each line', () async {
      final lines = await marked('engine/commented.pdf', 0, 'words', 'more');
      expect(lines, hasLength(2));
      expect(lines[0].overlaps(lines[1]), isFalse);
      // The letters stand at 60 and 90 points from the top.
      expect(lines[0].contains(const Offset(130, 55)), isTrue);
      expect(lines[1].contains(const Offset(60, 85)), isTrue);
    });

    test('goes by the page as it is seen when it is turned and cropped', () async {
      final [line] = await marked('engine/commented.pdf', 1, 'Marked', 'words');
      // The text stands on its side there, near the right edge.
      expect(line.height, greaterThan(line.width * 2));
      final comments = [
        PdfComment(page: 1, kind: CommentKind.highlight, rect: line, lines: [line]),
      ];
      final copy = result(await pdfEditor.changeComments(fixture('engine/commented.pdf'), added: comments));
      final found = (await pdfEditor.readComments(copy)).last;
      expect(found.lines.single.center.dx, moreOrLessEquals(line.center.dx, epsilon: 0.1));
      expect(found.lines.single.center.dy, moreOrLessEquals(line.center.dy, epsilon: 0.1));
    });

    test(
      'marks whole Dhivehi and Arabic words',
      () => withDocument(fixture('../read_aloud/languages.pdf'), (document) async {
        final words = await PageWords.load(document.pages[2]);
        final text = (await document.pages[2].loadStructuredText()).fullText;
        final start = RegExp('[\u0780-\u07bf]{4,}').firstMatch(text)!.start;
        final one = words.linesBetween(start + 1, start + 2);
        expect(one, hasLength(1));
        expect(one, words.linesBetween(start + 1, start + 2, wholeWords: true));
      }),
    );

    test(
      'finds nothing on a page without text',
      () => withDocument(fixture('../read_aloud/languages.pdf'), (document) async {
        final words = await PageWords.load(document.pages[1]);
        expect((words.isEmpty, words.letterAt(const Offset(100, 100))), (true, null));
      }),
    );
  });
}

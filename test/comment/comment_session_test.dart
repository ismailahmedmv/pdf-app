import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/comment/comment_look.dart';
import 'package:pdf_app/comment/comment_session.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import '../engine/engine_test_tools.dart';

const line = Rect.fromLTWH(30, 60, 100, 20);
const place = Rect.fromLTWH(50, 50, 24, 24);

void main() {
  setUpAll(pdfrxInitialize);
  final commented = fixture('engine/commented.pdf');

  final problems = <String>[];
  late CommentSession session;
  void use(PdfFile file) {
    problems.clear();
    session = CommentSession(file, pageCount: 2, onProblem: problems.add);
    addTearDown(session.dispose);
  }

  /// Goes on in the file with the comments that other apps have made.
  Future<void> useCommented() async {
    use(commented);
    session.addFromFile(await pdfEditor.readComments(commented));
  }

  PdfComment find(String text) => session.comments.firstWhere((comment) => comment.text == text);
  List<String> texts() => [for (final comment in session.comments) comment.text];

  setUp(() => use(fixture('beta.pdf')));

  test('keeps everything as a list until it is finished, and undoes it step by step', () async {
    expect((session.hasChanges, session.canUndo, session.canRedo), (false, false, false));
    session
      ..kind = CommentKind.highlight
      ..addMark(0, const [line])
      ..kind = CommentKind.underline
      ..addMark(0, const [line])
      ..startNote(0, place)
      ..write('  Ask at the shop ')
      ..finishWriting();
    List<CommentKind> kinds() => [for (final comment in session.comments) comment.kind];
    expect(kinds(), [CommentKind.highlight, CommentKind.underline, CommentKind.note]);

    session
      ..undo()
      ..undo();
    expect(kinds(), [CommentKind.highlight]);
    session.redo();
    expect(kinds(), [CommentKind.highlight, CommentKind.underline]);
    expect(session.canRedo, isTrue);
    session.addMark(0, const [line]);
    expect(session.canRedo, isFalse);

    final copy = (await session.finish())!;
    final found = await pdfEditor.readComments(copy);
    expect([for (final comment in found) comment.kind], kinds());
    expect([for (final comment in found) comment.color], [lightColors[0], inkColors[1], inkColors[1]]);
  });

  test('gives a comment another colour, and the next ones too while none is chosen', () {
    session
      ..kind = CommentKind.highlight
      ..color = lightColors[2]
      ..addMark(0, const [line]);
    final mark = session.comments.single;
    expect(mark.color, lightColors[2]);
    session
      ..choose(mark)
      ..color = lightColors[1];
    expect((session.chosen?.id, session.chosen?.color), (mark.id, lightColors[1]));
    session.addMark(0, const [line]);
    expect(session.comments.last.color, lightColors[2]);
  });

  group('drawings', () {
    setUp(() => session.kind = CommentKind.drawing);

    test('grow while the lines are close to each other', () {
      session
        ..addStroke(0, const [Offset(50, 50), Offset(80, 50)])
        ..addStroke(0, const [Offset(50, 70), Offset(80, 70)])
        ..addStroke(0, const [Offset(50, 300), Offset(80, 300)])
        ..color = inkColors[1]
        ..addStroke(0, const [Offset(50, 310), Offset(80, 310)])
        ..lineWidth = 6
        ..addStroke(0, const [Offset(50, 320), Offset(80, 320)]);
      expect([for (final drawing in session.comments) drawing.strokes.length], [2, 1, 1, 1]);
      expect([for (final drawing in session.comments) drawing.strokeWidth], [3, 3, 3, 6]);
      session
        ..undo()
        ..undo()
        ..undo()
        ..undo();
      expect(session.comments.single.strokes, const [
        [Offset(50, 50), Offset(80, 50)],
      ]);
    });

    test('lose the lines that are rubbed out, in one step to undo', () {
      session
        ..addStroke(0, const [Offset(50, 50), Offset(80, 50)])
        ..addStroke(0, const [Offset(50, 70), Offset(80, 70)])
        ..addStroke(0, const [Offset(50, 90), Offset(80, 90)])
        ..isRubbing = true
        ..startRubbing()
        ..rubAt(0, const Offset(65, 55), 4)
        ..rubAt(0, const Offset(65, 72), 4)
        ..rubAt(1, const Offset(65, 90), 4);
      expect(session.comments.single.strokes, const [
        [Offset(50, 90), Offset(80, 90)],
      ]);
      session.undo();
      expect(session.comments.single.strokes, hasLength(3));
      session
        ..startRubbing()
        ..rubAt(0, const Offset(65, 50), 100);
      expect(session.comments, isEmpty);
    });

    test('from the file can be rubbed out line by line', () async {
      await useCommented();
      session
        ..startRubbing()
        ..rubAt(0, const Offset(90, 162), 2);
      expect(session.removed, {'0:12'});
      final left = session.added.single;
      expect(left.strokes, const [
        [Offset(42, 198), Offset(70, 162), Offset(98, 198)],
      ]);
      expect((left.color, left.strokeWidth), (0xffff0000, 3));
    });
  });

  group('comments in the file', () {
    setUp(useCommented);

    test('get other words, and lose them again', () async {
      session
        ..startWriting(find('Plain'))
        ..write('ދިވެހި');
      expect((session.canUndo, session.hasChanges), (true, true));
      session.finishWriting();
      expect(texts(), contains('ދިވެހި'));
      final copy = (await session.finish())!;
      expect([for (final comment in await pdfEditor.readComments(copy)) comment.text], texts());
      session.undo();
      expect((texts().contains('Plain'), session.hasChanges), (true, false));
    });

    test('go together with their answers', () async {
      final mark = find('Look\nhere');
      session.delete(mark);
      expect(texts(), isNot(contains('I agree')));
      expect(texts(), isNot(contains('Answer to a tick')));
      expect(session.removed, {mark.id});
      final copy = (await session.finish())!;
      expect([for (final comment in await pdfEditor.readComments(copy)) comment.text], texts());
      session.undo();
      expect(texts(), contains('Answer to a tick'));
    });

    test('get another colour only where nothing of someone else is lost', () {
      session.choose(find('Look\nhere'));
      expect(session.canChooseColor, isFalse);
      session.choose(session.comments.firstWhere((comment) => comment.kind == CommentKind.drawing));
      expect(session.canChooseColor, isTrue);
      PdfComment? told;
      session
        ..addListener(() => told = session.chosen)
        ..color = inkColors[1];
      expect((told?.color, told?.strokes.length), (inkColors[1], 2));
    });
  });

  group('words', () {
    test('are kept whatever happens next', () {
      session
        ..startNote(0, place)
        ..write('One')
        ..kind = CommentKind.highlight
        ..startNote(0, place)
        ..write('Two')
        ..undo();
      expect(texts(), ['One']);
      session.redo();
      expect(texts(), ['One', 'Two']);
    });

    test('are gone after Cancel, and a note without any is not kept', () {
      session
        ..startNote(0, place)
        ..write('One')
        ..cancelWriting()
        ..startNote(0, place)
        ..write('  ')
        ..finishWriting();
      expect((session.comments.length, session.canUndo), (0, false));
    });
  });

  test('says so when the file cannot be changed, and keeps the comments', () async {
    use(fixture('broken.pdf'));
    session
      ..kind = CommentKind.highlight
      ..addMark(0, const [line]);
    expect(await session.finish(), isNull);
    expect(problems.single, endsWith('Your comments are still here.'));
    expect((session.comments.length, session.hasChanges), (1, true));
  });
}

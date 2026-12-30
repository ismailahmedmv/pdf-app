import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart' show TextField, SizedBox;
import 'package:pdf_app/comment/clean_pages.dart';
import 'package:pdf_app/comment/comment_look.dart';
import 'package:pdf_app/comment/comment_session.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/tool_work.dart';

import '../app_tester.dart';
import '../engine/engine_test_tools.dart';
import 'comment_tester.dart';

const _line = Rect.fromLTWH(30, 60, 100, 20);
const _place = Rect.fromLTWH(50, 50, 24, 24);

/// As it is after it was on disk.
ToolDraft _onDisk(ToolDraft draft) =>
    (content: jsonDecode(jsonEncode(draft.content)) as Map<String, Object?>, files: draft.files);

String _describe(PdfComment comment) => [
  comment.kind.name,
  comment.page,
  if (comment.kind == CommentKind.note) comment.rect,
  comment.lines,
  comment.strokes,
  comment.color,
  comment.strokeWidth,
  comment.text,
].join(' ');

/// Reads the comments only when [isReady] is done.
class _SlowReader implements PdfEditor {
  _SlowReader(this._editor);
  final PdfEditor _editor;
  final isReady = Completer<void>();

  @override
  dynamic noSuchMethod(Invocation invocation) => throw UnimplementedError('${invocation.memberName}');

  @override
  Future<PdfFacts> inspect(PdfFile file) => _editor.inspect(file);

  @override
  Future<List<PdfField>> readFields(PdfFile file) => _editor.readFields(file);

  @override
  Future<List<PdfComment>> readComments(PdfFile file) =>
      isReady.future.then((_) => _editor.readComments(file));

  @override
  Future<Uint8List> changeComments(
    PdfFile file, {
    List<PdfComment> added = const [],
    Map<String, String> texts = const {},
    Set<String> removed = const {},
  }) => _editor.changeComments(file, added: added, texts: texts, removed: removed);
}

void main() {
  setUpAll(AppTester.prepare);
  final commented = fixture('engine/commented.pdf');

  CommentSession start([PdfFile? file]) {
    final session = CommentSession(file ?? commented, pageCount: 2, onProblem: fail);
    addTearDown(session.dispose);
    return session;
  }

  Future<CommentSession> read() async => start()..addFromFile(await pdfEditor.readComments(commented));

  test('everything that is new comes back as it was, and so does what was changed and removed', () async {
    final before = await read();
    PdfComment find(String text) => before.comments.firstWhere((comment) => comment.text == text);
    before
      ..kind = CommentKind.highlight
      ..addMark(1, const [_line, Rect.fromLTRB(30, 90, 60.5, 110)])
      ..kind = CommentKind.drawing
      ..addStroke(0, const [Offset(50, 50), Offset(80.123, 50.456)])
      ..addStroke(0, const [Offset(50, 60)])
      ..kind = CommentKind.note
      ..startNote(1, _place)
      ..write('ދިވެހި\nbas')
      ..startWriting(find('Plain'))
      ..write('Words of my own')
      ..finishWriting()
      ..delete(find('Look\nhere'));
    final draft = _onDisk(before.draft!);

    // The comments in the file may be there before or after.
    final (early, late) = (await read(), start());
    await early.goOnWith(draft);
    await late.goOnWith(draft);
    late.addFromFile(await pdfEditor.readComments(commented));
    for (final after in [early, late]) {
      expect(after.added, hasLength(3));
      expect(after.comments.length, before.comments.length);
      expect(
        [for (final comment in after.comments) comment.text],
        [for (final comment in before.comments) comment.text],
      );
      expect(after.added.first.lines, before.added.first.lines);
      expect(after.added[1].strokes.first.last, const Offset(80.12, 50.46));
      expect(_describe(after.added[2]), _describe(before.added[2]));
      expect((after.hasChanges, after.canUndo, after.writing), (true, true, null));

      after.addMark(0, const [_line]);
      expect({for (final comment in after.added) comment.id}, hasLength(4));
      final copy = (await after.finish())!;
      expect(await pdfEditor.readComments(copy), hasLength(after.comments.length));
      after
        ..undo()
        ..undo();
      expect((after.hasChanges, after.canUndo), (false, false));
    }
  });

  test('a note goes on being written', () async {
    final before = start()
      ..startNote(1, _place)
      ..write('Half a thou');
    expect(before.comments, isEmpty);
    final after = start();
    await after.goOnWith(_onDisk(before.draft!));
    expect((after.writing?.page, after.writing?.rect, after.written), (1, _place, 'Half a thou'));
    after
      ..write('Half a thought')
      ..finishWriting();
    expect(after.comments.single.text, 'Half a thought');
    // Asking for a draft changes nothing.
    expect(
      (before.writing != null, before.written, before.canUndo, before.comments.length),
      (true, 'Half a thou', true, 0),
    );

    // The same for one that is in the file.
    final other = await read();
    final plain = other.comments.firstWhere((comment) => comment.text == 'Plain');
    other
      ..startWriting(plain)
      ..write('Plain and simple');
    final again = await read();
    await again.goOnWith(_onDisk(other.draft!));
    expect((again.writing?.id, again.written), (plain.id, 'Plain and simple'));
    // It has words that only the file can tell.
    final late = start();
    final goesOn = late.goOnWith(_onDisk(other.draft!));
    late.addFromFile(await pdfEditor.readComments(commented));
    await goesOn;
    expect(late.comments.map((comment) => comment.text), contains('Plain and simple'));
  });

  test('words of the file are not written down, also not with a new colour', () async {
    final session = await read();
    final plain = session.comments.firstWhere((comment) => comment.text == 'Plain');
    final other = session.comments.firstWhere((comment) => comment.text == 'Look\nhere');
    expect(session.canRedraw(plain), isTrue);
    session
      ..choose(plain)
      ..color = lightColors[1]
      ..startWriting(other)
      ..write('Look over here, my friend')
      ..finishWriting();
    final draft = _onDisk(session.draft!), text = jsonEncode(draft.content);
    for (final word in ['Plain', 'Look', 'here']) {
      expect(text, isNot(contains(word)));
    }
    expect(text, contains(', my friend'));
    final after = await read();
    await after.goOnWith(draft);
    expect(after.added.single.color, lightColors[1]);
    expect(
      [for (final comment in after.comments) comment.text],
      [for (final comment in session.comments) comment.text],
    );
    expect(after.draft!.content, draft.content);
  });

  test('without the comments of the file only its words are missing', () async {
    final session = await read();
    session
      ..startNote(1, _place)
      ..write('My own words')
      ..startWriting(session.comments.firstWhere((comment) => comment.text == 'Plain'))
      ..write('Plain and simple')
      ..finishWriting();
    final after = start(), draft = _onDisk(session.draft!);
    final goesOn = after.goOnWith(draft);
    after.endReading();
    await goesOn;
    expect((after.added.single.text, after.hasChanges), ('My own words', true));
    // The same when they are read in another way than when the draft was written.
    final changed = start()..addFromFile(await pdfEditor.readComments(commented));
    await changed.goOnWith((content: {...draft.content, 'old': 99}, files: const []));
    expect(changed.added.single.text, 'My own words');
    expect(changed.draft!.content['texts'], isEmpty);
  });

  test('work of version 0.1.0 has whole texts', () async {
    final after = await read();
    final plain = after.comments.firstWhere((comment) => comment.text == 'Plain');
    await after.goOnWith((
      content: {
        'added': [
          {
            'id': 'new 1',
            'page': 1,
            'kind': 'note',
            'rect': [50, 50, 74, 74],
            'color': 0xFFFFD400,
            'width': 2,
            'text': 'A note',
          },
        ],
        'texts': {plain.id: 'Plain and simple'},
        'removed': <String>[],
      },
      files: const [],
    ));
    expect([for (final comment in after.comments) comment.text], containsAll(['A note', 'Plain and simple']));
  });

  test('a long line is written down only once', () {
    final session = start()
      ..kind = CommentKind.drawing
      ..addStroke(0, [for (var x = 0; x < 200; x++) Offset(x * 1.0, 50)]);
    List<Object?> strokes() =>
        ((session.draft!.content['added']! as List).single as Map<String, Object?>)['strokes']! as List;
    final first = strokes().single;
    session.addStroke(0, const [Offset(50, 60), Offset(60, 60)]);
    expect(strokes(), hasLength(2));
    expect(strokes().first, same(first));
  });

  test('what is damaged does not cost the rest', () async {
    final after = await read();
    final locked = after.comments.firstWhere((comment) => !comment.canRemove);
    final good = {
      'id': 'new 1',
      'page': 1,
      'kind': 'highlight',
      'rect': [30, 60, 130, 80],
      'lines': [
        [30, 60, 130, 80],
      ],
      'color': 0xFFFFD400,
      'width': 2,
      'text': '',
    };
    await after.goOnWith(
      _onDisk((
        content: {
          'added': [
            null,
            3,
            {...good, 'page': 2},
            {...good, 'kind': 'other'},
            {...good, 'kind': 'drawing'},
            {
              ...good,
              'kind': 'drawing',
              'strokes': [<Object>[]],
            },
            {
              ...good,
              'lines': [
                [1, 2],
              ],
            },
            {...good, 'color': 'red'},
            good,
          ],
          'texts': {locked.id: 'x', '9:99': 'x', 'y': 1},
          'removed': [locked.id, '9:99', 3],
          'writing': 5,
        },
        files: const [],
      )),
    );
    expect(after.added.single.kind, CommentKind.highlight);
    expect(after.removed, isEmpty);
    expect(after.comments.where((comment) => comment.text == 'x'), isEmpty);
    expect(await after.finish(), isNotNull);
    final empty = start();
    await empty.goOnWith((content: const {}, files: const []));
    expect((empty.hasChanges, empty.canUndo, empty.draft), (false, false, null));
  });

  testWidgets('the tool shows the pages without what was removed, and goes on with the words', (
    tester,
  ) async {
    var app = await AppTester.start(tester);
    await app.open('engine/commented.pdf', tool: commentTool, start: QuickTool.draw);
    app.session
      ..color = inkColors[1]
      ..addStroke(0, const [Offset(150, 150), Offset(250, 150)])
      ..delete(app.session.comments.firstWhere((comment) => comment.text == 'Look\nhere'));
    app.session.kind = CommentKind.note;
    await app.settle();
    await app.tapPage(const Offset(100, 300));
    await tester.enterText(find.byType(TextField), 'Half a thou');
    await app.settle();
    final draft = _onDisk(app.session.draft!);
    await tester.pumpWidget(const SizedBox());

    final editor = pdfEditor;
    addTearDown(() => pdfEditor = editor);
    final slow = _SlowReader(editor);
    pdfEditor = slow;
    app = await AppTester.start(tester);
    await app.open('engine/commented.pdf', tool: commentTool);
    app.session.goOnWith(draft).ignore();
    await app.settle();
    expect(app.session.comments, hasLength(2));
    slow.isReady.complete();
    await app.settle();
    final patch = tester.widget<CleanPatch>(find.byType(CleanPatch).first);
    expect(patch.cleanPages.document, isNotNull);
    expect(patch.cleanPages.areas[0], isNotNull);
    expect(tester.widget<TextField>(find.byType(TextField)).controller!.text, 'Half a thou');
    await app.picture('comment_draft');
    await app.tapText('Done');
    final found = await app.comments();
    expect(found.where((comment) => comment.text == 'Half a thou'), hasLength(1));
    expect(found.where((comment) => comment.text == 'Look\nhere'), isEmpty);
  });
}

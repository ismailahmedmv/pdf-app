import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/comment/comment_look.dart';
import 'package:pdf_app/comment/file_comments.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';
import 'comment_tester.dart';

/// Two pages with comments from other apps. The second one is turned and cropped.
const commented = 'engine/commented.pdf';

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(
    WidgetTester tester, {
    String file = languages,
    QuickTool? tool = QuickTool.highlight,
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    await app.open(file, tool: commentTool, start: tool);
    return app;
  }

  group('marks', () {
    testWidgets('are made with a finger that rests on a word, and are in the copy', (tester) async {
      final app = await start(tester);
      expect(find.text('Hold your finger on a word, then drag over the text.'), findsOneWidget);
      await app.mark('Clean', 'once');
      expect(find.text('Hold your finger on a word, then drag over the text.'), findsNothing);
      await app.tapText('Underline');
      await app.mark('extraordinary', 'dust');
      await app.tapText('Strike out');
      await app.tapButton('Black');
      await app.mark('thumb', 'Press');
      expect(app.kinds, [CommentKind.highlight, CommentKind.underline, CommentKind.strikeThrough]);
      await app.picture('comment_phone_marks');

      await app.tapText('Done');
      expect(app.controller.tool, isNull);
      final found = await app.comments();
      expect(
        [for (final comment in found) (comment.kind, comment.lines.length, comment.color)],
        [
          (CommentKind.highlight, 2, lightColors[0]),
          (CommentKind.underline, 2, inkColors[1]),
          (CommentKind.strikeThrough, 1, inkColors[2]),
        ],
      );
      // From the first letter of the word under the finger to the last one.
      final (first, last) = (await app.boxOf('Clean'), await app.boxOf('once'));
      expect(found.first.lines.first.left, moreOrLessEquals(first.left, epsilon: 1));
      expect(found.first.lines.last.right, moreOrLessEquals(last.right, epsilon: 1));
      expect(app.controller.file.copy.name, 'languages commented.pdf');
    });

    testWidgets('leave scrolling and pinching to the pages', (tester) async {
      final app = await start(tester);
      final before = app.viewer.visibleRect.top;
      final word = app.onScreen(0, (await app.boxOf('Clean')).center);
      await tester.dragFrom(word + const Offset(0, 200), const Offset(0, -150));
      await app.settle();
      expect(app.viewer.visibleRect.top, greaterThan(before + 50));
      final zoom = app.viewer.currentZoom;
      await app.pinch(
        (const Offset(170, 400), const Offset(220, 400)),
        (const Offset(90, 400), const Offset(300, 400)),
      );
      expect(app.viewer.currentZoom, greaterThan(zoom * 1.5));
      await tester.fling(find.byType(CustomPaint).first, const Offset(0, 100), 1000, warnIfMissed: false);
      await app.settle();
      expect(app.session.hasChanges, isFalse);
    });

    testWidgets('are undone and made again', (tester) async {
      final app = await start(tester);
      await app.mark('Clean', 'once');
      await app.mark('Press', 'thumb');
      await app.tapButton('Undo');
      expect(app.kinds, hasLength(1));
      await app.tapButton('Undo');
      expect(app.kinds, isEmpty);
      await app.tapButton('Redo');
      expect(app.kinds, hasLength(1));
    });

    testWidgets('get another colour or a note, or go away, once they are tapped', (tester) async {
      final app = await start(tester);
      await app.mark('Clean', 'once');
      final word = (await app.boxOf('Clean')).center;
      await app.tapPage(word);
      await app.picture('comment_phone_chosen');
      await app.tapButton('Green');
      expect(app.session.comments.single.color, lightColors[1]);
      await app.tapButton('Add a note');
      await tester.enterText(find.byType(TextField), 'How often?');
      await tester.pump();
      await app.tapText('Change note');
      expect(app.session.comments.single.text, 'How often?');
      await app.tapPage(word);
      expect(find.text('How often?'), findsOneWidget);
      await app.tapText('Delete');
      expect(app.session.comments, isEmpty);
    });

    testWidgets('take whole words in Dhivehi and Arabic', (tester) async {
      final app = await start(tester);
      app.viewer.goToPage(pageNumber: 3).ignore();
      await app.settle();
      final page = app.viewer.document.pages[2];
      final text = (await tester.runAsync(page.loadStructuredText))!.fullText;
      final words = RegExp('[\u0780-\u07bf]{3,}').allMatches(text).take(3).map((word) => word[0]!).toList();
      await app.mark(words.first, words.last, page: 2);
      await app.picture('comment_phone_dhivehi');
      final mark = app.session.comments.single;
      for (final word in words) {
        final box = await app.boxOf(word, page: 2);
        expect(mark.lines.any((line) => line.inflate(1).contains(box.centerLeft)), isTrue, reason: word);
        expect(mark.lines.any((line) => line.inflate(1).contains(box.centerRight)), isTrue, reason: word);
      }
    });

    testWidgets('are not possible on a page without text, which the app says', (tester) async {
      final app = await start(tester);
      app.viewer.goToPage(pageNumber: 2).ignore();
      await app.settle();
      await tester.longPressAt(app.onScreen(1, const Offset(200, 200)));
      await app.settle();
      expect(find.textContaining('There is no text on this page'), findsOneWidget);
      expect(app.session.hasChanges, isFalse);
    });
  });

  group('drawings', () {
    final line = [for (var x = 80.0; x <= 280; x += 10) Offset(x, 320)];

    testWidgets('follow one finger, and are in the copy', (tester) async {
      final app = await start(tester, tool: QuickTool.draw);
      expect(find.text('Draw with one finger. Move the page with two.'), findsOneWidget);
      final place = app.viewer.visibleRect;
      await app.draw(line);
      await app.tapButton('Blue');
      await app.tapButton('Thick line');
      await app.draw([for (final point in line) point + const Offset(0, 40)]);
      // A dot.
      await app.draw([const Offset(300, 400)]);
      expect(app.viewer.visibleRect, place);
      await app.picture('comment_phone_draw');
      await app.tapText('Done');
      final found = await app.comments();
      expect(
        [
          for (final drawing in found)
            (drawing.kind, drawing.color, drawing.strokeWidth, drawing.strokes.length),
        ],
        [(CommentKind.drawing, inkColors[0], 3, 1), (CommentKind.drawing, inkColors[1], 6, 2)],
      );
      expect(found.first.bounds.left, moreOrLessEquals(80 - 1.5, epsilon: 1));
      expect(found.first.bounds.right, moreOrLessEquals(280 + 1.5, epsilon: 1));
    });

    testWidgets('leave two fingers to the pages', (tester) async {
      final app = await start(tester, tool: QuickTool.draw);
      final (zoom, top) = (app.viewer.currentZoom, app.viewer.visibleRect.top);
      await app.pinch(
        (const Offset(170, 400), const Offset(220, 400)),
        (const Offset(90, 400), const Offset(300, 400)),
      );
      expect(app.viewer.currentZoom, greaterThan(zoom * 1.5));
      await app.pinch(
        (const Offset(170, 500), const Offset(220, 500)),
        (const Offset(170, 300), const Offset(220, 300)),
      );
      expect(app.viewer.visibleRect.top, greaterThan(top + 20));
      expect(app.session.hasChanges, isFalse);
      // One finger still draws, at the right place on the page.
      final view = app.viewer.visibleRect;
      final place = app.viewer.layout.pageLayouts.first;
      final point = (view.center - place.topLeft) * app.viewer.document.pages.first.width / place.width;
      await app.draw([point, point + const Offset(20, 0), point + const Offset(40, 0)]);
      final stroke = app.session.comments.single.strokes.single;
      expect((stroke.first - point).distance, lessThan(0.5));
      expect((stroke.last - point - const Offset(40, 0)).distance, lessThan(0.5));
      expect(app.viewer.visibleRect, view);
      await app.picture('comment_phone_zoomed');
    });

    testWidgets('are rubbed out line by line', (tester) async {
      final app = await start(tester, tool: QuickTool.draw);
      await app.draw(line);
      await app.draw([for (final point in line) point + const Offset(0, 40)]);
      await app.tapText('Rub out');
      await app.picture('comment_phone_rub');
      await app.draw(const [Offset(150, 300), Offset(150, 315), Offset(150, 330)]);
      expect(app.session.comments.single.strokes, hasLength(1));
      await app.tapButton('Undo');
      expect(app.session.comments.single.strokes, hasLength(2));
      await app.tapButton('Undo');
      expect(app.session.comments.single.strokes, hasLength(1));
    });
  });

  group('notes', () {
    testWidgets('are placed with a tap, written, changed and deleted', (tester) async {
      final app = await start(tester, tool: null);
      expect(find.text('Tap the page where your note should go.'), findsOneWidget);
      await app.picture('comment_phone_place');
      await app.tapPage(const Offset(300, 400));
      expect(find.text('New note on page 1'), findsOneWidget);
      expect(tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Add note')).onPressed, isNull);
      await tester.enterText(find.byType(TextField), 'Ask at the shop');
      await tester.pump();
      await app.picture('comment_phone_write');
      await app.tapText('Add note');
      expect(find.text('Tap the page to add another, or a note to change it.'), findsOneWidget);
      await app.picture('comment_phone_placed');

      await app.tapPage(const Offset(300, 400));
      expect(find.text('Note, page 1'), findsOneWidget);
      await app.picture('comment_phone_open');
      await app.tapText('Edit');
      await tester.enterText(find.byType(TextField), 'Ask in January');
      await tester.pump();
      await app.tapText('Change note');
      expect(app.session.comments.single.text, 'Ask in January');

      await app.tapPage(const Offset(300, 400));
      await app.tapText('Delete');
      expect(app.session.comments, isEmpty);
      await app.tapButton('Undo');
      await app.tapText('Done');
      expect((await app.comments()).single.text, 'Ask in January');
    });

    testWidgets('can be Dhivehi, and are kept by Done while they are written', (tester) async {
      final app = await start(tester, tool: null);
      await app.tapPage(const Offset(300, 300));
      await tester.enterText(find.byType(TextField), 'ޖެނުއަރީގައި އަހާނީ');
      await tester.pump();
      expect(tester.widget<TextField>(find.byType(TextField)).textDirection, TextDirection.rtl);
      await app.picture('comment_phone_write_dhivehi');
      await app.tapText('Done');
      expect((await app.comments()).single.text, 'ޖެނުއަރީގައި އަހާނީ');
    });

    testWidgets('are left with the way back of the system', (tester) async {
      final app = await start(tester, tool: null);
      await app.tapPage(const Offset(300, 300));
      expect(find.byType(TextField), findsOneWidget);
      await tester.binding.handlePopRoute();
      await app.settle();
      expect((find.byType(TextField).evaluate().length, app.controller.tool), (0, commentTool));
      await tester.binding.handlePopRoute();
      await app.settle();
      expect(app.controller.tool, isNull);
    });
  });

  group('a drawing', () {
    final line = [for (var x = 80.0; x <= 280; x += 10) Offset(x, 200)];
    final lower = [for (final point in line) point + const Offset(0, 100)];

    testWidgets('is chosen with a tap near its line, gets another colour, and goes away alone', (
      tester,
    ) async {
      final app = await start(tester, tool: QuickTool.draw);
      final pixel = 1 / app.scale;
      await app.draw(line);
      await app.draw(lower);
      expect(app.kinds, [CommentKind.drawing, CommentKind.drawing]);
      expect(app.session.chosen, isNull);

      await app.tapPage(Offset(180, 200 - 20 * pixel));
      final first = app.session.comments.first;
      expect(app.session.chosen, first);
      expect([for (final drawing in app.session.comments) drawing.strokes.length], [1, 1]);
      await app.picture('comment_phone_drawing_chosen');
      await app.tapButton('Blue');
      expect([for (final drawing in app.session.comments) drawing.color], [inkColors[1], inkColors[0]]);
      // The next one keeps its own colour.
      await app.tapPage(const Offset(180, 500));
      expect(app.session.chosen, isNull);
      expect(app.session.color, inkColors[0]);
      expect(app.kinds, hasLength(2), reason: 'letting go of a drawing makes no dot');

      await app.tapPage(const Offset(180, 200));
      await app.tapButton('Delete drawing');
      expect(app.session.comments.single.strokes.single.first.dy, moreOrLessEquals(300, epsilon: 1));
      await app.tapButton('Undo');
      await app.tapButton('Undo');
      expect([for (final drawing in app.session.comments) drawing.color], [inkColors[0], inkColors[0]]);
    });

    testWidgets('grows by a dot on an i, and a drag still draws from the line itself', (tester) async {
      final app = await start(tester, tool: QuickTool.draw);
      final pixel = 1 / app.scale;
      await app.draw([for (var y = 200.0; y <= 260; y += 10) Offset(200, y)]);
      await app.tapPage(Offset(200, 200 - 16 * pixel));
      expect(app.session.chosen, isNull);
      expect([for (final stroke in app.session.comments.single.strokes) stroke.length], [7, 1]);
      await app.draw([for (var x = 200.0; x <= 260; x += 10) Offset(x, 230)]);
      expect(app.session.comments.single.strokes, hasLength(3));
      // Right on the line there is no place for a dot.
      await app.tapPage(const Offset(202, 250));
      expect(app.session.chosen?.strokes, hasLength(3));
      // Drawing on lets go of it.
      await app.draw([for (var y = 200.0; y <= 260; y += 10) Offset(220, y)]);
      expect(app.session.chosen, isNull);
      expect(app.session.comments.single.strokes, hasLength(4));
      // On empty paper a tap is a dot.
      await app.tapPage(const Offset(400, 500));
      expect(app.session.comments.last.strokes.single, hasLength(1));
    });

    testWidgets('is let go when the next line gets another width, and is not chosen by the rubber', (
      tester,
    ) async {
      final app = await start(tester, tool: QuickTool.draw);
      await app.draw(line);
      await app.tapPage(const Offset(180, 200));
      expect(app.session.chosen, isNotNull);
      await app.tapButton('Thick line');
      expect(app.session.chosen, isNull);
      expect(app.session.comments.single.strokeWidth, 3);
      await app.tapPage(const Offset(180, 200));
      await app.tapText('Rub out');
      expect(app.session.chosen, isNull);
      await app.tapPage(const Offset(180, 200));
      expect(app.session.comments, isEmpty);
    });

    testWidgets('is chosen in the other ways of working too', (tester) async {
      final app = await start(tester, tool: null);
      final pixel = 1 / app.scale;
      app.session
        ..kind = CommentKind.drawing
        ..addStroke(0, line)
        ..kind = CommentKind.highlight;
      await app.settle(2);
      await app.tapPage(Offset(180, 200 + 20 * pixel));
      expect(app.session.chosen?.kind, CommentKind.drawing);
      app.session.kind = CommentKind.note;
      await app.settle(2);
      await app.tapPage(const Offset(180, 202));
      expect(app.session.chosen?.kind, CommentKind.drawing);
      expect(app.session.writing, isNull);
      await app.tapPage(const Offset(400, 500));
      expect((app.session.chosen, app.session.writing), (null, null));
      // A note can go close to a drawing.
      await app.tapPage(Offset(180, 200 + 20 * pixel));
      expect(app.session.writing?.kind, CommentKind.note);
    });

    testWidgets('of someone else is read but not changed', (tester) async {
      final app = await AppTester.start(tester);
      String ink(int y, String more) =>
          '<</Type/Annot/Subtype/Ink/Rect[20 ${y - 5} 180 ${y + 5}]/C[1 0 0]/BS<</W 3>>/T(Reader one)'
          '/InkList[[20 $y 100 $y 180 $y]]$more>>';
      await app.openFile(
        pdfWithPages('notes.pdf', [
          '/MediaBox[0 0 200 300]/Annots[${ink(200, '/F 4/Contents(See here)')}${ink(100, '/F 132/Contents(Stays)')}]',
        ]),
      );
      app.controller.open(commentTool, start: QuickTool.draw).ignore();
      await app.settle();
      expect(app.kinds, [CommentKind.drawing, CommentKind.drawing]);
      await app.tapPage(const Offset(60, 104));
      expect(find.text('See here'), findsOneWidget);
      expect(find.textContaining('Reader one'), findsOneWidget);
      expect(app.session.canChooseColor, isFalse);
      await app.tapButton('Close');
      expect(app.session.chosen, isNotNull);
      expect(find.byTooltip('Blue'), findsNothing);
      await app.tapPage(const Offset(60, 204));
      expect(find.text('Stays'), findsOneWidget);
      expect(app.session.chosen?.canRemove, isFalse);
      expect(find.byTooltip('Blue'), findsNothing);
      await tester.sendKeyEvent(LogicalKeyboardKey.delete);
      await app.settle(2);
      expect(app.session.hasChanges, isFalse);
    });

    testWidgets('is chosen on a tablet', (tester) async {
      final app = await start(tester, tool: QuickTool.draw, size: tablet, isDark: true);
      await app.draw(line);
      await app.tapPage(const Offset(180, 202));
      expect(app.session.chosen, isNotNull);
      await app.picture('comment_tablet_drawing_chosen');
      await app.tapButton('Delete drawing');
      expect(app.session.comments, isEmpty);
    });

    testWidgets('is chosen with the mouse, which can put a dot closer to it', variant: onComputer, (
      tester,
    ) async {
      final app = await start(tester, tool: QuickTool.draw, size: computer);
      final pixel = 1 / app.scale;
      Future<void> click(Offset point) async {
        await tester.tapAt(app.onScreen(0, point), kind: PointerDeviceKind.mouse);
        await app.settle(3);
      }

      await app.draw(line);
      app.session.kind = CommentKind.drawing;
      await click(Offset(180, 200 - 14 * pixel));
      expect((app.session.chosen, app.kinds.length), (null, 2));
      await click(Offset(120, 200 - 5 * pixel));
      expect(app.session.chosen, app.session.comments.first);
      await app.picture('comment_computer_drawing_chosen');
      await tester.sendKeyEvent(LogicalKeyboardKey.delete);
      await app.settle(2);
      expect(app.session.comments.single.strokes.single, hasLength(1));
      await click(Offset(180, 200 - 14 * pixel));
      expect(app.session.chosen, isNotNull);
      await tester.sendKeyEvent(LogicalKeyboardKey.escape);
      await app.settle(2);
      expect(app.session.chosen, isNull);
    });
  });

  group('comments that are in the file already', () {
    testWidgets('are read with their answers, and go away with them', (tester) async {
      final app = await start(tester, file: commented, tool: null);
      final before = (await app.comments()).length;
      app.session.kind = CommentKind.highlight;
      await app.settle(2);
      await app.tapPage(const Offset(60, 55));
      expect(find.text('Look\nhere'), findsOneWidget);
      expect(find.text('I agree'), findsOneWidget);
      expect(find.textContaining('Reader one'), findsOneWidget);
      await app.picture('comment_phone_answers');
      await app.tapText('Delete');
      expect(app.session.comments, hasLength(before - 3));
      // The page is shown without it right away.
      expect(find.byType(RawImage), findsWidgets);
      await app.picture('comment_phone_without');
      await app.tapText('Done');
      expect(await app.comments(), hasLength(before - 3));
    });

    testWidgets('stay as they are when they are locked', (tester) async {
      final app = await start(tester, file: commented, tool: null);
      await app.tapPage(const Offset(210, 220));
      expect(find.text('Locked'), findsOneWidget);
      expect(find.text('This comment is locked.'), findsOneWidget);
      expect(find.text('Delete'), findsNothing);
      expect(find.text('Edit'), findsNothing);
    });
  });

  testWidgets('a screen reader hears each comment, and can place a note', (tester) async {
    final semantics = tester.ensureSemantics();
    final app = await start(tester, file: commented, tool: null);
    expect(find.semantics.byLabel('Highlight: Look\nhere'), findsOne);
    expect(find.semantics.byLabel('Note: I agree'), findsNothing);
    tester.semantics.tap(find.semantics.byLabel('Page 1').first);
    await app.settle(3);
    expect(find.text('New note on page 1'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('the quick bar switches the way of working, again and again', (tester) async {
    final app = await start(tester, size: tablet);
    expect(app.session.kind, CommentKind.highlight);
    await app.mark('Clean', 'once');
    final session = app.session;
    app.controller.open(commentTool, start: QuickTool.draw).ignore();
    await app.settle();
    expect((app.session.kind, app.controller.quickTool), (CommentKind.drawing, QuickTool.draw));
    await app.tapText('Underline');
    expect(app.controller.quickTool, QuickTool.highlight);
    app.controller.open(commentTool, start: QuickTool.draw).ignore();
    await app.settle();
    expect(app.session.kind, CommentKind.drawing);
    expect((app.session, app.kinds.length), (session, 1));
  });

  testWidgets('a tablet writes and reads at the right, with the note in sight', (tester) async {
    final app = await start(tester, size: tablet, tool: null);
    await app.picture('comment_tablet_place');
    await app.tapPage(const Offset(390, 200));
    final field = tester.getRect(find.byType(TextField));
    expect(field.left, greaterThan(tablet.width / 2));
    expect(app.onScreen(0, const Offset(402, 200)).dx, lessThan(field.left));
    await tester.enterText(find.byType(TextField), 'Ask at the shop');
    await tester.pump();
    await app.picture('comment_tablet_write');
    await app.tapText('Add note');
    await app.tapPage(const Offset(390, 200));
    await app.picture('comment_tablet_open');
    await app.tapButton('Close Note, page 1');
    app.controller.showSideList(SideList.comments);
    await app.settle(3);
    expect(find.text('1 comment'), findsOneWidget);
    await app.picture('comment_tablet_list');
    await app.tapText('Note, page 1');
    expect(app.session.open?.text, 'Ask at the shop');
  });

  group('on a computer', () {
    testWidgets('the mouse marks letters, and the keys undo, delete and leave', variant: onComputer, (
      tester,
    ) async {
      final app = await start(tester, size: computer);
      await app.mark('Clean', 'once', withMouse: true);
      await app.tapText('Underline');
      await app.mark('extraordinary', 'dust', withMouse: true);
      await app.picture('comment_computer_marks');
      expect(app.kinds, [CommentKind.highlight, CommentKind.underline]);
      await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
      await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
      await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
      await app.settle(2);
      expect(app.kinds, [CommentKind.highlight]);
      await app.tapPage((await app.boxOf('Clean')).center);
      await app.picture('comment_computer_chosen');
      await tester.sendKeyEvent(LogicalKeyboardKey.escape);
      await tester.pump();
      expect(app.session.chosen, isNull);
      await app.tapPage((await app.boxOf('Clean')).center);
      await tester.sendKeyEvent(LogicalKeyboardKey.delete);
      await app.settle(2);
      expect(app.kinds, isEmpty);
    });

    testWidgets('a note is written in the panel, where undo is about the words', variant: onComputer, (
      tester,
    ) async {
      final app = await start(tester, size: computer);
      await app.mark('Clean', 'once', withMouse: true);
      await app.tap(find.widgetWithText(ListTile, 'Note'));
      await app.tapPage(const Offset(400, 200));
      await tester.enterText(find.byType(TextField), 'Ask at the shop');
      await tester.pump(const Duration(seconds: 1));
      await app.picture('comment_computer_write');
      await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
      await tester.sendKeyEvent(LogicalKeyboardKey.keyZ);
      await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
      await app.settle(2);
      expect(app.kinds, [CommentKind.highlight]);
      expect(find.byType(TextField), findsOneWidget);
      await tester.enterText(find.byType(TextField), 'Ask in January');
      await tester.pump();
      app.controller.showSideList(SideList.comments);
      await app.settle(2);
      await app.tapText('Add note');
      expect(find.text('2 comments'), findsOneWidget);
      await app.tap(find.widgetWithText(ListTile, 'Draw'));
      await app.draw([for (var x = 220.0; x <= 380; x += 10) Offset(x, 300)]);
      expect(find.text('Red line'), findsOneWidget);
      await app.picture('comment_computer_list');
      await app.finish();
      expect(await app.comments(), hasLength(3));
    });
  });

  group('fits', () {
    for (final (name, size, text, isDark, inDhivehi, variant) in [
      ('small', smallPhone, 2.0, false, false, onAndroid),
      ('dark', phone, 1.0, true, false, onAndroid),
      ('dark_tablet', tablet, 1.5, true, false, onAndroid),
      for (final (name, size, text, variant) in dhivehiScreens)
        ('Dhivehi $name', size, text, false, true, variant),
    ]) {
      testWidgets(name, variant: variant, (tester) async {
        final app = await start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
        Future<void> picture(String part) async {
          await app.picture('comment_${name}_$part');
          expect(app.cutOff, isEmpty, reason: part);
        }

        await picture('marks');
        app.session.addMark(0, [await app.boxOf('Clean'), await app.boxOf('Tyres')]);
        app.session.choose(app.session.comments.first);
        await app.settle(2);
        await picture('chosen');
        app.session.startWriting(app.session.comments.first);
        await app.settle(2);
        await tester.enterText(
          find.byType(TextField),
          'Ask at the shop whether they have oil in January.\n' * 4,
        );
        await picture('write');
        app.session.finishWriting();
        app.session.choose(app.session.comments.first, opens: true);
        await app.settle(2);
        await picture('open');
        app.session.kind = CommentKind.drawing;
        await app.settle(2);
        await picture('draw');
        app.session.addStroke(0, const [Offset(80, 400), Offset(280, 400)]);
        app.session.choose(app.session.comments.last);
        await app.settle(2);
        await picture('drawing_chosen');
        app.session.isRubbing = true;
        await app.settle(2);
        await picture('rub');
        app.session.kind = CommentKind.note;
        await app.settle(2);
        await picture('note');
        expect(tester.takeException(), isNull);
      });
    }
  });
}

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/comment/open_comment.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/reader/find_place.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import 'comment_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(
    WidgetTester tester, {
    String file = 'engine/commented.pdf',
    Size size = phone,
    double text = 1,
    bool isDark = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark);
    await app.open(file);
    return app;
  }

  /// Hands a tap on a page to [CommentTaps], as the reader does. Returns whether there was a comment.
  Future<bool> tapComment(AppTester app, Offset point, {int page = 0, double scale = 1}) async {
    late bool Function(int page, Offset point, double scale) onTapPage;
    final controller = app.controller;
    final entry = OverlayEntry(
      builder: (_) => FileScope(
        controller: controller,
        state: controller.file,
        child: CommentTaps(
          file: controller.file,
          builder: (onTap) {
            onTapPage = onTap;
            return const SizedBox.shrink();
          },
        ),
      ),
    );
    Overlay.of(app.tester.element(find.byType(PdfViewer).last)).insert(entry);
    await app.settle(3);
    final wasThere = onTapPage(page, point, scale);
    await app.settle();
    // The comment itself stays open.
    entry.remove();
    await app.settle(1);
    return wasThere;
  }

  testWidgets('a tap finds the comment on its page', (tester) async {
    final app = await start(tester);
    expect(await tapComment(app, const Offset(60, 55)), isTrue);
    expect(find.text('Highlight, page 1'), findsOneWidget);
    await app.picture('open_comment_phone');
    await app.tapButton('Close');
    expect(await tapComment(app, const Offset(250, 380)), isFalse);
    expect(await tapComment(app, const Offset(160, 60), page: 1), isTrue);
    expect(find.text('ދިވެހި'), findsOneWidget);
    expect(tester.widget<SelectableText>(find.byType(SelectableText)).textDirection, TextDirection.rtl);
  });

  testWidgets('a tap finds a thin line as well on a small page as on a large one', (tester) async {
    final app = await start(tester);
    // The line at the top of the drawing goes from 42 to 98.
    expect(await tapComment(app, const Offset(108, 162), scale: 2), isFalse);
    expect(await tapComment(app, const Offset(108, 162), scale: 0.5), isTrue);
    expect(find.text('Drawing, page 1'), findsOneWidget);
  });

  testWidgets('a comment is read, changed and deleted, and the file can be undone', (tester) async {
    final app = await start(tester);
    await tapComment(app, const Offset(210, 190));
    expect(find.text('Plain'), findsOneWidget);
    await app.tap(find.text('Edit').last);
    await tester.enterText(find.byType(TextField), 'Words of my own');
    await tester.pump();
    await app.picture('open_comment_phone_edit');
    await app.tapText('Change note');
    expect(find.byType(TextField), findsNothing);
    expect(app.controller.file.copy.name, 'commented commented.pdf');
    expect([for (final comment in await app.comments()) comment.text], contains('Words of my own'));

    await tapComment(app, const Offset(210, 190));
    expect(find.text('Words of my own'), findsOneWidget);
    await app.tapText('Delete');
    expect([for (final comment in await app.comments()) comment.text], isNot(contains('Words of my own')));
    app.controller.undo();
    await app.settle();
    expect([for (final comment in await app.comments()) comment.text], contains('Words of my own'));
  });

  testWidgets('nothing is changed by looking, by Cancel or by the same words', (tester) async {
    final app = await start(tester);
    await tapComment(app, const Offset(210, 190));
    await app.tap(find.text('Edit').last);
    await tester.enterText(find.byType(TextField), 'Not this');
    await app.tapText('Cancel');
    expect(find.text('Plain'), findsOneWidget);
    await app.tap(find.text('Edit').last);
    await app.tapText('Change note');
    expect((find.text('Plain').evaluate().length, app.controller.file.isChanged), (0, false));
  });

  testWidgets('a touch beside the sheet keeps the words', (tester) async {
    final app = await start(tester);
    await tapComment(app, const Offset(210, 190));
    await app.tap(find.text('Edit').last);
    await tester.enterText(find.byType(TextField), 'Half a thought');
    await tester.pump();
    await tester.tapAt(const Offset(200, 60));
    await app.settle();
    expect(find.byType(TextField), findsNothing);
    expect([for (final comment in await app.comments()) comment.text], contains('Half a thought'));
  });

  testWidgets('a locked comment can only be read', (tester) async {
    final app = await start(tester);
    await tapComment(app, const Offset(210, 220));
    expect(find.text('This comment is locked.'), findsOneWidget);
    expect(find.byType(FilledButton), findsNothing);
  });

  testWidgets('the app asks before the first change to a file with a certificate', (tester) async {
    final app = await AppTester.start(tester);
    final signed = AppTester.read('test/fixtures/engine/signed.pdf');
    const note = PdfComment(
      page: 0,
      kind: CommentKind.note,
      rect: Rect.fromLTWH(100, 100, 24, 24),
      text: 'Is this the last one?',
    );
    final bytes = (await tester.runAsync(() => pdfEditor.changeComments(signed, added: [note])))!;
    await app.openFile(signed.copyWith(bytes: bytes));
    await tapComment(app, const Offset(112, 112));
    await app.tapText('Delete');
    expect(find.text('This file is already signed'), findsOneWidget);
    await app.tapText('Go back');
    expect(app.controller.file.isChanged, isFalse);
    await app.tapText('Delete');
    await app.tapText('Continue');
    expect(await app.comments(), isEmpty);
  });

  for (final (name, size, text, isDark, variant) in [
    ('small', smallPhone, 2.0, false, null),
    ('dark', phone, 1.0, true, null),
    ('tablet', tablet, 1.0, false, null),
    ('computer', computer, 1.0, false, onComputer),
  ]) {
    testWidgets('fits $name', variant: variant ?? const DefaultTestVariant(), (tester) async {
      final app = await start(tester, size: size, text: text, isDark: isDark);
      await tapComment(app, const Offset(60, 55));
      expect(find.text('I agree'), findsOneWidget);
      await app.picture('open_comment_$name');
      await app.tap(find.text('Edit').last);
      await app.picture('open_comment_${name}_edit');
      await app.tapText('Cancel');
      await app.tapButton('Close');
      if (size.width < 600) {
        showComments(tester.element(find.byType(PdfViewer).last), app.controller.reader!).ignore();
      } else {
        app.controller.showSideList(SideList.comments);
      }
      await app.settle();
      // Answers are not counted.
      expect(find.textContaining('9 comments'), findsOneWidget);
      await app.picture('comment_list_$name');
      for (final text in ['Highlight, page 1', '2 answers', 'Underline, page 2']) {
        await tester.scrollUntilVisible(
          find.text(text),
          100,
          scrollable: find.descendant(of: find.byType(ListView), matching: find.byType(Scrollable)).last,
        );
      }
      await app.settle(2);
      await app.tapText('Underline, page 2');
      // It opens too, with its name once more.
      expect(find.text('Underline, page 2'), size.width < 600 ? findsOneWidget : findsNWidgets(2));
      expect(
        app.controller.reader!.pages.viewer.visibleRect.bottom,
        greaterThan(app.controller.reader!.pages.viewer.layout.pageLayouts[1].top),
      );
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('the list says when there is nothing in it, and follows the file', (tester) async {
    final app = await start(tester, file: languages, size: tablet);
    app.controller.showSideList(SideList.comments);
    await app.settle();
    expect(find.textContaining('There are no comments in this file.'), findsOneWidget);
    await app.picture('comment_list_empty');
  });
}

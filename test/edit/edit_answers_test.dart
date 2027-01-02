import 'dart:ui' as ui;

import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/edit/edit_layer.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../engine/engine_test_tools.dart';
import 'edit_tester.dart';
import 'frames.dart';

const _picture =
    '<< /Type /XObject /Subtype /Image /Width 2 /Height 1 /BitsPerComponent 8 /ColorSpace /DeviceGray '
    '/Length 2 >>\nstream\n\xdd\xee\nendstream';

/// What the Edit tool says to the person, and where it lets a line end.
void main() {
  setUpAll(AppTester.prepare);

  Future<void> openPage(
    WidgetTester tester,
    PdfFile file, {
    Size size = phone,
    double text = 1,
    bool inDhivehi = false,
  }) async {
    await AppTester.loadFonts(tester);
    app = await AppTester.start(tester, size: size, text: text, inDhivehi: inDhivehi);
    await app.openFile(file);
    app.controller.open(editTool).ignore();
    await app.until(() => find.byType(EditLayer).evaluate().isNotEmpty && session().itemsOn(0) != null);
  }

  /// Two columns, a row of a table, and a line with nothing beside it.
  PdfFile columns() => page(
    'q 40 0 0 20 200 100 cm /Dot Do Q '
    'BT /F1 10 Tf 30 300 Td (The first column) Tj 0 -14 Td (goes on here) Tj '
    '120 14 Td (The second column) Tj 0 -14 Td (and its end) Tj -120 -66 Td (Alone) Tj '
    '0 -20 Td (Rent) Tj 60 0 Td (300) Tj 60 0 Td (monthly) Tj 0 -90 Td (Beside a picture) Tj '
    '-120 0 Td (Left) Tj ET',
    lists: '/XObject << /Dot 5 0 R >>',
    more: [_picture],
  );

  group('a line ends where the next words begin', () {
    testWidgets('in a column and in a table', (tester) async {
      await openPage(tester, columns());
      for (final (text, more, beside) in [
        ('The first column', 'and more words', 'The second column'),
        ('goes on here', 'and even more words', 'and its end'),
        ('Rent', 'for August', '300'),
        ('300', 'dollars net', 'monthly'),
      ]) {
        await tapPage(line(text).box.center);
        final news = find.textContaining('The line has reached the next column');
        expect(news, findsNothing, reason: 'nothing is typed yet');
        await tester.enterText(find.byType(TextField), '$text $more');
        await app.settle();
        final editing = session().editing!;
        expect(editing.isFull, isTrue, reason: text);
        expect(editing.textBox.right, lessThan(line(beside).box.left - 7), reason: text);
        // It uses the room that there is.
        expect(editing.textBox.right, greaterThan(line(beside).box.left - 10), reason: text);
        expect(news, findsOneWidget);
        // Not so many that nobody could read them.
        await tester.enterText(find.byType(TextField), '$text $more, $text $more');
        await app.settle();
        expect(session().editing!.text, '$text $more');
        expect(find.textContaining('too long for this line'), findsOneWidget);
        await app.tapButton('Finish typing');
      }
      await app.picture('edit columns');
      // Nothing is beside this one, so it may go as far as before.
      await tapPage(line('Alone').box.center);
      await tester.enterText(find.byType(TextField), 'Alone on the line, with many other words');
      await app.settle();
      expect(session().editing!.isFull, isFalse);
      expect(session().editing!.textBox.right, greaterThan(200));
    });

    testWidgets('but not where they were deleted', (tester) async {
      await openPage(tester, columns());
      await tapPage(line('300').box.center);
      await app.tapButton('Delete line');
      await tapPage(line('Rent').box.center);
      await tester.enterText(find.byType(TextField), 'Rent for the year');
      await app.settle();
      expect(session().editing!.isFull, isFalse);
      // The next cell is still there.
      await tester.enterText(find.byType(TextField), 'Rent for the year and more');
      await app.settle();
      expect(session().editing!.isFull, isTrue);
      expect(session().editing!.textBox.right, lessThan(line('monthly').box.left));
    });

    testWidgets('and pictures do, but not one behind the line', (tester) async {
      await openPage(
        tester,
        page(
          'q 40 0 0 20 150 295 cm /Dot Do Q q 200 0 0 40 20 190 cm /Dot Do Q '
          'BT /F1 10 Tf 30 300 Td (Beside a picture) Tj 0 -90 Td (On a picture) Tj ET',
          lists: '/XObject << /Dot 5 0 R >>',
          more: [_picture],
        ),
      );
      await tapPage(line('Beside').box.center);
      await tester.enterText(find.byType(TextField), 'Beside a picture of the harbour');
      await app.settle();
      expect(session().editing!.isFull, isTrue);
      expect(session().editing!.textBox.right, lessThan(150));
      await tapPage(line('On a').box.center);
      await tester.enterText(find.byType(TextField), 'On a picture of the old harbour');
      await app.settle();
      expect(session().editing!.isFull, isFalse);
    });
  });

  testWidgets('letters that are wider than those of the file get smaller, not the line longer', (
    tester,
  ) async {
    // Those of the file have only four fifths of their usual width.
    const text = 'The ferry leaves the old harbour at eight every morning';
    await openPage(tester, page('BT /F1 12 Tf 80 Tz 30 300 Td ($text) Tj 0 -14 Td (Boats go daily) Tj ET'));
    final old = line('The ferry'), beside = line('Boats');
    await tapPage(old.box.center);
    expect(session().editing!.textBox.right, closeTo(old.box.right, 0.5));
    await tester.enterText(find.byType(TextField), '${text}s');
    await app.settle();
    expect(session().editing!.textBox.right, closeTo(old.box.right, 7));
    expect(session().editing!.shownSize, 12, reason: 'it is as large as the others for the person');
    expect(
      (session().editing!.isFull, find.textContaining('The line is full').evaluate().length),
      (false, 0),
    );
    await tapPage(beside.box.center);
    await tester.enterText(find.byType(TextField), 'Boats go hourly');
    await app.settle();
    expect(session().editing!.textBox.right, closeTo(beside.box.right, 7));
    await app.picture('edit wide letters');
    // Not smaller again with every change.
    final PageLine(:box, :size) = (await saved(tester)).lines.firstWhere((line) => line.text == '${text}s');
    app.controller.open(editTool).ignore();
    await app.until(() => find.byType(EditLayer).evaluate().isNotEmpty && session().itemsOn(0) != null);
    await tapPage(line('The ferry').box.center);
    await tester.enterText(find.byType(TextField), '$text!');
    await app.settle();
    expect(session().editing!.textBox.right, closeTo(box.right, 7));
    expect((await saved(tester)).lines.firstWhere((line) => line.text == '$text!').size, closeTo(size, 0.01));
  });

  testWidgets('a text that is too long is not taken, and the app says so', (tester) async {
    await open(tester);
    await tapPage(line('The boat').box.center);
    final before = field().text;
    await tester.enterText(find.byType(TextField), 'word ' * 500);
    await app.settle();
    expect(field().text, before);
    expect(find.textContaining('too long for this line'), findsOneWidget);
    await app.picture('edit phone too long');
    await tester.enterText(find.byType(TextField), '$before now');
    await app.settle();
    expect(find.textContaining('too long for this line'), findsNothing);
  });

  for (final (size, text, keyboard) in [
    (smallPhone, 2.0, 260.0),
    (const Size(800, 360), 2.0, 230.0),
    (const Size(640, 360), 1.5, 210.0),
    (const Size(360, 800), 2.0, 300.0),
  ]) {
    final on = '${size.width.round()} x ${size.height.round()} with letters x$text';
    testWidgets('what the app says about a line leaves it in sight on $on', (tester) async {
      tester.view.padding = const FakeViewPadding(top: 24);
      tester.view.viewPadding = const FakeViewPadding(top: 24);
      await open(tester, size: size, text: text);
      final frames = Frames(app, keyboard: keyboard);
      await tester.tapAt(onScreen(line('The boat').box.center));
      await frames.pass(60);
      final height = frames.pages.height;
      void expectInSight() {
        final field = tester.getRect(find.byType(EditableText)), pages = frames.pages;
        expect(field.top, greaterThanOrEqualTo(pages.top - 0.5));
        expect(field.bottom, lessThanOrEqualTo(pages.bottom + 0.5));
        expect(tester.takeException(), isNull);
      }

      expectInSight();
      for (final (typed, says) in [
        ('word ' * 13, 'The line is full, so its letters get smaller'),
        ('word ' * 40, 'That text is too long for this line, so it was not added.'),
      ]) {
        await tester.enterText(find.byType(TextField), typed);
        await frames.pass(30);
        expect(find.text(says).hitTestable(at: Alignment.centerLeft), findsOneWidget);
        // All of it is in sight, without pushing the row.
        final message = tester.getRect(find.text(says)),
            button = tester.getRect(find.byTooltip('Delete line'));
        expect(message.left, greaterThanOrEqualTo(0));
        if (message.bottom > button.top) expect(message.right, lessThanOrEqualTo(button.left));
        expect(tester.renderObject<RenderParagraph>(find.text(says)).didExceedMaxLines, isFalse);
        expect(app.cutOff, isEmpty);
        expectInSight();
        if (size.height < 700) expect(frames.pages.height, height);
      }
      await app.picture('edit message on $on');
      // The buttons are still there, further on.
      await tester.ensureVisible(find.text('Bold'));
      await frames.pass(20);
      await tester.tap(find.text('Bold'));
      await frames.pass(5);
      expect(session().editing!.isBold, isTrue);
    });
  }

  testWidgets('every tap on a button for the size changes the number that is shown', (tester) async {
    await open(tester, size: tablet);
    await tapPage(line('Ferry times').box.center);
    expect(session().editing!.size, 15.75);
    expect(find.text('16'), findsOneWidget);
    await app.tapButton('Larger text');
    expect(find.text('17'), findsOneWidget);
    await app.tapButton('Undo');
    await tapPage(line('Ferry times').box.center);
    await app.tapButton('Smaller text');
    expect(find.text('15'), findsOneWidget);
    await tapPage(line('The boat').box.center);
    expect(find.text('11'), findsOneWidget);
    await app.tapButton('Larger text');
    expect(find.text('12'), findsOneWidget);
  });

  testWidgets('a tap where nothing can be changed gets one short answer', (tester) async {
    await open(tester);
    const hint = 'Tap words to change them, or a picture to delete it';
    const missed = 'The app can’t change anything here.';
    final bar = tester.getRect(find.byType(EditLayer).first).bottom;
    // The first tap only ends the typing.
    await tapPage(line('Ferry times').box.center);
    await tapPage(const Offset(200, 15));
    expect((session().editing, find.text(missed).hitTestable().evaluate().length), (null, 0));
    for (var i = 0; i < 2; i++) {
      await tapPage(const Offset(200, 15));
      expect(find.text(missed).hitTestable(), findsOneWidget);
      expect(find.text(hint).hitTestable(), findsNothing);
      // The pages do not move for it.
      expect(tester.getRect(find.byType(EditLayer).first).bottom, bar);
    }
    await app.picture('edit phone missed');
    await tapPage(line('Ferry times').box.center);
    await app.tapButton('Finish typing');
    expect(find.text(hint).hitTestable(), findsOneWidget);
  });

  group('a scan with a line of its app', () {
    PdfFile scan({int lines = 1, double height = 390}) => page(
      'q 290 0 0 $height 5 5 cm /Dot Do Q BT /F1 8 Tf 180 12 Td '
      '${[for (var i = 0; i < lines; i++) '(Scanned with an app $i) Tj 0 12 Td '].join()} ET',
      lists: '/XObject << /Dot 5 0 R >>',
      more: [_picture],
    );

    for (final (name, size, text) in [('phone', phone, 1.0), ('small phone', smallPhone, 2.0)]) {
      testWidgets('says why its words cannot be changed, on a $name', (tester) async {
        await openPage(tester, scan(), size: size, text: text);
        final why = find.textContaining('This page is a scan. Its words are part of one picture');
        expect(why, findsOneWidget);
        await tapPage(const Offset(100, 100));
        expect(session().selected, isNotNull);
        expect(why, findsOneWidget);
        await app.picture('edit $name scan with a line');
        expect(find.text('Delete the whole picture').hitTestable(), findsOneWidget);
        expect(app.cutOff, isEmpty);
        expect(tester.takeException(), isNull);
        await app.tapText('Add text');
        await app.until(() => find.byType(SignPage).evaluate().isNotEmpty);
      });
    }

    testWidgets('is not a small picture, or a page of words on one', (tester) async {
      for (final file in [scan(height: 200), scan(lines: 6)]) {
        await openPage(tester, file);
        await tapPage(const Offset(100, 250));
        expect(session().selected, isNotNull);
        expect(find.textContaining('This page is a scan'), findsNothing);
        expect(find.text('Delete'), findsOneWidget);
        await app.controller.dropTool();
      }
    });
  });

  group('words that are also in an unseen part', () {
    const news = 'The old words are also in an unseen part of this page';
    const nested = 'BT /F1 20 Tf 3 Tr 30 300 Td (Secret 4711) Tj 0 -260 Td (On the picture) Tj ET';
    PdfFile file() => page(
      'q 100 0 0 50 30 30 cm /Dot Do Q '
      'BT /F1 20 Tf 30 300 Td (Secret 4711) Tj 0 -100 Td (Open) Tj ET /Nested Do',
      lists: '/XObject << /Dot 5 0 R /Nested 6 0 R >>',
      more: [
        _picture,
        '<< /Type /XObject /Subtype /Form /BBox [-500 -500 500 500] /Resources << /Font << /F1 << /Type /Font '
            '/Subtype /Type1 /BaseFont /Helvetica >> >> >> /Length ${nested.length} >>\nstream\n$nested\nendstream',
      ],
    );

    for (final (name, size, text, system) in [
      ('phone', phone, 1.0, TargetPlatform.android),
      ('phone on its side', const Size(640, 360), 1.0, TargetPlatform.android),
      ('small phone', smallPhone, 2.0, TargetPlatform.android),
      ('computer', computer, 1.0, TargetPlatform.linux),
    ]) {
      testWidgets('are named on a $name', variant: TargetPlatformVariant.only(system), (tester) async {
        await openPage(tester, file(), size: size, text: text);
        expect(line('Secret').leavesWords, isTrue);
        Future<void> look(String part) async {
          await app.picture('edit $name leaves words $part');
          expect(app.cutOff, isEmpty, reason: part);
          expect(tester.takeException(), isNull, reason: part);
        }

        await tapPage(line('Secret').box.center);
        await look('typing');
        await tester.enterText(find.byType(TextField), 'Changed');
        await app.settle();
        if (find.byTooltip('Finish typing').evaluate().isEmpty) {
          await app.tapText('Finish typing');
        } else {
          await app.tapButton('Finish typing');
        }
        expect(find.textContaining(news), findsOneWidget);
        await look('changed');
        // It has been read when the person goes on.
        await tapPage(Offset(285, line('Secret').box.center.dy));
        expect(find.textContaining(news), findsNothing);
        await tapPage(line('Open').box.center);
        expect(find.textContaining(news), findsNothing);
        await tapPage(Offset(285, line('Secret').box.center.dy));
        expect(find.textContaining(news), findsNothing);

        session().select((page: 0, id: session().itemsOn(0)!.pictures.single.id));
        await app.settle();
        expect(find.textContaining(news), findsOneWidget);
        await look('selected');
        session().delete();
        await app.settle();
        expect(find.textContaining(news), findsOneWidget);
        session().undo();
        await app.settle();
        expect(find.textContaining(news), findsNothing);
      });
    }

    testWidgets('are named before Done is pressed on a phone with a keyboard', (tester) async {
      await openPage(tester, file());
      await tapPage(line('Secret').box.center);
      tester.view.viewInsets = const FakeViewPadding(bottom: 300);
      await app.settle();
      expect(find.textContaining(news), findsOneWidget);
    });
  });

  testWidgets('the sign for what can be changed leaves the letters as they are', (tester) async {
    await AppTester.loadFonts(tester);
    // Lines as close as in a book, and white words on a dark bar.
    final text = [for (var i = 0; i < 12; i++) '(gjpqy bdfhkl ÄÖ goes on $i) Tj 0 -10 Td'].join(' ');
    final file = page(
      '0 0 0 rg 20 100 200 20 re f BT /F1 10 Tf 30 300 Td $text ET 1 1 1 rg BT /F1 10 Tf 30 106 Td (Total) Tj ET',
    );
    // Large enough that nothing is enlarged for typing.
    await openPage(tester, file, size: tablet);
    await app.picture('edit tablet close lines');

    Future<ui.Image> shot() async {
      final screen = tester.renderObject<RenderRepaintBoundary>(find.byKey(const ValueKey('screen')));
      return (await tester.runAsync(screen.toImage))!;
    }

    Future<List<int>> pixels(ui.Image image) async {
      final data = (await tester.runAsync(image.toByteData))!;
      return data.buffer.asUint8List();
    }

    final withSign = await pixels(await shot());
    // While something is typed far below, only that line stands out.
    session().edit(0, session().itemsOn(0)!.lines.last);
    await app.settle();
    final image = await shot(), without = await pixels(image);
    var changed = 0;
    for (final item in session().itemsOn(0)!.lines.take(12)) {
      final box =
          onScreen(item.box.topLeft) & (onScreen(item.box.bottomRight) - onScreen(item.box.topLeft)).toSize;
      for (var y = box.top.ceil(); y < box.bottom.floor(); y++) {
        for (var x = box.left.ceil(); x < box.right.floor(); x++) {
          final at = (y * image.width + x) * 4;
          final difference = (withSign[at] - without[at]).abs();
          if (difference > 0) changed++;
          // Paper gets a tint. Nothing gets darker by more than that, as from a line through it.
          expect(difference, lessThan(32), reason: '${item.text} at $x, $y');
        }
      }
    }
    expect(changed, greaterThan(1000));
  });
}

extension on Offset {
  Size get toSize => Size(dx, dy);
}

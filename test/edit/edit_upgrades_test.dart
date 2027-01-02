import 'dart:convert';

import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/edit/edit_layer.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../engine/edit_lines_test.dart' show widthOf, write;
import '../engine/engine_test_tools.dart';
import 'edit_tester.dart';

const _bold =
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> /F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';

void main() {
  setUpAll(AppTester.prepare);

  Future<void> openPage(WidgetTester tester, PdfFile file, {Size size = phone}) async {
    await AppTester.loadFonts(tester);
    app = await AppTester.start(tester, size: size);
    await app.openFile(file);
    app.controller.open(editTool).ignore();
    await app.until(() => find.byType(EditLayer).evaluate().isNotEmpty && session().itemsOn(0) != null);
  }

  Future<void> type(String text) async {
    await app.tester.enterText(find.byType(TextField), text);
    await app.settle();
  }

  List<String> deleted() => [
    for (final line in session().changedLines(0))
      if (line.isDeleted) line.line.text,
  ];

  /// What goes on with the draft of the open tool, as after a stop.
  Future<EditSession> goOn(WidgetTester tester, {void Function(Map<String, Object?> line)? change}) async {
    final content = jsonDecode(jsonEncode(session().draft!.content)) as Map<String, Object?>;
    for (final line in content['lines']! as List) {
      change?.call(line! as Map<String, Object?>);
    }
    final again = EditSession(
      file: session().file,
      pageSizes: session().pageSizes,
      onProblem: (problem) => fail('$problem'),
    );
    addTearDown(again.dispose);
    await tester.runAsync(() => again.goOnWith((content: content, files: const [])));
    return again;
  }

  group('bold words and colours', () {
    PdfFile file() => page(
      'BT /F1 10 Tf 20 300 Td (Please pay ) Tj /F2 10 Tf (500 dollars) Tj /F1 10 Tf ( before ) Tj 1 0 0 rg (Monday) Tj ET',
      font: _bold,
    );
    List<(String, int, bool)> looksOf(String text, List<LookRun> runs) => [
      for (final (:start, :end, :look) in runs) (text.substring(start, end), look.color, look.isBold),
    ];
    const both = [('500 dollars', 0xFF000000, true), ('Monday', 0xFFFF0000, false)];

    testWidgets('stay when other words change, also on the page and the next time', (tester) async {
      await openPage(tester, file());
      await tapPage(line('Please').box.center);
      await type('You must pay 500 dollars before Monday');
      await type('You must pay 500 dollars before next Monday');
      final editing = session().editing!;
      expect(looksOf(editing.text, editing.runs), both);
      // What is typed in looks the same.
      final shown = <(String, FontWeight?, Color?)>[];
      tester
          .renderObject<RenderEditable>(
            find.byElementPredicate((element) => element.renderObject is RenderEditable).first,
          )
          .text!
          .visitChildren((span) {
            if (span is TextSpan && span.text != null) {
              shown.add((span.text!, span.style?.fontWeight, span.style?.color));
            }
            return true;
          });
      expect(shown, contains(('500 dollars', FontWeight.bold, const Color(0xFF000000))));
      expect(shown.any((part) => part.$1 == 'Monday' && part.$3 == const Color(0xFFFF0000)), isTrue);
      await app.picture('edit keeps bold and colours');
      final after = (await saved(tester)).lines.single;
      expect(after.text, 'You must pay 500 dollars before next Monday');
      expect(looksOf(after.text, after.runs), both);
      // The picture that stands for the line has the red too.
      final drawn = await tester.runAsync(() => draw(app.controller.file.file, 0));
      final box = after.box;
      final colours = [
        for (var x = box.left.floor(); x < box.right; x++)
          for (var y = box.top.floor(); y < box.bottom; y++) drawn!.at(x, y),
      ];
      expect(colours.any((colour) => colour.r > 0.7 && colour.g < 0.4 && colour.b < 0.4), isTrue);
    });

    testWidgets('Bold is for the whole line, and the colours stay', (tester) async {
      await openPage(tester, file());
      await tapPage(line('Please').box.center);
      await app.tapText('Bold');
      var editing = session().editing!;
      expect(editing.isAllBold, isTrue);
      expect(looksOf(editing.text, editing.runs), [('Monday', 0xFFFF0000, true)]);
      await app.tapText('Bold');
      editing = session().editing!;
      expect(editing.isAllBold, isFalse);
      expect(looksOf(editing.text, editing.runs), [('Monday', 0xFFFF0000, false)]);
    });

    testWidgets('come back with unfinished work, which tells only their places', (tester) async {
      await openPage(tester, file());
      await tapPage(line('Please').box.center);
      await type('Now pay 500 dollars before Monday');
      expect(jsonEncode(session().draft!.content), isNot(contains('dollars')));
      final wanted = session().changedLines(0).single.runs;
      expect((await goOn(tester)).changedLines(0).single.runs, wanted);
      // The version before has written nothing of it, and something else may have spoilt it.
      for (final spoil in <void Function(Map<String, Object?>)>[
        (line) => line.remove('runs'),
        (line) => line['runs'] = [
          [0, 9999, 1, true, false],
        ],
        (line) => line['runs'] = 'bold',
      ]) {
        expect((await goOn(tester, change: spoil)).changedLines(0).single.runs, wanted);
      }
    });
  });

  group('a number in a column that ends at the right', () {
    const numbers = ['100', '2500', '30'];
    PdfFile file() => page(
      [
        for (final (i, number) in numbers.indexed)
          write(200 - widthOf(number), 300 - i * 14, number) + write(40, 300 - i * 14, 'one dog'),
      ].join(),
    );

    testWidgets('keeps its right edge', (tester) async {
      await openPage(tester, file());
      final old = line('100').box;
      await tapPage(old.center);
      await type('1000000');
      final box = session().editing!.textBox;
      expect(box.right, closeTo(old.right, 0.5));
      expect(box.left, lessThan(old.left - 10));
      expect(session().editing!.isFull, isFalse);
      // It stops before the words at the left.
      await type('1' * 26);
      expect(session().editing!.isFull, isTrue);
      expect(session().editing!.textBox.left, greaterThan(40 + widthOf('one dog')));
    });

    testWidgets('has its room at the left, also in work from before', (tester) async {
      await openPage(tester, file());
      await tapPage(line('100').box.center);
      await type('1000000');
      final wanted = session().changedLines(0).single;
      expect(wanted.next, closeTo(40 + widthOf('one dog'), 1));
      expect((await goOn(tester)).changedLines(0).single.textBox, wanted.textBox);
      final old = await goOn(
        tester,
        change: (line) => line
          ..remove('isRightAligned')
          ..remove('next'),
      );
      expect(old.changedLines(0).single.next, wanted.next);
      expect(old.changedLines(0).single.textBox, wanted.textBox);
    });
  });

  testWidgets('a line that goes on over an empty place in the next column says so', (tester) async {
    await openPage(
      tester,
      page(
        [
          for (final (i, (one, other)) in const [
            ('one', 'dog'),
            ('bone', 'hen'),
            ('end', null),
            ('a', 'pond'),
          ].indexed) ...[write(30, 300 - i * 14, one), if (other != null) write(110, 300 - i * 14, other)],
        ].join(),
      ),
    );
    const news = 'This line runs into the next column';
    await tapPage(line('end').box.center);
    expect(find.text(news), findsNothing);
    await type('end of');
    expect(find.text(news), findsNothing);
    await type('end of the whole long list');
    expect(session().editing!.isFull, isFalse);
    expect(find.text(news), findsOneWidget);
  });

  group('an item of a list', () {
    PdfFile file() => page(
      [
        for (final (i, (marker, text)) in const [
          ('1.', 'one dog'),
          ('2.', 'a hen'),
          ('3.', 'a bone'),
        ].indexed)
          write(20, 300 - i * 20, marker) + write(50, 300 - i * 20, text),
        write(50, 100, 'nobody'),
      ].join(),
    );
    const question = 'Delete the number or dot too?';

    Future<void> delete(String text) async {
      await tapPage(line(text).box.center);
      await app.tapButton('Delete line');
    }

    testWidgets('asks once whether its number goes too, and both are one step', (tester) async {
      await openPage(tester, file());
      await delete('nobody');
      expect(find.text(question), findsNothing);
      expect(deleted(), ['nobody']);
      await delete('one dog');
      await app.picture('edit asks about the number');
      expect(find.textContaining('Your answer also counts'), findsOneWidget);
      await app.tapText('Delete both');
      expect(deleted(), ['nobody', 'one dog', '1.']);
      await delete('a hen');
      expect(find.text(question), findsNothing);
      expect(deleted(), ['nobody', 'one dog', '1.', 'a hen', '2.']);
      session().undo();
      expect(deleted(), ['nobody', 'one dog', '1.']);
    });

    testWidgets('can keep its number, and nothing goes without an answer', (tester) async {
      await openPage(tester, file());
      await delete('one dog');
      await tester.tapAt(const Offset(5, 5));
      await app.settle();
      expect(deleted(), isEmpty);
      await app.tapButton('Delete line');
      await app.tapText('Only the line');
      expect(deleted(), ['one dog']);
      await delete('a hen');
      expect(deleted(), ['one dog', 'a hen']);
      // The number alone is no question.
      await delete('3.');
      expect(deleted(), ['one dog', 'a hen', '3.']);
    });

    testWidgets('is no row of a table, whatever was answered before', (tester) async {
      await openPage(
        tester,
        page(
          [
            write(20, 300, '1.') + write(50, 300, 'one dog'),
            for (final (i, (name, amount, state)) in const [
              ('bone', '12.50', 'open'),
              ('hen', '12.51', 'agu'),
              ('bag', '-', 'none'),
              ('pig', '(120)', 'paid'),
              ('cow', '[3]', 'sold'),
            ].indexed)
              write(20, 250 - i * 20, name) +
                  write(60, 250 - i * 20, amount) +
                  write(100, 250 - i * 20, state),
            for (final (i, (amount, name)) in const [('12.50', 'bed'), ('8.25', 'pan')].indexed)
              write(20, 130 - i * 20, amount) + write(60, 130 - i * 20, name),
          ].join(),
        ),
      );
      await delete('one dog');
      await app.tapText('Delete both');
      for (final text in ['open', 'agu', 'none', 'paid', 'sold', 'bed', 'pan']) {
        await delete(text);
        expect(find.text(question), findsNothing, reason: text);
      }
      expect(deleted(), ['one dog', '1.', 'open', 'agu', 'none', 'paid', 'sold', 'bed', 'pan']);
    });

    testWidgets('asks each time when its number could be a price', (tester) async {
      await openPage(
        tester,
        page(
          [
            for (final (i, (marker, text)) in const [
              ('1.', 'one dog'),
              ('9.98', 'bed'),
              ('9.99', 'pan'),
              ('(120)', 'hen'),
            ].indexed)
              write(20, 300 - i * 20, marker) + write(60, 300 - i * 20, text),
          ].join(),
        ),
      );
      await delete('one dog');
      await app.tapText('Delete both');
      for (final text in ['bed', 'pan', 'hen']) {
        await delete(text);
        expect(find.text(question), findsOneWidget, reason: text);
        // No promise that the answer counts for the next lines.
        expect(find.textContaining('could also be an amount'), findsOneWidget);
        expect(find.textContaining('Your answer also counts'), findsNothing);
        await app.tapText(text == 'pan' ? 'Delete both' : 'Only the line');
      }
      expect(deleted(), ['one dog', '1.', 'bed', 'pan', '9.99', 'hen']);
    });

    testWidgets('can be counted in steps, and a dot is another question than a number', (tester) async {
      await openPage(
        tester,
        page(
          [
            for (final (i, (marker, text)) in const [
              ('1.1', 'one dog'),
              ('1.2', 'a hen'),
              ('-', 'a bone'),
            ].indexed)
              write(20, 300 - i * 20, marker) + write(50, 300 - i * 20, text),
          ].join(),
        ),
      );
      await delete('a hen');
      await app.tapText('Delete both');
      await delete('a bone');
      expect(find.text(question), findsOneWidget);
      await app.tapText('Only the line');
      expect(deleted(), ['a hen', '1.2', 'a bone']);
    });

    testWidgets('asks with the keyboard too', variant: onComputer, (tester) async {
      await openPage(tester, file(), size: computer);
      session().select(line('one dog').keyOn(0));
      await app.settle();
      await tester.sendKeyEvent(LogicalKeyboardKey.delete);
      await app.settle();
      expect(find.text(question), findsOneWidget);
    });
  });

  testWidgets('a page whose scan was deleted is no scan any more', (tester) async {
    await open(tester, fixture: 'scan');
    expect(find.textContaining('This page is a scan'), findsOneWidget);
    await tapPage(const Offset(200, 300));
    await app.tapText('Delete the whole picture');
    expect(find.textContaining('This page is a scan'), findsNothing);
    expect(find.textContaining('There are no words or pictures here'), findsOneWidget);
    await app.tapButton('Undo');
    expect(find.textContaining('This page is a scan'), findsOneWidget);
  });

  testWidgets('a page that cannot be changed says so before anything is typed', (tester) async {
    final unseen = [
      for (final (i, slope) in const [-0.042, -0.021, 0.0, 0.021].indexed)
        '1 $slope ${-slope} 1 20 200 Tm (${'.' * (4900 - i)}) Tj '
            '1 0 0 1 20 ${100 - i * 12} Tm (${'.' * (4860 - i)}) Tj ',
    ].join();
    await openPage(tester, page('BT /F1 10 Tf 30 200 Td (....) Tj ET BT /F1 10 Tf 3 Tr 4 Tz $unseen ET'));
    expect(find.textContaining('made in a way that the app can’t edit'), findsOneWidget);
    expect(find.text('Add text').hitTestable(), findsOneWidget);
  });

  testWidgets('is in the bar of a phone', (tester) async {
    app = await AppTester.start(tester);
    await app.open('beta.pdf');
    await app.tapText('Edit');
    await app.until(() => app.controller.tool == editTool);
  });

  testWidgets('is in the bar of a computer, and its button shows that it is open', variant: onComputer, (
    tester,
  ) async {
    app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf');
    await app.tapInBar(app.words.toolEdit);
    await app.until(() => app.controller.tool == editTool);
    await app.settle();
    expect(app.controller.quickTool, QuickTool.edit);
  });
}

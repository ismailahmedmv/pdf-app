import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/edit/edit_layer.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/sign/sign_page.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import 'edit_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('types in the line itself, where it was tapped', (tester) async {
    await open(tester);
    expect(find.text('Tap words to change them, or a picture to delete it'), findsOneWidget);
    await app.picture('edit phone');
    final title = line('Ferry times');
    await tapPage(title.box.centerLeft + const Offset(1, 0));
    expect(field().text, 'Ferry times');
    expect(field().selection, const TextSelection.collapsed(offset: 0));
    // The letters stand on the same line as before, and at the same side.
    expect(session().editing!.textBox.left, title.box.left);
    expect(session().canUndo, isFalse);
    tester.view.viewInsets = FakeViewPadding(bottom: phone.height * 0.4);
    await app.settle();
    await app.picture('edit phone typing');
    final typing = tester.getRect(find.byType(TextField));
    expect(typing.bottom, lessThan(phone.height * 0.6 - 48));
    expect(typing.top, greaterThan(56));
    tester.view.viewInsets = FakeViewPadding.zero;
    await tester.enterText(find.byType(TextField), 'Boat times today');
    await app.settle();
    await app.tapButton('Finish typing');
    expect(find.byType(TextField), findsNothing);
    await app.picture('edit phone typed');

    final after = await saved(tester);
    expect(after.lines.any((line) => line.text.startsWith('Ferry')), isFalse);
    expect(after.lines.any((line) => line.text.startsWith('The boat leaves')), isTrue);
    await app.picture('edit phone done');
    await app.saveCopy();
    expect(app.files.done, ['save browser edited.pdf']);
  });

  testWidgets('a look around changes nothing', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    await tapPage(line('The boat').box.center);
    expect(session().editing!.text, startsWith('The boat'));
    await app.tapButton('Finish typing');
    expect((session().hasChanges, session().canUndo), (false, false));
  });

  testWidgets('one step back for each line that was typed in', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    for (final text in ['Ferry time', 'Ferry tim', 'Ferry ti']) {
      await tester.enterText(find.byType(TextField), text);
      await tester.pump();
    }
    await tapPage(line('harbour').box.center);
    await tester.enterText(find.byType(TextField), 'port.');
    await app.settle();
    await app.tapButton('Undo');
    expect(session().changedLines(0).map((line) => line.text), ['Ferry ti']);
    await app.tapButton('Undo');
    expect(session().hasChanges, isFalse);
    await app.tapButton('Redo');
    expect(session().changedLines(0).map((line) => line.text), ['Ferry ti']);
  });

  testWidgets('deletes a line, and one that is emptied', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    await app.tapButton('Delete line');
    expect(find.byType(TextField), findsNothing);
    await tapPage(line('harbour').box.center);
    await tester.enterText(find.byType(TextField), '');
    await app.settle();
    await app.tapButton('Finish typing');
    final after = await saved(tester);
    expect(after.lines.map((line) => line.text), isNot(contains('Ferry times')));
    expect(after.lines.map((line) => line.text), isNot(contains('harbour.')));
  });

  testWidgets('deletes a picture', (tester) async {
    await open(tester, fixture: 'turned');
    final picture = session().itemsOn(0)!.pictures.single;
    await tapPage(picture.box.center);
    expect(session().selected, (page: 0, id: picture.id));
    await app.picture('edit phone picture');
    await app.tapText('Delete');
    await app.tapButton('Undo');
    await app.tapButton('Redo');
    expect((await saved(tester)).pictures, isEmpty);
  });

  testWidgets('Dhivehi starts at the right and can be made bold and larger', (tester) async {
    await open(tester, inDhivehi: false);
    final dhivehi = line('އައިޝަތު');
    await tapPage(dhivehi.box.center);
    expect(session().editing!.textBox.right, dhivehi.box.right);
    await app.tapText('Bold');
    await app.tapText('11');
    await app.tapButton('Larger text');
    expect(session().editing!.isBold, isTrue);
    expect(session().editing!.size, 12);
    expect(find.text('Bold'), findsNothing);
    expect(session().editing!.textBox.right, dhivehi.box.right);
    await app.picture('edit phone dhivehi');
  });

  testWidgets('a full line gets smaller letters, down to a limit', (tester) async {
    await open(tester);
    await tapPage(line('The boat').box.center);
    final full = 'word ' * 13;
    await tester.enterText(find.byType(TextField), full);
    await app.settle();
    final editing = session().editing!;
    expect(editing.isFull, isTrue);
    expect(editing.textBox.right, lessThanOrEqualTo(editing.pageWidth));
    expect(find.textContaining('The line is full'), findsOneWidget);
    await app.picture('edit phone full');
    // They would have less than 70 % of their size.
    await tester.enterText(find.byType(TextField), 'word ' * 20);
    await app.settle();
    expect((session().editing!.text, field().text), (full, full));
    expect(find.textContaining('too long for this line'), findsOneWidget);
    // Who wants even smaller letters can have them, and then there is room.
    await app.tapText('${editing.shownSize.round()}');
    for (var i = 0; i < 4; i++) {
      await app.tapButton('Smaller text');
    }
    await tester.enterText(find.byType(TextField), 'word ' * 20);
    await app.settle();
    expect(session().editing!.text, 'word ' * 20);
    expect(find.textContaining('too long for this line'), findsNothing);
  });

  testWidgets('says why a scan cannot be edited, and offers new text', (tester) async {
    await open(tester, fixture: 'pictures');
    expect(find.textContaining('This page is a scan'), findsOneWidget);
    await app.picture('edit phone scan');
    await app.tapText('Add text');
    await app.until(() => find.byType(SignPage).evaluate().isNotEmpty);
    expect(find.byType(SignPage), findsOneWidget);
  });

  testWidgets('says when a page cannot be edited', (tester) async {
    await open(tester, fixture: 'unknown');
    expect(find.textContaining('This page is made in a way'), findsOneWidget);
  });

  testWidgets('works with the keyboard alone', variant: onComputer, (tester) async {
    await open(tester, size: computer);
    await app.picture('edit computer');
    Focus.of(tester.element(find.byType(EditLayer).first)).requestFocus();
    await tester.pump();
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await app.settle();
    expect(session().selected, isNotNull);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await app.settle();
    expect(field().text, 'Ferry times');
    await app.picture('edit computer typing');
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await app.settle();
    expect(find.byType(TextField), findsNothing);
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await app.settle();
    await tester.sendKeyEvent(LogicalKeyboardKey.delete);
    await app.settle();
    expect(session().changedLines(0).single.isDeleted, isTrue);
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    expect(app.controller.tool, editTool);
  });

  testWidgets('screen readers get every line as a button', (tester) async {
    final handle = tester.ensureSemantics();
    await open(tester);
    // The page is also read out as it was.
    final button = find.semantics.byPredicate(
      (node) => node.label == 'Ferry times' && node.flagsCollection.isButton,
    );
    expect(button.evaluate().single, isSemantics(isButton: true, hasTapAction: true));
    tester.semantics.tap(button);
    await app.settle();
    expect(session().editing!.text, 'Ferry times');
    handle.dispose();
  });

  testWidgets('goes on with unfinished work', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    await tester.enterText(find.byType(TextField), 'Boats');
    await app.settle();
    await app.tapText('Bold');
    await tapPage(line('harbour').box.center);
    await app.tapButton('Delete line');
    final draft = session().draft!;
    final again = EditSession(
      file: session().file,
      pageSizes: session().pageSizes,
      onProblem: (problem) => fail('$problem'),
    );
    await tester.runAsync(() => again.goOnWith(draft));
    expect(again.draft!.content, draft.content);
    again.dispose();
  });

  testWidgets('a changed line can be typed in again after Done, as it was', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    await app.tapText('Bold');
    await tester.enterText(find.byType(TextField), 'Boats');
    await app.settle();
    await app.tapButton('Finish typing');
    final written = session().changedLines(0).single;
    await saved(tester);

    await app.controller.open(editTool);
    await app.until(() => find.byType(EditLayer).evaluate().isNotEmpty && session().itemsOn(0) != null);
    await tapPage(line('Boats').box.center);
    final again = session().editing!;
    expect((again.text, again.isBold, again.isUnchanged), ('Boats', false, true));
    expect(again.textBox.left, moreOrLessEquals(written.textBox.left, epsilon: 0.05));
    expect(again.textBox.top, moreOrLessEquals(written.textBox.top, epsilon: 0.05));
    await app.picture('edit phone again');
    await tester.enterText(find.byType(TextField), 'Boats today');
    await app.settle();
    final items = await saved(tester);
    expect(
      [
        for (final line in items.lines)
          if (line.text.startsWith(RegExp('Boats|Ferry'))) line.text,
      ],
      ['Boats today'],
    );
  });

  testWidgets('what is typed and taken back leaves nothing to undo', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    for (final text in ['Ferry timess', 'Ferry times']) {
      await tester.enterText(find.byType(TextField), text);
      await tester.pump();
    }
    expect((session().canUndo, session().hasChanges), (false, false));
    await tester.enterText(find.byType(TextField), 'Ferry');
    await app.settle();
    await app.tapButton('Undo');
    expect((session().canUndo, session().hasChanges), (false, false));
  });

  testWidgets('pasted lines become one, with room between the words', (tester) async {
    await open(tester);
    await tapPage(line('Ferry times').box.center);
    await tester.enterText(find.byType(TextField), 'one\ntwo\r\nthree\tfour\u2028five');
    await app.settle();
    expect(session().editing!.text, 'one two three four five');
    expect(field().selection.baseOffset, 'one two three four five'.length);
    // The field stays as high as its line, and the letters stand where they will be drawn.
    final editable = tester.state<EditableTextState>(find.byType(EditableText)).renderEditable;
    final last = editable.getLocalRectForCaret(const TextPosition(offset: 23));
    expect(last.top, lessThan(1));
    expect(last.left, moreOrLessEquals(session().editing!.textBox.width, epsilon: 0.6));
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await app.settle();
    expect(find.byType(TextField), findsNothing);
  });
}

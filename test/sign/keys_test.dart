import 'dart:io';
import 'dart:math';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/key_list.dart';
import 'package:pdf_app/sign/key_mark.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/sign_tools.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_page.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import 'fakes.dart';

const _tab = LogicalKeyboardKey.tab;
const _enter = LogicalKeyboardKey.enter;
const _escape = LogicalKeyboardKey.escape;
const _shift = LogicalKeyboardKey.shiftLeft;
const _control = LogicalKeyboardKey.controlLeft;
const _cm = 72 / 2.54;

const drawing = DrawnSignature(
  size: Size(200, 50),
  ink: InkColor.blue,
  strokes: [
    [Offset(5, 5), Offset(100, 40), Offset(195, 10)],
  ],
);

/// Uses the tool with keys only.
class _Keys {
  _Keys(this.app);
  final AppTester app;

  WidgetTester get tester => app.tester;
  SignSession get session => app.controller.work! as SignSession;
  PlacedItem get item => session.selected!;
  PdfViewerController get viewer => app.controller.pages!.viewer;

  Future<void> press(LogicalKeyboardKey key, {LogicalKeyboardKey? held, int times = 1}) async {
    if (held != null) await tester.sendKeyDownEvent(held);
    for (var i = 0; i < times; i++) {
      await tester.sendKeyEvent(key);
      await tester.pump();
    }
    if (held != null) await tester.sendKeyUpEvent(held);
    await app.settle(4);
  }

  /// Fails when nothing takes the letters.
  Future<void> type(String text) async {
    expect(tester.testTextInput.hasAnyClients, isTrue);
    tester.testTextInput.enterText(text);
    await app.settle(4);
  }

  /// Whether the button with this name has the focus.
  bool isOn(String name) {
    if (primaryFocus!.descendants.isNotEmpty) return false;
    final focused = primaryFocus!.context!;
    final around = focused.findAncestorWidgetOfExactType<Tooltip>()?.message;
    if (around == name) return true;
    final inside = find.descendant(of: find.byWidget(focused.widget), matching: find.text(name));
    return inside.evaluate().isNotEmpty;
  }

  Future<void> tabTo(String name) async {
    for (var i = 0; i < 60 && !isOn(name); i++) {
      await press(_tab);
    }
    expect(isOn(name), isTrue, reason: 'Tab does not go to $name');
  }

  /// From wherever the keys are now.
  Future<void> choose(SignTool tool) async {
    bool isOnTools() => SignTool.values.any((tool) => isOn(tool.label(app.words)));
    for (var i = 0; i < 3 && !isOnTools(); i++) {
      await press(_escape);
    }
    await tabTo(tool.label(app.words));
    await press(_enter);
  }

  bool get isOnPages => find.byType(KeyMark).evaluate().isNotEmpty;

  /// Also with something on them.
  bool get areOnPages =>
      [primaryFocus!, ...primaryFocus!.ancestors].any((node) => node.debugLabel == 'Pages');

  /// Where something on a page is on the screen.
  Rect onScreen(int page, Rect rect) {
    final place = viewer.layout.pageLayouts[page];
    final scale = place.width / session.pageSize(page).width;
    final inView = MatrixUtils.transformRect(
      viewer.value,
      (rect.topLeft * scale + place.topLeft) & (rect.size * scale),
    );
    return inView.shift(tester.getTopLeft(find.byType(PdfViewer)));
  }

  /// All of it, or its start when it is wider than the screen.
  void expectInSight(int page, Rect rect) {
    final view = tester.getRect(find.byType(PdfViewer)).inflate(1);
    final place = onScreen(page, rect);
    final isWhole = view.contains(place.bottomRight) || place.width > view.width;
    expect(view.contains(place.topLeft) && isWhole, isTrue, reason: '$place $view');
  }
}

void main() {
  final realEditor = pdfEditor;
  late Directory folder;

  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('sign_keys');
    signatureStore = SignatureStore(folder: () async => folder);
  });
  tearDown(() {
    pdfEditor = realEditor;
    folder.deleteSync(recursive: true);
  });

  Future<_Keys> open(
    WidgetTester tester, {
    Size size = computer,
    String fixture = 'beta.pdf',
    List<PdfField> fields = const [],
    bool inDhivehi = false,
    double text = 1,
  }) async {
    pdfEditor = FakeEditor(fields: fields);
    final app = await AppTester.start(tester, size: size, inDhivehi: inDhivehi, text: text);
    await app.open(fixture, tool: signTool);
    return _Keys(app);
  }

  for (final (name, size, variant) in [
    ('phone', phone, onAndroid),
    ('tablet', tablet, onAndroid),
    ('computer', computer, onComputer),
  ]) {
    group('on a $name', () {
      testWidgets('Enter puts text in the middle, and the arrows move it', variant: variant, (tester) async {
        final keys = await open(tester, size: size);
        await keys.choose(SignTool.text);
        expect(keys.session.tool, SignTool.text);
        expect(keys.isOnPages, isTrue);
        expect(find.text('Press Enter to put it in the middle'), findsOneWidget);
        final middle = tester
            .getRect(find.byType(PdfViewer))
            .intersect(keys.onScreen(0, Offset.zero & keys.session.pageSize(0)))
            .center;
        await keys.press(_enter);
        expect(keys.session.editing, isNotNull);
        expect(keys.session.editing!.page, 0);
        await keys.type('Aishath');
        final typed = keys.onScreen(0, keys.item.rect);
        if (size == computer) {
          expect((typed.centerLeft - middle).distance, lessThan(20));
        } else {
          // The page is larger now, so that the letters can be read.
          keys.expectInSight(0, keys.item.rect);
        }
        await keys.press(_escape);
        expect(keys.session.editing, isNull);
        expect((keys.item as TextItem).text, 'Aishath');

        var place = keys.item.position;
        Future<void> expectMove(Offset by, LogicalKeyboardKey key, [LogicalKeyboardKey? held]) async {
          await keys.press(key, held: held);
          expect((keys.item.position - place - by).distance, lessThan(0.01), reason: '$held $key');
          place = keys.item.position;
        }

        await expectMove(const Offset(-0.2 * _cm, 0), LogicalKeyboardKey.arrowLeft);
        await expectMove(const Offset(0.2 * _cm, 0), LogicalKeyboardKey.arrowRight);
        await expectMove(const Offset(0, -0.2 * _cm), LogicalKeyboardKey.arrowUp);
        await expectMove(const Offset(0, 0.2 * _cm), LogicalKeyboardKey.arrowDown);
        await expectMove(const Offset(0, 2 * _cm), LogicalKeyboardKey.arrowDown, _shift);
        await expectMove(const Offset(-1, 0), LogicalKeyboardKey.arrowLeft, _control);
        await expectMove(const Offset(0, -1), LogicalKeyboardKey.arrowUp, LogicalKeyboardKey.altLeft);

        double letters() => (keys.item as TextItem).fontSize;
        await tester.sendKeyEvent(LogicalKeyboardKey.equal, character: '+');
        await tester.sendKeyEvent(LogicalKeyboardKey.numpadAdd);
        expect(letters(), 14);
        await tester.sendKeyEvent(LogicalKeyboardKey.minus);
        expect(letters(), 13);

        // Enter goes back to the letters, and there the keys are for them.
        await keys.press(_enter);
        expect(keys.session.editing, isNotNull);
        place = keys.item.position;
        await keys.press(LogicalKeyboardKey.arrowLeft);
        await keys.press(LogicalKeyboardKey.minus);
        expect((letters(), keys.item.position), (13, place));
        await keys.press(_escape);

        await keys.press(LogicalKeyboardKey.delete);
        expect(keys.session.items, isEmpty);
        expect(keys.isOnPages, isTrue);
        expect(tester.takeException(), isNull);
      });

      testWidgets('Tab goes through fields and items on all pages, and out of them', variant: variant, (
        tester,
      ) async {
        final keys = await open(tester, size: size, fixture: 'form.pdf', fields: formFields);
        final session = keys.session;
        // Between the boxes and the list, below everything, and on the last page.
        for (final (page, point) in [
          (2, const Offset(100, 700)),
          (0, const Offset(300, 270)),
          (0, const Offset(100, 600)),
        ]) {
          session
            ..chooseTool(SignTool.cross)
            ..placeAt(page, point);
        }
        session.chooseTool(null);
        await keys.app.settle(4);
        String? here() => session.activeField?.id ?? session.selected?.id.toString();
        await keys.press(_escape);
        await keys.press(LogicalKeyboardKey.f6);
        expect(keys.isOnPages, isTrue);
        final way = <String?>[];
        for (var i = 0; i < 9; i++) {
          await keys.press(_tab);
          way.add(here());
          final (page, rect) = switch (session.activeField ?? session.selected) {
            final PdfField field => (field.page, field.rect),
            final PlacedItem item => (item.page, item.rect),
            _ => (0, Rect.zero),
          };
          keys.expectInSight(page, rect);
        }
        expect(way, ['name', 'ok', 'yes', 'no', '2', 'island', 'notes', '3', '1']);
        // After the last one it leaves the pages.
        await keys.press(_tab);
        expect(here(), isNull);
        expect(keys.isOnPages, isFalse);
        // And it goes back the same way.
        final back = <String?>[];
        for (var i = 0; i < 10; i++) {
          await keys.press(_tab, held: _shift);
          back.add(here());
        }
        expect(back, ['1', '3', 'notes', 'island', '2', 'no', 'yes', 'ok', 'name', null]);
        expect(keys.isOnPages, isTrue);
        await keys.press(_tab, held: _shift);
        expect(keys.isOnPages, isFalse);

        // A tool that is chosen puts something on the page instead.
        session.chooseTool(SignTool.tick);
        await keys.press(LogicalKeyboardKey.f6);
        await keys.press(_tab);
        await keys.press(_tab, held: _shift);
        expect((here(), session.tool), (null, SignTool.tick));
      });

      testWidgets('the keys reach the buttons, also to move to another page', variant: variant, (
        tester,
      ) async {
        final keys = await open(tester, size: size, fixture: 'form.pdf');
        await keys.choose(SignTool.date);
        await keys.press(_enter);
        expect(keys.item.page, 0);
        await keys.press(LogicalKeyboardKey.f6);
        expect(keys.item.page, 0);
        await keys.press(LogicalKeyboardKey.f6);
        // Back on the pages, where the arrows move it.
        final before = keys.item.position;
        await keys.press(LogicalKeyboardKey.arrowRight);
        expect(keys.item.position.dx, greaterThan(before.dx));

        await keys.press(LogicalKeyboardKey.f6);
        if (find.byTooltip('More for this item').evaluate().isEmpty) {
          await keys.tabTo('Move to another page…');
          await keys.press(_enter);
        } else {
          await keys.tabTo('More for this item');
          await keys.press(_enter);
          await keys.tabTo('Move to another page…');
          await keys.press(_enter);
        }
        await keys.type('3');
        await tester.testTextInput.receiveAction(TextInputAction.done);
        await keys.app.settle();
        expect(keys.item.page, 2);
        keys.expectInSight(2, keys.item.rect);
        // The keys go on with it there.
        final there = keys.item.position;
        await keys.press(LogicalKeyboardKey.arrowDown);
        expect(keys.item.position.dy, closeTo(there.dy + 0.2 * _cm, 0.01));
      });
    });
  }

  testWidgets('a run of moves is one step to undo', variant: onComputer, (tester) async {
    final keys = await open(tester);
    await keys.choose(SignTool.tick);
    await keys.press(_enter);
    final session = keys.session;
    final start = keys.item.rect;
    const pause = Duration(milliseconds: 1500);
    await tester.pump(pause);
    for (var i = 0; i < 5; i++) {
      await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    }
    final first = keys.item.rect;
    await tester.pump(pause);

    // Held down for longer than a run lasts.
    await tester.sendKeyDownEvent(LogicalKeyboardKey.arrowDown);
    for (var i = 0; i < 4; i++) {
      await tester.pump(pause);
      await tester.sendKeyRepeatEvent(LogicalKeyboardKey.arrowDown);
    }
    await tester.sendKeyUpEvent(LogicalKeyboardKey.arrowDown);
    final second = keys.item.rect;
    expect(second.top, closeTo(first.top + 5 * 0.2 * _cm, 0.01));
    await tester.pump(pause);

    await tester.sendKeyEvent(LogicalKeyboardKey.numpadAdd);
    await tester.sendKeyEvent(LogicalKeyboardKey.numpadAdd);
    expect(keys.item.rect.width, closeTo(second.width + 0.2 * _cm, 0.01));

    for (final rect in [second, first, start]) {
      session.undo();
      expect(session.items.single.rect, rect);
    }
    session.undo();
    expect(session.items, isEmpty);
    await tester.pump(pause);
  });

  testWidgets('a key that is held places one thing', variant: onComputer, (tester) async {
    final keys = await open(tester);
    await keys.choose(SignTool.text);
    await tester.sendKeyDownEvent(_enter);
    for (var i = 0; i < 3; i++) {
      await tester.pump(const Duration(milliseconds: 50));
      await tester.sendKeyRepeatEvent(_enter);
    }
    await tester.sendKeyUpEvent(_enter);
    await keys.app.settle(4);
    expect(keys.session.editing, isNotNull);
    await keys.press(_escape);
    // Nothing was typed, so nothing stays.
    expect(keys.session.items, isEmpty);

    // The space does the same as Enter. The second one goes beside the first.
    for (var i = 0; i < 2; i++) {
      await keys.choose(SignTool.cross);
      await keys.press(LogicalKeyboardKey.space);
    }
    final [one, two] = keys.session.items;
    expect(one.rect.overlaps(two.rect), isFalse);
  });

  testWidgets('Escape goes back one thing at a time, to the button of the tool', variant: onComputer, (
    tester,
  ) async {
    final keys = await open(tester);
    await keys.choose(SignTool.cross);
    await keys.press(_escape);
    expect(keys.session.tool, isNull);
    expect(keys.isOnPages, isTrue);
    await keys.press(_escape);
    expect(keys.isOn('Cross'), isTrue);
    await keys.press(_enter);
    await keys.press(_enter);
    expect(keys.session.selected, isNotNull);
    await keys.press(_escape);
    expect(keys.session.selected, isNull);
    expect(keys.isOnPages, isTrue);
    await keys.press(_escape);
    expect(keys.isOn('Cross'), isTrue);
  });

  testWidgets('the pages scroll with the keys', variant: onComputer, (tester) async {
    final keys = await open(tester, fixture: 'form.pdf');
    double top() => keys.viewer.visibleRect.top;
    await keys.press(_escape);
    await keys.press(LogicalKeyboardKey.f6);
    for (final tool in [null, SignTool.tick]) {
      keys.session.chooseTool(tool);
      await keys.press(LogicalKeyboardKey.home);
      final start = top();
      await keys.press(LogicalKeyboardKey.pageDown);
      final down = top();
      expect(down, greaterThan(start + 100));
      await keys.press(LogicalKeyboardKey.pageUp);
      expect(top(), lessThan(down));
      await keys.press(LogicalKeyboardKey.end);
      expect(keys.viewer.pageNumber, 3);
      await keys.press(LogicalKeyboardKey.arrowUp);
      expect(keys.session.items, isEmpty);
    }
    // It goes on the page in sight. The keys can leave it there, and an arrow brings it back.
    await keys.press(LogicalKeyboardKey.end);
    await keys.press(_enter);
    expect(keys.item.page, 2);
    await keys.press(LogicalKeyboardKey.home);
    expect(keys.viewer.pageNumber, 1);
    await keys.press(LogicalKeyboardKey.arrowRight);
    expect(keys.item.page, 2);
    keys.expectInSight(2, keys.item.rect);
    // Lets the app remember the page.
    await keys.app.settle();
  });

  testWidgets('a list in a form opens with Enter, and Tab goes on after it', variant: onComputer, (
    tester,
  ) async {
    final keys = await open(tester, fixture: 'form.pdf', fields: formFields);
    final session = keys.session;
    await keys.press(_escape);
    await keys.press(LogicalKeyboardKey.f6);
    for (var i = 0; i < 20 && session.activeField?.id != 'island'; i++) {
      await keys.press(_tab);
    }
    await keys.press(_enter);
    await keys.tabTo('Addu');
    await keys.press(_enter);
    expect(session.textOf(session.activeField!), 'Addu');
    await keys.press(_tab);
    expect(session.activeField!.id, 'notes');
    await keys.type('Hello');
    expect(session.textOf(session.activeField!), 'Hello');
  });

  for (final (name, size, variant) in [('phone', phone, onAndroid), ('computer', computer, onComputer)]) {
    testWidgets('nothing goes wrong with keys in any order on a $name', variant: variant, (tester) async {
      final keys = await open(tester, size: size, fixture: 'form.pdf', fields: formFields);
      final session = keys.session..chooseSignature(drawing);
      const seed = int.fromEnvironment('seed', defaultValue: 1);
      const count = int.fromEnvironment('taps', defaultValue: 150);
      final random = Random(seed);
      final done = <String>[];
      var most = 0;
      for (var i = 0; i < count; i++) {
        // Buttons outside the tool would close it.
        if (!keys.areOnPages) await keys.press(LogicalKeyboardKey.f6);
        if (session.selected == null && session.activeField == null && random.nextInt(3) == 0) {
          session.chooseTool(SignTool.values[random.nextInt(SignTool.values.length)]);
        }
        final key = [
          ...[_tab, _enter, _escape, LogicalKeyboardKey.space, LogicalKeyboardKey.delete],
          ...[LogicalKeyboardKey.arrowDown, LogicalKeyboardKey.arrowRight, LogicalKeyboardKey.minus],
          ...[LogicalKeyboardKey.pageDown, LogicalKeyboardKey.home, LogicalKeyboardKey.numpadAdd],
        ][random.nextInt(11)];
        // The Control key with Tab goes to another file.
        final held = [null, null, _shift, if (key != _tab) _control].elementAtOrNull(random.nextInt(4));
        done.add('$held $key');
        await keys.press(key, held: held);
        if (random.nextInt(4) == 0 && tester.testTextInput.hasAnyClients) await keys.type('Aishath');
        if (random.nextInt(10) == 0) session.undo();
        // A list of a field is open.
        if (find.byType(SimpleDialog).evaluate().isNotEmpty) await keys.press(_escape);
        expect(tester.takeException(), isNull, reason: 'Seed $seed: ${done.join(', ')}');
        expect(primaryFocus?.context, isNotNull, reason: 'Seed $seed: ${done.join(', ')}');
        for (final item in session.items) {
          final page = Offset.zero & session.pageSize(item.page);
          expect(page.expandToInclude(item.rect), page);
        }
        most = max(most, session.items.length);
      }
      expect(most, greaterThan(3));
      // Lets the app remember the page.
      await keys.app.settle();
    });
  }

  testWidgets('something at the edge of a page stays on it', variant: onComputer, (tester) async {
    final keys = await open(tester);
    await keys.choose(SignTool.tick);
    await keys.press(_enter);
    final page = Offset.zero & keys.session.pageSize(0);
    await keys.press(LogicalKeyboardKey.arrowLeft, held: _shift, times: 20);
    expect(keys.item.rect.left, 0);
    keys.expectInSight(0, keys.item.rect);
    await keys.press(LogicalKeyboardKey.arrowDown, held: _shift, times: 20);
    expect(keys.item.rect.bottom, closeTo(page.bottom, 0.01));
    expect(keys.item.page, 0);
    keys.expectInSight(0, keys.item.rect);
  });

  testWidgets('left stays left in Dhivehi', variant: onComputer, (tester) async {
    final keys = await open(tester, inDhivehi: true);
    await keys.choose(SignTool.tick);
    await keys.press(_enter);
    final left = keys.item.position.dx;
    await keys.press(LogicalKeyboardKey.arrowLeft, times: 5);
    expect(keys.item.position.dx, closeTo(left - _cm, 0.01));
    // As on the screen.
    final shown = tester.getRect(find.byKey(ValueKey('item ${keys.item.id}')));
    expect((shown.center - keys.onScreen(0, keys.item.rect).center).distance, lessThan(1));
  });

  testWidgets('a finger or a mouse sees nothing of the keys', variant: onComputer, (tester) async {
    final keys = await open(tester);
    await keys.app.tapText('Tick');
    expect(find.byType(KeyMark), findsNothing);
    expect(find.text('Tap the page to add ticks'), findsOneWidget);
    await keys.press(LogicalKeyboardKey.arrowDown);
    expect(find.byType(KeyMark), findsOneWidget);
    await tester.tapAt(tester.getCenter(find.byType(PdfViewer)));
    await keys.app.settle(4);
    expect(find.byType(KeyMark), findsNothing);
    // Ticks stay chosen for a finger.
    expect(keys.session.items, hasLength(1));
    expect(keys.session.tool, SignTool.tick);
    expect(keys.session.selected, isNull);
  });

  group('the list of keys', () {
    testWidgets('is there while it is of use', variant: onComputer, (tester) async {
      final keys = await open(tester, size: const Size(1280, 1000));
      final list = find.byType(KeyList);
      expect(list, findsNothing);
      await keys.choose(SignTool.tick);
      expect(list, findsOneWidget);
      expect(find.text('Shift + arrows'), findsOneWidget);
      await keys.press(_enter);
      expect(list, findsOneWidget);
      await keys.press(_escape);
      expect(list, findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('leaves the buttons in reach in a low window', variant: onComputer, (tester) async {
      for (final size in [const Size(1280, 560), const Size(760, 600)]) {
        final keys = await open(tester, size: size, fixture: 'form.pdf', fields: formFields);
        await keys.choose(SignTool.text);
        await keys.press(_enter);
        await keys.type('Aishath');
        await keys.press(_escape);
        expect(find.byType(KeyList).hitTestable(), findsNothing);
        expect(find.text('Shift + arrows').hitTestable(), findsNothing);
        await keys.app.tapText('Move to another page…');
        expect(find.byType(AlertDialog), findsOneWidget);
        await keys.press(_escape);
        expect(tester.takeException(), isNull);
      }
    });

    testWidgets('opens from a button where there is no room for it, and with F1', variant: onComputer, (
      tester,
    ) async {
      await AppTester.loadFonts(tester);
      final keys = await open(tester);
      final list = find.text('Shift + arrows').hitTestable();
      final button = find.byType(KeyListButton);
      await keys.press(_escape);
      expect(button, findsNothing);
      await keys.choose(SignTool.text);
      expect((list.evaluate().length, button.evaluate().length), (1, 0));
      await keys.press(_enter);
      await keys.type('Aishath');
      await keys.press(_escape);
      expect((list.evaluate().length, button.evaluate().length), (0, 1));
      await keys.app.picture('keys button');

      await keys.press(LogicalKeyboardKey.f6);
      await keys.tabTo('Keys');
      await keys.press(_enter);
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(list, findsOneWidget);
      await keys.app.picture('keys dialog');
      await keys.press(_escape);
      expect(find.byType(AlertDialog), findsNothing);
      expect(keys.isOn('Keys'), isTrue);

      // And from the pages, also while typing, which goes on afterwards.
      await keys.press(LogicalKeyboardKey.f6);
      for (final isTyping in [false, true]) {
        if (isTyping) await keys.press(_enter);
        expect(keys.session.editing != null, isTyping);
        await keys.press(LogicalKeyboardKey.f1);
        expect(list, findsOneWidget);
        await keys.press(_escape);
        expect(list, findsNothing);
        expect(keys.session.editing != null, isTyping);
      }
      await keys.type('Aishath Ali');
      expect((keys.item as TextItem).text, 'Aishath Ali');
    });

    for (final (inDhivehi, text) in [(false, 2.0), (true, 1.0), (true, 2.0)]) {
      testWidgets('fits at text size $text${inDhivehi ? ' in Dhivehi' : ''}', variant: onComputer, (
        tester,
      ) async {
        // Or the English letters are wide boxes, until a test in Dhivehi has come first.
        await AppTester.loadFonts(tester);
        final keys = await open(tester, size: const Size(1280, 1700), inDhivehi: inDhivehi, text: text);
        await keys.choose(SignTool.text);
        expect(find.text(keys.app.words.keys).hitTestable(), findsOneWidget);
        await keys.app.picture('keys $text $inDhivehi');
        expect(tester.takeException(), isNull);
        expect(keys.app.cutOff, isEmpty);

        // The button and the window have to fit too.
        tester.view.physicalSize = const Size(760, 600);
        await keys.app.settle();
        await tester.ensureVisible(find.byType(KeyListButton));
        await keys.app.picture('keys button $text $inDhivehi');
        await keys.app.tap(find.byType(KeyListButton));
        expect(find.byType(AlertDialog), findsOneWidget);
        await keys.app.picture('keys dialog $text $inDhivehi');
        expect(tester.takeException(), isNull);
        expect(keys.app.cutOff, isEmpty);
      });
    }

    for (final size in [phone, tablet]) {
      testWidgets('is not on a screen of ${size.width} wide', (tester) async {
        final keys = await open(tester, size: size);
        await keys.choose(SignTool.tick);
        expect(find.byType(KeyList), findsNothing);
        await keys.press(_enter);
        expect(find.byType(KeyList), findsNothing);
      });
    }
  });

  testWidgets('Escape leaves the window for a signature', variant: onComputer, (tester) async {
    final keys = await open(tester);
    await keys.choose(SignTool.signature);
    expect(find.byType(SignaturePage), findsOneWidget);
    await keys.press(_escape);
    expect(find.byType(SignaturePage), findsNothing);
    expect(keys.isOn('Sign'), isTrue);

    await keys.press(_enter);
    await keys.tabTo('Type');
    await keys.press(_enter);
    await keys.type('Aishath');
    // It asks first, as something would be lost.
    await keys.press(_escape);
    expect(find.byType(AlertDialog), findsOneWidget);
    await keys.press(_escape);
    expect(find.byType(AlertDialog), findsNothing);
    expect(find.byType(SignaturePage), findsOneWidget);
  });

  testWidgets('fills in, signs and saves with the keyboard alone', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    final keys = _Keys(app);
    final file = AppTester.read('test/fixtures/form.pdf');
    await app.openFile(file);

    // To the tool, from wherever the focus is.
    await keys.tabTo('Fill in and sign');
    await keys.press(_enter);
    await app.until(() => keys.session.fields.isNotEmpty);
    expect(keys.session.activeField, isNotNull);
    await keys.type('Aishath');
    await keys.press(_tab);
    await keys.press(LogicalKeyboardKey.space);

    await keys.press(_escape);
    await keys.choose(SignTool.text);
    await keys.press(_enter);
    await keys.type('Hello');
    await keys.press(_escape);
    await keys.press(LogicalKeyboardKey.arrowDown, held: _shift, times: 5);
    final text = keys.item.rect;

    await keys.press(_escape);
    await keys.choose(SignTool.signature);
    await keys.tabTo('Type');
    await keys.press(_enter);
    await keys.type('Aishath Ali');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await app.settle(4);
    expect(keys.isOn('Add to the page'), isTrue);
    await keys.press(_enter);
    await waitForSignature(app);
    expect(keys.session.tool, SignTool.signature);
    await keys.press(_enter);
    await keys.press(LogicalKeyboardKey.arrowDown, held: _shift, times: 8);
    final signature = keys.item.rect;
    expect(keys.item, isA<SignatureItem>());

    await keys.press(LogicalKeyboardKey.keyS, held: _control);
    await app.chooseLock();
    await app.until(() => app.files.saved != null);
    final saved = app.files.saved!;
    final fields = (await tester.runAsync(() => realEditor.readFields(saved)))!;
    expect((fields.first.value, fields.last.isChecked), ('Aishath', true));
    // What was placed is where it was moved to, and that was empty before.
    for (final rect in [text, signature]) {
      expect(await tester.runAsync(() => _inkIn(file.bytes, rect)), isFalse);
      expect(await tester.runAsync(() => _inkIn(saved.bytes, rect)), isTrue);
    }
  });
}

/// Whether something dark is inside [rect] on the first page.
Future<bool> _inkIn(Uint8List bytes, Rect rect) async {
  final document = await PdfDocument.openData(bytes);
  final page = document.pages.first;
  final image = (await page.render(
    fullWidth: page.width,
    fullHeight: page.height,
    backgroundColor: 0xffffffff,
  ))!;
  var isFound = false;
  for (var y = rect.top.ceil(); y < rect.bottom.floor(); y++) {
    for (var x = rect.left.ceil(); x < rect.right.floor(); x++) {
      if (image.pixels[(y * image.width + x) * 4 + 1] < 150) isFound = true;
    }
  }
  image.dispose();
  await document.dispose();
  return isFound;
}

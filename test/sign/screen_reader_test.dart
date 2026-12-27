import 'dart:io';
import 'dart:ui' show Tristate;

import 'package:flutter/semantics.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';
import 'fakes.dart';

const _cm = 72 / 2.54;

/// Uses the tool as a screen reader does: with the actions of what it reads out.
class _Reader {
  _Reader(this.app);
  final AppTester app;

  WidgetTester get tester => app.tester;
  SignSession get session => app.controller.work! as SignSession;
  PlacedItem get item => session.selected!;

  /// Not what was said about it a moment ago.
  SemanticsFinder named(Pattern name) => find.semantics.byPredicate(
    (node) =>
        !node.flagsCollection.isLiveRegion &&
        (name is RegExp ? name.hasMatch(node.label) : node.label == name),
  );

  Future<void> tap(Pattern name) async {
    tester.semantics.tap(named(name));
    await app.settle(4);
  }

  Future<void> act(Pattern name, String action) async {
    tester.semantics.customAction(named(name), CustomSemanticsAction(label: action));
    await app.settle(4);
  }

  Future<void> type(String text) async {
    final field = find.semantics.byPredicate(
      (node) => node.flagsCollection.isTextField && node.flagsCollection.isFocused == Tristate.isTrue,
    );
    tester.semantics.setText(field, text);
    await app.settle(4);
  }

  /// What has the focus of the system, where a screen reader goes to.
  String get focused => find.semantics
      .byPredicate((node) => node.flagsCollection.isFocused == Tristate.isTrue)
      .evaluate()
      .single
      .label;

  /// Everything that is read out, in the order of a person who goes from one to the next.
  List<String> get order => [
    for (final node in tester.semantics.simulatedAccessibilityTraversal())
      if (node.label.isNotEmpty) node.label,
  ];

  /// What was said by itself since the last time.
  String get news {
    final isAndroid = Theme.of(tester.element(find.byType(PdfViewer))).platform == TargetPlatform.android;
    final said = tester.takeAnnouncements().map((news) => news.message);
    if (!isAndroid) return said.join('\n');
    // Android wants no messages, and reads out what changes in such a region.
    expect(said, isEmpty);
    final regions = find.semantics.byPredicate(
      (node) => node.flagsCollection.isLiveRegion && node.label.isNotEmpty,
    );
    return [for (final node in regions.evaluate()) node.label.trim()].join('\n');
  }
}

void main() {
  final realEditor = pdfEditor;
  late Directory folder;

  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('sign_reader');
    signatureStore = SignatureStore(folder: () async => folder);
  });
  tearDown(() {
    pdfEditor = realEditor;
    folder.deleteSync(recursive: true);
  });

  Future<_Reader> open(
    WidgetTester tester, {
    Size size = phone,
    String fixture = 'beta.pdf',
    List<PdfField> fields = const [],
    bool inDhivehi = false,
  }) async {
    pdfEditor = FakeEditor(fields: fields);
    final app = await AppTester.start(tester, size: size, inDhivehi: inDhivehi);
    // As the system says it. Set after the start, which sets the others.
    final isAndroid =
        Theme.of(tester.element(find.byType(Navigator).first)).platform == TargetPlatform.android;
    tester.platformDispatcher.accessibilityFeaturesTestValue = FakeAccessibilityFeatures(
      accessibleNavigation: true,
      supportsAnnounce: !isAndroid,
    );
    await app.open(fixture, tool: signTool);
    return _Reader(app);
  }

  /// `9.2 cm from the top, 5 cm from the left`, for the place that something has. The system is in the English of
  /// America here, and hears centimetres all the same.
  String placeOf(PlacedItem item) {
    String cm(double points) => (points / _cm).toStringAsFixed(1).replaceFirst('.0', '');
    return '${cm(item.position.dy)} cm from the top, ${cm(item.position.dx)} cm from the left';
  }

  for (final (name, size, variant) in [
    ('phone', phone, onAndroid),
    ('tablet', tablet, onAndroid),
    ('computer', computer, onComputer),
  ]) {
    group('on a $name', () {
      testWidgets('places a tick, and says where it is after each action', variant: variant, (tester) async {
        final semantics = tester.ensureSemantics();
        final reader = await open(tester, size: size, fixture: 'form.pdf');
        await reader.tap(size == phone ? 'Add ticks' : 'Tick');
        expect(reader.news, contains(size == computer ? '' : 'It goes in the middle of the screen.'));
        // The whole page is the button now, and the first thing to be read there.
        expect(reader.focused, 'Put a tick on page 1');
        final page = reader.named('Put a tick on page 1').evaluate().single;
        expect(page.getSemanticsData().hint, 'It goes in the middle of the screen. Then you can move it.');
        await reader.tap('Put a tick on page 1');
        expect(reader.session.tool, isNull);
        expect(reader.named(RegExp('^Put a tick')), findsNothing);

        String label() => 'Tick on page 1, ${placeOf(reader.item)}';
        expect(reader.focused, label());
        expect(reader.news, label());
        final node = reader.named(label()).evaluate().single;
        expect(node.flagsCollection.isSelected, Tristate.isTrue);
        // Android makes a slider of what has these, and a browser takes the arrow keys away from it.
        final actions = node.getSemanticsData().actions;
        expect(actions & (SemanticsAction.increase.index | SemanticsAction.decrease.index), 0);
        await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
        await expectLater(tester, meetsGuideline(androidTapTargetGuideline));

        for (final (action, by) in [
          ('Move up', const Offset(0, -_cm / 2)),
          ('Move left', const Offset(-_cm / 2, 0)),
          ('Move down', const Offset(0, _cm / 2)),
          ('Move right', const Offset(_cm / 2, 0)),
        ]) {
          final before = reader.item.position;
          await reader.act(label(), action);
          expect((reader.item.position - before - by).distance, lessThan(0.01), reason: action);
          expect(reader.news, placeOf(reader.item), reason: action);
          expect(reader.focused, label());
        }
        final side = reader.item.size.width;
        await reader.act(label(), 'Larger');
        expect(reader.item.size.width, closeTo(side + _cm / 10, 0.01));
        expect(reader.news, '${(reader.item.size.width / _cm).toStringAsFixed(1)} cm wide');
        await reader.act(label(), 'Smaller');
        expect(reader.item.size.width, closeTo(side, 0.01));

        await reader.act(label(), 'Move to another page');
        await reader.type('3');
        await reader.tap('Move');
        expect(reader.item.page, 2);
        expect(reader.focused, 'Tick on page 3, ${placeOf(reader.item)}');
        await reader.act(reader.focused, 'Delete');
        expect(reader.news, contains('It was deleted.'));
        expect(reader.session.items, isEmpty);
        expect(tester.takeException(), isNull);
        semantics.dispose();
      });

      testWidgets('places a text, and types it', variant: variant, (tester) async {
        final semantics = tester.ensureSemantics();
        final reader = await open(tester, size: size);
        await reader.tap(size == phone ? 'Add text' : 'Text');
        await reader.tap('Put a text on page 1');
        expect(reader.news, startsWith('Text on page 1, '));
        // The typing starts at once.
        expect(reader.focused, contains('Text on the page'));
        await reader.type('Aishath');
        reader.session.finishEditing();
        await reader.app.settle(4);
        String label() => 'Text: Aishath on page 1, ${placeOf(reader.item)}';
        expect(reader.focused, label());
        await reader.act(label(), 'Larger');
        expect(reader.news, 'Text size 13');
        await reader.act(label(), 'Edit text');
        await reader.type('Ali');
        expect((reader.item as TextItem).text, 'Ali');
        semantics.dispose();
      });

      testWidgets('signs with a typed name', variant: variant, (tester) async {
        final semantics = tester.ensureSemantics();
        final reader = await open(tester, size: size);
        await reader.tap(size == phone ? 'Add a signature' : 'Sign');
        await reader.tap('Type');
        expect(reader.focused, 'Your name');
        await reader.type('Aishath');
        await reader.tap('Add to the page');
        await waitForSignature(reader.app);
        await reader.app.settle(4);
        expect(reader.focused, 'Put the signature on page 1');
        await reader.tap('Put the signature on page 1');
        expect(reader.item, isA<SignatureItem>());
        expect(reader.focused, 'Signature on page 1, ${placeOf(reader.item)}');
        final width = reader.item.size.width;
        await reader.act(reader.focused, 'Smaller');
        expect(reader.item.size.width, closeTo(width - _cm / 2, 0.01));
        semantics.dispose();
      });
    });
  }

  testWidgets('everything is read by page, and from top to bottom', (tester) async {
    final semantics = tester.ensureSemantics();
    final reader = await open(tester, fixture: 'form.pdf', fields: formFields);
    final session = reader.session;
    for (final (page, point) in [
      (1, const Offset(300, 60)),
      (0, const Offset(300, 500)),
      (0, const Offset(300, 192)),
    ]) {
      session
        ..chooseTool(SignTool.cross)
        ..placeAt(page, point);
    }
    await reader.app.settle(4);
    int at(Pattern name) {
      final index = reader.order.indexWhere((label) => label.startsWith(name));
      expect(index, isNonNegative, reason: '$name');
      return index;
    }

    final places = [
      // The viewer reads out the words of the page first, and none of it hides what lies over it.
      ...['Page 1', 'Line 1:', 'Line 12:', 'Put a cross on page 1', 'name', 'ok'],
      ...[RegExp(r'Cross on page 1, 6\.\d cm'), 'choice', 'Island', 'Notes'],
      ...[RegExp(r'Cross on page 1, 17\.\d cm'), 'Page 2', 'Put a cross on page 2', 'Cross on page 2'],
    ].map(at).toList();
    expect(places, orderedEquals([...places]..sort()));
    semantics.dispose();
  });

  testWidgets('a small thing is easy to find, and never hides the one beside it', (tester) async {
    final semantics = tester.ensureSemantics();
    final reader = await open(tester);
    final session = reader.session..chooseTool(SignTool.tick);
    for (final point in [const Offset(300, 200), const Offset(300, 500), const Offset(300, 518)]) {
      session.placeAt(0, point);
    }
    session.chooseTool(null);
    await reader.app.settle(4);
    final [alone, one, two] = [
      for (final id in [1, 2, 3]) tester.getRect(find.byKey(ValueKey('area $id'))),
    ];
    expect(alone.shortestSide, greaterThanOrEqualTo(48));
    expect(one.overlaps(two), isFalse);
    // They are drawn in their own size.
    expect(tester.getSize(find.byKey(const ValueKey('item 1'))).width, lessThan(20));
    semantics.dispose();
  });

  testWidgets('speaks Dhivehi, where left stays left', (tester) async {
    final semantics = tester.ensureSemantics();
    final reader = await open(tester, inDhivehi: true);
    final words = reader.app.words;
    await reader.tap(words.addTicks);
    await reader.tap(words.placeOn('tick', 1));
    final left = reader.item.position.dx;
    await reader.act(reader.focused, words.moveLeft);
    expect(reader.item.position.dx, closeTo(left - _cm / 2, 0.01));
    expect(reader.focused, contains(words.itemTick));
    semantics.dispose();
  });
}

import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/home/home_page.dart';
import 'package:pdf_app/read_aloud/speaker.dart';
import 'package:pdf_app/scan/scan_review.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';

import '../app_tester.dart';
import '../read_aloud/fake_speaker.dart';

/// The main screens. Each has other things that can have the focus.
final _screens = <String, Future<void> Function(AppTester app)>{
  'home': (_) async {},
  for (final view in HomeView.values)
    'home with an open file, ${view.name}': (app) async {
      await app.open('form.pdf');
      app.workspace.show(null);
      app.tester.widget<HomePage>(find.byType(HomePage, skipOffstage: false)).view.value = view;
    },
  // On a phone it has a note above the bar.
  'a form': (app) => app.open('form.pdf'),
  'two files': (app) async {
    await app.open('beta.pdf');
    await app.open('form.pdf');
  },
  'a changed file': (app) async {
    await app.openFile(AppTester.read('test/fixtures/beta.pdf'), isNew: true);
  },
  'one page at a time': (app) async {
    await app.open('form.pdf');
    app.controller.reader!.showOnePage(true);
  },
  'search': (app) async {
    await app.open('form.pdf');
    app.controller.reader!.search();
  },
  'reading aloud': (app) async {
    await app.open('form.pdf');
    app.controller.reader!.toggleReadAloud();
  },
  'all tools': (app) async {
    await app.open('form.pdf');
    app.controller.toggleAllTools();
  },
  // A phone has these in windows of their own.
  for (final list in SideList.values)
    'the list ${list.name}': (app) async {
      await app.open('form.pdf');
      app.controller.showSideList(list);
    },
  for (final (name, tool) in [
    ('comment', commentTool),
    ('sign', signTool),
    ('arrange', arrangeTool),
    ('crop', cropTool),
    ('shrink', shrinkTool),
    ('protect', protectTool),
    ('export', exportTool),
    ('scan review', scanReviewTool),
  ])
    'the tool $name': (app) => app.open('form.pdf', tool: tool),
};

const _keys = [
  LogicalKeyboardKey.pageDown,
  LogicalKeyboardKey.pageUp,
  LogicalKeyboardKey.end,
  LogicalKeyboardKey.home,
  LogicalKeyboardKey.arrowDown,
  LogicalKeyboardKey.arrowUp,
  LogicalKeyboardKey.arrowLeft,
  LogicalKeyboardKey.arrowRight,
];

/// Everything that Tab can go to.
List<FocusNode> get _controls => [
  for (final node in FocusManager.instance.rootScope.traversalDescendants)
    if (node is! FocusScopeNode && node.context != null) node,
];

/// What a person would call it.
String _nameOf(FocusNode control) {
  final context = control.context!;
  final names = [
    context.findAncestorWidgetOfExactType<Tooltip>()?.message,
    for (final text
        in find
            .descendant(of: find.byElementPredicate((e) => e == context), matching: find.byType(Text))
            .evaluate())
      (text.widget as Text).data,
    context.widget.runtimeType,
  ];
  return names.nonNulls.join(', ');
}

void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    createSpeaker = () => FakeSpeaker();
    folder = Directory.systemTemp.createTempSync('every_control');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      ..setMockMethodCallHandler(
        const MethodChannel('plugins.flutter.io/path_provider'),
        (call) async => folder.path,
      )
      // Nobody scans anything.
      ..setMockMethodCallHandler(const MethodChannel('paper_scanner'), (call) async => null);
  });
  tearDown(() => folder.deleteSync(recursive: true));

  for (final (devices, variant) in [
    ({'phone': phone, 'tablet': tablet}, onAndroid),
    ({'computer': computer}, onComputer),
  ]) {
    testWidgets(
      'no key does harm on any control of a ${devices.keys.join(' or a ')}',
      variant: variant,
      timeout: const Timeout(Duration(minutes: 30)),
      (tester) async {
        // The space presses a button. That does the same on every screen, so once is enough.
        final pressed = <String>{};
        for (final MapEntry(key: device, value: size) in devices.entries) {
          for (final MapEntry(key: screen, value: show) in _screens.entries) {
            Future<void> start() async {
              // Or a window that is open over the app would stay.
              await tester.pumpWidget(const SizedBox());
              final app = await AppTester.start(tester, size: size);
              app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
              await show(app);
              await app.settle(2);
            }

            Future<void> press(FocusNode control, LogicalKeyboardKey key) async {
              final name = _nameOf(control);
              control.requestFocus();
              await tester.pump();
              await tester.sendKeyEvent(key);
              await tester.pump(const Duration(milliseconds: 200));
              final problem = tester.takeException();
              if (problem != null) fail('$device, $screen, ${key.keyLabel} on $name:\n$problem');
            }

            await start();
            var controls = _controls;
            expect(controls, isNotEmpty);
            for (final control in controls) {
              for (final key in _keys) {
                // An arrow can choose something else, which has other controls.
                if (control.context!.mounted) await press(control, key);
              }
            }
            for (var i = 0; i < controls.length; i++) {
              if (!listEquals(controls, _controls)) {
                await start();
                controls = _controls;
                if (i >= controls.length) break;
              }
              if (pressed.add(_nameOf(controls[i]))) await press(controls[i], LogicalKeyboardKey.space);
            }
          }
        }
        // Lets what the last button has started come to its end.
        await tester.pumpWidget(const SizedBox());
      },
    );
  }
}

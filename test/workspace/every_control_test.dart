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

extension on AppTester {
  /// Like [until], but goes on at once.
  Future<void> waitFor(bool Function() isThere) async {
    for (var i = 0; i < 500 && !isThere(); i++) {
      await settle(1);
    }
  }

  /// Like [open], but waits only until the pages are there.
  Future<void> show(String fixture, {bool isNew = false}) async {
    final home = tester.element(find.byType(IndexedStack).first);
    final last = workspace.active;
    workspace.open(home, AppTester.read('test/fixtures/$fixture'), isNew: isNew).ignore();
    await waitFor(() => workspace.active != last && find.byType(FileScope).evaluate().isNotEmpty);
    await waitFor(() => controller.reader != null);
  }

  Future<void> showHome(HomeView view) async {
    final file = workspace.tabs.single.file;
    bool isStarred() => workspace.recentFiles.findMarked(file.mark)!.isStarred;
    await waitFor(() => workspace.recentFiles.files.isNotEmpty);
    // One view has a file with a star.
    if (view == HomeView.files && !isStarred()) {
      workspace.setStarred(file, true).ignore();
      await waitFor(isStarred);
    }
    workspace.show(null);
    tester.widget<HomePage>(find.byType(HomePage, skipOffstage: false)).view.value = view;
  }
}

typedef _Step = Future<void> Function(AppTester app);

/// The main screens of a device. Each has other things that can have the focus.
///
/// Those that begin with the same step are together. The app shows one after the other.
List<(_Step, Map<String, _Step>)> _screensOf(Size device) {
  Future<void> openForm(AppTester app) => app.show('form.pdf');
  Future<void> nothing(AppTester app) async {}
  return [
    (nothing, {'home': nothing}),
    (
      openForm,
      {
        for (final view in HomeView.values)
          // A computer searches at home.
          if (view != HomeView.search || device != computer)
            'home with an open file, ${view.name}': (app) => app.showHome(view),
      },
    ),
    (
      openForm,
      {
        // On a phone it has a note above the bar.
        'a form': nothing,
        // A phone has these in windows of their own.
        if (device != phone)
          for (final list in SideList.values)
            'the list ${list.name}': (app) async => app.controller.showSideList(list),
      },
    ),
    // The others show one at a time.
    if (device == computer) ((app) => app.show('beta.pdf'), {'two files': openForm}),
    ((app) => app.show('beta.pdf', isNew: true), {'a changed file': nothing}),
    (openForm, {'one page at a time': (app) async => app.controller.reader!.showOnePage(true)}),
    (openForm, {'search': (app) async => app.controller.reader!.search()}),
    (openForm, {'reading aloud': (app) async => app.controller.reader!.toggleReadAloud()}),
    (openForm, {'all tools': (app) async => app.controller.toggleAllTools()}),
    (
      openForm,
      {
        for (final (name, tool) in [
          ('comment', commentTool),
          ('sign', signTool),
          ('edit', editTool),
          ('arrange', arrangeTool),
          ('crop', cropTool),
          ('shrink', shrinkTool),
          ('protect', protectTool),
          ('export', exportTool),
          ('scan review', scanReviewTool),
        ])
          'the tool $name': (app) async => app.controller.open(tool).ignore(),
      },
    ),
  ];
}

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
  final context = control.context! as Element;
  final names = [
    context.findAncestorWidgetOfExactType<Tooltip>()?.message,
    for (final element in collectAllElementsFrom(context, skipOffstage: true))
      if (element.widget case Text(:final data)) data,
    context.widget.runtimeType,
  ];
  return names.nonNulls.join(', ');
}

/// The names of everything that Tab can go to.
List<String> get _names => [for (final control in _controls) _nameOf(control)];

void main() {
  late Directory place;
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    createSpeaker = () => FakeSpeaker();
    place = Directory.systemTemp.createTempSync('every_control');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      ..setMockMethodCallHandler(
        const MethodChannel('plugins.flutter.io/path_provider'),
        (call) async => folder.path,
      )
      // Nobody scans anything.
      ..setMockMethodCallHandler(const MethodChannel('paper_scanner'), (call) async => null);
  });
  tearDown(() => place.deleteSync(recursive: true));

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
        late AppTester app;
        for (final MapEntry(key: device, value: size) in devices.entries) {
          for (final (open, screens) in _screensOf(size)) {
            Future<void> start() async {
              // Or a window that is open over the app would stay.
              await tester.pumpWidget(const SizedBox());
              // Nothing is left of the last time.
              folder = place.createTempSync();
              app = await AppTester.start(tester, size: size);
              app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
              await open(app);
            }

            await start();
            for (final MapEntry(key: screen, value: show) in screens.entries) {
              // What the screen has when it has just been opened.
              var names = const <String>[];
              var hasWork = false;
              bool isAsBefore() => listEquals(_names, names) && app.workspace.hasUnsavedWork == hasWork;

              Future<void> press(LogicalKeyboardKey key, String about) async {
                await tester.sendKeyEvent(key);
                await tester.pump(const Duration(milliseconds: 200));
                final problem = tester.takeException();
                if (problem != null) fail('$device, $screen, ${key.keyLabel} $about:\n$problem');
              }

              Future<void> pressOn(FocusNode control, LogicalKeyboardKey key) async {
                final name = _nameOf(control);
                control.requestFocus();
                await tester.pump();
                await press(key, 'on $name');
              }

              /// Waits until nothing new has come for a while.
              Future<void> look() async {
                for (var calm = 0, i = 0; calm < 8 && i < 200; calm++, i++) {
                  await app.settle(1);
                  if (isAsBefore()) continue;
                  names = _names;
                  hasWork = app.workspace.hasUnsavedWork;
                  calm = 0;
                }
              }

              Future<void> startAgain() async {
                await start();
                await show(app);
                for (var i = 0; i < 8 && !isAsBefore(); i++) {
                  await app.settle(1);
                }
                if (!isAsBefore()) await look();
              }

              await show(app);
              await look();
              expect(names, isNotEmpty);
              for (final control in _controls) {
                for (final key in _keys) {
                  // An arrow can choose something else, which has other controls.
                  if (control.context!.mounted) await pressOn(control, key);
                }
              }
              if (!isAsBefore()) await startAgain();
              while (true) {
                final next = _controls.where((control) => !pressed.contains(_nameOf(control))).firstOrNull;
                if (next == null) break;
                final name = _nameOf(next);
                pressed.add(name);
                await pressOn(next, LogicalKeyboardKey.space);
                // Closes a menu, a window or a question.
                if (!isAsBefore()) await press(LogicalKeyboardKey.escape, 'after $name');
                if (!isAsBefore()) await startAgain();
              }
            }
          }
        }
        // Lets what the last button has started come to its end.
        await tester.pumpWidget(const SizedBox());
      },
    );
  }
}

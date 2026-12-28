import 'dart:io';
import 'dart:math';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/read_aloud/speaker.dart';

import 'app_tester.dart';
import 'read_aloud/fake_speaker.dart';

/// How many things each run does. For a release: `--dart-define=taps=2000`.
const _taps = int.fromEnvironment('taps', defaultValue: 120);

/// The first of the runs. Another number gives other taps, and the same number the same ones.
const _seed = int.fromEnvironment('seed', defaultValue: 1);

/// Uses the app without any sense, as a child would. Whatever happens, nothing may go wrong.
void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    createSpeaker = () => FakeSpeaker();
    folder = Directory.systemTemp.createTempSync('random');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  for (final (index, (name, size, system)) in [
    ('phone', phone, TargetPlatform.android),
    ('tablet', tablet, TargetPlatform.android),
    ('computer', computer, TargetPlatform.linux),
  ].indexed) {
    testWidgets(
      'random taps on a $name',
      variant: TargetPlatformVariant.only(system),
      timeout: const Timeout(Duration(minutes: 30)),
      (tester) async {
        // The app can be in Dhivehi after a while, and the boxes that tests draw instead of letters are much wider.
        await AppTester.loadFonts(tester);
        final random = Random(_seed + index);
        final app = await AppTester.start(tester, size: size, text: random.nextBool() ? 1 : 1.5);
        final names = [
          'form.pdf',
          'beta.pdf',
          'engine/pictures.pdf',
          'engine/commented.pdf',
          'engine/turned.pdf',
        ];
        app.files.chosen = [for (final name in names) AppTester.read('test/fixtures/$name')];
        await app.open('form.pdf');
        final done = <String>[];
        // Only this says which widget it was.
        final problems = <FlutterErrorDetails>[];
        final report = FlutterError.onError!;
        FlutterError.onError = (problem) {
          problems.add(problem);
          report(problem);
        };
        try {
          for (var i = 0; i < _taps; i++) {
            done.add(await _doSomething(tester, random));
            await app.settle(2);
            if (tester.takeException() != null) {
              final last = done.skip(max(0, done.length - 15)).join('\n');
              fail(
                'Seed ${_seed + index}, after ${done.length} steps. The last ones:\n$last\n${problems.first}',
              );
            }
            if (find.byType(Scaffold).evaluate().isEmpty) fail('The app is gone after:\n${done.join('\n')}');
          }
        } finally {
          FlutterError.onError = report;
        }
        // Lets waiting work end.
        await app.settle();
      },
    );
  }
}

Future<String> _doSomething(WidgetTester tester, Random random) async {
  final screen = Offset.zero & tester.view.physicalSize;
  Offset anywhere() => Offset(random.nextDouble() * screen.width, random.nextDouble() * screen.height);
  // Buttons most of the time, because most other places do nothing.
  final buttons = find
      .byWidgetPredicate((widget) => widget is InkResponse && widget.onTap != null)
      .hitTestable();
  final count = buttons.evaluate().length;
  switch (random.nextInt(10)) {
    case 0:
      final from = anywhere(), to = anywhere();
      await tester.dragFrom(from, to - from);
      return 'drag from $from to $to';
    case 1:
      final place = anywhere();
      await tester.tapAt(place);
      return 'tap at $place';
    case 2:
      final fields = find.byType(EditableText).hitTestable();
      if (fields.evaluate().isEmpty) continue button;
      final text = ['', '7', 'Aishath', 'ދިވެހި', '1-3, 9', 'x' * 300][random.nextInt(6)];
      await tester.enterText(fields.first, text);
      return 'type "$text"';
    case 3 when random.nextInt(3) == 0:
      await tester.binding.handlePopRoute();
      return 'go back';
    case 4 when random.nextInt(3) == 0:
      tester.view.physicalSize = tester.view.physicalSize.flipped;
      return 'turn the screen';
    button:
    case _:
      if (count == 0) return 'nothing to press';
      final button = buttons.at(random.nextInt(count));
      final label = find.descendant(of: button, matching: find.byType(Text));
      final icon = find.descendant(of: button, matching: find.byType(Icon));
      final name = label.evaluate().isNotEmpty
          ? tester.widget<Text>(label.first).data
          : icon.evaluate().isNotEmpty
          ? '${tester.widget<Icon>(icon.first).icon}'
          : 'without a name';
      await tester.tapAt(tester.getCenter(button));
      return 'press $name';
  }
}

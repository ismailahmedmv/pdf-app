import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/home/icon_shortcuts.dart';
import 'package:pdf_app/scan/no_scanner_page.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  final messenger = TestWidgetsFlutterBinding.ensureInitialized().defaultBinaryMessenger;
  const scanner = MethodChannel('paper_scanner');

  /// Plays the system side.
  String? chosen;
  var names = <List<Object?>>[];
  setUp(() {
    chosen = null;
    names = [];
    messenger
      ..setMockMethodCallHandler(iconShortcutsChannel, (call) async {
        if (call.method == 'name') {
          names.add(call.arguments as List);
          return null;
        }
        final shortcut = chosen;
        chosen = null;
        return shortcut;
      })
      ..setMockMethodCallHandler(
        scanner,
        (call) async => call.method == 'scan' ? throw PlatformException(code: 'no_play_services') : null,
      );
  });
  tearDown(
    () => messenger
      ..setMockMethodCallHandler(iconShortcutsChannel, null)
      ..setMockMethodCallHandler(scanner, null),
  );

  /// Holds the icon and taps the shortcut, while the app is open.
  Future<void> use(AppTester app, String shortcut) async {
    chosen = shortcut;
    await messenger.handlePlatformMessage(
      iconShortcutsChannel.name,
      iconShortcutsChannel.codec.encodeMethodCall(const MethodCall('chosen')),
      (_) {},
    );
    await app.settle();
  }

  List<String> open(AppTester app) => [for (final tab in app.workspace.tabs) tab.file.file.name];

  testWidgets('the shortcuts are in the language of the app', variant: onAndroid, (tester) async {
    await AppTester.start(tester);
    expect(names, [
      [
        ['scan', 'Scan paper'],
        ['open', 'Open a PDF'],
        ['sign', 'Fill in and sign'],
      ],
    ]);
    readingMemory.changeSettings((old) => old.copyWith(language: AppLanguage.dhivehi)).ignore();
    await tester.pumpAndSettle();
    final words = lookupWords(AppLanguage.dhivehi.locale!);
    expect(names.last, [
      ['scan', words.toolScan],
      ['open', words.openPdf],
      ['sign', words.toolSign],
    ]);
  });

  testWidgets('Windows gets those that work without a scanner', variant: onWindows, (tester) async {
    await AppTester.start(tester);
    expect(names, [
      [
        ['open', 'Open a PDF'],
        ['sign', 'Fill in and sign'],
      ],
    ]);
  });

  testWidgets('Linux has them in its own file, in both languages', variant: onComputer, (tester) async {
    await AppTester.start(tester);
    expect(names, isEmpty);
    const id = 'io.github.ismailahmedmv.pdfapp';
    final groups = File('linux/packaging/$id.desktop').readAsStringSync().trim().split('\n\n');
    final shortcuts = [...IconShortcut.values.where((shortcut) => shortcut.isOnComputers)];
    expect(groups.first, contains('\nActions=${[for (final s in shortcuts) '${s.name};'].join()}'));
    final dhivehi = lookupWords(AppLanguage.dhivehi.locale!);
    final english = lookupWords(AppLanguage.english.locale!);
    expect(groups.skip(1), [
      for (final shortcut in shortcuts)
        [
          '[Desktop Action ${shortcut.name}]',
          'Name=${shortcut.label(english)}',
          'Name[dv]=${shortcut.label(dhivehi)}',
          'Icon=$id',
          'Exec=pdf_app --shortcut=${shortcut.name}',
        ].join('\n'),
    ]);
  });

  test('the arguments of the app can have one', () {
    expect(IconShortcut.among(['--shortcut=open']), IconShortcut.open);
    expect(IconShortcut.among(['--verbose', '--shortcut=sign']), IconShortcut.sign);
    for (final arguments in [
      <String>[],
      ['open'],
      ['--shortcut='],
      ['--shortcut=delete'],
      // No computer has a scanner.
      ['--shortcut=scan'],
    ]) {
      expect(IconShortcut.among(arguments), isNull, reason: '$arguments');
    }
  });

  testWidgets('one on a computer opens the window for a file', variant: onComputer, (tester) async {
    final app = await AppTester.start(
      tester,
      size: computer,
      shortcut: IconShortcut.open,
      chosen: [AppTester.read('test/fixtures/form.pdf')],
    );
    await app.settle();
    expect(open(app), ['form.pdf']);
    expect(app.controller.tool, isNull);
  });

  testWidgets('one on a computer asks for the form to sign', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer, shortcut: IconShortcut.sign);
    await app.settle();
    expect(find.text(app.words.promiseSign), findsOneWidget);
    app.files.chosen = [AppTester.read('test/fixtures/form.pdf')];
    await app.tapText(app.words.browseDevice);
    expect(open(app), ['form.pdf']);
    expect(app.controller.tool, signTool);
  });

  testWidgets('one starts the app with the window for a file', variant: onAndroid, (tester) async {
    chosen = 'open';
    // The window is not there before the app is.
    final app = await AppTester.start(tester);
    expect(open(app), isEmpty);
    app.files.chosen = [AppTester.read('test/fixtures/form.pdf')];
    await use(app, 'open');
    expect(open(app), ['form.pdf']);
  });

  testWidgets('scanning starts at once', variant: onAndroid, (tester) async {
    chosen = 'scan';
    final app = await AppTester.start(tester);
    await app.settle();
    expect(find.byType(NoScannerPage), findsOneWidget);
    // Once more, from the page that the first one has opened.
    await use(app, 'scan');
    expect(find.byType(NoScannerPage), findsOneWidget);
  });

  testWidgets('a form is chosen for signing', variant: onAndroid, (tester) async {
    chosen = 'sign';
    final app = await AppTester.start(tester);
    await app.settle();
    expect(find.text(app.words.promiseSign), findsOneWidget);
    app.files.chosen = [AppTester.read('test/fixtures/form.pdf')];
    await app.tapText(app.words.browseDevice);
    expect(open(app), ['form.pdf']);
    expect(app.controller.tool, signTool);
  });

  testWidgets('an open file makes room, but not without a word about its changes', variant: onAndroid, (
    tester,
  ) async {
    final app = await AppTester.start(tester);
    await app.open('form.pdf', tool: cropTool);
    (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
    await app.settle();
    app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
    await use(app, 'open');
    expect(open(app), ['form.pdf'], reason: 'the person has not answered');
    await app.tapText(app.words.cancel);
    expect(open(app), ['form.pdf']);
    // Nothing to ask when the person turns back in the window for files.
    app.files.chosen = null;
    await use(app, 'open');
    expect(open(app), ['form.pdf']);
    expect(find.text(app.words.throwAway), findsNothing);
  });

  testWidgets('a list of files to combine does not go away without a question', variant: onAndroid, (
    tester,
  ) async {
    final app = await AppTester.start(tester);
    app.files.chosen = [AppTester.read('test/fixtures/form.pdf'), AppTester.read('test/fixtures/beta.pdf')];
    await app.tapText(app.words.startJoin);
    await use(app, 'open');
    expect(find.text(app.words.openClosesOthers), findsOneWidget);
    await app.tapText(app.words.notNow);
    expect(find.text(app.words.toolCombine), findsWidgets);
    expect(open(app), isEmpty);
    await use(app, 'open');
    await app.tapText(app.words.goOn);
    expect(open(app), ['form.pdf']);
  });

  testWidgets('a name that nobody knows does nothing', variant: onAndroid, (tester) async {
    final app = await AppTester.start(tester);
    app.files.chosen = [AppTester.read('test/fixtures/form.pdf')];
    await use(app, 'delete');
    expect(open(app), isEmpty);
    expect(tester.takeException(), isNull);
  });
}

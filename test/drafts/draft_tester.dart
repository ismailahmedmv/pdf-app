import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/drafts/draft_keeper.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/reading_memory.dart';

import '../app_tester.dart';

/// The app with a private folder on disk, which can be stopped at any moment.
class DraftTester {
  DraftTester(this.tester);
  final WidgetTester tester;
  late AppTester app;
  late Directory _device;

  static const _channel = MethodChannel('plugins.flutter.io/path_provider');

  Future<AppTester> start({
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    _use(Directory.systemTemp.createTempSync('device'));
    return _start(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
  }

  void _use(Directory device) {
    _device = device;
    final messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      ..setMockMethodCallHandler(_channel, (_) async => device.path);
    addTearDown(() {
      messenger.setMockMethodCallHandler(_channel, null);
      if (device.existsSync()) device.deleteSync(recursive: true);
    });
  }

  Future<AppTester> _start({
    required Size size,
    required double text,
    required bool isDark,
    required bool inDhivehi,
  }) async {
    // What a stopped app was doing never ends.
    DraftKeeper.running.clear();
    app = await AppTester.start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    readingMemory = ReadingMemory();
    await rest();
    return app;
  }

  /// The system stops the app at this very moment, and the person starts it again. What the old one still writes comes
  /// too late, because the new one has the files as they are now.
  Future<AppTester> stopAndStart({
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    final device = Directory.systemTemp.createTempSync('device');
    copy(_device, device);
    if (tester.binding.lifecycleState == AppLifecycleState.paused) show();
    await tester.pumpWidget(const SizedBox());
    await rest();
    _use(device);
    return _start(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
  }

  /// Copies all files as they are at one moment. The app may just be busy with one of them, and does no more until this
  /// ends.
  static void copy(Directory from, Directory to) {
    List<(String, DateTime)> look() => [
      for (final entry in from.listSync(recursive: true)) (entry.path, entry.statSync().modified),
    ];
    for (var isWhole = false; !isWhole;) {
      for (final entry in to.listSync()) {
        entry.deleteSync(recursive: true);
      }
      final before = look();
      try {
        for (final (path, modified) in before) {
          final place = p.join(to.path, p.relative(path, from: from.path));
          if (FileSystemEntity.isDirectorySync(path)) {
            Directory(place).createSync(recursive: true);
          } else {
            File(place)
              ..createSync(recursive: true)
              ..writeAsBytesSync(File(path).readAsBytesSync())
              ..setLastModifiedSync(modified);
          }
        }
        isWhole = listEquals(look(), before);
      } on PathNotFoundException {
        // It was deleted meanwhile.
      }
    }
  }

  /// Lets files on the device answer, one step at a time, and the screen follow. No timer of the app ends meanwhile.
  Future<void> rest([int rounds = 60]) => _rest(rounds, tester.pump);

  /// Goes on while the app keeps work, because a busy computer can take long to lock and to write a file.
  Future<void> _rest(int rounds, Future<void> Function() follow) async {
    for (var i = 0; i < rounds || DraftKeeper.running.isNotEmpty && i < 3000; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 3)));
      await follow();
    }
  }

  /// The person does nothing for a while.
  Future<void> wait([Duration time = const Duration(seconds: 2)]) async {
    await tester.pump(time);
    await rest();
  }

  /// Another app comes in front of this one, such as a call.
  Future<void> hide() async {
    hideOnly();
    // Nothing is drawn meanwhile.
    await _rest(60, tester.idle);
  }

  /// The same without waiting for what the app does then.
  void hideOnly() {
    for (final state in [AppLifecycleState.inactive, AppLifecycleState.hidden, AppLifecycleState.paused]) {
      tester.binding.handleAppLifecycleStateChanged(state);
    }
  }

  void show() {
    for (final state in [AppLifecycleState.hidden, AppLifecycleState.inactive, AppLifecycleState.resumed]) {
      tester.binding.handleAppLifecycleStateChanged(state);
    }
  }

  /// A file beside the drafts.
  String read(String name) => File(p.join(_device.path, name)).readAsStringSync();

  Directory get folder => Directory(p.join(_device.path, 'drafts'));

  List<File> get files => [
    if (folder.existsSync())
      for (final entry in folder.listSync(recursive: true))
        if (entry is File) entry,
  ];

  /// The files on disk that the next start would offer to go on with.
  int get drafts => files.where((file) => p.basename(file.path) == 'draft.json').length;

  Future<void> goOn([String? name]) async {
    final tabs = app.workspace.tabs.length;
    await app.tap(name == null ? find.text('Go on') : find.bySemanticsLabel('Go on with $name'));
    await rest();
    // The file opens, or something says why not.
    await app.until(
      () => app.workspace.tabs.length > tabs || find.byType(SnackBar).evaluate().isNotEmpty || isAsked,
    );
  }

  bool get isAsked =>
      find.byWidgetPredicate((widget) => widget is Dialog || widget is AlertDialog).evaluate().isNotEmpty;

  /// Turns the first page of the open file and keeps all others.
  Future<void> turnPage() async {
    final file = app.controller.file.file;
    final count = app.controller.file.document.pages.length;
    pdfEditor
        .arrange(
          sources: [file],
          pages: [
            for (var page = 0; page < count; page++)
              PagePick(source: 0, page: page, quarterTurns: page == 0 ? 1 : 0),
          ],
        )
        .then((bytes) => app.controller.keep(file.copyWith(bytes: bytes), 'turned'))
        .ignore();
    await app.until(() => !identical(app.controller.file.file, file));
    await rest();
  }

  List<int> get turns => [for (final page in app.controller.file.document.pages) page.rotation.index];

  Uint8List fixture(String name) => AppTester.read('test/fixtures/$name').bytes;
}

extension Shown on AppTester {
  List<String> get names => [for (final tab in workspace.tabs) tab.file.file.name];
}

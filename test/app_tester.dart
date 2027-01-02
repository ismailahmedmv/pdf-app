import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/icon_shortcuts.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/sign/details_store.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/computer_bar.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdf_app/workspace/workspace.dart';
import 'package:pdfrx/pdfrx.dart';

import 'reader/memory_storage.dart';

const phone = Size(390, 844);
const smallPhone = Size(320, 568);
const tablet = Size(820, 1180);
const computer = Size(1280, 800);

/// For a test on a computer. A test without it is on an Android device.
const onComputer = TargetPlatformVariant({TargetPlatform.linux});
const onWindows = TargetPlatformVariant({TargetPlatform.windows});
const onAndroid = TargetPlatformVariant({TargetPlatform.android});

/// The kinds of screen on which the parts of the app are looked at in Dhivehi.
const dhivehiScreens = [
  ('phone', phone, 1.0, onAndroid),
  ('small phone', smallPhone, 2.0, onAndroid),
  ('tablet', tablet, 1.0, onAndroid),
  ('large text tablet', tablet, 2.0, onAndroid),
  ('computer', computer, 1.0, onComputer),
  ('small window', Size(760, 600), 2.0, onComputer),
];

/// Stands in for the system: its windows to choose files, its share sheet and its printers.
class FakeFileService extends FileService {
  @override
  bool canShare = true;

  /// What the person chooses next. Null when they turn back.
  List<PdfFile>? chosen;
  bool fails = false;

  /// What the person calls a file in the window for saving. Null when they leave the name as it is.
  String? typedName;

  /// What happened: 'save', 'share' or 'print' with the name of the file.
  final done = <String>[];
  PdfFile? saved;
  PdfFile? shared;
  PdfFile? printed;
  Rect? shareOrigin;

  void _do(String action, PdfFile file) {
    if (fails) throw StateError('failed');
    done.add('$action ${file.name}');
  }

  @override
  Future<PdfFile?> pickPdf() async => chosen?.first;

  @override
  Future<List<PdfFile>> pickPdfs({bool allowMultiple = true}) async => chosen ?? const [];

  @override
  Future<void> share(PdfFile file, {Rect? origin}) async {
    shareOrigin = origin;
    _do('share', shared = file);
  }

  @override
  Future<String?> saveCopy(PdfFile file) async {
    _do('save', saved = file);
    return typedName ?? file.name;
  }

  @override
  Future<void> printPdf(PdfFile file) async => _do('print', printed = file);

  @override
  bool canSaveFiles = true;

  /// Files of any kind that were saved or shared.
  final files = <PdfFile>[];

  @override
  Future<String?> saveFile(String name, Uint8List bytes, {required String mimeType}) async {
    final file = PdfFile(name: name, bytes: bytes);
    _do('save $mimeType', file);
    files.add(file);
    return typedName ?? name;
  }

  @override
  Future<bool> saveFiles(Stream<PdfFile> files, {required String mimeType}) async {
    await for (final file in files) {
      _do('save $mimeType', file);
      this.files.add(file);
    }
    return true;
  }

  @override
  Future<void> shareFiles(Stream<PdfFile> files, {required String mimeType, Rect? origin}) async {
    shareOrigin = origin;
    for (final file in await files.toList()) {
      _do('share $mimeType', file);
      this.files.add(file);
    }
  }

  @override
  Future<List<PdfFile>> pickPictures() async => chosen ?? const [];
}

/// Runs the whole app in a test, the way a person uses it.
class AppTester {
  AppTester._(this.tester, this.files, this.workspace);
  final WidgetTester tester;
  final FakeFileService files;
  final Workspace workspace;

  /// Call this in `setUpAll`.
  static Future<void> prepare() async {
    TestWidgetsFlutterBinding.ensureInitialized();
    Pdfrx.cacheDirectoryPath = Directory.systemTemp.createTempSync('app_test').path;
    await pdfrxFlutterInitialize();
  }

  /// Starts the app on its home screen. [text] is how large the person has set the letters. A device [inDhivehi] has
  /// its own letters, because the boxes that tests draw instead are much wider. Another window of the app would have the
  /// same [storage]. The person has chosen a language before, unless the app is to ask for it with [asksLanguage]. In the
  /// window for a file they take [chosen].
  static Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
    MemoryStorage? storage,
    bool asksLanguage = false,
    IconShortcut? shortcut,
    List<PdfFile>? chosen,
  }) async {
    final files = fileService = FakeFileService()..chosen = chosen;
    addTearDown(() => fileService = const FileService());
    // Its queue would make the next test wait for this one, which has ended.
    addTearDown(() => detailsStore = DetailsStore());
    final kept = storage ?? MemoryStorage();
    if (!asksLanguage) kept.texts.putIfAbsent('reading_settings.json', () => '{"language":"device"}');
    readingMemory = ReadingMemory(storage: kept);
    // Like `main`, which starts without them too.
    await readingMemory.settings().then((_) {}, onError: (_) {});
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    tester.platformDispatcher
      ..textScaleFactorTestValue = text
      ..platformBrightnessTestValue = isDark ? Brightness.dark : Brightness.light
      ..localesTestValue = inDhivehi ? const [Locale('dv', 'MV'), Locale('en')] : const [Locale('en', 'US')];
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearAllTestValues);
    // Before anything is laid out: the height of a row is not measured again for letters that come later.
    if (inDhivehi || _takesPictures) await loadFonts(tester);
    final workspace = Workspace(recentFiles: RecentFiles(memory: readingMemory));
    await tester.pumpWidget(
      RepaintBoundary(
        key: const ValueKey('screen'),
        child: PdfApp(
          workspace: workspace,
          incomingFiles: IncomingFiles(arguments: const []),
          shortcut: shortcut,
        ),
      ),
    );
    final app = AppTester._(tester, files, workspace);
    await app.settle(4);
    // The home screen waits for the list of recent files and shows unfinished work when it has been found. A busy
    // computer can take long to read both.
    for (var i = 0; i < 500 && !(workspace.recentFiles.isLoaded && workspace.drafts.isLoaded); i++) {
      await app.settle(1);
    }
    // Then the button to open a file leaves its place over the list.
    if (workspace.drafts.unfinished.isNotEmpty) await app.settle(4);
    return app;
  }

  static PdfFile read(String path, {String? password}) =>
      PdfFile(name: path.split('/').last, bytes: File(path).readAsBytesSync(), password: password);

  /// Lets PDFium's worker answer and the screen follow.
  Future<void> settle([int rounds = 12]) async {
    for (var i = 0; i < rounds; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  /// Like [settle], for work that takes long on a busy computer, such as locking a file.
  Future<void> until(bool Function() isDone) async {
    for (var i = 0; i < 500 && !isDone(); i++) {
      await settle(1);
    }
    await settle();
  }

  /// Opens a file from `test/fixtures`, and [tool] on it.
  Future<void> open(String fixture, {DocumentTool? tool, QuickTool? start}) async {
    await openFile(read('test/fixtures/$fixture'));
    if (tool == null) return;
    // Not awaited here and below, because the app may have a question first.
    controller.open(tool, start: start).ignore();
    await settle();
  }

  /// See `Workspace.open` for [isNew].
  Future<void> openFile(PdfFile file, {bool isNew = false}) async {
    workspace.open(tester.element(find.byType(IndexedStack).first), file, isNew: isNew).ignore();
    await settle();
  }

  /// The texts of the app in the language that it is in now.
  Words get words => tester.element(find.byType(Navigator).first).words;

  /// The open file in sight.
  FileController get controller => tester.widget<FileScope>(find.byType(FileScope).last).controller;

  Future<void> tap(Finder finder) async {
    // A busy computer can take longer to show it.
    if (finder.evaluate().isEmpty) await until(() => finder.evaluate().isNotEmpty);
    await tester.ensureVisible(finder);
    await tester.pump();
    await tester.tap(finder);
    await settle();
  }

  Future<void> tapText(String text) => tap(find.text(text));

  /// Taps the button with this tooltip.
  Future<void> tapButton(String tooltip) => tap(find.byTooltip(tooltip));

  /// Saves a copy of the changed file in sight, with the button in the bar or in the strip below the pages. Where there
  /// is little room, the bar shows only an icon.
  Future<void> saveCopy() {
    final text = find.text('Save a copy');
    return tap(text.evaluate().isEmpty ? find.byTooltip('Save a copy') : text.first);
  }

  /// The same for a form with answers, which asks whether to lock them.
  Future<void> saveForm({bool locks = false}) async {
    await saveCopy();
    await chooseLock(locks: locks);
  }

  Future<void> chooseLock({bool locks = false}) async {
    await until(() => find.text(words.lockAnswersTitle).evaluate().isNotEmpty);
    await tapText(locks ? words.lockAnswers : words.answersStayOpen);
    await settle();
  }

  /// Opens this tool, or all of them, from the bar of a computer. Where there is little room, it shows only icons. Letters
  /// need more of it when [loadFonts] was not called.
  Future<void> tapInBar(String label) {
    Finder inBar(Finder button) => find.descendant(of: find.byType(ComputerBar), matching: button);
    final text = inBar(find.text(label));
    return tap(text.evaluate().isEmpty ? inBar(find.byTooltip(label)) : text);
  }

  static const _takesPictures = bool.fromEnvironment('screens');

  /// Saves what is on the screen as `build/screens/<name>.png`, to look at. Does nothing unless the test runs with
  /// `--dart-define=screens=true`, because the letters of another system look different.
  Future<void> picture(String name) async {
    if (!_takesPictures) return;
    // Tests draw shadows as thick lines, and a ribbon over the corner.
    debugDisableShadows = false;
    WidgetsApp.debugAllowBannerOverride = false;
    tester.binding.reassembleApplication().ignore();
    await settle(4);
    final boundary = tester.renderObject<RenderRepaintBoundary>(find.byKey(const ValueKey('screen')));
    await tester.runAsync(() async {
      final image = await boundary.toImage(pixelRatio: 1.5);
      final png = (await image.toByteData(format: ui.ImageByteFormat.png))!;
      image.dispose();
      File('build/screens/$name.png')
        ..createSync(recursive: true)
        ..writeAsBytesSync(png.buffer.asUint8List());
    });
    debugDisableShadows = true;
    WidgetsApp.debugAllowBannerOverride = true;
  }

  /// The Dhivehi texts that end in dots, or have a word on two lines, because there is no room for them. Names of files
  /// may do that.
  List<String> get cutOff => [
    for (final paragraph in tester.renderObjectList<RenderParagraph>(find.byType(RichText)))
      if (paragraph.text.toPlainText() case final text
          when (paragraph.didExceedMaxLines ||
                  paragraph.softWrap &&
                      paragraph.getMinIntrinsicWidth(double.infinity) > paragraph.size.width + 1) &&
              text.contains(RegExp('[\u0780-\u07b1]')) &&
              !text.contains('.pdf'))
        text,
  ];

  static bool _hasFonts = false;

  /// Tests draw every letter as a wide box, unless the letters are loaded. For a test of what fits.
  static Future<void> loadFonts(WidgetTester tester) async {
    if (_hasFonts) return;
    _hasFonts = true;
    await tester.runAsync(() async {
      final flutter = File(Platform.resolvedExecutable).parent.path.split('/bin/cache/').first;
      final material = '$flutter/bin/cache/artifacts/material_fonts';
      final fonts = {
        // The second one is what Windows has. Lines that were on a page already get the last two.
        for (final family in ['Roboto', 'Segoe UI', 'Arial', 'serif'])
          family: [
            for (final weight in ['Regular', 'Medium', 'Bold']) '$material/Roboto-$weight.ttf',
          ],
        'MaterialIcons': ['$material/MaterialIcons-Regular.otf'],
        'Noto Sans Thaana': ['assets/fonts/NotoSansThaana-Regular.ttf'],
        'Noto Sans Arabic': ['assets/fonts/NotoSansArabic-Regular.ttf'],
      };
      for (final MapEntry(key: family, value: names) in fonts.entries) {
        final loader = FontLoader(family);
        for (final name in names) {
          loader.addFont(File(name).readAsBytes().then((bytes) => bytes.buffer.asByteData()));
        }
        await loader.load();
      }
    });
  }
}

// Uses the real app and the real PDF engine on whatever device it runs on:
//
//   flutter test integration_test -d <device>
//
// Only the system's own windows for choosing and saving files are left out,
// because a test cannot press their buttons.
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/edit/edit_layer.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/open_with.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/icon_shortcuts.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/workspace.dart';
import 'package:pdfrx/pdfrx.dart';

import '../test/reader/memory_storage.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();
  late _Files files;
  late RecentFiles recentFiles;

  setUpAll(pdfrxFlutterInitialize);
  setUp(() async {
    fileService = files = _Files(PdfFile(name: 'lease.pdf', bytes: _lease()));
    // Beside the app's own list and settings, which stay as they are.
    final folder = Directory(p.join((await getApplicationSupportDirectory()).path, 'try_out'));
    readingMemory = ReadingMemory(storage: MemoryStorage());
    recentFiles = RecentFiles(directory: await folder.create(recursive: true), memory: readingMemory);
    addTearDown(() async {
      await recentFiles.close();
      await folder.delete(recursive: true);
    });
  });

  testWidgets('shows a PDF and remembers it', (tester) async {
    await _openFile(tester, recentFiles);
    await _until(tester, 'the page is drawn', () async => await _redShare(tester) > 0.01);
    await _until(tester, 'the page number shows', () async {
      return find.bySemanticsLabel(RegExp('^Page 1 of 2')).evaluate().isNotEmpty;
    });

    await _tap(tester, find.byTooltip('Back'), orElse: find.byTooltip('Close lease.pdf'));
    await _until(tester, 'the file is in the list', () async {
      return find.byTooltip('More for lease.pdf').evaluate().isNotEmpty;
    });
    final copy = await recentFiles.open(recentFiles.files.single);
    expect(copy!.bytes, files.toOpen.bytes);
  });

  testWidgets('fills in and signs a PDF', (tester) async {
    await _openFile(tester, recentFiles);
    await _openTool(tester, 'Fill in and sign');
    final page = find.byType(PageOverlay);
    await _until(tester, 'the page is ready', () async => page.evaluate().isNotEmpty);
    Offset onPage(double x, double y) =>
        tester.getTopLeft(page.first) + Offset(x, y) * tester.widget<PageOverlay>(page.first).scale;

    await _tapAt(tester, onPage(200, 130));
    // The field has a text box all along. The tap puts it to use, if the tool has not done so by itself.
    await _until(tester, 'typing starts', () async {
      return tester.widget<EditableText>(find.byType(EditableText).first).focusNode.hasFocus;
    });
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    await tester.pump();
    // The keyboard of a phone and a tablet hides the other tools.
    if (!ScreenKind.hasWindows) await _tap(tester, find.byTooltip('Hide the keyboard'));

    await _tap(tester, find.byTooltip('Add a signature'), orElse: find.text('Sign'));
    await _tap(tester, find.text('Type'));
    await tester.enterText(find.byType(TextField).last, 'Aishath');
    await tester.pump();
    await _tap(tester, find.text('Add to the page'));
    await _until(tester, 'the page is back', () async => page.evaluate().isNotEmpty);
    await _tapAt(tester, onPage(200, 230));
    await _until(tester, 'the signature is placed', () async {
      return find.byKey(const ValueKey('item 1')).evaluate().isNotEmpty;
    });

    final locked = await _save(tester, files, answer: 'Lock the answers');
    expect(await pdfEditor.readFields(locked), isEmpty);
    expect(await _ink(locked, const Rect.fromLTRB(100, 180, 300, 280)), greaterThan(50));
    // The open file is still a form, and not saved yet.
    files.saved = null;
    final saved = await _save(tester, files, answer: 'Keep the form');
    expect((await pdfEditor.readFields(saved)).single.value, 'Aishath');
    expect(await _ink(files.toOpen, const Rect.fromLTRB(100, 180, 300, 280)), 0);
    expect(await _ink(saved, const Rect.fromLTRB(100, 180, 300, 280)), greaterThan(50));
  });

  testWidgets('types in a line that is on the page already', (tester) async {
    await _openFile(tester, recentFiles);
    await _openTool(tester, 'Edit');
    final layer = find.byWidgetPredicate((widget) => widget is EditLayer && widget.page == 0);
    await _until(tester, 'the line is found', () async {
      if (layer.evaluate().isEmpty) return false;
      return tester.widget<EditLayer>(layer).session.itemsOn(0)?.lines.singleOrNull?.text == 'Lease';
    });
    await _tapAt(
      tester,
      tester.getTopLeft(layer) + const Offset(75, 53) * tester.widget<EditLayer>(layer).scale,
    );
    await _until(tester, 'typing starts', () async {
      final text = find.byType(EditableText);
      return text.evaluate().isNotEmpty && tester.widget<EditableText>(text).focusNode.hasFocus;
    });
    await tester.enterText(find.byType(EditableText), 'Lease for the boat');
    await tester.pump();
    await _tap(tester, find.byTooltip('Finish typing'), orElse: find.text('Finish typing'));

    final saved = await _save(tester, files);
    expect((await pdfEditor.readPageItems(saved, 0)).lines.single.text, 'Lease for the boat');
    final document = await PdfDocument.openData(saved.bytes);
    expect((await document.pages.first.loadText())!.fullText, contains('Lease for the boat'));
    await document.dispose();
    const before = Rect.fromLTRB(48, 40, 104, 70), beside = Rect.fromLTRB(110, 40, 300, 70);
    expect(await _ink(saved, before), greaterThan(50));
    expect(await _ink(files.toOpen, beside), 0);
    expect(await _ink(saved, beside), greaterThan(50));
  });

  testWidgets('turns and deletes pages', (tester) async {
    await _openFile(tester, recentFiles);
    await _openTool(tester, 'Arrange pages');
    await _tap(tester, find.bySemanticsLabel('Page 1'));
    await _scrollTo(tester, find.text('Turn right'));
    await _tap(tester, find.byTooltip('Turn right'), orElse: find.text('Turn right'));
    await _tap(tester, find.bySemanticsLabel('Page 1'));
    await _tap(tester, find.bySemanticsLabel('Page 2'));
    await _scrollTo(tester, find.text('Delete'));
    await _tap(tester, find.byTooltip('Delete'), orElse: find.text('Delete'));
    final document = await PdfDocument.openData((await _save(tester, files)).bytes);
    expect([for (final page in document.pages) page.size], [const Size(500, 400)]);
    await document.dispose();
  });

  testWidgets('the window refuses a title that is not a text', skip: !_canRefuseTitle, (tester) async {
    const window = MethodChannel('app_window');
    for (final arguments in [
      null,
      {'title': null},
      {'title': 1},
      {'name': 'lease.pdf'},
    ]) {
      await expectLater(window.invokeMethod<void>('setTitle', arguments), throwsA(isA<PlatformException>()));
    }
  });

  testWidgets('Windows offers the app for PDFs until that is turned off', skip: !Platform.isWindows, (
    tester,
  ) async {
    Future<String> registry(String key) async =>
        '${(await Process.run('reg', ['query', 'HKCU\\Software\\$key', '/s'])).stdout}';
    const list = r'Classes\.pdf\OpenWithProgids';
    const id = 'io.github.ismailahmedmv.pdfapp';

    // Whoever runs this may use the app too.
    final before = await OpenWith.read();
    addTearDown(() => OpenWith.turn(on: before!.isOn));
    await OpenWith.turn(on: false);
    final others = await registry(list);
    expect(others, isNot(contains(id)));

    await OpenWith.turn(on: true);
    expect((await OpenWith.read())!.isOn, isTrue);
    expect(await registry(list), contains(id));
    expect(
      await registry('Classes\\$id.pdf.1'),
      contains('${p.basename(Platform.resolvedExecutable)}" "%1"'),
    );
    expect(await registry('RegisteredApplications'), contains(id));

    await OpenWith.turn(on: false);
    expect((await OpenWith.read())!.isOn, isFalse);
    expect(await registry(list), others);
    expect(await registry('RegisteredApplications'), isNot(contains(id)));
    expect(await registry(id), isNot(contains(id)));
  });

  testWidgets('Windows takes the shortcuts for the icon', skip: !Platform.isWindows, (tester) async {
    // Fails when Windows refuses them.
    await nameIconShortcuts(lookupWords(const Locale('en')));
    final lists = Directory(
      p.join(Platform.environment['APPDATA']!, r'Microsoft\Windows\Recent\CustomDestinations'),
    );
    bool has(String text) => lists.listSync().whereType<File>().any(
      // Two bytes for each letter.
      (file) => latin1.decode(file.readAsBytesSync()).contains(text.split('').join('\x00')),
    );
    for (final text in ['--shortcut=open', '--shortcut=sign', 'Open a PDF', 'Fill in and sign']) {
      expect(has(text), isTrue, reason: text);
    }
  });
}

/// A Mac shows no name then, and a phone has no such window.
final _canRefuseTitle = Platform.isWindows || Platform.isLinux;

class _Files extends FileService {
  _Files(this.toOpen);
  final PdfFile toOpen;
  PdfFile? saved;

  @override
  Future<List<PdfFile>> pickPdfs({bool allowMultiple = true}) async => [toOpen];

  @override
  Future<String?> saveCopy(PdfFile file) async {
    saved = file;
    return file.name;
  }
}

Future<void> _openFile(WidgetTester tester, RecentFiles recentFiles) async {
  // Whatever an earlier test left open goes away with its key.
  await tester.pumpWidget(
    PdfApp(
      key: UniqueKey(),
      workspace: Workspace(recentFiles: recentFiles),
      incomingFiles: IncomingFiles(arguments: const []),
    ),
  );
  await tester.pumpAndSettle();
  // Every test is the first start of the app.
  await _tap(tester, find.text('English'));
  await _tap(tester, find.text('Open a PDF'));
}

/// A computer has the tool in the bar at the top. A phone and a tablet have it in the quick bar or among all tools.
Future<void> _openTool(WidgetTester tester, String name) async {
  final inBar = find.byTooltip(name), inList = find.text(name);
  await _until(tester, 'the bars show', () async => find.byTooltip('Search').evaluate().isNotEmpty);
  if (inBar.hitTestable().evaluate().isEmpty && inList.hitTestable().evaluate().isEmpty) {
    await _tap(tester, find.byTooltip('All tools'), orElse: find.text('All tools'));
    await _until(tester, 'the tools show', () async => inList.evaluate().isNotEmpty);
    await tester.ensureVisible(inList.first);
  }
  await _tap(tester, inBar, orElse: inList);
}

/// In a small window, a tool's panel has more buttons than it can show at once.
Future<void> _scrollTo(WidgetTester tester, Finder finder) async {
  await _until(tester, '$finder is there', () async => finder.evaluate().isNotEmpty);
  await tester.ensureVisible(finder.first);
  await tester.pump();
}

/// Puts the work into the file, where that is a step of its own, and saves the file.
/// A form with answers asks whether to lock them, which gets this [answer].
Future<PdfFile> _save(WidgetTester tester, _Files files, {String? answer}) async {
  if (find.text('Done').hitTestable().evaluate().isNotEmpty) await _tap(tester, find.text('Done'));
  await _tap(tester, find.text('Save a copy'));
  if (answer != null) await _tap(tester, find.text(answer));
  await _until(tester, 'the copy is saved', () async => files.saved != null);
  return files.saved!;
}

Future<void> _until(WidgetTester tester, String what, Future<bool> Function() isTrue) async {
  final watch = Stopwatch()..start();
  while (!await isTrue()) {
    if (watch.elapsed > const Duration(seconds: 60)) {
      fail('Waited a minute for this: $what\n${_whatShows(tester)}');
    }
    await tester.pump(const Duration(milliseconds: 100));
  }
}

/// To find out from a log what went wrong on a device that nobody can look at.
String _whatShows(WidgetTester tester) {
  final view = tester.view;
  final buttons = [
    for (final tooltip in tester.widgetList<Tooltip>(find.byType(Tooltip).hitTestable())) tooltip.message,
  ];
  final texts = [for (final text in tester.widgetList<Text>(find.byType(Text).hitTestable())) text.data];
  return 'Screen: ${view.physicalSize / view.devicePixelRatio}, '
      'covered by the keyboard: ${view.viewInsets.bottom / view.devicePixelRatio}, '
      'focus: ${FocusManager.instance.primaryFocus}\n'
      'Buttons: ${buttons.nonNulls.join(', ')}\n'
      'Texts: ${texts.nonNulls.join(', ')}';
}

/// Taps the first of [finder], or of [orElse] where a wide screen has another control.
Future<void> _tap(WidgetTester tester, Finder finder, {Finder? orElse}) async {
  Finder? shown() => [
    finder.hitTestable(),
    ?orElse?.hitTestable(),
  ].where((finder) => finder.evaluate().isNotEmpty).firstOrNull;
  await _until(tester, '$finder can be tapped', () async => shown() != null);
  await _tapAt(tester, tester.getCenter(shown()!.first));
}

/// Taps, and then waits as a person would: until a page has slid in, and until the tap cannot become a double tap.
///
/// A text box waits for a second tap before it takes the focus, and would undo what is pressed before that.
Future<void> _tapAt(WidgetTester tester, Offset place) async {
  await tester.tapAt(place);
  for (var i = 0; i < 8; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

/// The part of the screen that has the colour of the box on the first page.
Future<double> _redShare(WidgetTester tester) async {
  final view = tester.binding.renderViews.first;
  final layer = view.debugLayer! as OffsetLayer;
  final image = await layer.toImage(view.paintBounds);
  final pixels = (await image.toByteData(format: ui.ImageByteFormat.rawRgba))!.buffer.asUint8List();
  image.dispose();
  var red = 0;
  for (var i = 0; i < pixels.length; i += 4) {
    if (pixels[i] > 200 && pixels[i + 1] < 60 && pixels[i + 2] < 60) red++;
  }
  return red / (pixels.length / 4);
}

/// How many dark pixels the first page has in [area], in points from its top left.
Future<int> _ink(PdfFile file, Rect area) async {
  final document = await PdfDocument.openData(file.bytes);
  final image = (await document.pages.first.render(backgroundColor: 0xffffffff))!;
  var count = 0;
  for (var y = area.top.toInt(); y < area.bottom; y++) {
    for (var x = area.left.toInt(); x < area.right; x++) {
      final i = (y * image.width + x) * 4;
      if (image.pixels[i] + image.pixels[i + 1] + image.pixels[i + 2] < 300) count++;
    }
  }
  image.dispose();
  await document.dispose();
  return count;
}

/// Two pages of 400 by 500 points. The first has a field called "name" and a red box at the top.
Uint8List _lease() {
  String stream(String text) => '<</Length ${text.length}>>stream\n$text\nendstream';
  final objects = [
    '<</Type/Catalog/Pages 2 0 R/AcroForm<</Fields[5 0 R]/DR<</Font<</Helv 6 0 R>>>>/DA(/Helv 12 Tf 0 g)>>>>',
    '<</Type/Pages/Count 2/Kids[3 0 R 4 0 R]/MediaBox[0 0 400 500]/Resources<</Font<</Helv 6 0 R>>>>>>',
    '<</Type/Page/Parent 2 0 R/Contents 7 0 R/Annots[5 0 R]>>',
    '<</Type/Page/Parent 2 0 R/Contents 8 0 R>>',
    '<</Type/Annot/Subtype/Widget/FT/Tx/T(name)/F 4/P 3 0 R/Rect[100 360 300 380]/DA(/Helv 12 Tf 0 g)>>',
    '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>',
    stream('BT /Helv 20 Tf 50 440 Td (Lease) Tj ET 1 0 0 rg 20 465 360 25 re f'),
    stream('BT /Helv 20 Tf 50 440 Td (Second page) Tj ET'),
  ];
  final text = StringBuffer('%PDF-1.7\n');
  final offsets = <int>[];
  for (final (i, object) in objects.indexed) {
    offsets.add(text.length);
    text.write('${i + 1} 0 obj\n$object\nendobj\n');
  }
  final table = text.length;
  text.write('xref\n0 ${objects.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    text.write('${'$offset'.padLeft(10, '0')} 00000 n \n');
  }
  text.write('trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return ascii.encode(text.toString());
}

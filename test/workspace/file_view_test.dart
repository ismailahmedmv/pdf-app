import 'dart:async';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/reader/reader_view.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdf_app/workspace/file_view.dart';
import 'package:pdf_app/workspace/quick_bar.dart';
import 'package:pdf_app/workspace/side_panel.dart';
import 'package:pdf_app/workspace/tool_frame.dart';
import 'package:pdf_app/workspace/tool_work.dart';
import 'package:pdf_app/workspace/working_file.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

/// Turns all pages a quarter for every step.
class _Turns extends ChangeNotifier implements ToolWork {
  _Turns(this.file);
  final PdfFile file;
  int steps = 0;
  bool fails = false;
  Object? error;

  /// Finishing waits for this, for a file that takes long.
  Completer<void>? isSlow;
  int finishes = 0;

  void turn([int by = 1]) {
    steps += by;
    notifyListeners();
  }

  @override
  bool get canUndo => steps > 0;
  @override
  bool get canRedo => false;
  @override
  void undo() => turn(-1);
  @override
  void redo() {}
  @override
  bool get hasChanges => steps > 0;
  @override
  String get change => 'turned';

  @override
  ToolDraft? get draft => null;
  @override
  Future<void> goOnWith(ToolDraft draft) async {}

  @override
  Future<PdfFile?> finish() async {
    finishes++;
    await isSlow?.future;
    if (error != null) throw error!;
    if (fails) return null;
    final bytes = await pdfEditor.arrange(
      sources: [file],
      pages: [PagePick(source: 0, page: 0, quarterTurns: steps)],
    );
    return file.copyWith(bytes: bytes);
  }
}

late _Turns _work;

/// The ways in which the open tool was asked to start.
final _starts = <QuickTool>[];

class _TurnPage extends StatefulWidget {
  const _TurnPage(this.file, this.start);
  final WorkingFile file;
  final QuickTool? start;

  @override
  State<_TurnPage> createState() => _TurnPageState();
}

class _TurnPageState extends State<_TurnPage> {
  @override
  void initState() {
    super.initState();
    _work = _Turns(widget.file.file);
    _starts.clear();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_starts.isEmpty) _follow();
  }

  @override
  void didUpdateWidget(_TurnPage old) {
    super.didUpdateWidget(old);
    if (old.start != widget.start) _follow();
  }

  void _follow() {
    if (widget.start == null) return;
    _starts.add(widget.start!);
    FileController.of(context).showQuickTool(widget.start);
  }

  @override
  Widget build(BuildContext context) => ToolFrame(
    title: 'Turn',
    work: _work,
    bar: TextButton(onPressed: _work.turn, child: const Text('Turn now')),
    panel: TextButton(onPressed: _work.turn, child: const Text('Turn now')),
    child: const SizedBox.expand(),
  );
}

final _turnTool = DocumentTool(
  ToolGroup.pages,
  Icons.abc,
  (_) => 'Turn',
  (_) => '',
  (file, start) => _TurnPage(file, start),
);

class _EndlessShare extends FakeFileService {
  int shares = 0;

  @override
  Future<void> share(PdfFile file, {Rect? origin}) {
    shares++;
    return Completer<void>().future;
  }
}

/// Has nothing but a choice to make.
final _nameTool = DocumentTool(
  ToolGroup.save,
  Icons.abc,
  (_) => 'Name',
  (_) => '',
  (file, _) => PanelTool(
    title: 'Name',
    actions: [FilledButton(onPressed: () {}, child: const Text('Use this name'))],
    child: const TextField(),
  ),
  isPanel: true,
);

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> start(WidgetTester tester, {Size size = phone}) async {
    final app = await AppTester.start(tester, size: size);
    await app.open('beta.pdf', tool: _turnTool);
    return app;
  }

  testWidgets('Done keeps the work in the file, which can be undone and saved', (tester) async {
    final app = await start(tester);
    await app.tapText('Turn now');
    expect(app.controller.file.isChanged, isFalse);
    await app.tapText('Done');
    expect(find.text('Turn now'), findsNothing);
    final file = app.controller.file;
    expect(file.isChanged, isTrue);
    expect(file.document.pages.first.rotation.index, 1);

    app.controller.undo();
    await app.settle();
    expect(file.isChanged, isFalse);
    expect(find.text('Save a copy'), findsNothing);
    app.controller.redo();
    await app.settle();
    await app.saveCopy();
    expect(app.files.done, ['save beta turned.pdf']);
    expect(file.isChanged, isFalse);
    expect(find.text('beta turned'), findsOneWidget);
    // Nothing is left to ask about.
    await app.tapButton('Back');
    expect(app.workspace.tabs, isEmpty);
  });

  testWidgets('leaving a tool or a file with work in it asks first', (tester) async {
    final app = await start(tester);
    await app.tapText('Turn now');
    await app.tapButton('Close without keeping');
    await app.tapText('Keep working');
    expect(_work.steps, 1);
    await app.tapText('Done');
    // The system's way back closes the file.
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(find.text('Save your changes?'), findsOneWidget);
    await app.tapText('Cancel');
    expect(app.workspace.tabs, hasLength(1));
    await app.tapButton('Back');
    await app.tapText('Throw away');
    expect(app.workspace.tabs, isEmpty);
    expect(app.files.done, isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a tool stays open when its work cannot be finished', (tester) async {
    final app = await start(tester);
    _work.fails = true;
    await app.tapText('Turn now');
    await app.tapText('Done');
    expect(find.text('Turn now'), findsOneWidget);
    expect(app.controller.file.isChanged, isFalse);
  });

  testWidgets('on a computer, saving and other tools take the work along', variant: onComputer, (
    tester,
  ) async {
    final app = await start(tester, size: computer);
    await app.tapText('Turn now');
    expect(find.widgetWithText(FilledButton, 'Save a copy'), findsOneWidget);
    await app.tapInBar('Fill in and sign');
    expect(app.controller.tool, signTool);
    expect(app.controller.file.isChanged, isTrue);
    await app.controller.finishTool();
    await app.settle();
    await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyS);
    await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    await app.settle();
    expect(app.files.done, ['save beta turned.pdf']);
    expect(find.text('beta turned.pdf'), findsOneWidget);
  });

  testWidgets('a computer keeps several files open and asks for each', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await app.tapText('Turn now');
    await app.open('form.pdf');
    expect(app.workspace.tabs, hasLength(2));
    await app.tapButton('Close beta.pdf');
    expect(find.text('Save your changes?'), findsOneWidget);
    await app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Save a copy')));
    expect(app.files.done, ['save beta turned.pdf']);
    expect(app.workspace.tabs.single.file.file.name, 'form.pdf');
  });

  testWidgets('a file that is not allowed to change says so', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('engine/restricted.pdf', tool: arrangeTool);
    expect(find.text('The owner has limited this file'), findsOneWidget);
    await app.tapText('Go back');
    expect(app.controller.tool, isNull);
  });

  // Quick taps, slow work and exceptions

  testWidgets('one thing happens at a time', (tester) async {
    final app = await start(tester);
    await app.tapText('Turn now');
    _work.isSlow = Completer();
    await tester.tap(find.text('Done'));
    await tester.tap(find.text('Done'));
    await app.settle();
    expect(find.text('Making your changes…'), findsOneWidget);
    // Neither a button below the cover, nor a key, nor the way back.
    await tester.tap(find.byTooltip('Close without keeping'), warnIfMissed: false);
    await _press(app, LogicalKeyboardKey.keyS);
    await tester.binding.handlePopRoute();
    expect(await app.controller.saveCopy(), isFalse);
    await app.settle();
    expect(app.workspace.tabs, hasLength(1));
    expect(find.byType(AlertDialog), findsNothing);
    _work.isSlow!.complete();
    await app.settle();
    expect(_work.finishes, 1);
    expect(find.text('Making your changes…'), findsNothing);
    expect(app.controller.tool, isNull);
    expect(app.controller.file.document.pages.first.rotation.index, 1);
    expect(app.files.done, isEmpty);
    // The keys work again.
    await _press(app, LogicalKeyboardKey.keyS);
    expect(app.files.done, ['save beta turned.pdf']);
  });

  testWidgets(
    'a file that is closed while something is made asks afterwards, and once',
    variant: onComputer,
    (tester) async {
      final app = await start(tester, size: computer);
      await app.tapText('Turn now');
      _work.isSlow = Completer();
      app.controller.finishTool().ignore();
      await app.settle();
      // The tabs are above the cover.
      await tester.tap(find.byTooltip('Close beta.pdf'));
      await tester.tap(find.byTooltip('Close beta.pdf'));
      await app.settle();
      expect(app.workspace.tabs, hasLength(1));
      expect(find.byType(AlertDialog), findsNothing);
      _work.isSlow!.complete();
      await app.settle();
      expect(find.text('Save your changes?'), findsOneWidget);
      await app.tapText('Cancel');
      expect(find.byType(AlertDialog), findsNothing);
      expect(app.controller.file.isChanged, isTrue);
      await app.tapButton('Close beta.pdf');
      await app.tapText('Throw away');
      expect(app.workspace.tabs, isEmpty);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('a second quick tap does not share, open a tool or ask twice', (tester) async {
    final app = await AppTester.start(tester);
    final files = fileService = _EndlessShare();
    await app.open('beta.pdf');
    await tester.tap(find.byTooltip('Share'));
    await tester.tap(find.byTooltip('Share'));
    await tester.pump();
    expect(files.shares, 1);
    // Some systems never say that their window was closed. The app goes on.
    await tester.pump(const Duration(seconds: 2));
    app.controller.open(_turnTool).ignore();
    app.controller.open(_nameTool).ignore();
    await app.settle();
    expect(app.controller.tool, _turnTool);
    await app.tapText('Turn now');
    await tester.tap(find.byTooltip('Close without keeping'));
    await tester.tap(find.byTooltip('Close without keeping'), warnIfMissed: false);
    await app.settle();
    expect(find.byType(AlertDialog), findsOneWidget);
    await app.tapText('Throw away');
    expect(app.controller.tool, isNull);
  });

  testWidgets('a tool that breaks keeps its work and says so', (tester) async {
    final app = await start(tester);
    await app.tapText('Turn now');
    _work.error = StateError('broken');
    await app.tapText('Done');
    expect(find.text('Your changes could not be made. They are still here.'), findsOneWidget);
    expect(find.text('Making your changes…'), findsNothing);
    expect((_work.steps, app.controller.file.isChanged), (1, false));
    // The person can try again, and also save or close.
    _work.error = null;
    await app.tapText('Done');
    expect(app.controller.file.isChanged, isTrue);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a copy that cannot be saved leaves the file open and not saved', (tester) async {
    final app = await start(tester);
    await app.tapText('Turn now');
    app.files.fails = true;
    await tester.binding.handlePopRoute();
    await app.settle();
    await app.tapText('Keep working');
    app.controller.closeFile().ignore();
    await app.settle();
    await app.tap(find.widgetWithText(FilledButton, 'Save a copy'));
    expect(find.textContaining('The copy could not be saved.'), findsOneWidget);
    expect(app.workspace.tabs, hasLength(1));
    expect(app.controller.file.isChanged, isTrue);
  });

  testWidgets('nothing breaks when the app ends while something is made', (tester) async {
    final app = await start(tester);
    await app.tapText('Turn now');
    final isSlow = _work.isSlow = Completer();
    await tester.tap(find.text('Done'));
    await app.settle(3);
    await tester.pumpWidget(const SizedBox());
    await tester.sendKeyEvent(LogicalKeyboardKey.keyA);
    isSlow.complete();
    await app.settle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('the same quick tool can be chosen again after the tool went on to another', (tester) async {
    final app = await AppTester.start(tester);
    await app.open('beta.pdf', tool: _turnTool, start: QuickTool.draw);
    Future<void> choose(QuickTool quick) async {
      app.controller.open(_turnTool, start: quick).ignore();
      await app.settle();
    }

    expect(_starts, [QuickTool.draw]);
    await choose(QuickTool.draw);
    expect(_starts, [QuickTool.draw]);
    await app.tapText('Turn now');
    app.controller.showQuickTool(QuickTool.highlight);
    await choose(QuickTool.draw);
    expect(_starts, [QuickTool.draw, QuickTool.draw]);
    expect(app.controller.quickTool, QuickTool.draw);
    expect(_work.steps, 1, reason: 'the tool keeps its work');
  });

  // Layout

  testWidgets('a tool keeps its work when the window goes from one layout to another', variant: onComputer, (
    tester,
  ) async {
    final app = await start(tester, size: computer);
    await app.tapText('Turn now');
    final work = _work;
    for (final size in [phone, computer, const Size(720, 500), smallPhone, computer]) {
      tester.view.physicalSize = size;
      await app.settle();
      expect(_work, same(work));
      expect(app.controller.work, same(work));
    }
    app.controller.dropTool().ignore();
    await app.settle();
    await app.tapText('Throw away');

    app.controller.open(_nameTool).ignore();
    await app.settle();
    await tester.enterText(find.byType(TextField), 'Lease');
    final reader = tester.state(find.byType(ReaderView));
    tester.view.physicalSize = phone;
    await app.settle();
    // A phone has room for the panel alone.
    expect(find.byType(ReaderView), findsNothing);
    tester.view.physicalSize = computer;
    await app.settle();
    expect(find.text('Lease'), findsOneWidget);
    expect(find.byType(ReaderView), findsOneWidget);
    expect(reader.mounted, isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a phone that is turned keeps the page, the search and the open tool', (tester) async {
    final app = await AppTester.start(tester);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    app.controller.reader!.pages.goToPage(6);
    await app.settle();
    final document = app.controller.file.document;
    await app.tapButton('Search');
    await tester.enterText(find.byType(TextField), 'page 6.');
    for (final size in [phone.flipped, phone]) {
      tester.view.physicalSize = size;
      await app.settle();
      expect(app.controller.reader!.pages.page.value, 6);
      expect(find.text('1 of 20'), findsOneWidget);
      expect(
        find.byType(size == phone ? QuickBar : FloatingQuickBar),
        size == phone ? findsNothing : findsOneWidget,
      );
    }
    expect(app.controller.file.document, same(document));
    expect(tester.takeException(), isNull);
  });

  testWidgets('lists and all tools open beside the pages, and close with Escape or back', (tester) async {
    final app = await AppTester.start(tester, size: tablet);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    await app.tapText('All tools');
    await app.tapButton('Contents, pages and bookmarks');
    expect(find.byType(SidePanel), findsNWidgets(2));
    await app.tapButton('Comments');
    expect(app.controller.sideList, SideList.comments);
    await tester.binding.handlePopRoute();
    await app.settle();
    expect((app.controller.sideList, app.controller.showsAllTools), (null, true));
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await app.settle();
    expect(app.controller.showsAllTools, isFalse);
    // Escape never closes the file, and back does.
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await app.settle();
    expect(app.workspace.tabs, hasLength(1));
    await tester.binding.handlePopRoute();
    await app.settle();
    expect(app.workspace.tabs, isEmpty);
  });

  // Keyboard

  testWidgets(
    'the keys scroll the pages without a click, also after a panel or a tool',
    variant: onComputer,
    (tester) async {
      final app = await AppTester.start(tester, size: computer);
      await app.openFile(AppTester.read('test/reader/guide.pdf'));
      Future<void> expectScrolls() async {
        final page = app.controller.reader!.pages.page.value;
        await tester.sendKeyEvent(LogicalKeyboardKey.pageDown);
        await app.settle();
        expect(app.controller.reader!.pages.page.value, greaterThan(page));
      }

      await expectScrolls();
      await app.tapInBar('All tools');
      await app.tapButton('Close All tools');
      await expectScrolls();
      await app.tapButton('Bookmarks');
      await app.tapButton('Close Bookmarks');
      await expectScrolls();
      app.controller.open(_nameTool).ignore();
      await app.settle();
      await app.tap(find.byType(TextField));
      await tester.sendKeyEvent(LogicalKeyboardKey.escape);
      await app.settle();
      expect(app.controller.tool, isNull);
      await expectScrolls();
      await app.tapButton('Search');
      await app.tapButton('Close search');
      await expectScrolls();
      // Another file, and back.
      await app.open('form.pdf');
      await expectScrolls();
      app.workspace.show(app.workspace.tabs.first);
      await app.settle();
      await expectScrolls();
    },
  );

  testWidgets('Tab reaches what is in sight, and nothing behind it', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    await app.open('form.pdf');
    final hidden = tester.element(find.byType(FileView, skipOffstage: false).first);
    final reached = <String>{};
    for (var i = 0; i < 60; i++) {
      await tester.sendKeyEvent(LogicalKeyboardKey.tab);
      await tester.pump();
      final focus = primaryFocus!.context!;
      var isHidden = false;
      focus.visitAncestorElements((element) {
        isHidden |= element == hidden;
        if (element.widget case Tooltip(:final message?)) reached.add(message);
        return true;
      });
      expect(isHidden, isFalse);
    }
    expect(
      reached,
      containsAll(['Search', 'Print', 'More', 'Comments', 'Zoom in', 'Highlight', 'Open a PDF']),
    );
  });

  testWidgets('undo in a text field belongs to the text', variant: onComputer, (tester) async {
    final app = await start(tester, size: computer);
    await app.tapText('Turn now');
    app.controller.finishTool().ignore();
    await app.settle();
    await app.tapButton('Search');
    await _press(app, LogicalKeyboardKey.keyZ);
    expect(app.controller.file.isChanged, isTrue);
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await app.settle();
    await _press(app, LogicalKeyboardKey.keyZ);
    expect(app.controller.file.isChanged, isFalse);
    await _press(app, LogicalKeyboardKey.keyY);
    expect(app.controller.file.isChanged, isTrue);
  });

  testWidgets('a menu still works when the bars go away behind it', (tester) async {
    for (final (choice, expected) in [
      ('View settings', 'Dark pages'),
      ('Contents, pages and bookmarks', 'Bookmarks'),
      ('Bookmark this page', 'Cancel'),
    ]) {
      final app = await AppTester.start(tester);
      await app.open('beta.pdf');
      // The bars wait a moment, because it could become a double tap.
      await tester.tapAt(tester.getCenter(find.byType(PdfViewer)));
      await tester.pump(const Duration(milliseconds: 100));
      await app.tapButton('More');
      expect(find.byTooltip('More'), findsNothing);
      await app.tapText(choice);
      expect(tester.takeException(), isNull);
      expect(find.text(expected), findsWidgets);
      await tester.pumpWidget(const SizedBox());
    }
  });
}

/// Together with Ctrl.
Future<void> _press(AppTester app, LogicalKeyboardKey key) async {
  await app.tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
  await app.tester.sendKeyEvent(key);
  await app.tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
  await app.settle();
}

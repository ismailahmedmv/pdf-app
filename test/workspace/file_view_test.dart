import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/tool_frame.dart';
import 'package:pdf_app/workspace/tool_work.dart';
import 'package:pdf_app/workspace/working_file.dart';

import '../app_tester.dart';

/// Turns all pages a quarter for every step.
class _Turns extends ChangeNotifier implements ToolWork {
  _Turns(this.file);
  final PdfFile file;
  int steps = 0;
  bool fails = false;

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
  Future<PdfFile?> finish() async {
    if (fails) return null;
    final bytes = await pdfEditor.arrange(
      sources: [file],
      pages: [PagePick(source: 0, page: 0, quarterTurns: steps)],
    );
    return file.copyWith(bytes: bytes);
  }
}

late _Turns _work;

class _TurnPage extends StatefulWidget {
  const _TurnPage(this.file);
  final WorkingFile file;

  @override
  State<_TurnPage> createState() => _TurnPageState();
}

class _TurnPageState extends State<_TurnPage> {
  @override
  void initState() {
    super.initState();
    _work = _Turns(widget.file.file);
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

final _turnTool = DocumentTool(ToolGroup.pages, Icons.abc, 'Turn', '', (file, _) => _TurnPage(file));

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
    expect(find.text('Save'), findsNothing);
    app.controller.redo();
    await app.settle();
    await app.tapText('Save');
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
    await app.tapText('Fill in and sign');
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
    expect(find.text('This is not allowed'), findsOneWidget);
    await app.tapText('Go back');
    expect(app.controller.tool, isNull);
  });
}

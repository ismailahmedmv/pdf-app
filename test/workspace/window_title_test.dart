import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/window_title.dart';

import '../app_tester.dart';

const _windows = TargetPlatformVariant({TargetPlatform.windows, TargetPlatform.macOS, TargetPlatform.linux});

/// What the app has asked of the window, from now on.
List<Object?> _asked(WidgetTester tester) {
  final asked = <Object?>[];
  final messenger = tester.binding.defaultBinaryMessenger;
  const window = MethodChannel('app_window');
  messenger.setMockMethodCallHandler(window, (call) async => asked.add(call.arguments));
  addTearDown(() => messenger.setMockMethodCallHandler(window, null));
  return asked;
}

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('the window has the name of the file in sight, and says what is not saved', variant: _windows, (
    tester,
  ) async {
    final asked = _asked(tester);
    final isMac = defaultTargetPlatform == TargetPlatform.macOS;
    Map<String, Object> title(String name, {bool isEdited = false}) => {
      'title': isMac ? name : '${isEdited ? '*' : ''}\u200e$name - Candor PDF',
      'isEdited': isEdited,
    };
    const home = {'title': 'Candor PDF', 'isEdited': false};
    final app = await AppTester.start(tester, size: computer);
    expect(asked, [home]);
    await app.open('form.pdf');
    await app.open('beta.pdf');
    expect(asked.skip(1), [title('form.pdf'), title('beta.pdf')]);

    asked.clear();
    final file = app.controller.file.file;
    pdfEditor
        .arrange(sources: [file], pages: [const PagePick(source: 0, page: 0, quarterTurns: 1)])
        .then((bytes) => app.controller.keep(file.copyWith(bytes: bytes), 'turned'))
        .ignore();
    await app.settle();
    expect(asked, [title('beta.pdf', isEdited: true)]);
    app.workspace.show(app.workspace.tabs.first);
    await app.settle();
    app.workspace.show(null);
    await app.settle();
    app.workspace.show(app.workspace.tabs.last);
    await app.settle();
    expect(asked.skip(1), [title('form.pdf'), home, title('beta.pdf', isEdited: true)]);
    app.controller.undo();
    await app.settle();
    expect(asked.last, title('beta.pdf'));
  });

  testWidgets('the work of an open tool counts too', variant: onComputer, (tester) async {
    final asked = _asked(tester);
    final app = await AppTester.start(tester, size: computer);
    await app.open('beta.pdf', tool: arrangeTool);
    expect((asked.last! as Map)['isEdited'], isFalse);
    await app.tapText('Select all');
    await app.tapText('Turn right');
    expect(app.controller.work!.hasChanges, isTrue);
    expect((asked.last! as Map)['isEdited'], isTrue);
  });

  testWidgets('a phone has no window', (tester) async {
    final asked = _asked(tester);
    final app = await AppTester.start(tester);
    await app.open('beta.pdf');
    expect(asked, isEmpty);
  });

  testWidgets('long names and names in other scripts fit in the title', variant: onComputer, (tester) async {
    String title(String name) => windowTitle(name, isEdited: false);
    expect(title('ދިވެހި.pdf'), '\u200eދިވެހި.pdf - Candor PDF');
    // A name must not turn the rest around, or go on in another line.
    expect(title('a\u202egpj\nb.pdf'), '\u200eagpjb.pdf - Candor PDF');
    final long = '${'one ' * 40}the end.pdf';
    expect(title(long), startsWith('\u200eone one '));
    expect(title(long), endsWith(' the end.pdf - Candor PDF'));
    expect(title(long), hasLength(1 + 50 + 1 + 30 + ' - Candor PDF'.length));
    // Letters of more than one part stay whole.
    expect(title('${'👨‍👩‍👧' * 60}.pdf'), '\u200e${'👨‍👩‍👧' * 60}.pdf - Candor PDF');
    expect(title('${'👨‍👩‍👧' * 100}.pdf'), '\u200e${'👨‍👩‍👧' * 50}…${'👨‍👩‍👧' * 26}.pdf - Candor PDF');
  });
}

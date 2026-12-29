import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/edit/edit_layer.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';

/// The app with the Edit tool open.
late AppTester app;

Future<void> open(
  WidgetTester tester, {
  String fixture = 'browser',
  Size size = phone,
  double text = 1,
  bool isDark = false,
  bool inDhivehi = false,
}) async {
  // How long a line gets depends on its letters.
  await AppTester.loadFonts(tester);
  app = await AppTester.start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
  await app.open('edit/$fixture.pdf', tool: editTool);
  await app.until(() => find.byType(EditLayer).evaluate().isNotEmpty);
  final session = app.controller.work! as EditSession;
  await app.until(() => session.itemsOn(0) != null);
}

EditSession session() => app.controller.work! as EditSession;

Offset onScreen(Offset point) {
  final layer = find.byWidgetPredicate((widget) => widget is EditLayer && widget.page == 0);
  return app.tester.getTopLeft(layer) + point * app.tester.widget<EditLayer>(layer).scale;
}

Future<void> tapPage(Offset point) async {
  await app.tester.tapAt(onScreen(point));
  await app.settle();
}

PageLine line(String text) => session().itemsOn(0)!.lines.firstWhere((line) => line.text.startsWith(text));

TextEditingController field() => app.tester.widget<TextField>(find.byType(TextField)).controller!;

Future<PageItems> saved(WidgetTester tester) async {
  await app.tapText('Done');
  await app.until(() => app.controller.tool == null);
  return (await tester.runAsync(() => pdfEditor.readPageItems(app.controller.file.file, 0)))!;
}

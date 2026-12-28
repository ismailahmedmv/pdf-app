import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/comment/comment_session.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../sign/drawing_test.dart' show pngOf;
import 'draft_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('answers, text, ticks and signatures come back', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('form.pdf', tool: signTool, start: QuickTool.fill);
    SignSession session() => app.controller.work! as SignSession;
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    final picture = (await tester.runAsync(() async => PictureSignature.decode(await pngOf(400, 100))))!;
    session()
      ..chooseTool(SignTool.tick)
      ..placeAt(0, const Offset(300, 200))
      ..chooseSignature(picture)
      ..placeAt(0, const Offset(300, 400))
      ..chooseSignature(picture)
      ..placeAt(0, const Offset(300, 600))
      ..chooseTool(SignTool.text)
      ..placeAt(0, const Offset(300, 700))
      ..editText('ދިވެހި');
    await device.wait(const Duration(seconds: 3));
    expect(device.drafts, 1);
    final before = {for (final file in device.files) file.path: file.lastModifiedSync()};
    session().editText('ދިވެހި ބަސް');
    await device.wait(const Duration(seconds: 6));
    for (final file in device.files.where((file) => file.path.endsWith('.pdf'))) {
      expect(file.lastModifiedSync(), before[file.path]);
    }
    final items = [for (final item in session().items) (item.label(englishWords), item.rect, item.page)];
    app = await device.stopAndStart();
    await device.goOn();
    expect(app.controller.tool, signTool);
    expect([for (final item in session().items) (item.label(englishWords), item.rect, item.page)], items);
    expect(find.text('Aishath'), findsOneWidget);
    expect(find.text('What you did in this tool could not be read. The rest is here.'), findsNothing);
    await app.tapText('Done');
    await app.settle(30);
    expect(app.controller.file.copy.name, 'form signed.pdf');
  });

  testWidgets('comments come back, and a note goes on being written', (tester) async {
    final device = DraftTester(tester);
    var app = await device.start();
    await app.open('engine/commented.pdf', tool: commentTool, start: QuickTool.draw);
    CommentSession session() => app.controller.work! as CommentSession;
    session()
      ..addStroke(0, const [Offset(150, 150), Offset(250, 150)])
      ..delete(session().comments.first)
      ..kind = CommentKind.note
      ..startNote(0, const Rect.fromLTWH(100, 100, 24, 24));
    await app.settle();
    await tester.enterText(find.byType(TextField), 'Half');
    await device.wait(const Duration(seconds: 3));
    await tester.enterText(find.byType(TextField), 'Half a thought');
    await device.hide();
    final texts = [for (final comment in session().comments) comment.text];
    app = await device.stopAndStart();
    await device.goOn();
    expect([for (final comment in session().comments) comment.text], [...texts, 'Half a thought']);
    expect(tester.widget<TextField>(find.byType(TextField)).controller!.text, 'Half a thought');
    await app.tapText('Done');
    await app.settle();
    expect(app.controller.file.copy.name, 'commented commented.pdf');
  });
}

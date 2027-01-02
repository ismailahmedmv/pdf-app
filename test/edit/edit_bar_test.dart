import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/edit/edit_bar.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('the bar fits beside another app, however narrow', (tester) async {
    final session = EditSession(
      file: AppTester.read('test/fixtures/edit/browser.pdf'),
      pageSizes: const [Size(595, 842)],
      onProblem: (problem) => fail('$problem'),
    )..enter(0);
    addTearDown(session.dispose);
    for (var i = 0; i < 500 && session.itemsOn(0) == null; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
    }
    session
      ..edit(0, session.itemsOn(0)!.lines.first)
      ..refuse();
    final news = find.text(englishWords.editTooLong);
    for (final (width, isThere) in [
      (600.0, true),
      (220.0, true),
      (190.0, false),
      (150.0, false),
      (110.0, false),
    ]) {
      // So low that the news stands beside the buttons.
      await tester.pumpWidget(
        MaterialApp(
          localizationsDelegates: Words.localizationsDelegates,
          supportedLocales: Words.supportedLocales,
          home: MediaQuery(
            data: MediaQueryData(size: Size(width, 200)),
            child: Align(
              alignment: Alignment.topLeft,
              child: SizedBox(
                width: width,
                child: EditBar(session: session, page: 0, onDelete: () {}, onAddText: () {}),
              ),
            ),
          ),
        ),
      );
      expect(tester.takeException(), isNull, reason: '$width');
      expect(news, isThere ? findsOneWidget : findsNothing, reason: '$width');
      expect(find.byTooltip(englishWords.finishTyping), findsOneWidget);
    }
  });
}

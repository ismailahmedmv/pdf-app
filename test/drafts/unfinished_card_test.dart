import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/drafts/draft_store.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import 'draft_tester.dart';

const _long = 'Application for a rental agreement of a flat with two rooms and a garden 2026.pdf';

void main() {
  setUpAll(AppTester.prepare);

  /// A new scan, a file with a long name and one that is damaged.
  Future<AppTester> leaveWork(
    DraftTester device, {
    required Size size,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    final app = await device.start(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    await app.openFile(AppTester.read('test/fixtures/beta.pdf').copyWith(name: _long));
    await device.turnPage();
    await device.wait();
    final tester = device.tester;
    await tester.runAsync(() async {
      final drafts = DraftStore();
      final scan = AppTester.read('test/fixtures/form.pdf').copyWith(name: 'Scan 2026-12-27 14.05.pdf');
      await drafts.add(scan, tool: 'scan');
      await drafts.add(
        PdfFile(name: 'x.pdf', bytes: scan.bytes),
        tool: 'scan',
      );
      final folder = p.join(device.folder.path, drafts.unfinished.first.id);
      File(p.join(folder, 'draft.json')).writeAsStringSync('{');
    });
    return device.stopAndStart(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
  }

  for (final (name, size, text, isDark) in [
    ('phone', phone, 1.0, false),
    ('phone dark', phone, 1.0, true),
    ('small phone', smallPhone, 2.0, false),
    ('tablet', tablet, 1.0, false),
    ('computer', computer, 1.0, false),
    ('computer dark', computer, 1.0, true),
  ]) {
    testWidgets(
      'unfinished work on a $name',
      variant: size == computer ? onComputer : const DefaultTestVariant(),
      (tester) async {
        final device = DraftTester(tester);
        final handle = tester.ensureSemantics();
        final app = await leaveWork(device, size: size, text: text, isDark: isDark);
        expect(find.bySemanticsLabel(RegExp('^Go on with ')), findsNWidgets(2));
        expect(find.bySemanticsLabel(RegExp('^Throw away ')), findsNWidgets(3));
        expect(find.text('A file that cannot be read'), findsOneWidget);
        // Nothing lies over it, and going on is in sight before throwing away.
        expect(find.byType(FloatingActionButton), findsNothing);
        final goOn = find.text('Go on').first;
        expect(goOn.hitTestable(), findsOneWidget);
        final throwAway = tester.getTopLeft(find.text('Throw away').first);
        expect(tester.getTopLeft(goOn).dy, lessThanOrEqualTo(throwAway.dy));
        await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
        await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
        await expectLater(tester, meetsGuideline(textContrastGuideline));
        await app.picture('unfinished $name');
        await tester.ensureVisible(find.text('Throw away').last);
        await tester.pump();
        await app.picture('unfinished $name end');
        expect(tester.takeException(), isNull);
        handle.dispose();
      },
    );
  }

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('unfinished work in Dhivehi on a $name', variant: variant, (tester) async {
      final device = DraftTester(tester);
      final app = await leaveWork(device, size: size, text: text, inDhivehi: true);
      Future<void> look(String part) async {
        await app.picture('Dhivehi $name unfinished $part');
        expect(app.cutOff, isEmpty, reason: part);
      }

      final words = app.words;
      await look('start');
      await tester.ensureVisible(find.text(words.throwAway).last);
      await tester.pump();
      await look('end');
      await app.tap(find.bySemanticsLabel(words.throwAwayName(words.apart(_long))));
      await look('question');
      await app.tapText(words.keepIt);
      await app.tap(find.bySemanticsLabel(words.goOnWithName(words.apart(_long))));
      await device.rest();
      // A busy computer can take longer to open the file.
      await app.until(() => find.byType(FileScope).evaluate().isNotEmpty);
      await look('open');
      expect(app.controller.file.isChanged, isTrue);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('asks before it throws something away', (tester) async {
    final device = DraftTester(tester);
    final app = await leaveWork(device, size: smallPhone, text: 2);
    Future<void> throwAway(String about, String answer) async {
      // What is above the screen may not be there.
      await tester.drag(find.byType(CustomScrollView).first, const Offset(0, 5000));
      await app.settle();
      await app.tap(find.bySemanticsLabel('Throw away $about'));
      expect(find.text('Throw away unfinished work?'), findsOneWidget);
      if (answer == 'Keep it') await app.picture('unfinished throw away');
      await app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text(answer)));
      await device.rest();
    }

    await throwAway(_long, 'Keep it');
    expect(find.textContaining('What you did in'), findsNothing);
    expect(device.drafts, 3);
    await throwAway(_long, 'Throw away');
    expect(device.drafts, 2);
    expect(app.workspace.recentFiles.files.single.name, _long);
    await throwAway('Scan 2026-12-27 14.05.pdf', 'Throw away');
    expect(find.bySemanticsLabel('Throw away $_long'), findsNothing);
    await throwAway('the work that cannot be read', 'Throw away');
    expect(find.text('Unfinished work'), findsNothing);
    expect(device.files, isEmpty);
  });
}

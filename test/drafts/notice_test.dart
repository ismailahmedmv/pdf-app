import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/drafts/draft_stay.dart';
import 'package:pdf_app/drafts/draft_store.dart';

import '../app_tester.dart';
import 'draft_tester.dart';

/// What the home screen says before it deletes unfinished work, in the app as a person uses it.
void main() {
  final first = DateTime.now().copyWith(hour: 10);
  late DateTime now;

  setUpAll(AppTester.prepare);
  setUp(() {
    now = first;
    draftClock = () => now;
  });
  tearDown(() => draftClock = DateTime.now);

  /// It is that many days after the work was left.
  void goTo(int day) => now = first.copyWith(day: first.day + day);

  /// Leaves work in a file, and in new ones with these [names]. That of 'x' is damaged.
  Future<DraftTester> leaveWork(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
    List<String> names = const [],
  }) async {
    final device = DraftTester(tester);
    final app = await device.start(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    await app.openFile(AppTester.read('test/fixtures/beta.pdf'));
    await device.turnPage();
    await device.wait();
    await tester.runAsync(() async {
      for (final name in names) {
        final drafts = DraftStore();
        await drafts.add(AppTester.read('test/fixtures/form.pdf').copyWith(name: '$name.pdf'), tool: 'scan');
        if (name != 'x') continue;
        final work = drafts.unfinished.firstWhere((work) => work.name == 'x.pdf');
        File(p.join(device.folder.path, work.id, 'draft.json')).writeAsStringSync('{');
      }
    });
    return device;
  }

  String? shown(WidgetTester tester) => tester
      .widgetList<Text>(find.textContaining('It will be deleted'))
      .map((text) => text.data!)
      .firstOrNull;

  /// For how much work the app has noted that the person knows.
  int told(DraftTester device) => device.files
      .where((file) => p.basename(file.path) == 'stay.json')
      .where((file) => file.readAsStringSync().contains('"told"'))
      .length;

  Future<void> untilTold(DraftTester device, int count) async {
    await device.app.until(() => told(device) >= count);
    expect(told(device), count);
  }

  /// Until it has noted that the person knows that it goes tomorrow.
  Future<void> untilToldLast(DraftTester device) => device.app.until(
    () => device.files.any(
      (file) => p.basename(file.path) == 'stay.json' && file.readAsStringSync().contains('"toldLast"'),
    ),
  );

  testWidgets('says when work goes from a week before, and deletes it then', (tester) async {
    final device = await leaveWork(tester);
    for (final (day, text) in [
      (1, null),
      (22, null),
      (23, 'It will be deleted in 7 days. Go on with it to keep it.'),
      (25, 'It will be deleted in 5 days. Go on with it to keep it.'),
      (29, 'It will be deleted tomorrow. Go on with it to keep it.'),
    ]) {
      goTo(day);
      final app = await device.stopAndStart();
      expect((find.text('Go on').evaluate().length, shown(tester)), (1, text), reason: 'day $day');
      if (day == 25) await app.picture('notice phone');
      if (day == 29) await untilToldLast(device);
      if (text != null) await untilTold(device, 1);
    }
    goTo(30);
    await device.stopAndStart();
    expect((find.text('Unfinished work').evaluate().length, device.files.length), (0, 0));
  });

  testWidgets('nothing goes when the app was not opened for two months', (tester) async {
    final device = await leaveWork(tester);
    goTo(60);
    await device.stopAndStart();
    expect(shown(tester), startsWith('It will be deleted in 7 days.'));
    await untilTold(device, 1);
    // Many starts on one day change nothing.
    await device.stopAndStart();
    expect(shown(tester), startsWith('It will be deleted in 7 days.'));
    goTo(200);
    await device.stopAndStart();
    expect(shown(tester), startsWith('It will be deleted tomorrow.'));
    await untilToldLast(device);
    goTo(201);
    await device.stopAndStart();
    expect(device.drafts, 0);
  });

  testWidgets('going on with it starts the days again', (tester) async {
    final device = await leaveWork(tester);
    goTo(28);
    await device.stopAndStart();
    expect(shown(tester), startsWith('It will be deleted in 7 days.'));
    await device.goOn();
    expect(device.turns, [1, 0]);
    goTo(50);
    await device.stopAndStart();
    expect((device.drafts, shown(tester)), (1, null));
    goTo(52);
    await device.stopAndStart();
    expect(shown(tester), startsWith('It will be deleted in 7 days.'));
  });

  testWidgets('what the person cannot see does not count', (tester) async {
    final device = await leaveWork(tester, names: ['scan']);
    goTo(20);
    final app = await device.stopAndStart();
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));

    // The app stays open for days, with a file in front.
    await device.hide();
    goTo(25);
    device.show();
    await device.rest();
    expect(app.workspace.drafts.unfinished.map((work) => work.daysLeft), [7, 7]);
    expect(told(device), 0);

    // At home, but the app is not in sight.
    await device.hide();
    app.workspace.show(null);
    await device.rest();
    expect(told(device), 0);
    device.show();
    await untilTold(device, 2);
    expect(shown(tester), startsWith('It will be deleted in 7 days.'));
  });

  testWidgets('work below the end of the screen counts when the person gets there', (tester) async {
    final device = await leaveWork(tester, size: smallPhone, text: 2, names: ['a', 'b']);
    goTo(24);
    final app = await device.stopAndStart(size: smallPhone, text: 2);
    expect(told(device), 0, reason: 'only the title is in sight');
    await tester.ensureVisible(find.textContaining('It will be deleted').first);
    await untilTold(device, 1);
    await app.picture('notice small phone');
    await tester.ensureVisible(find.textContaining('It will be deleted').last);
    await device.app.until(() => told(device) > 1);
    expect(told(device), greaterThan(1));
  });

  testWidgets('work that is open is not deleted, however long that takes', (tester) async {
    final device = await leaveWork(tester);
    goTo(24);
    final app = await device.stopAndStart();
    await untilTold(device, 1);
    await device.goOn();
    await device.hide();
    goTo(90);
    device.show();
    await device.rest();
    await tester.runAsync(app.workspace.drafts.start);
    expect(device.drafts, 1);
    expect(device.turns, [1, 0]);
  });

  for (final (name, size, text, isDark, variant) in [
    ('phone dark', phone, 1.0, true, onAndroid),
    ('small phone', smallPhone, 2.0, false, onAndroid),
    ('tablet', tablet, 1.0, false, onAndroid),
    ('computer', computer, 1.0, false, onComputer),
  ]) {
    testWidgets('fits on a $name, also for work that cannot be read', variant: variant, (tester) async {
      final handle = tester.ensureSemantics();
      final device = await leaveWork(tester, size: size, text: text, isDark: isDark, names: ['x']);
      goTo(24);
      final app = await device.stopAndStart(size: size, text: text, isDark: isDark);
      expect(find.text('It will be deleted in 7 days. Go on with it to keep it.'), findsOneWidget);
      expect(find.text('It will be deleted in 7 days.'), findsOneWidget);
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(textContrastGuideline));
      await app.picture('notice $name');
      for (var work = 0; work < 2; work++) {
        await tester.ensureVisible(find.textContaining('It will be deleted').at(work));
        await device.app.until(() => told(device) > work);
      }
      await app.picture('notice $name end');
      expect((told(device), tester.takeException()), (2, null));
      handle.dispose();
    });
  }

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('fits in Dhivehi on a $name', variant: variant, (tester) async {
      final device = await leaveWork(tester, size: size, text: text, inDhivehi: true, names: ['x']);
      for (final (day, part) in [(23, 'days'), (29, 'tomorrow')]) {
        goTo(day);
        final app = await device.stopAndStart(size: size, text: text, inDhivehi: true);
        final notice = day == 23 ? app.words.workGoesInDays(7) : app.words.workGoesInDays(1);
        await tester.ensureVisible(find.textContaining(notice).first);
        await device.rest();
        await app.picture('Dhivehi $name notice $part');
        expect(app.cutOff, isEmpty, reason: part);
        await tester.ensureVisible(find.textContaining(notice).last);
        await device.rest();
      }
      expect(tester.takeException(), isNull);
    });
  }
}

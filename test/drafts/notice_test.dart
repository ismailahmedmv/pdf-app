import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/drafts/draft_stay.dart';
import 'package:pdf_app/drafts/draft_store.dart';
import 'package:pdf_app/home/when_seen.dart';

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

  /// Leaves work in the files with these [names], and in new ones that were never [saved]. That in 'x.pdf' is damaged.
  Future<DraftTester> leaveWork(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
    List<String> names = const ['beta'],
    List<String> scans = const [],
  }) async {
    final device = DraftTester(tester);
    final app = await device.start(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    for (final name in names) {
      now = now.add(const Duration(minutes: 1));
      await app.openFile(AppTester.read('test/fixtures/beta.pdf').copyWith(name: '$name.pdf'));
      await device.turnPage();
      await device.wait();
    }
    await tester.runAsync(() async {
      for (final name in scans) {
        await DraftStore().add(
          AppTester.read('test/fixtures/form.pdf').copyWith(name: '$name.pdf'),
          tool: 'scan',
        );
      }
    });
    for (final file in device.files.where((file) => p.basename(file.path) == 'draft.json')) {
      if (!file.readAsStringSync().contains('"x.pdf"')) continue;
      for (final beside in file.parent.listSync()) {
        if (p.extension(beside.path) == '.pdf') beside.deleteSync();
      }
      // The app counts the days of damaged work from the time of this file, and the real day may be another one by now.
      file.setLastModifiedSync(now);
    }
    return device;
  }

  String? shown(WidgetTester tester) => tester
      .widgetList<Text>(find.textContaining('It will be deleted'))
      .map((text) => text.data!)
      .firstOrNull;

  /// The folders of the work of which the app has noted that the person knows.
  List<String> toldOf(DraftTester device) => [
    for (final file in device.files)
      if (p.basename(file.path) == 'stay.json' && file.readAsStringSync().contains('"told"'))
        p.basename(file.parent.path),
  ];
  int told(DraftTester device) => toldOf(device).length;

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
      (23, 'It will be deleted in 7 days.'),
      (25, 'It will be deleted in 5 days.'),
      (29, 'It will be deleted tomorrow.'),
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

  testWidgets('stays when the person only ever opens files from other apps', (tester) async {
    final device = await leaveWork(tester);
    for (final day in [23, 24, 29, 30, 31, 60]) {
      goTo(day);
      final app = await device.stopAndStart();
      expect(shown(tester), startsWith('It will be deleted in 7 days.'), reason: 'day $day');
      // The home screen was there for less than a second.
      await app.openFile(AppTester.read('test/fixtures/form.pdf'));
      await device.wait(const Duration(seconds: 20));
      expect(told(device), 0, reason: 'day $day');
    }
    expect(device.drafts, 1);
  });

  testWidgets('a new file that was never saved stays until the person decides', (tester) async {
    final device = await leaveWork(tester, names: [], scans: ['scan']);
    for (final day in [23, 29, 30, 31, 200]) {
      goTo(day);
      await device.stopAndStart();
      await device.wait(const Duration(seconds: 20));
    }
    expect((device.drafts, find.text('scan.pdf').evaluate().isNotEmpty, shown(tester)), (1, true, null));
    await device.goOn('scan.pdf');
    expect(device.app.controller.file.isNew, isTrue);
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

  testWidgets('keeping it starts the days again, and leaves it closed', (tester) async {
    final device = await leaveWork(tester, names: ['beta', 'lease']);
    goTo(24);
    await device.stopAndStart();
    await untilTold(device, 2);
    await device.app.tap(find.bySemanticsLabel('Keep beta.pdf'));
    await device.app.until(() => find.textContaining('It will be deleted').evaluate().length == 1);
    expect(find.bySemanticsLabel(RegExp('^Keep ')).evaluate().length, 1);
    expect(find.bySemanticsLabel(RegExp('^Go on with ')), findsNWidgets(2));
    expect(find.text('Kept for 30 more days.'), findsOneWidget);
    goTo(30);
    await device.stopAndStart();
    await untilToldLast(device);
    goTo(31);
    await device.stopAndStart();
    expect((device.drafts, find.text('beta.pdf').evaluate().isNotEmpty, shown(tester)), (1, true, null));
    goTo(24 + 22);
    await device.stopAndStart();
    expect(shown(tester), isNull);
    goTo(24 + 23);
    await device.stopAndStart();
    expect(shown(tester), 'It will be deleted in 7 days.');
    await device.goOn('beta.pdf');
    expect(device.turns, [1, 0]);
  });

  testWidgets(
    'says that it is kept, also to a screen reader',
    variant: const TargetPlatformVariant({TargetPlatform.android, TargetPlatform.linux}),
    (tester) async {
      final semantics = tester.ensureSemantics();
      final isAndroid = defaultTargetPlatform == TargetPlatform.android;
      // What Flutter's code for Android says of itself.
      tester.platformDispatcher.accessibilityFeaturesTestValue = FakeAccessibilityFeatures(
        supportsAnnounce: !isAndroid,
      );
      final size = isAndroid ? phone : computer;
      final device = await leaveWork(tester, size: size);
      goTo(24);
      final app = await device.stopAndStart(size: size);
      await app.tapText('Keep it');
      await app.until(() => find.textContaining('It will be deleted').evaluate().isEmpty);
      const news = 'Kept for 30 more days.';
      expect(tester.getSemantics(find.text(news)), isSemantics(label: news, isLiveRegion: true));
      expect([for (final said in tester.takeAnnouncements()) said.message], [if (!isAndroid) news]);
      semantics.dispose();
    },
  );

  testWidgets('says so when it could not be kept', (tester) async {
    final device = await leaveWork(tester);
    goTo(24);
    final app = await device.stopAndStart();
    await untilTold(device, 1);
    final notes = device.files.singleWhere((file) => p.basename(file.path) == 'stay.json');
    // Nothing can be written there.
    Directory('${notes.path}.new').createSync();
    await app.tapText('Keep it');
    await app.until(() => find.textContaining('This did not work').evaluate().isNotEmpty);
    expect(find.text('Kept for 30 more days.'), findsNothing);
    expect(shown(tester), 'It will be deleted in 7 days.');
  });

  testWidgets('what the person cannot see does not count', (tester) async {
    final device = await leaveWork(tester, names: ['beta', 'lease']);
    goTo(20);
    final app = await device.stopAndStart();
    await app.openFile(AppTester.read('test/fixtures/form.pdf'));

    // The app stays open for days, with a file in front.
    await device.hide();
    goTo(25);
    device.show();
    await device.wait(WhenSeen.time * 2);
    expect(app.workspace.drafts.unfinished.map((work) => work.daysLeft), [7, 7]);
    expect(told(device), 0);

    // At home, but the app is not in sight.
    await device.hide();
    app.workspace.show(null);
    await device.wait(WhenSeen.time * 2);
    expect(told(device), 0);
    device.show();
    await untilTold(device, 2);
    expect(shown(tester), startsWith('It will be deleted in 7 days.'));
  });

  testWidgets('a short look does not count, also not many of them', (tester) async {
    final device = await leaveWork(tester);
    goTo(24);
    final app = await device.stopAndStart();
    Future<void> look() async {
      await device.wait(WhenSeen.time ~/ 2);
      expect(told(device), 0);
    }

    await look();
    // The window of another app is in front.
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.inactive);
    await device.wait(WhenSeen.time * 2);
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.resumed);
    await look();
    // A question covers it.
    await app.tapText('Throw away');
    await device.wait(WhenSeen.time * 2);
    await app.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Keep it')));
    await look();
    await app.tapText('Files');
    await device.wait(WhenSeen.time * 2);
    await app.tapText('Home');
    await look();
    await device.wait(WhenSeen.time);
    await untilTold(device, 1);
  });

  testWidgets('work below the end of the screen counts when the person gets there', (tester) async {
    final device = await leaveWork(tester, size: smallPhone, text: 2, names: ['a', 'b', 'c']);
    goTo(24);
    final app = await device.stopAndStart(size: smallPhone, text: 2);
    // Whether the first notice is in sight depends on the letters of the test. The others never are.
    final [_, second, last] = [for (final work in app.workspace.drafts.unfinished) work.id];
    await device.wait(WhenSeen.time * 2);
    expect(toldOf(device), isNot(anyOf(contains(second), contains(last))));
    await tester.ensureVisible(find.textContaining('It will be deleted').last);
    await device.app.until(() => toldOf(device).contains(last));
    expect(toldOf(device), contains(last));
    expect(toldOf(device), isNot(contains(second)), reason: 'it was only scrolled past');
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
      final device = await leaveWork(tester, size: size, text: text, isDark: isDark, names: ['beta', 'x']);
      goTo(24);
      final app = await device.stopAndStart(size: size, text: text, isDark: isDark);
      expect(find.text('It will be deleted in 7 days.'), findsNWidgets(2));
      expect(
        find.bySemanticsLabel(RegExp(r'^Keep (beta\.pdf|the work that cannot be read)$')),
        findsNWidgets(2),
      );
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(textContrastGuideline));
      await app.picture('notice $name');
      for (final (index, work) in app.workspace.drafts.unfinished.indexed) {
        await tester.ensureVisible(find.textContaining('It will be deleted').at(index));
        await app.until(() => toldOf(device).contains(work.id));
      }
      await app.picture('notice $name end');
      expect((told(device), tester.takeException()), (2, null));
      await app.tap(find.bySemanticsLabel('Keep the work that cannot be read'));
      await app.until(() => find.textContaining('It will be deleted').evaluate().length == 1);
      expect(device.drafts, 2);
      handle.dispose();
    });
  }

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('fits in Dhivehi on a $name', variant: variant, (tester) async {
      final device = await leaveWork(tester, size: size, text: text, inDhivehi: true, names: ['beta', 'x']);
      for (final (day, part) in [(23, 'days'), (29, 'tomorrow')]) {
        goTo(day);
        final app = await device.stopAndStart(size: size, text: text, inDhivehi: true);
        final notice = day == 23 ? app.words.workGoesInDays(7) : app.words.workGoesInDays(1);
        final note = day == 23 ? '"told"' : '"toldLast"';
        for (final (index, work) in app.workspace.drafts.unfinished.indexed) {
          await tester.ensureVisible(find.textContaining(notice).at(index));
          await device.rest();
          await app.picture('Dhivehi $name notice $part $index');
          expect(app.cutOff, isEmpty, reason: part);
          await app.until(() {
            final notes = File(p.join(device.folder.path, work.id, 'stay.json'));
            return notes.existsSync() && notes.readAsStringSync().contains(note);
          });
        }
      }
      final app = device.app;
      final work = find.text(app.words.keepIt);
      await tester.ensureVisible(work.first);
      await app.tap(work.first);
      final news = find.text(app.words.workKept(30));
      await app.until(() => news.evaluate().isNotEmpty);
      await app.picture('Dhivehi $name notice kept');
      expect(app.cutOff, isEmpty, reason: 'kept');
      expect(tester.takeException(), isNull);
    });
  }
}

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/app_info.dart';
import 'package:pdf_app/files/open_with.dart';
import 'package:pdf_app/home/settings_view.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';

const _channel = MethodChannel('open_with');
const _onWindows = TargetPlatformVariant({TargetPlatform.windows});
const _title = 'Open PDFs from File Explorer';
const _defaultApp = 'Make this the default app for PDFs';

/// Stands in for `windows/runner/open_with.cpp`. What that writes in the registry was tried apart from this.
class _Windows {
  _Windows({this.state = 'off', this.path = '', this.isStorePackage = false}) {
    final messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;
    messenger.setMockMethodCallHandler(_channel, _answer);
    addTearDown(() => messenger.setMockMethodCallHandler(_channel, null));
  }

  String state;
  final String path;
  final bool isStorePackage;
  bool refuses = false;
  final calls = <String>[];

  /// What Windows was told to show.
  Map<Object?, Object?> texts = const {};

  Future<Object?> _answer(MethodCall call) async {
    calls.add(call.method);
    if (isStorePackage) return null;
    if (refuses && call.method != 'state') throw PlatformException(code: 'not done');
    switch (call.method) {
      case 'turnOn':
        state = 'on';
      case 'turnOff':
        state = 'off';
    }
    texts = call.arguments as Map;
    return {'state': state, 'path': path};
  }
}

void main() {
  setUpAll(AppTester.prepare);

  Future<AppTester> openSettings(
    WidgetTester tester, {
    Size size = computer,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    final words = app.words;
    final entry = find.text(words.settingsAndAbout);
    await app.tap(entry.evaluate().isEmpty ? find.byTooltip(words.settingsAndAbout) : entry);
    expect(find.byType(SettingsView), findsOneWidget);
    return app;
  }

  bool isOn(WidgetTester tester) =>
      tester.widget<SwitchListTile>(find.widgetWithText(SwitchListTile, _title)).value;

  testWidgets('the switch turns the entries of Windows on and off', variant: _onWindows, (tester) async {
    final windows = _Windows();
    final app = await openSettings(tester);
    expect(isOn(tester), isFalse);
    expect(find.text('Adds this app to the “Open with” list of Windows'), findsOneWidget);
    expect(find.text(_defaultApp), findsNothing);

    await app.tapText(_title);
    expect(windows.calls, ['state', 'turnOn', 'state']);
    expect(windows.state, 'on');
    expect(isOn(tester), isTrue);
    expect(find.text('This app is in the “Open with” list of Windows'), findsOneWidget);

    await app.tapText(_defaultApp);
    expect(windows.calls.last, 'showDefaultApps');
    expect(find.textContaining('look for .pdf and choose $appName.'), findsOneWidget);

    await app.tapText(_title);
    expect(windows.state, 'off');
    expect(isOn(tester), isFalse);
    expect(find.text(_defaultApp), findsNothing);
    expect(find.textContaining('This app is no longer in the list.'), findsOneWidget);
  });

  testWidgets('says that another copy of the app is in the list', variant: _onWindows, (tester) async {
    _Windows(state: 'otherCopy', path: r'D:\Old\pdf_app.exe');
    final app = await openSettings(tester);
    expect(isOn(tester), isFalse);
    expect(find.textContaining(r'D:\Old\pdf_app.exe'), findsOneWidget);
    await app.tapText(_title);
    expect(isOn(tester), isTrue);
    expect(find.textContaining(r'D:\Old\pdf_app.exe'), findsNothing);
  });

  testWidgets('says when Windows refuses, and shows how it is', variant: _onWindows, (tester) async {
    final windows = _Windows()..refuses = true;
    final app = await openSettings(tester);
    await app.tapText(_title);
    expect(find.text('Windows did not allow this change.'), findsOneWidget);
    expect(isOn(tester), isFalse);

    windows.refuses = false;
    await app.tapText(_title);
    windows.refuses = true;
    await app.tapText(_defaultApp);
    expect(find.textContaining('The settings of Windows did not open.'), findsOneWidget);
    await app.tapText(_title);
    expect(find.text('Windows did not allow this change.'), findsOneWidget);
    expect(isOn(tester), isTrue);
  });

  testWidgets('is not there for a package from the store', variant: _onWindows, (tester) async {
    _Windows(isStorePackage: true);
    await openSettings(tester);
    expect(find.text(_title), findsNothing);
  });

  testWidgets(
    'is not there on other systems, which are not even asked',
    variant: TargetPlatformVariant.all(excluding: {TargetPlatform.windows}),
    (tester) async {
      final windows = _Windows();
      await openSettings(tester);
      expect(find.text(_title), findsNothing);
      await OpenWith.repair();
      expect(windows.calls, isEmpty);
    },
  );

  testWidgets('the start of the app corrects the entries under its name', variant: _onWindows, (
    tester,
  ) async {
    final windows = _Windows(state: 'on');
    currentWords = englishWords;
    await OpenWith.repair();
    expect(windows.calls, ['repair']);
    expect(windows.texts, {
      'name': appName,
      'fileType': 'PDF document',
      'description': 'Reads, fills in and signs PDFs.',
    });
    // Windows may refuse, or an older runner may not know the question. The app starts all the same.
    windows.refuses = true;
    await OpenWith.repair();
    tester.binding.defaultBinaryMessenger.setMockMessageHandler(_channel.name, (_) async => null);
    await OpenWith.repair();
  });

  testWidgets('Windows gets the texts in the language that the person chooses', variant: _onWindows, (
    tester,
  ) async {
    final windows = _Windows(state: 'on');
    final app = await openSettings(tester);
    final dhivehi = lookupWords(AppLanguage.dhivehi.locale!);
    for (final (language, words) in [(AppLanguage.dhivehi, dhivehi), (AppLanguage.english, englishWords)]) {
      windows.calls.clear();
      await app.tapText(app.words.language);
      await app.tap(find.text(language.label(app.words)).last);
      expect(windows.calls, contains('repair'));
      expect(windows.texts['fileType'], words.openWithFileType);
      expect(windows.texts['description'], words.openWithDescription);
    }
  });

  for (final (name, size, text, isDark, inDhivehi) in [
    ('computer', computer, 1.0, false, false),
    ('dark computer', computer, 1.0, true, false),
    ('small window', const Size(760, 600), 2.0, false, false),
    ('narrow window', smallPhone, 2.0, true, false),
    ('Dhivehi computer', computer, 1.0, false, true),
    ('Dhivehi small window', const Size(760, 600), 2.0, true, true),
    ('Dhivehi narrow window', smallPhone, 2.0, false, true),
  ]) {
    testWidgets('fits in a $name', variant: _onWindows, (tester) async {
      final windows = _Windows(
        state: 'otherCopy',
        path: r'C:\Users\މަރިޔަމް\Downloads\pdf-app (1)\pdf_app.exe',
      );
      final app = await openSettings(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
      Future<void> look(String part) async {
        await app.picture('open with $part $name');
        expect(tester.takeException(), isNull);
        // A long path may break anywhere.
        expect(app.cutOff.where((text) => !text.contains('.exe')), isEmpty);
      }

      await look('other copy');
      await app.tapText(app.words.openWith);
      await tester.ensureVisible(find.text(app.words.defaultApp));
      await app.settle(2);
      await look('on');
      await app.tapText(app.words.openWith);
      expect(windows.state, 'off');
      await look('off');
    });
  }
}

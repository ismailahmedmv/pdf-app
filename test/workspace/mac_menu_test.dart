import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/reader/reader_search_bar.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/file_controller.dart';

import '../app_tester.dart';

const _onMac = TargetPlatformVariant({TargetPlatform.macOS});

/// Stands in for the Mac: what it was told to show at the top of the screen.
class _MenuBar {
  _MenuBar(this.app) {
    final messenger = app.tester.binding.defaultBinaryMessenger;
    messenger.setMockMethodCallHandler(SystemChannels.menu, (call) async {
      if (call.method != 'Menu.setMenus') return null;
      _menus = ((call.arguments as Map)['0'] as List).cast();
      changes++;
      return null;
    });
    messenger.setMockMethodCallHandler(_window, (call) async {
      if (call.method == 'perform') forTheSystem.add(call.arguments as String);
      return null;
    });
    addTearDown(() {
      messenger.setMockMethodCallHandler(SystemChannels.menu, null);
      messenger.setMockMethodCallHandler(_window, null);
    });
  }
  static const _window = MethodChannel('app_window');

  /// Starts the app with one file that was opened before.
  static Future<_MenuBar> start(WidgetTester tester, {Size size = computer, bool inDhivehi = false}) async {
    final app = await AppTester.start(tester, size: size, inDhivehi: inDhivehi);
    final menu = _MenuBar(app);
    // The first one came before anybody was listening.
    menu._isInFront(false);
    await app.settle(2);
    menu._isInFront(true);
    await app.settle(2);
    return menu;
  }

  final AppTester app;
  List<Map<Object?, Object?>> _menus = const [];
  int changes = 0;

  /// Commands for a window of the system.
  final forTheSystem = <String>[];

  List<String> get names => [for (final menu in _menus) menu['label']! as String];

  List<Map<Object?, Object?>> _itemsOf(String menu) =>
      (_menus.firstWhere((item) => item['label'] == menu)['children']! as List).cast();

  /// The labels, with `-` for a line. What the Mac brings along has a number.
  List<Object?> labels(String menu) => [
    for (final item in _itemsOf(menu))
      item['isDivider'] == true ? '-' : item['label'] ?? item['platformProvidedMenu'],
  ];

  Map<Object?, Object?> _find(String menu, String label) =>
      _itemsOf(menu).firstWhere((item) => item['label'] == label);

  bool isOn(String menu, String label) => _find(menu, label)['enabled']! as bool;

  /// Those that can be used now.
  List<String> on(String menu) => [
    for (final item in _itemsOf(menu))
      if (item case {'enabled': true, 'label': final String label}) label,
  ];

  Future<void> choose(String menu, String label, [String? below]) async {
    var item = _find(menu, label);
    if (below != null) {
      item = (item['children']! as List).cast<Map<Object?, Object?>>().firstWhere((i) => i['label'] == below);
    }
    expect(item['enabled'], isTrue, reason: label);
    _send(SystemChannels.menu, MethodCall('Menu.selectedCallback', item['id']));
    await app.settle();
  }

  void _isInFront(bool isInFront) => _send(_window, MethodCall('isInFront', isInFront));

  void _send(MethodChannel channel, MethodCall call) => app.tester.binding.defaultBinaryMessenger
      .handlePlatformMessage(channel.name, channel.codec.encodeMethodCall(call), (_) {})
      .ignore();
}

void main() {
  late Directory dir;
  setUpAll(AppTester.prepare);
  setUp(() {
    // For the recent files.
    dir = Directory.systemTemp.createTempSync('mac_menu');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (call) async => dir.path,
    );
  });
  tearDown(() => dir.deleteSync(recursive: true));

  testWidgets('has every command, and those for a file are off on the home screen', variant: _onMac, (
    tester,
  ) async {
    final menu = await _MenuBar.start(tester);
    expect(menu.names, ['Candor PDF', 'File', 'Edit', 'View', 'Tools', 'Window', 'Help']);
    int provided(PlatformProvidedMenuItemType type) => type.index;
    expect(menu.labels('Candor PDF'), [
      provided(PlatformProvidedMenuItemType.about),
      '-',
      'Settings and about',
      '-',
      provided(PlatformProvidedMenuItemType.servicesSubmenu),
      '-',
      provided(PlatformProvidedMenuItemType.hide),
      provided(PlatformProvidedMenuItemType.hideOtherApplications),
      provided(PlatformProvidedMenuItemType.showAllApplications),
      '-',
      provided(PlatformProvidedMenuItemType.quit),
    ]);
    expect(menu.labels('File'), [
      'Open a PDF',
      'Open recent',
      '-',
      'Close',
      'Save a copy',
      'Share',
      '-',
      'Print',
    ]);
    expect(menu.labels('Edit'), [
      ...['Undo', 'Redo', '-', 'Cut', 'Copy', 'Paste', 'Select all', '-', 'Search'],
    ]);
    expect(menu.labels('View'), [
      ...['Zoom in', 'Zoom out', 'Fit to width', '-', 'One page at a time', 'Dark pages', '-'],
      ...['Comments', 'Bookmarks', 'Contents', 'Pages', '-'],
      provided(PlatformProvidedMenuItemType.toggleFullScreen),
    ]);
    expect(
      menu.labels('Tools').where((label) => label != '-'),
      unorderedEquals([for (final tool in allTools) tool.label(englishWords)]),
    );
    expect(menu.on('File'), ['Open a PDF']);
    expect(menu.on('Edit'), isEmpty);
    expect(menu.on('View'), isEmpty);
    expect(menu.on('Tools'), hasLength(allTools.length));
    expect(menu.on('Window'), isEmpty);
    expect(menu.on('Help'), ['Licences']);
  });

  testWidgets('opens, saves, prints, shares and closes files', variant: _onMac, (tester) async {
    final menu = await _MenuBar.start(tester);
    final app = menu.app;
    app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
    await menu.choose('File', 'Open a PDF');
    expect(app.controller.file.file.name, 'beta.pdf');
    await app.settle(20);
    expect(menu.on('File'), containsAll(['Open recent', 'Close', 'Save a copy', 'Share', 'Print']));
    await menu.choose('File', 'Print');
    await menu.choose('File', 'Share');
    expect(app.files.done, ['print beta.pdf', 'share beta.pdf']);
    // The sheet comes out of the tab of the file.
    expect(app.files.shareOrigin, tester.getRect(find.byKey(GlobalObjectKey(app.workspace.active!))));
    await menu.choose('File', 'Save a copy');
    expect(app.files.done.last, 'save beta.pdf');
    await menu.choose('File', 'Close');
    expect(app.workspace.tabs, isEmpty);
    await menu.choose('File', 'Open recent', 'beta.pdf');
    expect(app.controller.file.file.name, 'beta.pdf');
    await menu.choose('Candor PDF', 'Settings and about');
    expect(app.workspace.active, isNull);
    expect(find.text('Licences'), findsOneWidget);
    await menu.choose('Help', 'Licences');
    expect(find.byType(LicensePage), findsOneWidget);
    // Nothing else is possible while something is open over the files.
    expect([menu.on('File'), menu.on('Tools'), menu.on('Window')], everyElement(isEmpty));
  });

  testWidgets('shows the pages in every way', variant: _onMac, (tester) async {
    final menu = await _MenuBar.start(tester);
    final app = menu.app;
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    final reading = app.controller.file.reading;
    double zoom() => app.controller.pages!.viewer.currentZoom;
    final before = zoom();
    await menu.choose('View', 'Zoom in');
    expect(zoom(), greaterThan(before));
    await menu.choose('View', 'Zoom out');
    await menu.choose('View', 'Zoom out');
    expect(zoom(), lessThan(before));
    await menu.choose('View', 'Fit to width');
    expect(zoom(), closeTo(app.controller.pages!.widthZoom, 0.001));

    await menu.choose('View', 'One page at a time');
    expect(reading.onePage, isTrue);
    expect(menu.labels('View'), containsAll(['Fit the page', 'Scroll all pages']));
    await menu.choose('View', 'Scroll all pages');
    expect(reading.onePage, isFalse);
    await menu.choose('View', 'Dark pages');
    expect(reading.darkPages, isTrue);
    await menu.choose('View', 'Light pages');
    expect(reading.darkPages, isFalse);

    for (final list in SideList.values) {
      await menu.choose('View', list.label(englishWords));
      expect(app.controller.sideList, list);
    }
    await menu.choose('View', 'Pages');
    expect(app.controller.sideList, isNull);
    // There is no room for them in a narrow window.
    tester.view.physicalSize = phone;
    await app.settle();
    expect(menu.on('View'), ['Zoom in', 'Zoom out', 'Fit to width', 'One page at a time', 'Dark pages']);
  });

  testWidgets('opens tools on the file in sight, or asks for one', variant: _onMac, (tester) async {
    final menu = await _MenuBar.start(tester);
    final app = menu.app;
    app.files.chosen = [AppTester.read('test/fixtures/beta.pdf')];
    await menu.choose('Tools', 'Comment');
    expect((app.controller.file.file.name, app.controller.tool), ('beta.pdf', commentTool));
    // The pages of a tool can be zoomed, but are always below each other.
    expect(menu.on('View'), [
      'Zoom in',
      'Zoom out',
      'Fit to width',
      'Comments',
      'Bookmarks',
      'Contents',
      'Pages',
    ]);
    final before = app.controller.pages!.viewer.currentZoom;
    await menu.choose('View', 'Zoom in');
    expect(app.controller.pages!.viewer.currentZoom, greaterThan(before));
    // Its pages go when another tool shows them in a grid.
    await menu.choose('Tools', 'Arrange pages');
    expect(app.controller.tool, arrangeTool);
    expect(menu.on('View'), isEmpty);
    await menu.choose('Tools', 'Password');
    expect(app.controller.tool, protectTool);
    expect(menu.on('File'), isNot(contains('Save a copy')));
    await menu.choose('Tools', 'Combine files');
    expect(app.controller.tool, isNull);
    expect(find.text('Combine files'), findsWidgets);
    expect(menu.on('Tools'), isEmpty);
  });

  testWidgets('edits the field that the person types in, or else the file', variant: _onMac, (tester) async {
    final menu = await _MenuBar.start(tester);
    final app = menu.app;
    String? clipboard = 'line';
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
      if (call.method == 'Clipboard.setData') clipboard = (call.arguments as Map)['text'] as String?;
      return switch (call.method) {
        'Clipboard.getData' => {'text': clipboard},
        'Clipboard.hasStrings' => {'value': true},
        _ => null,
      };
    });
    addTearDown(
      () => tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, null),
    );
    await app.open('beta.pdf');
    expect(menu.on('Edit'), ['Select all', 'Search']);
    await menu.choose('Edit', 'Select all');
    expect(menu.on('Edit'), ['Copy', 'Select all', 'Search']);
    await menu.choose('Edit', 'Copy');
    expect(clipboard, contains('Beta page 1'));

    await menu.choose('Edit', 'Search');
    expect(find.byType(ReaderSearchBar), findsOneWidget);
    expect(menu.on('Edit'), ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Select all', 'Search']);
    final field = tester.widget<EditableText>(find.byType(EditableText)).controller;
    clipboard = 'line';
    await menu.choose('Edit', 'Paste');
    expect(field.text, 'line');
    // The field takes notes for undo after a moment without typing.
    await app.settle(8);
    await menu.choose('Edit', 'Select all');
    expect(field.selection, const TextSelection(baseOffset: 0, extentOffset: 4));
    await menu.choose('Edit', 'Cut');
    expect((field.text, clipboard), ('', 'line'));
    await app.settle(8);
    await menu.choose('Edit', 'Undo');
    expect(field.text, 'line');
    await menu.choose('Edit', 'Redo');
    expect(field.text, '');
    expect(app.controller.file.isChanged, isFalse);

    // Without a field they belong to the open tool.
    await app.open('beta.pdf', tool: arrangeTool);
    await app.tapText('Select all');
    await app.tapText('Turn right');
    expect(menu.on('Edit'), ['Undo', 'Search']);
    await menu.choose('Edit', 'Undo');
    expect(app.controller.work!.hasChanges, isFalse);
    await menu.choose('Edit', 'Redo');
    expect(app.controller.work!.hasChanges, isTrue);
  });

  testWidgets('works in a question, and leaves typing to a window of the system', variant: _onMac, (
    tester,
  ) async {
    final menu = await _MenuBar.start(tester);
    final app = menu.app;
    await app.openFile(AppTester.read('test/fixtures/locked.pdf'));
    // It asks for the password.
    expect(find.byType(AlertDialog), findsOneWidget);
    expect(menu.on('File'), isEmpty);
    expect(menu.on('Edit'), containsAll(['Cut', 'Copy', 'Paste', 'Select all']));

    menu._isInFront(false);
    await app.settle(2);
    expect(
      [menu.on('File'), menu.on('View'), menu.on('Tools')],
      [
        ['Close'],
        isEmpty,
        isEmpty,
      ],
    );
    await menu.choose('Edit', 'Paste');
    await menu.choose('File', 'Close');
    expect(menu.forTheSystem, ['paste:', 'performClose:']);
    expect(find.byType(AlertDialog), findsOneWidget);
  });

  testWidgets('is sent again only when it looks different', variant: _onMac, (tester) async {
    final menu = await _MenuBar.start(tester);
    final app = menu.app;
    await app.openFile(AppTester.read('test/reader/guide.pdf'));
    // Until it is among the recent files.
    await app.settle(20);
    final before = menu.changes;
    app.controller.reader!.pages.goToPage(5);
    await app.settle();
    app.controller.showSideList(SideList.bookmarks);
    await app.settle();
    expect(menu.changes, before);
    // The commands are for the file that is in sight now.
    await app.open('beta.pdf');
    await menu.choose('File', 'Close');
    expect([for (final tab in app.workspace.tabs) tab.file.file.name], ['guide.pdf']);
  });

  testWidgets('is in Dhivehi too', variant: _onMac, (tester) async {
    final menu = await _MenuBar.start(tester, inDhivehi: true);
    final words = lookupWords(const Locale('dv'));
    expect(menu.names, [
      'Candor PDF',
      ...[words.menuFile, words.menuEdit, words.menuView, words.toolsTab, words.menuWindow, words.menuHelp],
    ]);
  });
}

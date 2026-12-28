import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/open_document.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../files/recent_files.dart';
import '../home/file_tools.dart';
import '../home/settings_view.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'file_controller.dart';
import 'workspace.dart';

/// The menu at the top of the screen of a Mac. Other systems have none.
///
/// A key goes to the app first, and on to the menu only when nothing in the app has used it. So a command can have the
/// same key here and in the app, and still runs once.
class MacMenu extends StatefulWidget {
  const MacMenu({
    super.key,
    required this.workspace,
    required this.onOpen,
    required this.onSettings,
    required this.child,
  });
  final Workspace workspace;

  /// Asks for a file, and opens it with a tool.
  final Future<void> Function([DocumentTool? tool]) onOpen;
  final VoidCallback onSettings;
  final Widget child;

  @override
  State<MacMenu> createState() => _MacMenuState();
}

class _MacMenuState extends State<MacMenu> {
  static const _window = OptionalMethodChannel('app_window');
  static bool get _isMac => !kIsWeb && defaultTargetPlatform == TargetPlatform.macOS;

  /// Off while a window of the system is in front, such as the one to save a file.
  final _isInFront = ValueNotifier(true);

  /// The menu, and what can be seen of it. The Mac gets a new one only when that is different, because it could be open.
  /// So whatever a command needs is looked up when it runs.
  var _menus = const <PlatformMenu>[];
  var _looks = const <Object?>[];
  var _newLooks = <Object?>[];

  Workspace get _workspace => widget.workspace;
  FileController? get _controller => _workspace.active?.controller;
  ReaderActions? get _reader => _controller?.reader;

  /// The field that the person types in.
  static BuildContext? get _field {
    final context = primaryFocus?.context;
    return context?.findAncestorStateOfType<EditableTextState>() == null ? null : context;
  }

  @override
  void initState() {
    super.initState();
    if (!_isMac) return;
    _window.setMethodCallHandler((call) async {
      if (call.method == 'isInFront') _isInFront.value = call.arguments as bool;
    });
  }

  @override
  void dispose() {
    if (_isMac) _window.setMethodCallHandler(null);
    _isInFront.dispose();
    super.dispose();
  }

  // What the commands do

  Future<void> _openRecent(RecentFile recent) async {
    try {
      final file = await _workspace.recentFiles.open(recent);
      if (!mounted) return;
      if (file == null) return showMessage(context, context.words.fileGone(context.words.apart(recent.name)));
      await _workspace.open(context, file);
    } on Object {
      if (mounted) showMessage(context, context.words.fileNotRead);
    }
  }

  void _share() {
    // The sheet points to the tab of the file.
    final tab = GlobalObjectKey(_workspace.active!).currentContext;
    unawaited(_controller!.share(tab ?? context));
  }

  void _use(Tool tool) => unawaited(switch (tool) {
    DocumentTool() => _controller?.open(tool) ?? widget.onOpen(tool),
    FileTool() => _controller?.openFileTool(tool) ?? startFileTool(context, _workspace, tool),
  });

  void _toggleList(SideList list) => _controller!.showSideList(_controller!.sideList == list ? null : list);

  // The menu

  /// A command that cannot be used now has no [run].
  PlatformMenuItem _item(String label, VoidCallback? run, {SingleActivator? shortcut, Object? about}) {
    _newLooks.addAll([label, run != null, about]);
    return PlatformMenuItem(label: label, onSelected: run, shortcut: shortcut);
  }

  static PlatformMenuItem _provided(PlatformProvidedMenuItemType type) =>
      PlatformProvidedMenuItem(type: type);

  static PlatformMenu _menu(String label, List<List<PlatformMenuItem>> groups) => PlatformMenu(
    label: label,
    menus: [for (final group in groups) PlatformMenuItemGroup(members: group)],
  );

  /// With [isOn] false, something is open over the files, and only typing is possible.
  List<PlatformMenu> _buildMenus(Words words, {required bool isOn, required bool hasLists}) {
    final controller = isOn ? _controller : null;
    final reader = controller?.reader;
    final reading = controller?.file.reading;
    final pages = controller?.pages;
    final isEmpty = _workspace.tabs.isEmpty;
    VoidCallback? when(bool isPossible, VoidCallback run) => isPossible ? run : null;
    return [
      _menu(appName, [
        [_provided(PlatformProvidedMenuItemType.about)],
        [_item(words.settingsAndAbout, when(isOn, widget.onSettings), shortcut: _command(_Key.comma))],
        [_provided(PlatformProvidedMenuItemType.servicesSubmenu)],
        [
          _provided(PlatformProvidedMenuItemType.hide),
          _provided(PlatformProvidedMenuItemType.hideOtherApplications),
          _provided(PlatformProvidedMenuItemType.showAllApplications),
        ],
        [_provided(PlatformProvidedMenuItemType.quit)],
      ]),
      _menu(words.menuFile, [
        [
          _item(words.openPdf, when(isOn, widget.onOpen), shortcut: _command(_Key.keyO)),
          PlatformMenu(
            label: words.menuRecent,
            menus: [
              if (isOn)
                for (final recent in _workspace.recentFiles.files)
                  _item(recent.name, () => _openRecent(recent), about: recent.id),
            ],
          ),
        ],
        [
          _buildClose(words, controller),
          _item(
            controller?.saveLabel(words) ?? words.saveCopy,
            when(controller != null && !controller.savesInPanel, () => _controller?.saveCopy()),
            shortcut: _command(_Key.keyS),
          ),
          if (fileService.canShare)
            _item(words.share, when(controller != null && !controller.savesInPanel, _share)),
        ],
        [
          _item(
            words.print,
            when(controller != null, () => _controller?.print()),
            shortcut: _command(_Key.keyP),
          ),
        ],
      ]),
      _buildEdit(words, controller),
      _menu(words.menuView, [
        [
          _item(
            words.zoomIn,
            when(pages != null, () => _controller?.pages?.zoomIn()),
            shortcut: _command(_Key.add),
          ),
          _item(
            words.zoomOut,
            when(pages != null, () => _controller?.pages?.zoomOut()),
            shortcut: _command(_Key.minus),
          ),
          _item(
            reader != null && reading!.onePage ? words.fitPage : words.fitWidth,
            when(pages != null, () => _controller?.pages?.fit()),
            shortcut: _command(_Key.digit0),
          ),
        ],
        [
          // The menu has no marks for what is on, so each says what it would do.
          _item(
            reading?.onePage ?? false ? words.scrollPages : words.onePage,
            when(reader != null, () => _reader?.showOnePage(!_controller!.file.reading.onePage)),
          ),
          _item(
            reading?.darkPages ?? false ? words.lightPages : words.darkPages,
            when(reader != null, () {
              final reading = _controller?.file.reading;
              reading?.setDarkPages(!reading.darkPages);
            }),
          ),
        ],
        [
          for (final list in SideList.values)
            _item(list.label(words), when(pages != null && hasLists, () => _toggleList(list))),
        ],
        [_provided(PlatformProvidedMenuItemType.toggleFullScreen)],
      ]),
      _menu(words.toolsTab, [
        for (final group in ToolGroup.values)
          [
            for (final tool in allTools)
              if (tool.group == group) _item(tool.label(words), when(isOn, () => _use(tool))),
          ],
      ]),
      _menu(words.menuWindow, [
        [
          _provided(PlatformProvidedMenuItemType.minimizeWindow),
          _provided(PlatformProvidedMenuItemType.zoomWindow),
        ],
        [
          _item(
            words.nextFile,
            when(isOn && !isEmpty, _workspace.showNext),
            shortcut: const SingleActivator(_Key.tab, control: true),
          ),
          _item(
            words.previousFile,
            when(isOn && !isEmpty, () => _workspace.showNext(back: true)),
            shortcut: const SingleActivator(_Key.tab, control: true, shift: true),
          ),
        ],
        [_provided(PlatformProvidedMenuItemType.arrangeWindowsInFront)],
      ]),
      _menu(words.menuHelp, [
        [_item(words.licences, when(isOn, () => showLicences(context)))],
      ]),
    ];
  }

  static SingleActivator _command(LogicalKeyboardKey key, {bool shift = false}) =>
      SingleActivator(key, meta: true, shift: shift);

  /// In a window of the system, [action] is what a Mac calls the command.
  VoidCallback _inFront(String action) =>
      () => unawaited(_window.invokeMethod<void>('perform', action));

  PlatformMenuItem _buildClose(Words words, FileController? controller) => _item(
    words.close,
    !_isInFront.value
        ? _inFront('performClose:')
        : controller == null
        ? null
        : () => _controller?.closeFile(),
    shortcut: _command(_Key.keyW),
  );

  /// These are for the field that the person types in, wherever it is, and otherwise for the pages.
  PlatformMenu _buildEdit(Words words, FileController? controller) {
    final reader = controller?.reader;
    PlatformMenuItem edit(
      String label,
      String action,
      Intent intent,
      SingleActivator shortcut, [
      VoidCallback? run,
    ]) => _item(
      label,
      !_isInFront.value
          ? _inFront(action)
          : _field == null
          ? run
          : () {
              if (_field case final field?) Actions.maybeInvoke(field, intent);
            },
      shortcut: shortcut,
    );
    const cause = SelectionChangedCause.keyboard;
    return _menu(words.menuEdit, [
      [
        edit(
          words.undo,
          'undo:',
          const UndoTextIntent(cause),
          _command(_Key.keyZ),
          controller?.canUndo ?? false ? () => _controller?.undo() : null,
        ),
        edit(
          words.redo,
          'redo:',
          const RedoTextIntent(cause),
          _command(_Key.keyZ, shift: true),
          controller?.canRedo ?? false ? () => _controller?.redo() : null,
        ),
      ],
      [
        edit(words.cut, 'cut:', const CopySelectionTextIntent.cut(cause), _command(_Key.keyX)),
        edit(
          words.copy,
          'copy:',
          CopySelectionTextIntent.copy,
          _command(_Key.keyC),
          reader?.hasSelection.value ?? false ? () => _reader?.copySelection() : null,
        ),
        edit(words.paste, 'paste:', const PasteTextIntent(cause), _command(_Key.keyV)),
        edit(
          words.selectAll,
          'selectAll:',
          const SelectAllTextIntent(cause),
          _command(_Key.keyA),
          reader == null ? null : () => _reader?.selectAll(),
        ),
      ],
      [
        _item(
          words.search,
          controller == null ? null : () => _controller?.search(),
          shortcut: _command(_Key.keyF),
        ),
      ],
    ]);
  }

  @override
  Widget build(BuildContext context) {
    if (!_isMac) return widget.child;
    final isCurrent = ModalRoute.isCurrentOf(context) ?? true;
    final hasLists = ScreenKind.of(context) == ScreenKind.computer;
    return ListenableBuilder(
      listenable: Listenable.merge([
        _isInFront,
        // Knows the field that the person types in.
        FocusManager.instance,
        _workspace.recentFiles,
        _workspace.active?.news,
      ]),
      builder: (context, child) => ListenableBuilder(
        listenable: Listenable.merge([_reader?.hasSelection]),
        builder: (context, child) {
          _newLooks = [];
          final menus = _buildMenus(context.words, isOn: isCurrent && _isInFront.value, hasLists: hasLists);
          if (!listEquals(_newLooks, _looks)) {
            _menus = menus;
            _looks = _newLooks;
          }
          return PlatformMenuBar(menus: _menus, child: child);
        },
        child: child,
      ),
      child: widget.child,
    );
  }
}

typedef _Key = LogicalKeyboardKey;

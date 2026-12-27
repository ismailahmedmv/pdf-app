import 'dart:async';
import 'dart:ui' show AppExitResponse;

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../files/incoming_files.dart';
import '../home/file_tools.dart';
import '../home/home_page.dart';
import '../reader/dark_pages.dart';
import '../scan/scanner.dart';
import 'file_tabs.dart';
import 'file_view.dart';
import 'leave_page.dart';
import 'workspace.dart';

/// The whole app: the home screen and the open files.
class WorkspacePage extends StatefulWidget {
  const WorkspacePage({super.key, required this.workspace, required this.incomingFiles});
  final Workspace workspace;
  final IncomingFiles incomingFiles;

  @override
  State<WorkspacePage> createState() => _WorkspacePageState();
}

class _WorkspacePageState extends State<WorkspacePage> {
  StreamSubscription<PdfFile>? _incoming;
  final _homeView = ValueNotifier(HomeView.home);

  /// For a computer, where the person closes the window of the app.
  late final _lifecycle = AppLifecycleListener(onExitRequested: _mayExit);
  late final _stopAsking = askBeforeLeaving(() => _workspace.hasUnsavedWork);

  Workspace get _workspace => widget.workspace;

  @override
  void initState() {
    super.initState();
    _lifecycle;
    _stopAsking;
    // The home screen shows it as soon as it is found. A file from another app does not wait for that.
    unawaited(_quietly(_workspace.drafts.load));
    unawaited(
      _quietly(
        () => keepLateScans(
          (scan) => _workspace.drafts.add(scan, tool: 'scan'),
          onFailure: (message) {
            if (mounted) showMessage(context, message);
          },
        ),
      ),
    );
    _incoming = widget.incomingFiles.files.listen(
      _receive,
      onError: (Object error) {
        if (mounted) showMessage(context, '$error');
      },
    );
  }

  @override
  void dispose() {
    _incoming?.cancel();
    _lifecycle.dispose();
    _stopAsking();
    _homeView.dispose();
    super.dispose();
  }

  /// The app works without what [action] does.
  static Future<void> _quietly(Future<void> Function() action) async {
    try {
      await action();
    } on Object {
      // Nobody has asked for it.
    }
  }

  Future<AppExitResponse> _mayExit() async {
    if (!await _workspace.mayClose(_workspace.tabs)) return AppExitResponse.cancel;
    await _workspace.discardDrafts();
    return AppExitResponse.exit;
  }

  Future<void> _receive(PdfFile file) async {
    if (!mounted) return;
    // What is open over the files would hide the new one. Whoever has opened it learns first that it is gone.
    var holdsWork = false;
    Navigator.of(context).popUntil((route) {
      // Such as a list of files to combine. It does not go away without a word.
      holdsWork = !route.isFirst && route.popDisposition == RoutePopDisposition.doNotPop;
      return route.isFirst || holdsWork;
    });
    if (holdsWork) {
      final opens = await askYesOrNo(
        context,
        title: 'Open ${file.name}?',
        text: 'What is open over your files now will be closed.',
        no: 'Not now',
        yes: 'Open',
      );
      if (!opens || !mounted) return;
      Navigator.of(context).popUntil((route) => route.isFirst);
    }
    await Future<void>.delayed(Duration.zero);
    if (!mounted) return;
    // A phone and a tablet show one file at a time.
    await _workspace.open(context, file, closesOthers: !ScreenKind.hasWindows);
  }

  Future<void> _open() async {
    try {
      final file = await fileService.pickPdf();
      if (file != null && mounted) await _workspace.open(context, file);
    } on Object {
      if (mounted) showMessage(context, 'That file could not be read.');
    }
  }

  /// As dark as the file in sight.
  Widget _buildTabs(WorkspaceTab? active) => ListenableBuilder(
    listenable: Listenable.merge([active?.file.reading]),
    builder: (context, _) => Theme(
      data: active?.file.reading.darkPages ?? false ? darkReaderTheme() : Theme.of(context),
      child: SafeArea(
        bottom: false,
        child: FileTabs(workspace: _workspace, onOpen: _open),
      ),
    ),
  );

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: Listenable.merge([_workspace, _homeView]),
    builder: (context, _) {
      final tabs = _workspace.tabs;
      final active = _workspace.active;
      final content = IndexedStack(
        index: active == null ? 0 : tabs.indexOf(active) + 1,
        sizing: StackFit.expand,
        children: [
          _Page(
            isShown: active == null,
            // Its messages belong above its own bar, and those of this page over whatever is in sight.
            child: ScaffoldMessenger(
              child: HomePage(workspace: _workspace, view: _homeView),
            ),
          ),
          for (final tab in tabs)
            _Page(
              key: ObjectKey(tab),
              isShown: tab == active,
              child: FileView(
                tab: tab,
                workspace: _workspace,
                onFileTool: (tool, file) => startFileTool(context, _workspace, tool, first: file),
              ),
            ),
        ],
      );
      return PopScope(
        canPop: active == null && _homeView.value == HomeView.home,
        onPopInvokedWithResult: (didPop, _) {
          if (didPop) return;
          active == null ? _homeView.value = HomeView.home : active.goBack?.call();
        },
        child: CallbackShortcuts(
          bindings: {
            const SingleActivator(LogicalKeyboardKey.keyO, control: true): _open,
            const SingleActivator(LogicalKeyboardKey.keyO, meta: true): _open,
          },
          child: Scaffold(
            // The screens inside make room for the keyboard themselves.
            resizeToAvoidBottomInset: false,
            body: Column(
              children: [
                if (ScreenKind.hasWindows) _buildTabs(active),
                Expanded(key: const ValueKey('content'), child: content),
              ],
            ),
          ),
        ),
      );
    },
  );
}

/// Keeps what is behind the page in sight from taking the keyboard, moving, or being read out.
class _Page extends StatefulWidget {
  const _Page({super.key, required this.isShown, required this.child});
  final bool isShown;
  final Widget child;

  @override
  State<_Page> createState() => _PageState();
}

class _PageState extends State<_Page> {
  /// Knows which part of the page had the focus.
  final _focus = FocusScopeNode(debugLabel: 'Page', traversalEdgeBehavior: TraversalEdgeBehavior.parentScope);

  @override
  void initState() {
    super.initState();
    if (widget.isShown) _takeFocus();
  }

  @override
  void didUpdateWidget(_Page old) {
    super.didUpdateWidget(old);
    if (widget.isShown && !old.isShown) _takeFocus();
  }

  /// So that the keyboard works without a click on the page. A question over it keeps the focus.
  void _takeFocus() => WidgetsBinding.instance.addPostFrameCallback((_) {
    if (mounted && widget.isShown) _focus.enclosingScope?.setFirstFocus(_focus);
  });

  @override
  void dispose() {
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => TickerMode(
    enabled: widget.isShown,
    child: ExcludeFocus(
      excluding: !widget.isShown,
      child: FocusScope(node: _focus, child: widget.child),
    ),
  );
}

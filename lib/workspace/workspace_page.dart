import 'dart:async';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../files/incoming_files.dart';
import '../home/file_tools.dart';
import '../home/home_page.dart';
import 'file_tabs.dart';
import 'file_view.dart';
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

  Workspace get _workspace => widget.workspace;

  @override
  void initState() {
    super.initState();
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
    _homeView.dispose();
    super.dispose();
  }

  Future<void> _receive(PdfFile file) async {
    if (!mounted) return;
    // A question or a choice that is still open would lie over the file.
    Navigator.popUntil(context, (route) => route.isFirst);
    // A phone and a tablet show one file at a time.
    if (ScreenKind.of(context) != ScreenKind.computer) {
      for (final tab in _workspace.tabs) {
        if (!await _workspace.close(tab)) return;
      }
      if (!mounted) return;
    }
    await _workspace.open(context, file);
  }

  Future<void> _open() async {
    try {
      final file = await fileService.pickPdf();
      if (file != null && mounted) await _workspace.open(context, file);
    } on Object {
      if (mounted) showMessage(context, 'That file could not be read.');
    }
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: Listenable.merge([_workspace, _homeView]),
    builder: (context, _) {
      final tabs = _workspace.tabs;
      final active = _workspace.active;
      final isComputer = ScreenKind.of(context) == ScreenKind.computer;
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
                if (isComputer)
                  SafeArea(
                    bottom: false,
                    child: FileTabs(workspace: _workspace, onOpen: _open),
                  ),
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
class _Page extends StatelessWidget {
  const _Page({super.key, required this.isShown, required this.child});
  final bool isShown;
  final Widget child;

  @override
  Widget build(BuildContext context) => TickerMode(
    enabled: isShown,
    child: ExcludeFocus(excluding: !isShown, child: child),
  );
}

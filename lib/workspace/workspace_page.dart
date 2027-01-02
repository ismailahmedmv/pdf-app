import 'dart:async';
import 'dart:ui' show AppExitResponse;

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../arrange/photo_pages.dart';
import '../core/change_document.dart';
import '../core/cover.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../files/incoming_files.dart';
import '../files/lost_saves.dart';
import '../home/file_previews.dart';
import '../home/file_tools.dart';
import '../home/home_page.dart';
import '../home/icon_shortcuts.dart';
import '../home/pick_file.dart';
import '../reader/dark_pages.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'arrivals.dart';
import 'file_in_sight.dart';
import 'file_tabs.dart';
import 'file_view.dart';
import 'leave_page.dart';
import 'mac_menu.dart';
import 'window_title.dart';
import 'workspace.dart';

/// The whole app: the home screen and the open files.
class WorkspacePage extends StatefulWidget {
  const WorkspacePage({super.key, required this.workspace, required this.incomingFiles, this.shortcut});
  final Workspace workspace;
  final IncomingFiles incomingFiles;

  /// The one that has started the app on a computer.
  final IconShortcut? shortcut;

  @override
  State<WorkspacePage> createState() => _WorkspacePageState();
}

class _WorkspacePageState extends State<WorkspacePage> {
  StreamSubscription<Arrival>? _incoming;
  final _homeView = ValueNotifier(HomeView.home);
  late final _previews = FilePreviews(_workspace.recentFiles);

  /// The first is for a computer, where the person closes the window of the app.
  late final _lifecycle = AppLifecycleListener(
    onExitRequested: _mayExit,
    onResume: () {
      unawaited(_quietly(_workspace.drafts.loadOnNewDay));
      if (ScreenKind.hasWindows) unawaited(_quietly(_workspace.lastFiles.writeAgain));
    },
  );
  late final _stopAsking = askBeforeLeaving(() => _workspace.hasUnsavedWork);

  Workspace get _workspace => widget.workspace;

  @override
  void initState() {
    super.initState();
    _lifecycle;
    _stopAsking;
    // The home screen shows it as soon as it is found. A file from another app does not wait for that.
    unawaited(_quietly(_workspace.drafts.start));
    if (ScreenKind.hasWindows) unawaited(_quietly(_workspace.lastFiles.start));
    unawaited(
      _quietly(
        () => keepLateScans(
          (scan) => _workspace.drafts.add(scan, tool: 'scan'),
          onFailure: (message) {
            if (mounted) showMessage(context, message(context.words));
          },
        ),
      ),
    );
    unawaited(_quietly(() => listenForLostSaves(_tellLostSave)));
    unawaited(_quietly(() => listenForIconShortcuts(_startShortcut)));
    if (widget.shortcut case final shortcut?) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _startShortcut(shortcut));
    }
    _incoming = widget.incomingFiles.arrivals.listen(_receive);
    _workspace.onSavedAndClosed = _tellSaved;
  }

  final _homeKey = GlobalKey();

  void _tellSaved(String name) {
    final shown = _workspace.active == null ? _homeKey.currentContext : context;
    if (!mounted || shown == null) return;
    final words = context.words, file = words.apart(name);
    showMessage(shown, kIsWeb ? words.downloaded(file) : words.savedAs(file));
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // Again whenever the app is in another language.
    final words = context.words;
    unawaited(_quietly(() => nameIconShortcuts(words)));
  }

  @override
  void dispose() {
    _workspace.onSavedAndClosed = null;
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
    await _quietly(_workspace.lastFiles.noteEnd);
    await _workspace.discardDrafts();
    return AppExitResponse.exit;
  }

  /// Ends when the file is open that was in sight before the system stopped the app.
  Future<void>? _returning;
  bool _hasArrival = false;

  Future<void> _return(String id) => _quietly(() async {
    if (_hasArrival || _workspace.tabs.isNotEmpty) return;
    await showCover(context, context.words.oneMoment, () async {
      final file = await _workspace.recentFiles.openById(id);
      if (file != null && mounted && !_hasArrival) await _workspace.open(context, file);
    });
  });

  /// Waits for a tap, because a short message would go unseen while the file that was in sight comes back.
  Future<void> _tellLostSave(String name) async {
    await _returning;
    if (!mounted) return;
    final words = context.words;
    final file = name.isEmpty ? words.thatFile : words.apart(name);
    final drafts = _workspace.drafts;
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text(words.notSaved),
        // The list of unfinished work may come later than the message.
        content: ListenableBuilder(
          listenable: drafts,
          builder: (context, _) => Text(
            _workspace.tabs.isEmpty && drafts.unfinished.isNotEmpty
                ? words.lostSaveWithWork(file, words.unfinishedWork)
                : words.lostSaveText(file),
          ),
        ),
        actions: [FilledButton(onPressed: () => Navigator.pop(context), child: Text(words.ok))],
      ),
    );
  }

  /// What the person wants now goes before the file that was in sight when the system stopped the app.
  Future<void> _stopReturning() async {
    _hasArrival = true;
    if (_returning case final returning?) {
      // A question for the password of that file would be in the way.
      Navigator.of(context).popUntil((route) => route.isFirst);
      await returning;
    }
  }

  /// Ends when the photos that have come so far are pages, or the person does not want that.
  Future<void> _photosDone = Future.value();

  /// While there is a question about photos, the next thing waits. It would close the question, and the photos would be
  /// gone without a word.
  Future<void> _receive(Arrival arrival) async {
    final before = _photosDone;
    final done = Completer<void>();
    if (arrival.pictures.isNotEmpty) _photosDone = done.future;
    try {
      await before;
      await _take(arrival);
    } finally {
      done.complete();
    }
  }

  Future<void> _take(Arrival arrival) async {
    if (!mounted) return;
    await _stopReturning();
    if (!mounted) return;
    final Arrival(:pdfs, :pictures, :refused, :wasChosen, :startedApp) = arrival;
    if (pdfs.isNotEmpty) await _openArrived(pdfs, startedApp: startedApp);
    // A file that comes in sight takes the keyboard, and a question after it needs that.
    if (pdfs.isNotEmpty) await WidgetsBinding.instance.endOfFrame;
    if (!mounted) return;
    // Who sends photos to the app on a phone has said what they want. On a computer they may have dropped the wrong file,
    // and a photo that was chosen may have been for a signature.
    final isMeant = !ScreenKind.hasWindows && !wasChosen && pdfs.isEmpty;
    if (pictures.isNotEmpty) {
      final photoPages = isMeant
          ? await askForPhotoPages(context)
          : await askToUsePictures(context, pictures);
      if (photoPages != null && await _makeRoomFor(pictures) && mounted) {
        await startFileTool(context, _workspace, picturesTool, files: pictures, photoPages: photoPages);
      }
    }
    if (mounted && refused.isNotEmpty) await showRefused(context, refused);
  }

  Future<bool> _makeRoomFor(List<PdfFile> files) {
    final words = context.words;
    return _leaveScreens(
      title: files.length == 1
          ? words.openNameTitle(words.apart(files.first.name))
          : words.openFilesTitle(files.length),
      yes: words.open,
    );
  }

  Future<void> _openArrived(List<PdfFile> files, {required bool startedApp}) async {
    if (!await _makeRoomFor(files) || !mounted) return;
    // A phone and a tablet show one file at a time.
    if (ScreenKind.hasWindows || files.length == 1) {
      for (final file in files) {
        if (!mounted) return;
        await _workspace.open(context, file, closesOthers: !ScreenKind.hasWindows, startedApp: startedApp);
      }
      return;
    }
    final combines = await askToCombine(context, files);
    if (combines == null || !mounted) return;
    combines
        ? await startFileTool(context, _workspace, combineTool, files: files)
        : await _workspace.open(context, files.first, closesOthers: true);
  }

  /// The same as the button on the home screen, from wherever the person was in the app.
  Future<void> _startShortcut(IconShortcut shortcut) async {
    await _photosDone;
    if (!mounted) return;
    await _stopReturning();
    if (!mounted) return;
    if (!await _leaveScreens(title: shortcut.label(context.words), yes: context.words.goOn)) return;
    if (!mounted) return;
    switch (shortcut) {
      case IconShortcut.scan:
        await startFileTool(context, _workspace, scanTool);
      case IconShortcut.open:
        await _open();
      case IconShortcut.sign:
        final file = await pickFileFor(
          context,
          signTool,
          recentFiles: _workspace.recentFiles,
          previews: _previews,
        );
        if (file == null || !mounted) return;
        await _workspace.open(context, file, tool: signTool, closesOthers: !ScreenKind.hasWindows);
    }
  }

  /// Closes what is open over the files, because it would hide the new one. Asks with [title] and [yes] when that is work.
  /// False when the person wants to stay there.
  Future<bool> _leaveScreens({required String title, required String yes}) async {
    if (!mounted) return false;
    // Whoever has opened it learns first that it is gone.
    var holdsWork = false;
    Navigator.of(context).popUntil((route) {
      // Such as a list of files to combine. It does not go away without a word.
      holdsWork = !route.isFirst && route.popDisposition == RoutePopDisposition.doNotPop;
      return route.isFirst || holdsWork;
    });
    if (holdsWork) {
      final words = context.words;
      final opens = await askYesOrNo(
        context,
        title: title,
        text: words.openClosesOthers,
        no: words.notNow,
        yes: yes,
      );
      if (!opens || !mounted) return false;
      Navigator.of(context).popUntil((route) => route.isFirst);
    }
    await Future<void>.delayed(Duration.zero);
    return mounted;
  }

  Future<void> _open([DocumentTool? tool]) async {
    try {
      final file = await fileService.pickPdf();
      if (file == null || !mounted) return;
      await _workspace.open(context, file, tool: tool, closesOthers: !ScreenKind.hasWindows);
    } on Object {
      if (mounted) showMessage(context, context.words.fileNotRead);
    }
  }

  void _showSettings() {
    _homeView.value = HomeView.settings;
    _workspace.show(null);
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
              child: HomePage(
                key: _homeKey,
                workspace: _workspace,
                view: _homeView,
                isFileComing: widget.incomingFiles.isComing,
              ),
            ),
          ),
          for (final tab in tabs)
            _Page(
              key: ObjectKey(tab),
              isShown: tab == active,
              // The keys that scroll are for one list. The home screen has that, and a file has its pages.
              child: PrimaryScrollController.none(
                child: FileView(
                  tab: tab,
                  workspace: _workspace,
                  onFileTool: (tool, file) => startFileTool(context, _workspace, tool, first: file),
                ),
              ),
            ),
        ],
      );
      return PopScope(
        canPop: active == null && _homeView.value == HomeView.home,
        onPopInvokedWithResult: (didPop, _) {
          if (didPop) return;
          active == null ? _homeView.value = _homeView.value.parent : active.goBack?.call();
        },
        child: CallbackShortcuts(
          bindings: {
            const SingleActivator(LogicalKeyboardKey.keyO, control: true): _open,
            const SingleActivator(LogicalKeyboardKey.keyO, meta: true): _open,
            const SingleActivator(LogicalKeyboardKey.comma, control: true): _showSettings,
            const SingleActivator(LogicalKeyboardKey.comma, meta: true): _showSettings,
            const SingleActivator(LogicalKeyboardKey.tab, control: true): _workspace.showNext,
            const SingleActivator(LogicalKeyboardKey.tab, control: true, shift: true): () =>
                _workspace.showNext(back: true),
          },
          child: Scaffold(
            // The screens inside make room for the keyboard themselves.
            resizeToAvoidBottomInset: false,
            body: Column(
              children: [
                if (ScreenKind.hasWindows) _buildTabs(active),
                Expanded(
                  key: const ValueKey('content'),
                  child: MacMenu(
                    workspace: _workspace,
                    onOpen: _open,
                    onSettings: _showSettings,
                    child: FileInSight(
                      workspace: _workspace,
                      onReturn: (id) => _returning = _return(id).whenComplete(() => _returning = null),
                      child: WindowTitle(tab: active, child: content),
                    ),
                  ),
                ),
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
      // A message stays with its page. Two pages can have the same one, which Flutter takes for one that moves
      // to the next screen.
      child: HeroMode(
        enabled: false,
        child: FocusScope(node: _focus, child: widget.child),
      ),
    ),
  );
}

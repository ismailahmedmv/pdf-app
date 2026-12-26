import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/copy_buttons.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../reader/dark_pages.dart';
import '../reader/reader_dialogs.dart';
import '../reader/reader_view.dart';
import '../tools/document_tools.dart';
import '../tools/tool_list.dart';
import 'computer_bar.dart';
import 'file_controller.dart';
import 'side_panel.dart';
import 'tool_work.dart';
import 'working_file.dart';
import 'workspace.dart';

/// One open file: its pages to read, or the tool that is open on it, with the bars around them.
class FileView extends StatefulWidget {
  const FileView({super.key, required this.tab, required this.workspace, required this.onFileTool});
  final WorkspaceTab tab;
  final Workspace workspace;

  /// Starts a tool that makes a new file, with the open file for a start.
  final Future<void> Function(FileTool tool, PdfFile file) onFileTool;

  @override
  State<FileView> createState() => _FileViewState();
}

class _FileViewState extends State<FileView> implements FileController {
  /// Messages belong to this file, not to those behind it.
  final _messenger = GlobalKey<ScaffoldMessengerState>();
  final _inside = GlobalKey();

  @override
  WorkingFile get file => widget.tab.file;

  @override
  DocumentTool? tool;
  QuickTool? _start;

  /// A tool keeps its state when the window changes its layout, and gets a new one when it is opened again.
  GlobalKey _toolKey = GlobalKey();

  @override
  QuickTool? quickTool;

  @override
  ToolWork? work;

  @override
  ReaderActions? reader;

  @override
  bool startsWithSearch = false;

  @override
  bool showsAllTools = false;

  @override
  SideList? sideList;

  @override
  final backHandlers = <bool Function()>[];

  /// What is going on, shown over everything. Null when nothing is.
  String? _busy;
  int _news = 0;

  /// For a phone, which may stop an app that is not in sight.
  late final _lifecycle = AppLifecycleListener(onHide: file.reading.savePage);

  /// Inside the messenger and the theme of this file.
  BuildContext get _context => _inside.currentContext ?? context;

  @override
  void initState() {
    super.initState();
    _lifecycle;
    file.addListener(_update);
    file.reading.addListener(_update);
    widget.tab
      ..mayClose = _mayClose
      ..goBack = _goBack;
    if (widget.tab.firstTool case final first?) {
      widget.tab.firstTool = null;
      WidgetsBinding.instance.addPostFrameCallback((_) => open(first));
    }
  }

  @override
  void dispose() {
    widget.tab
      ..mayClose = null
      ..goBack = null;
    work?.removeListener(_update);
    file.removeListener(_update);
    file.reading.removeListener(_update);
    _lifecycle.dispose();
    super.dispose();
  }

  void _update() {
    if (!mounted) return;
    // A tool may have news while the screen is being built.
    if (SchedulerBinding.instance.schedulerPhase == SchedulerPhase.persistentCallbacks) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _update());
    } else {
      setState(() => _news++);
    }
  }

  void _tell(String message) {
    if (mounted) showMessage(_context, message);
  }

  /// Runs [action] with a cover over the screen. Nothing else can be started meanwhile.
  Future<T?> _during<T>(String what, Future<T> Function() action) async {
    if (_busy != null) return null;
    setState(() => _busy = what);
    try {
      // Lets the cover show before the work starts.
      await WidgetsBinding.instance.endOfFrame;
      return await action();
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  // Tools

  @override
  void showQuickTool(QuickTool? quickTool) {
    if (this.quickTool == quickTool) return;
    this.quickTool = quickTool;
    _update();
  }

  @override
  void attach(ToolWork work) {
    this.work?.removeListener(_update);
    this.work = work..addListener(_update);
    _update();
  }

  @override
  void detach(ToolWork work) {
    if (this.work != work) return;
    work.removeListener(_update);
    this.work = null;
    _update();
  }

  @override
  Future<void> open(DocumentTool tool, {QuickTool? start}) async {
    if (_busy != null || !mounted) return;
    if (this.tool == tool) {
      if (start == null) return;
      if (start == _start && start != quickTool) {
        // The tool has gone on to something else, and would not notice the same start again.
        setState(() => _start = quickTool);
        await WidgetsBinding.instance.endOfFrame;
        if (!mounted || this.tool != tool) return;
      }
      setState(() => _start = start);
      return;
    }
    if (!await finishTool() || !mounted || !await _mayUse(tool) || !mounted) return;
    setState(() {
      this.tool = tool;
      _start = start;
      _toolKey = GlobalKey();
      showsAllTools = false;
    });
  }

  /// Whether the file can be changed with [tool]. Tells the person why not, or what they should know first.
  Future<bool> _mayUse(DocumentTool tool) async {
    final facts = file.facts;
    if (facts == null || tool == exportTool) return true;
    final allowed = switch (tool) {
      _ when tool == commentTool => facts.allowsCommenting,
      _ when tool == signTool => facts.allowsFilling,
      _ when tool == protectTool => facts.allowsNewPassword,
      _ => facts.allowsArranging,
    };
    return mayChange(_context, file.file, facts, isAllowed: allowed, isFirstChange: !file.isChanged);
  }

  @override
  Future<void> openFileTool(FileTool tool) async {
    if (!await finishTool() || !mounted) return;
    setState(() => showsAllTools = false);
    await widget.onFileTool(tool, file.copy);
  }

  void _closeTool() {
    if (!mounted) return;
    setState(() {
      tool = null;
      _start = null;
      quickTool = null;
    });
  }

  @override
  Future<bool> finishTool() async {
    if (tool == null) return true;
    if (_busy != null) return false;
    final work = this.work;
    if (work != null && work.hasChanges) {
      final changed = await _during('Making your changes…', work.finish);
      if (changed == null || !mounted || !await keep(changed, work.change)) return false;
    }
    _closeTool();
    return true;
  }

  @override
  Future<void> dropTool() async {
    if (_busy != null) return;
    if (work?.hasChanges ?? false) {
      final throwsAway = await askYesOrNo(
        _context,
        title: 'Throw away your changes?',
        text: 'What you did since you opened this tool will be lost. The PDF itself stays as it was.',
        no: 'Keep working',
        yes: 'Throw away',
      );
      if (!throwsAway) return;
    }
    _closeTool();
  }

  @override
  Future<bool> keep(PdfFile changed, String change) async {
    final kept = await _during('Making your changes…', () async {
      try {
        await file.keep(changed, change);
        return true;
      } on Object {
        return false;
      }
    });
    if (kept == null || !kept) _tell('The changes could not be put into the file. They are still here.');
    return kept ?? false;
  }

  @override
  bool get canUndo => (work?.canUndo ?? false) || (tool == null && file.canUndo);

  @override
  bool get canRedo => (work?.canRedo ?? false) || (tool == null && file.canRedo);

  @override
  void undo() => work?.canUndo ?? false ? work!.undo() : unawaited(_step(file.undo));

  @override
  void redo() => work?.canRedo ?? false ? work!.redo() : unawaited(_step(file.redo));

  Future<void> _step(Future<void> Function() step) async {
    if (tool != null) return;
    try {
      await _during('One moment…', step);
    } on Object {
      _tell('That could not be undone.');
    }
  }

  @override
  void toggleAllTools() {
    if (ScreenKind.of(context) == ScreenKind.phone) {
      unawaited(_showToolSheet());
    } else if (tool == null) {
      setState(() => showsAllTools = !showsAllTools);
    } else {
      unawaited(
        finishTool().then((isClosed) {
          if (isClosed && mounted) setState(() => showsAllTools = true);
        }),
      );
    }
  }

  void _choose(Tool tool) => switch (tool) {
    DocumentTool() => open(tool),
    FileTool() => openFileTool(tool),
  };

  Future<void> _showToolSheet() async {
    final chosen = await showModalBottomSheet<Tool>(
      context: _context,
      isScrollControlled: true,
      useSafeArea: true,
      showDragHandle: true,
      builder: (context) => SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsetsDirectional.only(start: 16, end: 8),
              child: Row(
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text('All tools', style: Theme.of(context).textTheme.titleMedium),
                    ),
                  ),
                  IconButton(
                    tooltip: 'Close',
                    icon: const Icon(Icons.close),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
            ToolList(onChoose: (tool) => Navigator.pop(context, tool)),
          ],
        ),
      ),
    );
    if (chosen != null) _choose(chosen);
  }

  @override
  void showSideList(SideList? list) => setState(() => sideList = list);

  @override
  Future<void> search() async {
    if (reader case final reader?) return reader.search();
    startsWithSearch = true;
    if (!await finishTool()) startsWithSearch = false;
  }

  // Saving

  @override
  Future<bool> saveCopy([PdfFile? copy]) async {
    if (copy == null && !await finishTool()) return false;
    copy ??= file.copy;
    try {
      if (!await fileService.saveCopy(copy)) return false;
    } on Object {
      _tell('The copy could not be saved. Check that there is enough space, or try another folder.');
      return false;
    }
    if (!mounted) return true;
    try {
      await file.markSaved(copy);
      unawaited(widget.workspace.remember(copy));
      _tell(
        kIsWeb ? '${copy.name} was downloaded.' : 'Your copy is saved and open. The original is not changed.',
      );
    } on Object {
      _tell('Saved ${copy.name}.');
    }
    _closeTool();
    return true;
  }

  @override
  Future<void> share(BuildContext button, [PdfFile? copy]) async {
    final box = button.findRenderObject() as RenderBox?;
    final origin = box == null || !box.hasSize ? null : box.localToGlobal(Offset.zero) & box.size;
    if (copy == null && !await finishTool()) return;
    try {
      await fileService.share(copy ?? file.copy, origin: origin);
    } on Object {
      _tell('Sharing did not work. You can save a copy instead.');
    }
  }

  @override
  Future<void> print() async {
    if (!(file.facts?.allowsPrinting ?? true)) return _tell(printingNotAllowed);
    if (!await finishTool() || _busy != null) return;
    try {
      await fileService.printPdf(await _withoutPassword());
    } on Object {
      _tell('This file could not be printed.');
    }
  }

  /// Printers cannot ask for a password, so they get an open copy of the pages.
  Future<PdfFile> _withoutPassword() async {
    if (!(file.facts?.isEncrypted ?? false)) return file.file;
    final bytes = await pdfEditor.arrange(
      sources: [file.file],
      pages: [for (var page = 0; page < file.document.pages.length; page++) PagePick(source: 0, page: page)],
      keepDocument: false,
    );
    return PdfFile(name: file.file.name, bytes: bytes);
  }

  // Closing

  Future<bool> _mayClose() async {
    if (_busy != null) return false;
    if (!file.isChanged && !(work?.hasChanges ?? false)) return true;
    // So that the person sees which file the question is about.
    widget.workspace.show(widget.tab);
    final answer = await showDialog<_Leave>(
      context: _context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: const Text('Save your changes?'),
        content: Text(
          '${file.file.nameWithoutExtension} has changes that are not saved. The original is not changed either way.',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, _Leave.drop), child: const Text('Throw away')),
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          FilledButton(
            onPressed: () => Navigator.pop(context, _Leave.save),
            child: const Text('Save a copy'),
          ),
        ],
      ),
    );
    return switch (answer) {
      null => false,
      _Leave.drop => true,
      _Leave.save => await saveCopy(),
    };
  }

  @override
  Future<bool> closeFile() => widget.workspace.close(widget.tab);

  bool _goBack() {
    if (_busy != null) return true;
    for (final handler in backHandlers.reversed.toList()) {
      if (handler()) return true;
    }
    if (tool != null) {
      unawaited(dropTool());
    } else if (showsAllTools && ScreenKind.of(context) != ScreenKind.phone) {
      setState(() => showsAllTools = false);
    } else {
      unawaited(closeFile());
    }
    return true;
  }

  // Layout

  Map<ShortcutActivator, VoidCallback> get _shortcuts {
    final apple =
        defaultTargetPlatform == TargetPlatform.macOS || defaultTargetPlatform == TargetPlatform.iOS;
    SingleActivator command(LogicalKeyboardKey key, {bool shift = false}) =>
        SingleActivator(key, control: !apple, meta: apple, shift: shift);
    return {
      command(LogicalKeyboardKey.keyF): search,
      command(LogicalKeyboardKey.keyP): print,
      command(LogicalKeyboardKey.keyS): saveCopy,
      command(LogicalKeyboardKey.keyW): closeFile,
      command(LogicalKeyboardKey.keyZ): () {
        if (canUndo) undo();
      },
      command(LogicalKeyboardKey.keyZ, shift: true): () {
        if (canRedo) redo();
      },
      command(LogicalKeyboardKey.keyY): () {
        if (canRedo) redo();
      },
    };
  }

  @override
  Widget build(BuildContext context) {
    // The bars too, because bright ones beside dark pages would light up the room.
    final theme = file.reading.darkPages ? darkReaderTheme() : Theme.of(context);
    return Theme(
      // Desktop systems shrink buttons by default, but many of their screens are touch screens.
      data: theme.copyWith(
        visualDensity: VisualDensity.standard,
        materialTapTargetSize: MaterialTapTargetSize.padded,
      ),
      child: ScaffoldMessenger(
        key: _messenger,
        child: FileScope(
          controller: this,
          state: (_news, tool, _start, quickTool, showsAllTools, sideList, _busy),
          child: CallbackShortcuts(
            bindings: _shortcuts,
            child: Stack(
              key: _inside,
              children: [
                Builder(builder: _buildFile),
                if (_busy case final busy?) WorkingCover(label: busy),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildFile(BuildContext context) {
    final kind = ScreenKind.of(context);
    final tool = this.tool;
    final open = tool == null
        ? null
        : KeyedSubtree(
            // Another one for a changed file, whose pages may be different.
            key: _toolKey,
            child: KeyedSubtree(key: ObjectKey(file.document), child: tool.build(file, _start)),
          );
    final isPanel = tool != null && tool.isPanel;
    final Widget body;
    if (open != null && (!isPanel || kind == ScreenKind.phone)) {
      body = open;
    } else {
      final reader = ReaderView(
        key: ObjectKey(file.document),
        file: file,
        left: isPanel && kind == ScreenKind.computer
            ? open
            : showsAllTools && kind != ScreenKind.phone
            ? SidePanel(
                title: 'All tools',
                onClose: () => setState(() => showsAllTools = false),
                child: SingleChildScrollView(child: ToolList(onChoose: _choose, showsDescriptions: false)),
              )
            : null,
      );
      body = isPanel && kind == ScreenKind.tablet ? Stack(children: [reader, open!]) : reader;
    }
    if (kind != ScreenKind.computer) return body;
    return Column(
      children: [
        const ComputerBar(),
        Expanded(child: body),
      ],
    );
  }
}

enum _Leave { save, drop }

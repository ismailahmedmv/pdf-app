import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../comment/open_comment.dart';
import '../core/change_document.dart';
import '../core/copy_buttons.dart';
import '../core/damage.dart';
import '../core/open_document.dart';
import '../core/owner_password.dart';
import '../core/pdf_file.dart';
import '../core/question_buttons.dart';
import '../core/theme.dart';
import '../drafts/draft.dart';
import '../drafts/draft_keeper.dart';
import '../edit/edit_session.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../reader/dark_pages.dart';
import '../reader/reader_note.dart';
import '../reader/reader_view.dart';
import '../sign/form_fields.dart';
import '../sign/form_note.dart';
import '../sign/lock_question.dart';
import '../sign/sign_draft.dart';
import '../tools/document_tools.dart';
import '../tools/tool_list.dart';
import '../words/words.dart';
import 'computer_bar.dart';
import 'file_controller.dart';
import 'file_limits.dart';
import 'page_order.dart';
import 'pages_handle.dart';
import 'save_note.dart';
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

  /// Holds the focus when nothing in it does, so that the shortcuts work.
  final _focus = FocusScopeNode(debugLabel: 'File', traversalEdgeBehavior: TraversalEdgeBehavior.parentScope);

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
  ReaderActions? get reader => _reader;
  ReaderActions? _reader;
  @override
  set reader(ReaderActions? reader) {
    _reader = reader;
    _update();
  }

  @override
  PagesHandle? get toolPages => _toolPages;
  PagesHandle? _toolPages;
  @override
  set toolPages(PagesHandle? pages) {
    _toolPages = pages;
    _update();
  }

  @override
  PagesHandle? get pages => reader?.pages ?? toolPages;

  @override
  bool startsWithSearch = false;

  @override
  bool showsAllTools = false;

  @override
  SideList? sideList;

  @override
  final backHandlers = <bool Function()>[];

  /// The end of what is going on, or waits for an answer. Null when nothing is. See [_alone].
  Future<void>? _action;

  /// What is being made, shown over everything. Null when nothing is.
  Wording? _busy;
  int _news = 0;

  /// The state of the file about which [SaveNote] has nothing to say, because the person knows, or goes on with it. It
  /// does not keep that state in memory.
  WeakReference<Object>? _known;

  void _know() => _known = WeakReference(file.contentsNow);

  /// Whether the person knows that the file is damaged.
  bool _knowsDamage = false;

  /// Whether the person makes changes although the app cannot keep them before. Until it can again.
  bool _goesOnUnkept = false;

  void _setKnown() {
    if (mounted) setState(_know);
  }

  /// For a phone, which may stop an app that is not in sight.
  late final _lifecycle = AppLifecycleListener(
    onHide: () {
      file.reading.savePage();
      _keeper.keepNow();
    },
  );
  late final _keeper = DraftKeeper(
    file,
    toolState: () => (tool: tool, quickTool: quickTool, work: work),
    tell: _tell,
  );

  /// Inside the messenger and the theme of this file.
  BuildContext get _context => _inside.currentContext ?? context;

  @override
  void initState() {
    super.initState();
    _lifecycle;
    if (!file.isNew) _know();
    file.addListener(_update);
    file.reading.addListener(_update);
    widget.tab
      ..mayClose = _mayClose
      ..hasUnsavedWork = _hasUnsavedWork
      ..openTool = open
      ..goBack = _goBack
      ..controller = this;
    if (widget.tab.firstTool case final first?) {
      widget.tab.firstTool = null;
      WidgetsBinding.instance.addPostFrameCallback((_) => open(first));
    }
    if (widget.tab.draft case final draft?) {
      widget.tab.draft = null;
      unawaited(_goOn(draft));
    }
    // A new file is nowhere else.
    if (file.isNew) unawaited(_keeper.keepNow());
  }

  @override
  void dispose() {
    widget.tab
      ..mayClose = null
      ..hasUnsavedWork = null
      ..openTool = null
      ..goBack = null
      ..controller = null;
    work?.removeListener(_update);
    file.removeListener(_update);
    file.reading.removeListener(_update);
    _lifecycle.dispose();
    _keeper.dispose();
    _focus.dispose();
    super.dispose();
  }

  void _update() {
    if (!mounted) return;
    // A tool may have news while the screen is being built.
    if (SchedulerBinding.instance.schedulerPhase == SchedulerPhase.persistentCallbacks) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _update());
    } else {
      setState(() => _news++);
      _keeper.changed();
    }
  }

  void _tell(Wording message) {
    if (mounted) showMessage(_context, message(context.words));
  }

  /// Runs [action], or does nothing and gives null while another one is going on. Two of them would work on the
  /// same file, or ask the same question twice. Actions call each other without this.
  Future<T?> _alone<T>(Future<T> Function() action) async {
    if (_action != null || !mounted) return null;
    final end = Completer<void>();
    _action = end.future;
    try {
      return await action();
    } finally {
      _action = null;
      end.complete();
    }
  }

  /// Runs [action] with a cover over the screen.
  Future<T> _during<T>(Wording what, Future<T> Function() action) async {
    setState(() => _busy = what);
    FocusManager.instance.addEarlyKeyEventHandler(_ignoreKey);
    try {
      // Lets the cover show before the work starts.
      await WidgetsBinding.instance.endOfFrame;
      return await action();
    } finally {
      FocusManager.instance.removeEarlyKeyEventHandler(_ignoreKey);
      if (mounted) setState(() => _busy = null);
    }
  }

  /// The cover keeps only fingers and the mouse away. A tool may ask something over it, and another file may be in
  /// sight.
  KeyEventResult _ignoreKey(KeyEvent _) {
    final isCovered =
        mounted && widget.workspace.active == widget.tab && (ModalRoute.of(context)?.isCurrent ?? true);
    return isCovered ? KeyEventResult.handled : KeyEventResult.ignored;
  }

  /// Opens the tool that was open when the app was stopped, and gives it back what was in it.
  Future<void> _goOn(Draft draft) => _alone(() async {
    final tool = draftTools[draft.tool];
    final placesItems = tool == signTool && hasPlacedItems(draft.work?.content ?? const {});
    if (tool != null && (!allowsTool(file.facts, tool) || placesItems && _allowsOnlyFields)) {
      // The owner's password was not kept.
      _keeper.isPaused = true;
      await WidgetsBinding.instance.endOfFrame;
      if (!mounted) return;
      final isAllowed = await _liftLimits(problem: context.words.workNeedsOwner, hasLifted: true);
      if (!mounted) return;
      if (!isAllowed) {
        if (!file.facts!.isKnown) showMessage(context, context.words.limitsNotKnown);
        return widget.workspace.giveBack(widget.tab);
      }
      _keeper.isPaused = false;
    }
    this.tool = tool;
    final start = QuickTool.values.asNameMap()[draft.start];
    // That would go to the first field, which is not always where the person was.
    if (start != QuickTool.fill) _start = start;
    final draftWork = draft.work;
    if (draftWork == null) return;
    _keeper.isPaused = true;
    // The tool tells about its work while it is built.
    await WidgetsBinding.instance.endOfFrame;
    if (!mounted) return;
    final work = this.work;
    var isWhole = false;
    try {
      await _during((words) => words.bringingBack, () async {
        final files = [
          for (final (:name, :contents) in draftWork.files) PdfFile(name: name, bytes: await contents.read()),
        ];
        await work?.goOnWith((content: draftWork.content, files: files));
      });
      isWhole = true;
    } on Object {
      // The tool has less than before, or nothing. See below.
    }
    if (!mounted) return;
    if (!_hasUnsavedWork()) {
      showMessage(context, context.words.workNotReadAtHome);
      return widget.workspace.giveBack(widget.tab);
    }
    if (!(work?.hasChanges ?? false)) {
      _tell((words) => words.toolWorkNotRead);
    } else if (!isWhole) {
      _tell((words) => words.toolWorkPartlyRead);
    }
    _keeper
      ..isPaused = false
      ..changed();
  });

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
  Future<void> open(DocumentTool tool, {QuickTool? start}) => _alone(() async {
    if (this.tool == tool) {
      if (start == null || start == quickTool) return;
      // The tool follows only what is new to it. It may have gone on to another way of working by itself.
      if (start == _start) {
        setState(() => _start = null);
        await WidgetsBinding.instance.endOfFrame;
        if (!mounted) return;
      }
      return setState(() => _start = start);
    }
    final wasReading = this.tool == null;
    if (!await _finishTool(goesOn: false) || !mounted || !await _mayUse(tool, start) || !mounted) return;
    setState(() {
      if (wasReading && !file.isNew) _know();
      _knowsDamage = true;
      this.tool = tool;
      _start = start;
      _toolKey = GlobalKey();
      showsAllTools = false;
    });
    _keeper.changed();
  });

  bool get _allowsOnlyFields => file.facts?.allowsOnlyFields ?? false;

  /// Whether the signing tool has nothing to do in the fields when it is opened with [start], but only on the pages.
  Future<bool> _isForPages(QuickTool? start) async {
    if (start == QuickTool.text) return true;
    try {
      final fields = await _during((words) => words.oneMoment, () => formFieldsOf(file));
      return fields.every((field) => field.isReadOnly);
    } on Object {
      // The tool says so.
      return false;
    }
  }

  /// Whether the file can be changed with [tool]. Tells the person why not, or what they should know first.
  Future<bool> _mayUse(DocumentTool tool, QuickTool? start) async {
    final facts = file.facts;
    // Saving pages as pictures changes nothing, and asks for itself.
    if (tool == exportTool && (facts?.isKnown ?? true)) return true;
    final isForbidden = tool == signTool && _allowsOnlyFields && await _isForPages(start);
    if (!mounted) return false;
    return mayChange(
      _context,
      file,
      isAllowed: allowsTool(facts, tool) && !isForbidden,
      arranges: tool == arrangeTool,
      edits: tool == editTool,
      liftLimits: () => _liftLimits(problem: limitOn(context.words, facts, tool)),
    );
  }

  @override
  Future<bool> liftLimits({String? problem, String? news}) async =>
      await _alone(() => _liftLimits(problem: problem, news: news)) ?? false;

  Future<bool> _liftLimits({String? problem, String? news, bool hasLifted = false}) async {
    if (!(file.facts?.isKnown ?? true)) {
      _tell((words) => words.limitsNotKnown);
      return false;
    }
    final password = await askOwnerPassword(_context, file.file, problem: problem, hasLifted: hasLifted);
    if (password == null || !mounted) return false;
    try {
      await _during((words) => words.oneMoment, () => file.openAsOwner(password));
      if (news != null) _tell((_) => news);
      return true;
    } on Object {
      _tell((words) => words.didNotWork);
      return false;
    }
  }

  @override
  Future<void> openFileTool(FileTool tool) async {
    if (!(await _alone(_finishTool) ?? false) || !mounted) return;
    setState(() => showsAllTools = false);
    // Not alone, because it stays open for long and may never end, such as a window of the system to choose files.
    await widget.onFileTool(tool, file.copy);
  }

  void _closeTool() {
    if (!mounted) return;
    setState(() {
      tool = null;
      _start = null;
      quickTool = null;
    });
    _keeper.changed();
    _returnFocus();
  }

  /// To the pages, when it was in something that goes away now.
  void _returnFocus() => WidgetsBinding.instance.addPostFrameCallback((_) {
    if (mounted && _focus.focusedChild == null) reader?.takeFocus();
  });

  static String _makingChanges(Words words) => words.makingChanges;

  @override
  Future<bool> finishTool() async => await _alone(() => _finishTool(goesOn: false)) ?? false;

  /// The person [goesOn] with something for which the tool had to close, such as saving.
  Future<bool> _finishTool({bool goesOn = true}) async {
    final work = this.work;
    if (tool != null && work != null && work.hasChanges) {
      final unkept = await _during(_makingChanges, () => _keeper.keepNow(isSilent: true));
      if (!mounted || !await _takesRisk(work, unkept) || !mounted) return false;
      final isDone = await _during(_makingChanges, () async {
        final PdfFile? changed;
        try {
          changed = await work.finish();
        } on Object {
          _tell((words) => words.changesNotMade);
          return false;
        }
        final order = work is PageWork ? work.order : null;
        return changed != null && mounted && await _keep(changed, work.change, order: order);
      });
      if (!isDone) return false;
    }
    if (goesOn && tool != null) _setKnown();
    _closeTool();
    return true;
  }

  /// Whether to make the changes of [work] although the system may stop the app meanwhile. [unkept] says why the work
  /// would then be lost, and is null when it would not.
  Future<bool> _takesRisk(ToolWork work, Wording? unkept) async {
    final added = work.draft?.files.fold(0, (size, file) => size + file.bytes.length) ?? 0;
    if (!await mayTakeMemory(
          _context,
          file,
          added: added,
          arranges: work is PageWork,
          edits: work is EditSession,
        ) ||
        !mounted) {
      return false;
    }
    if (unkept == null) {
      _goesOnUnkept = false;
      return true;
    }
    return _goesOnUnkept =
        _goesOnUnkept ||
        await askYesOrNo(
          _context,
          title: context.words.noSafetyCopyTitle,
          text: [unkept(context.words), context.words.noSafetyCopyText].join('\n\n'),
          no: context.words.goBack,
          yes: context.words.goOn,
        );
  }

  @override
  Future<void> dropTool() => _alone(() async {
    if (work?.hasChanges ?? false) {
      final throwsAway = await showDialog<bool>(
        context: _context,
        builder: (context) => AlertDialog(
          scrollable: true,
          title: Text(context.words.throwChangesTitle),
          content: Text(context.words.throwChangesText),
          actions: [
            DeleteButton(
              context.words.throwAway,
              isMain: false,
              onPressed: () => Navigator.pop(context, true),
            ),
            PlainButton(
              context.words.keepWorking,
              look: PlainLook.filled,
              onPressed: () => Navigator.pop(context),
            ),
          ],
        ),
      );
      if (throwsAway == null) return;
    }
    _closeTool();
  });

  @override
  Future<bool> keep(PdfFile changed, String change) async =>
      await _alone(() => _during(_makingChanges, () => _keep(changed, change))) ?? false;

  Future<bool> _keep(PdfFile changed, String change, {PageOrder? order}) async {
    try {
      await file.keep(changed, change, order: order);
      return true;
    } on Object {
      _tell((words) => words.changesNotKept);
      return false;
    }
  }

  @override
  Future<bool> takeBack(PdfFile changed) async =>
      await _alone(() async {
        if (!identical(file.file.bytes, changed.bytes) || !file.canUndo) return false;
        try {
          await _during((words) => words.oneMoment, file.undo);
          return true;
        } on Object {
          _tell((words) => words.didNotWork);
          return false;
        }
      }) ??
      false;

  @override
  bool get canUndo => (work?.canUndo ?? false) || (tool == null && file.canUndo);

  @override
  bool get canRedo => (work?.canRedo ?? false) || (tool == null && file.canRedo);

  @override
  void undo() => work?.canUndo ?? false ? work!.undo() : unawaited(_step(file.undo));

  @override
  void redo() => work?.canRedo ?? false ? work!.redo() : unawaited(_step(file.redo));

  Future<void> _step(Future<void> Function() step) => _alone(() async {
    if (tool != null) return;
    try {
      await _during((words) => words.oneMoment, step);
      _setKnown();
    } on Object {
      _tell((words) => words.didNotWork);
    }
  });

  @override
  void toggleAllTools() {
    if (ScreenKind.of(context) == ScreenKind.phone) {
      unawaited(_showToolSheet());
    } else if (tool == null) {
      _showAllTools(!showsAllTools);
    } else {
      unawaited(
        finishTool().then((isClosed) {
          if (isClosed && mounted) _showAllTools(true);
        }),
      );
    }
  }

  void _showAllTools(bool shows) {
    setState(() => showsAllTools = shows);
    _returnFocus();
  }

  /// The panel of a tool lies over the pages of a tablet.
  bool get _arePagesCovered => (tool?.isPanel ?? false) && ScreenKind.of(context) == ScreenKind.tablet;

  bool _needsOwner(Tool tool) => needsOwner(file.facts, tool);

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
                      child: Text(context.words.allTools, style: Theme.of(context).textTheme.titleMedium),
                    ),
                  ),
                  IconButton(
                    tooltip: context.words.close,
                    icon: const Icon(Icons.close),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
            ToolList(onChoose: (tool) => Navigator.pop(context, tool), needsOwner: _needsOwner),
          ],
        ),
      ),
    );
    if (chosen != null) _choose(chosen);
  }

  @override
  void showSideList(SideList? list) {
    setState(() => sideList = list);
    _returnFocus();
  }

  @override
  Future<void> search() async {
    if (reader != null && !_arePagesCovered) return reader!.search();
    startsWithSearch = reader == null;
    if (await _alone(_finishTool) ?? false) {
      reader?.search();
    } else {
      startsWithSearch = false;
    }
  }

  // Saving

  @override
  Future<bool> saveCopy([PdfFile? copy]) async => await _alone(() => _saveCopy(copy: copy)) ?? false;

  Future<bool> _saveCopy({PdfFile? copy, bool isClosing = false}) async {
    if (copy == null && (_refusesToSave() || !await _finishTool())) return false;
    if (copy == null) {
      final (:goesOn, :locked) = await _askToLock();
      if (!goesOn) return false;
      if (locked != null) return _saveLocked(locked, isClosing: isClosing);
    }
    final offered = copy ?? file.copy;
    final name = await _save(offered);
    if (name == null) return false;
    // The person may have given it another name. The open file and the list of recent files have that one from now on.
    final saved = offered.copyWith(name: name);
    if (!mounted) return true;
    if (isClosing) widget.tab.savedAs = name;
    final isNew = file.isNew;
    // The list has a new file as the app made it. The person changed it before they saved it.
    final older = isNew ? file.made : null;
    try {
      await file.markSaved(saved);
      unawaited(widget.workspace.remember(saved, isLimited: file.isLimited, older: older));
      _tell(
        (words) => kIsWeb
            ? words.downloaded(words.apart(saved.name))
            : isNew
            ? words.fileSaved
            : words.copySaved,
      );
    } on Object {
      _tell((words) => words.savedName(words.apart(saved.name)));
    }
    _closeTool();
    return true;
  }

  /// The file that is open stays as it is, with its changes, because only there the answers can still be changed.
  Future<bool> _saveLocked(PdfFile locked, {required bool isClosing}) async {
    final name = await _save(locked);
    if (name == null) return false;
    if (!mounted) return true;
    if (isClosing) widget.tab.savedAs = name;
    _tell((words) => kIsWeb ? words.downloaded(words.apart(name)) : words.lockedCopySaved);
    return true;
  }

  /// Asks about the answers of a form before a copy of it goes out, and makes the copy when they should be locked. The
  /// person does not go on when they turn back, or when that failed.
  Future<({bool goesOn, PdfFile? locked})> _askToLock() async {
    const goesOn = (goesOn: true, locked: null), turnsBack = (goesOn: false, locked: null);
    final facts = file.facts;
    if (!mounted || (facts?.isDynamicForm ?? false)) return goesOn;
    final bool isAnswered;
    try {
      isAnswered = hasAnswers(await _during((words) => words.oneMoment, () => formFieldsOf(file)));
    } on Object {
      return goesOn;
    }
    if (!isAnswered) return goesOn;
    if (!mounted) return turnsBack;
    final locks = await askToLock(_context);
    if (locks == null || !mounted) return turnsBack;
    if (!locks) return goesOn;
    // The answers go onto the pages, for which it is not enough that fields may be filled in.
    final mayLock = await mayChange(
      _context,
      file,
      isAllowed: facts == null || facts.isKnown && (facts.allowsChanging || facts.allowsCommenting),
      liftLimits: () => _liftLimits(problem: limitOn(_context.words, facts, signTool)),
    );
    if (!mayLock || !mounted) return turnsBack;
    try {
      final bytes = await _during((words) => words.lockingAnswers, () => pdfEditor.lockAnswers(file.file));
      return (goesOn: true, locked: file.lockedCopy(bytes));
    } on PdfEditException catch (problem) {
      _tell((words) => words.problem(problem));
    } on Object {
      _tell((words) => words.didNotWork);
    }
    return turnsBack;
  }

  @override
  String saveLabel(Words words) => file.isNew ? words.save : words.saveCopy;

  @override
  Future<bool> saveNewFile(PdfFile made) async =>
      await _alone(() async {
        final name = await _save(made);
        if (name == null) return false;
        _tell((words) => kIsWeb ? words.downloaded(words.apart(name)) : words.newFileSaved);
        return true;
      }) ??
      false;

  @override
  bool get savesInPanel => tool == protectTool;

  bool _refusesToSave() {
    if (savesInPanel) _tell((words) => words.useThePanel);
    return savesInPanel;
  }

  /// Returns the name that the file has got, or null when it was not saved.
  Future<String?> _save(PdfFile copy) async {
    try {
      return await fileService.saveCopy(copy);
    } on Object {
      _tell((words) => words.copyNotSaved);
      return null;
    }
  }

  @override
  Future<void> share(BuildContext button, [PdfFile? copy]) => _alone(() async {
    final box = button.mounted ? button.findRenderObject() as RenderBox? : null;
    final origin = box == null || !box.hasSize ? null : box.localToGlobal(Offset.zero) & box.size;
    if (copy == null && (_refusesToSave() || !await _finishTool())) return;
    var shared = copy;
    if (copy == null) {
      final (:goesOn, :locked) = await _askToLock();
      if (!goesOn || !mounted) return;
      shared = locked;
    }
    if (copy == null || identical(copy.bytes, file.file.bytes)) _setKnown();
    await _handOver(
      () => fileService.share(shared ?? file.copy, origin: origin),
      (words) => words.sharingFailedSave,
    );
  });

  @override
  Future<void> print() => _alone(() async {
    final isAllowed = file.facts?.allowsPrinting ?? true;
    if (!await _finishTool(goesOn: isAllowed) || !mounted) return;
    if (!isAllowed && !await _liftLimits(problem: context.words.printingNotAllowed)) return;
    if (!mounted || (file.facts?.isEncrypted ?? false) && !await mayTakeMemory(_context, file)) return;
    String failure(Words words) => words.printingFailed;
    final PdfFile open;
    try {
      open = await _withoutPassword();
    } on Object {
      return _tell(failure);
    }
    if (mounted) await _handOver(() => fileService.printPdf(open), failure);
  });

  /// Leaves the rest to a window of the system. Some systems never say that it was closed, so this ends soon.
  Future<void> _handOver(Future<void> Function() action, Wording failure) async {
    final done = Future.sync(action).catchError((Object _) => _tell(failure));
    await done.timeout(const Duration(seconds: 1), onTimeout: () {});
  }

  /// Printers cannot ask for a password, so they get an open copy of the pages.
  Future<PdfFile> _withoutPassword() async {
    if (!(file.facts?.isEncrypted ?? false)) return file.file;
    final bytes = await _during((words) => words.preparingPrint, () => pdfEditor.copyForPrinter(file.file));
    return PdfFile(name: file.file.name, bytes: bytes);
  }

  // Star

  @override
  bool get canHaveStar => widget.workspace.canHaveStar(file);

  @override
  bool get isStarred => widget.workspace.recentFiles.findMarked(file.mark)?.isStarred ?? false;

  @override
  Future<bool> toggleStar() async {
    var isDone = false;
    try {
      // Another window of the app may have turned the list off.
      if (!await widget.workspace.recentFiles.keepsFiles()) {
        _tell((words) => words.starNeedsList(words.whatAppKeeps));
        return false;
      }
      isDone = await widget.workspace.setStarred(file, !isStarred);
      if (!isDone) {
        final most = widget.workspace.recentFiles.maxStarred;
        _tell((words) => words.mostStars(most));
      }
    } on Object {
      _tell((words) => words.starNotChanged);
    }
    return isDone;
  }

  // Closing

  Future<bool>? _answer;

  /// Waits for what is going on, because a file from the system and the end of the app do not come twice. Whoever asks
  /// meanwhile gets the same answer.
  Future<bool> _mayClose() => _answer ??= () async {
    while (_action != null) {
      await _action;
    }
    return await _alone(_askToClose) ?? false;
  }().whenComplete(() => _answer = null);

  bool _hasUnsavedWork() => file.isChanged || (work?.hasChanges ?? false);

  Future<bool> _askToClose() async {
    // From a question before, after which another file stayed open.
    widget.tab.savedAs = null;
    if (!_hasUnsavedWork()) return true;
    // So that the person sees which file the question is about.
    widget.workspace.show(widget.tab);
    final answer = await showDialog<_Leave>(
      context: _context,
      builder: (context) {
        final words = context.words;
        final name = words.apart(file.file.nameWithoutExtension);
        return AlertDialog(
          scrollable: true,
          title: Text(file.isNew ? words.saveNewTitle : words.saveChangesTitle),
          content: Text(file.isNew ? words.saveNewText(name) : words.saveChangesText(name)),
          actions: [
            DeleteButton(
              words.throwAway,
              isMain: false,
              onPressed: () => Navigator.pop(context, _Leave.drop),
            ),
            PlainButton(words.cancel, onPressed: () => Navigator.pop(context)),
            PlainButton(
              saveLabel(words),
              look: PlainLook.filled,
              onPressed: () => Navigator.pop(context, _Leave.save),
            ),
          ],
        );
      },
    );
    return switch (answer) {
      null => false,
      _Leave.drop => true,
      _Leave.save => await _saveCopy(isClosing: true),
    };
  }

  @override
  Future<bool> closeFile() => widget.workspace.close(widget.tab);

  bool _goBack() {
    if (_action != null || _leavePart()) return true;
    unawaited(tool == null ? closeFile() : dropTool());
    return true;
  }

  /// Closes the newest thing beside or over the pages. False when there is none.
  bool _leavePart() {
    if (backHandlers.reversed.toList().any((handler) => handler())) return true;
    if (tool?.isPanel ?? false) {
      unawaited(dropTool());
      return true;
    }
    if (ScreenKind.of(context) == ScreenKind.phone || sideList == null && !showsAllTools) return false;
    sideList == null ? _showAllTools(false) : showSideList(null);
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
      const SingleActivator(LogicalKeyboardKey.escape): _leavePart,
      _BesideText(LogicalKeyboardKey.keyZ, control: !apple, meta: apple): () {
        if (canUndo) undo();
      },
      _BesideText(LogicalKeyboardKey.keyZ, control: !apple, meta: apple, shift: true): () {
        if (canRedo) redo();
      },
      _BesideText(LogicalKeyboardKey.keyY, control: !apple, meta: apple): () {
        if (canRedo) redo();
      },
      if (reader case final reader?)
        _BesideText(LogicalKeyboardKey.keyA, control: !apple, meta: apple): reader.selectAll,
      if (pages case final pages?) ...{
        for (final key in [LogicalKeyboardKey.equal, LogicalKeyboardKey.add]) ...{
          command(key): pages.zoomIn,
          command(key, shift: true): pages.zoomIn,
        },
        command(LogicalKeyboardKey.numpadAdd): pages.zoomIn,
        command(LogicalKeyboardKey.minus): pages.zoomOut,
        command(LogicalKeyboardKey.numpadSubtract): pages.zoomOut,
        command(LogicalKeyboardKey.digit0): pages.fit,
        command(LogicalKeyboardKey.numpad0): pages.fit,
        // The pages do this themselves while they have the focus.
        if (!_arePagesCovered) ...{
          const _BesideLists(LogicalKeyboardKey.pageUp): () => pages.turn(-1),
          const _BesideLists(LogicalKeyboardKey.pageDown): () => pages.turn(1),
          const _BesideLists(LogicalKeyboardKey.home): () => pages.goToPage(1),
          const _BesideLists(LogicalKeyboardKey.end): pages.goToEnd,
        },
      },
    };
  }

  @override
  Widget build(BuildContext context) {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) widget.tab.news.value++;
    });
    // The bars too, because bright ones beside dark pages would light up the room.
    return Theme(
      data: file.reading.darkPages ? darkReaderTheme() : Theme.of(context),
      child: ScaffoldMessenger(
        key: _messenger,
        child: FileScope(
          controller: this,
          state: (_news, tool, _start, quickTool, showsAllTools, sideList, _busy),
          child: CallbackShortcuts(
            bindings: _shortcuts,
            child: FocusScope(
              node: _focus,
              autofocus: true,
              child: Stack(
                key: _inside,
                children: [
                  Builder(builder: _buildFile),
                  if (_busy case final busy?) WorkingCover(label: busy(context.words)),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget? _buildNote(BuildContext context) {
    // In a low window with large letters, the pages need the room.
    final hasRoom = MediaQuery.sizeOf(context).height >= 480 * MediaQuery.textScalerOf(context).scale(1);
    if (file.isChanged && !identical(_known?.target, file.contentsNow)) {
      return SaveNote(controller: this, onClose: _setKnown, isShort: !hasRoom);
    }
    if (describeDamage(context.words, file.facts) case final damage? when !_knowsDamage) {
      return ReaderNote(damage, onClose: () => setState(() => _knowsDamage = true));
    }
    if (!hasRoom) return null;
    return FormNote(
      file: file,
      onFillIn: () => open(signTool, start: QuickTool.fill),
      onClose: _update,
    );
  }

  Widget _buildFile(BuildContext context) {
    final kind = ScreenKind.of(context);
    final tool = this.tool;
    final toolView = tool == null
        ? null
        : KeyedSubtree(
            key: _toolKey,
            child: KeyedSubtree(
              // Another one for a changed file, whose pages may be different. A panel goes on, to say what has changed.
              key: ObjectKey(tool.isPanel ? file : file.document),
              child: tool.build(file, _start),
            ),
          );
    final isPanel = tool != null && tool.isPanel;
    final Widget body;
    if (toolView != null && (!isPanel || kind == ScreenKind.phone)) {
      body = toolView;
    } else {
      final reader = CommentTaps(
        // It keeps its state wherever the layout puts it.
        key: GlobalObjectKey(file.document),
        file: file,
        builder: (onTapPage) => ReaderView(
          file: file,
          onTapPage: onTapPage,
          note: tool == null ? _buildNote(context) : null,
          left: isPanel && kind == ScreenKind.computer
              ? toolView
              : showsAllTools && kind != ScreenKind.phone
              ? SidePanel(
                  title: context.words.allTools,
                  onClose: () => _showAllTools(false),
                  child: PanelScroll(
                    child: ToolList(onChoose: _choose, needsOwner: _needsOwner, showsDescriptions: false),
                  ),
                )
              : null,
        ),
      );
      body = isPanel && kind == ScreenKind.tablet
          ? Stack(
              children: [
                ExcludeFocus(child: reader),
                toolView!,
              ],
            )
          : reader;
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

/// For what text has of its own while it is being typed, such as undo.
class _BesideText extends SingleActivator {
  const _BesideText(super.trigger, {super.control, super.meta, super.shift});

  @override
  bool accepts(KeyEvent event, HardwareKeyboard state) =>
      super.accepts(event, state) &&
      primaryFocus?.context?.findAncestorStateOfType<EditableTextState>() == null;
}

/// For what a list around the button in use does itself, as long as there is more of it to see.
class _BesideLists extends _BesideText {
  const _BesideLists(super.trigger);

  @override
  bool accepts(KeyEvent event, HardwareKeyboard state) {
    if (!super.accepts(event, state)) return false;
    final focused = primaryFocus?.context;
    final list = focused == null ? null : Scrollable.maybeOf(focused, axis: Axis.vertical)?.position;
    return list == null || list.maxScrollExtent <= list.minScrollExtent;
  }
}

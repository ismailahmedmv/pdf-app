import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/copy_buttons.dart';
import '../core/open_document.dart';
import '../core/owner_password.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../workspace/file_controller.dart';
import '../workspace/page_order.dart';
import '../workspace/tool_frame.dart';
import '../workspace/tool_work.dart';
import '../workspace/working_file.dart';
import 'arrange_actions.dart';
import 'arrange_model.dart';
import 'page_grid.dart';
import 'source_files.dart';

/// Moves, turns and deletes pages, adds others, and makes a new file of some of them.
class ArrangePage extends StatefulWidget {
  const ArrangePage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ArrangePage> createState() => _ArrangePageState();
}

enum _Destination { save, share }

class _ArrangePageState extends State<ArrangePage> {
  final _model = ArrangeModel();
  late final _work = _ArrangeWork(
    _model,
    pageCount: widget.file.document.pages.length,
    onFinish: _finish,
    onDraft: _makeDraft,
    onGoOn: _goOn,
  );

  /// The open file, and then every file that was added. They stay open until the tool closes, because undo can
  /// bring back any page.
  late final _sources = <SourceFile>[
    (document: widget.file.document, file: widget.file.file, isPicture: false),
  ];
  final _gridKey = GlobalKey<PageGridState>();
  final _newFileKey = GlobalKey();

  /// What is going on, shown over the tool. Null when nothing is.
  String? _busy;

  @override
  void initState() {
    super.initState();
    _model
      ..start([(source: 0, pageCount: widget.file.document.pages.length)])
      ..addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _model.dispose();
    for (final added in _sources.skip(1)) {
      added.document.dispose();
    }
    super.dispose();
  }

  PdfFile _file(int source) => _sources[source].file;

  /// Whether the person has given the password of the owner of the open file here.
  bool _isOwner = false;

  /// Whether the pages of the open file have to stay in it, because its author does not allow copying or printing.
  bool get _isLimited =>
      !_isOwner &&
      widget.file.facts != null &&
      !(widget.file.facts!.allowsCopying && widget.file.facts!.allowsPrinting);

  bool get _limitsReaders => widget.file.facts?.limitsReaders ?? false;

  // Adding files

  Future<void> _addPdfs() => _add(fileService.pickPdfs);

  Future<void> _addPictures() => _add(fileService.pickPictures, arePictures: true);

  Future<void> _add(Future<List<PdfFile>> Function() pick, {bool arePictures = false}) async {
    final notes = <String>[];
    try {
      final picked = await pick();
      if (picked.isEmpty || !mounted) return;
      setState(() => _busy = 'Adding…');
      final added = await openSourceFiles(context, picked, arePictures: arePictures, notes: notes);
      if (!mounted) {
        for (final source in added) {
          source.document.dispose();
        }
        return;
      }
      final locked = [
        for (final source in added)
          if (source.file.password != null) source.file.name,
      ];
      if (locked.isNotEmpty && _file(0).password == null) notes.add(lostPasswordNote(locked));
      final first = _sources.length;
      _sources.addAll(added);
      final index = _model.add([
        for (final (i, source) in added.indexed) (source: first + i, pageCount: source.document.pages.length),
      ]);
      if (index != null) _gridKey.currentState?.reveal(index);
    } on Object {
      if (mounted) showMessage(context, 'Those files could not be added.');
    } finally {
      if (mounted) setState(() => _busy = null);
    }
    if (mounted) await showNotes(context, notes);
  }

  // Changing pages

  void _move(bool Function() move, {required bool later}) {
    move();
    final pages = _model.pages;
    _gridKey.currentState?.reveal(
      later ? pages.lastIndexWhere(_model.isSelected) : pages.indexWhere(_model.isSelected),
    );
  }

  void _delete() {
    if (_model.isAllSelected) {
      showMessage(context, 'A PDF needs at least one page, so you cannot delete all of them.');
    } else {
      _model.deleteSelected();
    }
  }

  // Making files

  /// The file that the changed one is made from, which gives it its contents list, form and password: the open one,
  /// unless none of its pages are left.
  int get _base {
    final used = _model.usedSources;
    if (used.contains(0)) return 0;
    return used.where((source) => !_sources[source].isPicture).firstOrNull ?? used.first;
  }

  Future<PdfFile?> _finish() async {
    final base = _base;
    var keepsDocument = true;
    if (await _keepsDeletedAnswers(base)) {
      if (!mounted) return null;
      final answer = await _askAboutAnswers(base);
      if (answer == null || !mounted) return null;
      keepsDocument = answer;
    }
    final bytes = await _make(_model.pages, base: keepsDocument ? base : null);
    if (bytes == null) return null;
    return PdfFile(name: _file(0).name, bytes: bytes, password: keepsDocument ? _file(base).password : null);
  }

  /// Makes a PDF of [pages]: a changed copy of the file [base], or a new one without it. Null when that failed, which
  /// the person has then been told.
  Future<Uint8List?> _make(List<ArrangedPage> pages, {int? base}) async {
    final used = {?base, for (final page in pages) page.source}.toList();
    try {
      return await pdfEditor.arrange(
        sources: [for (final source in used) _file(source)],
        pages: [
          for (final page in pages)
            PagePick(source: used.indexOf(page.source), page: page.page, quarterTurns: page.quarterTurns),
        ],
        keepDocument: base != null,
      );
    } on PdfEditException catch (problem) {
      if (mounted) showMessage(context, '${problem.message} Your pages are still here.');
      return null;
    }
  }

  /// Whether answers from pages of [source] that were deleted would stay in the
  /// copy. A form keeps all answers in one list, apart from its pages.
  Future<bool> _keepsDeletedAnswers(int source) async {
    final kept = {
      for (final page in _model.pages)
        if (page.source == source) page.page,
    };
    if (kept.length == _sources[source].document.pages.length) return false;
    try {
      final fields = await pdfEditor.readFields(_file(source));
      final shown = {
        for (final field in fields)
          if (kept.contains(field.page)) field.name,
      };
      return fields.any(
        (field) => !shown.contains(field.name) && (field.isChecked || field.value.isNotEmpty),
      );
    } on PdfEditException {
      return false;
    }
  }

  /// True to keep the form with those answers, false to leave both out, or null.
  Future<bool?> _askAboutAnswers(int source) {
    final canCopy = source != 0 || !_isLimited;
    final hasPassword = _file(source).password != null;
    final losesLimits = source == 0 && _limitsReaders;
    return showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: const Text('Deleted pages had answers'),
        content: Text(
          'What was filled in on the deleted pages stays hidden inside the form, where others could find it.'
          '${canCopy ? '\n\nLeaving it out also means that the copy can no longer be filled in, '
                    'and has no contents list${losesLimits
                        ? ', password or limits'
                        : hasPassword
                        ? ' or password'
                        : ''}.' : ''}',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          TextButton(onPressed: () => Navigator.pop(context, true), child: const Text('Keep the form')),
          if (canCopy)
            FilledButton(
              onPressed: () => Navigator.pop(context, false),
              child: const Text('Leave answers out'),
            ),
        ],
      ),
    );
  }

  /// Copies the selected pages into a file of their own. The open file stays as it is.
  Future<void> _makeNewFile() async {
    final pages = _model.selectedPages;
    if (_isLimited && pages.any((page) => page.source == 0)) {
      final password = await askOwnerPassword(
        context,
        _file(0),
        problem:
            'The author of ${_file(0).name} does not allow it to be copied or printed, '
            'so its pages cannot go into a new file.',
      );
      if (password == null || !mounted) return;
      // For the pages here. To open the whole file again would lose what was done with them.
      setState(() {
        _isOwner = true;
        _sources[0] = (
          document: _sources[0].document,
          file: _file(0).withPassword(password),
          isPicture: false,
        );
      });
    }
    final hasPassword = pages.any((page) => _file(page.source).password != null);
    final losesLimits = _limitsReaders && pages.any((page) => page.source == 0);
    final destination = await showDialog<_Destination>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text('New file with ${pages.length == 1 ? '1 page' : '${pages.length} pages'}'),
        content: Text(
          'The selected pages are copied into a file of their own. The pages here stay as they are.'
          '${losesLimits
              ? '\n\nThe new file will have no password and no limits.'
              : hasPassword
              ? '\n\nThe new file will not be protected with a password.'
              : ''}',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          if (fileService.canShare)
            TextButton(
              onPressed: () => Navigator.pop(context, _Destination.share),
              child: const Text('Share'),
            ),
          FilledButton(onPressed: () => Navigator.pop(context, _Destination.save), child: const Text('Save')),
        ],
      ),
    );
    if (destination == null || !mounted) return;
    setState(() => _busy = 'Making your PDF…');
    // Lets the cover show before the work starts.
    await WidgetsBinding.instance.endOfFrame;
    final bytes = await _make(pages);
    if (!mounted) return;
    setState(() => _busy = null);
    if (bytes == null) return;
    final names = {for (final page in pages) _file(page.source).name};
    final file = PdfFile(
      name: copyName(names.length == 1 ? names.first : 'Combined.pdf', 'pages'),
      bytes: bytes,
    );
    final controller = FileController.of(context);
    switch (destination) {
      case _Destination.save:
        await controller.saveNewFile(file);
      case _Destination.share:
        await controller.share(_newFileKey.currentContext ?? context, file);
    }
  }

  // Unfinished work

  ToolDraft _makeDraft() {
    // Without the files whose pages are all deleted.
    final used = {0, ..._model.usedSources}.toList();
    return (
      content: {
        'pages': [
          for (final page in _model.pages) [used.indexOf(page.source), page.page, page.quarterTurns],
        ],
        'pictures': [for (final source in used.skip(1)) _sources[source].isPicture],
      },
      files: [for (final source in used.skip(1)) _file(source)],
    );
  }

  Future<void> _goOn(ToolDraft draft) async {
    final notes = <String>[];
    // Where the files are now. One that cannot be opened is missing here.
    final places = {0: 0};
    final pictures = draft.content['pictures'];
    for (final (index, file) in draft.files.indexed) {
      final source = await _openAgain(file, notes);
      if (!mounted) return source?.document.dispose();
      if (source == null) continue;
      final isPicture = pictures is List<Object?> && index < pictures.length && pictures[index] == true;
      places[index + 1] = _sources.length;
      _sources.add((document: source.document, file: source.file, isPicture: isPicture));
    }
    final pages = [
      for (final item in draft.content['pages']! as List<Object?>)
        if (item case [final int from, final int page, final int turns])
          if (places[from] case final source? when page < _sources[source].document.pages.length)
            (source: source, page: page, quarterTurns: turns),
    ];
    if (pages.isNotEmpty) _model.goOnWith(pages);
    if (notes.isNotEmpty) await showNotes(context, notes);
  }

  /// Opens a [file] that was added before. Its password is not in the draft, and without it, its pages would be gone.
  Future<OpenDocument?> _openAgain(PdfFile file, List<String> notes) async {
    final problems = <String>[];
    while (true) {
      final opened = await openDocument(context, file, onFailure: problems.add);
      if (!mounted || opened != null || problems.isNotEmpty) {
        notes.addAll(problems);
        return opened;
      }
      final leavesOut = await askYesOrNo(
        context,
        title: 'Go on without ${file.name}?',
        text: 'You added its pages before. Without the password they are left out.',
        no: 'Type the password',
        yes: 'Leave them out',
      );
      if (leavesOut || !mounted) return null;
    }
  }

  // Screen

  /// Null, which greys out the button, unless pages are selected.
  VoidCallback? _whenSelected(VoidCallback action) => _model.hasSelection ? action : null;

  @override
  Widget build(BuildContext context) {
    final kind = ScreenKind.of(context);
    final selection = '${_model.selectedCount} selected';
    final isSelecting = _model.hasSelection;
    return CallbackShortcuts(
      bindings: _shortcuts,
      child: Focus(
        autofocus: true,
        child: Stack(
          children: [
            ToolFrame(
              title: switch (kind) {
                ScreenKind.phone when isSelecting => selection,
                ScreenKind.tablet when isSelecting => 'Arrange pages, $selection',
                _ => 'Arrange pages',
              },
              work: _work,
              hasQuickBar: false,
              bar: _buildBar(kind),
              panel: _buildPanel(isSelecting ? selection : 'No pages selected'),
              child: Column(
                children: [
                  if (kind == ScreenKind.phone && isSelecting)
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 4),
                      child: OverflowBar(
                        alignment: MainAxisAlignment.spaceBetween,
                        children: [
                          for (final action in [_selectNoneAction, _selectAllAction])
                            TextButton(onPressed: action.onPressed, child: Text(action.label)),
                        ],
                      ),
                    ),
                  Expanded(
                    child: PageGrid(
                      key: _gridKey,
                      model: _model,
                      sources: _sources,
                      showNames: _model.usedSources.length > 1,
                      onTap: _model.toggle,
                      onMove: _model.move,
                    ),
                  ),
                ],
              ),
            ),
            if (_busy case final busy?) WorkingCover(label: busy),
          ],
        ),
      ),
    );
  }

  /// The keys for undo, redo and saving belong to the bars around the tool.
  Map<ShortcutActivator, VoidCallback> get _shortcuts {
    void deleteSelected() {
      if (_busy == null && _model.hasSelection) _delete();
    }

    return {
      const SingleActivator(LogicalKeyboardKey.keyA, control: true): _model.selectAll,
      const SingleActivator(LogicalKeyboardKey.keyA, meta: true): _model.selectAll,
      const SingleActivator(LogicalKeyboardKey.delete): deleteSelected,
      const SingleActivator(LogicalKeyboardKey.backspace): deleteSelected,
      const SingleActivator(LogicalKeyboardKey.escape): _model.clearSelection,
    };
  }

  List<PageAction> get _addActions => [
    PageAction(
      label: 'Add PDF files',
      shortLabel: 'Add PDF',
      icon: Icons.note_add_outlined,
      onPressed: _addPdfs,
    ),
    PageAction(label: 'Add pictures', icon: Icons.add_photo_alternate_outlined, onPressed: _addPictures),
  ];

  PageAction get _selectAllAction => PageAction(
    label: 'Select all',
    icon: Icons.select_all,
    onPressed: _model.isAllSelected ? null : _model.selectAll,
  );

  PageAction get _selectNoneAction =>
      PageAction(label: 'Select none', icon: Icons.deselect, onPressed: _whenSelected(_model.clearSelection));

  List<PageAction> get _pageActions => [
    PageAction(
      label: 'Move earlier',
      shortLabel: 'Earlier',
      icon: Icons.arrow_back,
      onPressed: _model.canMoveEarlier ? () => _move(_model.moveSelectedEarlier, later: false) : null,
    ),
    PageAction(
      label: 'Move later',
      shortLabel: 'Later',
      icon: Icons.arrow_forward,
      onPressed: _model.canMoveLater ? () => _move(_model.moveSelectedLater, later: true) : null,
    ),
    PageAction(
      label: 'Turn left',
      icon: Icons.rotate_left,
      onPressed: _whenSelected(() => _model.turnSelected(-1)),
    ),
    PageAction(
      label: 'Turn right',
      icon: Icons.rotate_right,
      onPressed: _whenSelected(() => _model.turnSelected(1)),
    ),
    PageAction(
      label: 'New file',
      icon: Icons.open_in_new,
      onPressed: _whenSelected(_makeNewFile),
      buttonKey: _newFileKey,
    ),
    PageAction(label: 'Delete', icon: Icons.delete_outline, onPressed: _whenSelected(_delete)),
  ];

  /// Narrower than this, the bar has shorter labels.
  static const _roomForLabels = 900.0;

  Widget _buildBar(ScreenKind kind) => ActionBar(
    hasShortLabels: MediaQuery.sizeOf(context).width < _roomForLabels,
    hint: _model.hasSelection ? null : 'Tap pages to select them. Hold and drag to move them.',
    actions: switch (kind) {
      ScreenKind.phone when _model.hasSelection => _pageActions,
      ScreenKind.phone => [..._addActions, _selectAllAction],
      _ => [..._addActions, _selectAllAction, _selectNoneAction, ..._pageActions],
    },
  );

  Widget _buildPanel(String selection) => Padding(
    padding: const EdgeInsets.symmetric(horizontal: 8),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        ActionList(actions: [..._addActions, _selectAllAction]),
        const Divider(),
        ConstrainedBox(
          constraints: const BoxConstraints(minHeight: 48),
          child: Row(
            children: [
              const SizedBox(width: 12),
              Expanded(
                child: Semantics(
                  liveRegion: true,
                  child: Text(selection, style: Theme.of(context).textTheme.titleSmall),
                ),
              ),
              if (_model.hasSelection)
                IconButton(
                  tooltip: _selectNoneAction.label,
                  icon: const Icon(Icons.close),
                  onPressed: _selectNoneAction.onPressed,
                ),
            ],
          ),
        ),
        ActionList(actions: _pageActions),
        Padding(
          padding: const EdgeInsets.all(12),
          child: Text(
            'Click pages to select them. Drag to move them.',
            style: Theme.of(context).textTheme.bodyMedium,
          ),
        ),
      ],
    ),
  );
}

/// The arrangement, as the bars around the tool see it.
class _ArrangeWork implements PageWork {
  _ArrangeWork(
    this._model, {
    required this.pageCount,
    required this.onFinish,
    required this.onDraft,
    required this.onGoOn,
  });
  final ArrangeModel _model;

  /// Of the open file.
  final int pageCount;
  final Future<PdfFile?> Function() onFinish;
  final ToolDraft Function() onDraft;
  final Future<void> Function(ToolDraft draft) onGoOn;

  @override
  void addListener(VoidCallback listener) => _model.addListener(listener);
  @override
  void removeListener(VoidCallback listener) => _model.removeListener(listener);

  @override
  bool get canUndo => _model.canUndo;
  @override
  bool get canRedo => _model.canRedo;
  @override
  void undo() => _model.undo();
  @override
  void redo() => _model.redo();

  @override
  bool get hasChanges => _model.hasChanges;
  @override
  String get change => 'arranged';
  @override
  PageOrder? get order {
    final order = [for (final page in _model.pages) page.source == 0 ? page.page : null];
    final isSame = order.length == pageCount && order.indexed.every((page) => page.$1 == page.$2);
    return isSame ? null : order;
  }

  @override
  Future<PdfFile?> finish() => onFinish();

  @override
  ToolDraft? get draft => hasChanges ? onDraft() : null;

  @override
  Future<void> goOnWith(ToolDraft draft) => onGoOn(draft);
}

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../workspace/working_file.dart';
import 'arrange_actions.dart';
import 'arrange_model.dart';
import 'page_grid.dart';
import 'picture_page.dart';

/// Reorder, turn, delete, extract and add pages.
class ArrangePage extends StatefulWidget {
  const ArrangePage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ArrangePage> createState() => _ArrangePageState();
}

typedef _Source = ({OpenDocument opened, bool isPicture});

enum _Destination { save, share }

class _ArrangePageState extends State<ArrangePage> {
  final _model = ArrangeModel();

  /// Every file opened here. They stay open until the screen closes, because
  /// undo can bring back any page.
  final _sources = <_Source>[];

  /// Files whose author does not allow printing or copying. Their pages may
  /// not go into a file without those limits.
  final _limited = <int>{};
  final _gridKey = GlobalKey<PageGridState>();
  final _shareKey = GlobalKey();

  /// What is going on, shown over the pages. Null when nothing is.
  String? _busy = 'Opening…';
  bool _isMaking = false;

  @override
  void initState() {
    super.initState();
    // Dialogs need the first frame.
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      final opened = await _openFiles([widget.file.file]);
      if (!mounted) return;
      setState(() {
        _model.start(opened);
        _busy = null;
      });
    });
  }

  @override
  void dispose() {
    for (final source in _sources) {
      source.opened.document.dispose();
    }
    super.dispose();
  }

  PdfFile _file(int source) => _sources[source].opened.file;

  // Opening files

  /// Opens the files that may be arranged and says what the person should know
  /// about them. Returns what to add to the model.
  Future<List<({int source, int pageCount})>> _openFiles(
    List<PdfFile> files, {
    bool arePictures = false,
    List<String> notes = const [],
  }) async {
    final result = <({int source, int pageCount})>[];
    notes = [...notes];
    final unprotected = <String>[];
    for (final file in files) {
      if (!mounted) break;
      final opened = await openDocument(context, file, onFailure: notes.add);
      if (opened == null) continue;
      final isAllowed = arePictures || await _checkFacts(opened.file, notes);
      if (!mounted || !isAllowed) {
        await opened.document.dispose();
        continue;
      }
      final isFirst = _sources.isEmpty;
      _sources.add((opened: opened, isPicture: arePictures));
      result.add((source: _sources.length - 1, pageCount: opened.document.pages.length));
      if (!isFirst && _file(0).password == null && opened.file.password != null) {
        unprotected.add(file.name);
      }
    }
    if (unprotected.isNotEmpty) {
      notes.add(
        '${_listNames(unprotected)} ${unprotected.length == 1 ? 'has' : 'have'} a password, '
        'but the new file will not be protected.',
      );
    }
    if (notes.isNotEmpty && mounted) await _showNotes(notes);
    return result;
  }

  Future<bool> _checkFacts(PdfFile file, List<String> notes) async {
    try {
      final facts = await pdfEditor.inspect(file);
      if (facts.isDynamicForm) {
        notes.add(
          '${file.name} is an old kind of form (XFA) that cannot be changed here, so it was left out.',
        );
        return false;
      }
      if (!facts.allowsArranging) {
        notes.add('The author of ${file.name} does not allow its pages to be changed, so it was left out.');
        return false;
      }
      if (!facts.allowsPrinting || !facts.allowsCopying) {
        if (_sources.isNotEmpty) {
          notes.add(
            'The author of ${file.name} does not allow it to be copied or printed, '
            'so its pages cannot go into another file.',
          );
          return false;
        }
        _limited.add(0);
      }
      if (facts.certificateSignatures > 0) {
        notes.add(
          '${file.name} is signed with a certificate. The copy you save will no longer count as signed.',
        );
      }
      return true;
    } on Object {
      notes.add('${file.name} could not be prepared for changes, so it was left out.');
      return false;
    }
  }

  Future<void> _showNotes(List<String> notes) => showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: const Text('Good to know'),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [for (final note in notes) Text(note)],
      ),
      actions: [FilledButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))],
    ),
  );

  Future<void> _askWhatToAdd() => showModalBottomSheet<void>(
    context: context,
    builder: (context) => SafeArea(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (final action in [_addPdfAction, _addPicturesAction])
            ListTile(
              leading: Icon(action.icon),
              title: Text(action.label),
              onTap: () {
                Navigator.pop(context);
                action.onPressed?.call();
              },
            ),
        ],
      ),
    ),
  );

  Future<void> _addPdfs() => _add(fileService.pickPdfs);

  Future<void> _addPictures() => _add(fileService.pickPictures, arePictures: true);

  Future<void> _add(Future<List<PdfFile>> Function() pick, {bool arePictures = false}) async {
    try {
      final picked = await pick();
      if (picked.isEmpty || !mounted) return;
      setState(() => _busy = 'Adding…');
      final notes = <String>[];
      final files = arePictures ? await _convertPictures(picked, notes) : picked;
      if (!mounted) return;
      final opened = await _openFiles(files, arePictures: arePictures, notes: notes);
      if (!mounted) return;
      final index = _model.add(opened);
      if (index != null) _gridKey.currentState?.reveal(index);
    } on Object {
      if (mounted) showMessage(context, 'Those files could not be added.');
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<List<PdfFile>> _convertPictures(List<PdfFile> pictures, List<String> notes) async {
    final converted = <PdfFile>[];
    final failed = <String>[];
    for (final picture in pictures) {
      try {
        converted.add(await pictureAsPdf(picture));
      } on Object {
        failed.add(picture.name);
      }
    }
    if (failed.isNotEmpty) {
      notes.add(
        '${_listNames(failed)} could not be added. '
        '${failed.length == 1 ? 'It may be damaged or not a picture.' : 'They may be damaged or not pictures.'}',
      );
    }
    return converted;
  }

  // Changing pages

  void _moveSelected(bool Function() move, {required bool later}) {
    setState(move);
    final pages = _model.pages;
    _gridKey.currentState?.reveal(
      later ? pages.lastIndexWhere(_model.isSelected) : pages.indexWhere(_model.isSelected),
    );
  }

  void _delete() {
    if (_model.isAllSelected) {
      showMessage(context, 'A PDF needs at least one page, so you cannot delete all of them.');
    } else {
      setState(_model.deleteSelected);
    }
  }

  // Saving

  bool get _isCombined => _model.usedSources.where((source) => !_sources[source].isPicture).length > 1;

  /// The file that the copy is made from, which gives it its name, contents list
  /// and password: the first one, unless none of its pages are left.
  int get _base {
    final used = _model.usedSources;
    if (used.contains(0)) return 0;
    return used.where((source) => !_sources[source].isPicture).firstOrNull ?? used.first;
  }

  Future<void> _deliverAll(_Destination destination) async {
    final pages = _model.pages;
    final base = _base;
    final file = _file(base);
    var keepDocument = true;
    if (await _keepsDeletedAnswers(base)) {
      if (!mounted) return;
      final answer = await _askAboutAnswers(base);
      if (answer == null || !mounted) return;
      keepDocument = answer;
    }
    final isDone = await _deliver(
      name: _isCombined ? 'Combined.pdf' : copyName(file.name, 'arranged'),
      pages: pages,
      base: keepDocument ? base : null,
      destination: destination,
      savedMessage: file.password == null || !keepDocument
          ? 'Copy saved.'
          : 'Copy saved. It opens with the same password as ${file.name}.',
    );
    if (isDone && destination == _Destination.save && mounted) setState(_model.markSaved);
  }

  /// Whether answers from pages of [source] that were deleted would stay in the
  /// copy. A form keeps all answers in one list, apart from its pages.
  Future<bool> _keepsDeletedAnswers(int source) async {
    final kept = {
      for (final page in _model.pages)
        if (page.source == source) page.page,
    };
    if (kept.length == _sources[source].opened.document.pages.length) return false;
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
    final canCopy = !_limited.contains(source);
    final hasPassword = _file(source).password != null;
    return showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: const Text('Deleted pages had answers'),
        content: Text(
          'What was filled in on the deleted pages stays hidden inside the form, where others could find it.'
          '${canCopy ? '\n\nLeaving it out also means that the copy can no longer be filled in, '
                    'and has no contents list${hasPassword ? ' or password' : ''}.' : ''}',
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

  Future<void> _extract() async {
    final pages = _model.selectedPages;
    final limited = pages.map((page) => page.source).where(_limited.contains).firstOrNull;
    if (limited != null) {
      showMessage(
        context,
        'The author of ${_file(limited).name} does not allow it to be copied or printed, '
        'so its pages cannot be extracted.',
      );
      return;
    }
    final hasPassword = pages.any((page) => _file(page.source).password != null);
    final count = pages.length == 1 ? '1 page' : '${pages.length} pages';
    final destination = await showDialog<_Destination>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text('Extract $count'),
        content: Text(
          'This makes a new file with only the selected pages. The pages here stay as they are.'
          '${hasPassword ? '\n\nThe new file will not be protected with a password.' : ''}',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          if (fileService.canShare)
            TextButton(
              onPressed: () => Navigator.pop(context, _Destination.share),
              child: const Text('Share'),
            ),
          FilledButton(
            onPressed: () => Navigator.pop(context, _Destination.save),
            child: const Text('Save a copy'),
          ),
        ],
      ),
    );
    if (destination == null || !mounted) return;
    final names = {for (final page in pages) _file(page.source).name};
    await _deliver(
      name: copyName(names.length == 1 ? names.first : 'Combined.pdf', 'extracted'),
      pages: pages,
      destination: destination,
      savedMessage: 'New file with $count saved.',
    );
  }

  /// Makes the file and hands it over. False when it failed or was cancelled.
  ///
  /// It is a changed copy of the file [base], or a new one without it.
  Future<bool> _deliver({
    required String name,
    required List<ArrangedPage> pages,
    int? base,
    required _Destination destination,
    required String savedMessage,
  }) async {
    setState(() {
      _busy = 'Making your PDF…';
      _isMaking = true;
    });
    var problem = 'The PDF could not be made. Your pages are still here, so you can try again.';
    try {
      // Lets the progress show before the work starts.
      await WidgetsBinding.instance.endOfFrame;
      final used = {?base, for (final page in pages) page.source}.toList();
      final bytes = await pdfEditor.arrange(
        sources: [for (final source in used) _file(source)],
        pages: [
          for (final page in pages)
            PagePick(source: used.indexOf(page.source), page: page.page, quarterTurns: page.quarterTurns),
        ],
        keepDocument: base != null,
      );
      if (!mounted) return false;
      final file = PdfFile(name: name, bytes: bytes);
      switch (destination) {
        case _Destination.save:
          problem = 'The copy could not be saved. Check that there is enough space and try again.';
          if (!await fileService.saveCopy(file)) return false;
          if (mounted) showMessage(context, savedMessage);
        case _Destination.share:
          problem = 'Sharing did not work. You can save a copy instead.';
          await fileService.share(file, origin: _shareOrigin);
      }
      return true;
    } on PdfEditException catch (problem) {
      if (mounted) showMessage(context, '${problem.message} Your pages are still here.');
      return false;
    } on Object {
      if (mounted) showMessage(context, problem);
      return false;
    } finally {
      if (mounted) {
        setState(() {
          _busy = null;
          _isMaking = false;
        });
      }
    }
  }

  Rect? get _shareOrigin {
    final box = _shareKey.currentContext?.findRenderObject();
    return box is RenderBox && box.hasSize ? box.localToGlobal(Offset.zero) & box.size : null;
  }

  Future<void> _askToLeave() async {
    final leaves = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: const Text('Leave without saving?'),
        content: const Text('Your changes to the pages will be lost.'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, true), child: const Text('Leave')),
          FilledButton(onPressed: () => Navigator.pop(context, false), child: const Text('Keep arranging')),
        ],
      ),
    );
    if ((leaves ?? false) && mounted) Navigator.pop(context);
  }

  // Screen

  bool get _isReady => _busy == null && _model.pages.isNotEmpty;

  /// Null, which greys out the button, unless [isPossible] and nothing else is
  /// going on.
  VoidCallback? _when(bool isPossible, VoidCallback action) => _busy == null && isPossible ? action : null;

  @override
  Widget build(BuildContext context) {
    final isWide = isWideLayout(context);
    return PopScope(
      canPop: !_isMaking && !_model.hasUnsavedChanges,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop && _busy == null) _askToLeave();
      },
      child: CallbackShortcuts(
        bindings: _shortcuts,
        child: Focus(
          autofocus: true,
          child: Scaffold(
            appBar: _buildAppBar(isWide),
            body: SafeArea(
              bottom: false,
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (isWide) _buildSidePanel(),
                  Expanded(child: _buildPages()),
                ],
              ),
            ),
            bottomNavigationBar: isWide ? null : _buildBottomBar(),
          ),
        ),
      ),
    );
  }

  Map<ShortcutActivator, VoidCallback> get _shortcuts {
    void run(bool isPossible, VoidCallback action) {
      if (_when(isPossible, action) != null) setState(action);
    }

    void undo() => run(_model.canUndo, _model.undo);
    void redo() => run(_model.canRedo, _model.redo);
    void selectAll() => run(true, _model.selectAll);
    return {
      const SingleActivator(LogicalKeyboardKey.keyZ, control: true): undo,
      const SingleActivator(LogicalKeyboardKey.keyZ, meta: true): undo,
      const SingleActivator(LogicalKeyboardKey.keyZ, control: true, shift: true): redo,
      const SingleActivator(LogicalKeyboardKey.keyZ, meta: true, shift: true): redo,
      const SingleActivator(LogicalKeyboardKey.keyY, control: true): redo,
      const SingleActivator(LogicalKeyboardKey.keyA, control: true): selectAll,
      const SingleActivator(LogicalKeyboardKey.keyA, meta: true): selectAll,
      const SingleActivator(LogicalKeyboardKey.delete): () => run(_model.hasSelection, _delete),
      const SingleActivator(LogicalKeyboardKey.backspace): () => run(_model.hasSelection, _delete),
      const SingleActivator(LogicalKeyboardKey.escape): () => run(true, _model.clearSelection),
    };
  }

  static const _hint = 'Tap pages to select them. Hold and drag to move them.';
  String get _selectionText => '${_model.selectedCount} selected';

  AppBar _buildAppBar(bool isWide) {
    final saveCopy = _when(_isReady, () => _deliverAll(_Destination.save));
    final share = _when(_isReady, () => _deliverAll(_Destination.share));
    final showsSelection = !isWide && _model.hasSelection;
    return AppBar(
      leading: showsSelection
          ? IconButton(
              tooltip: 'Clear selection',
              icon: const Icon(Icons.close),
              onPressed: _when(true, () => setState(_model.clearSelection)),
            )
          : null,
      titleSpacing: isWide ? null : 4,
      title: Semantics(
        liveRegion: showsSelection,
        child: FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(showsSelection ? _selectionText : (isWide ? 'Arrange pages' : 'Arrange')),
        ),
      ),
      actions: [
        IconButton(
          tooltip: 'Undo',
          icon: const Icon(Icons.undo),
          onPressed: _when(_model.canUndo, () => setState(_model.undo)),
        ),
        IconButton(
          tooltip: 'Redo',
          icon: const Icon(Icons.redo),
          onPressed: _when(_model.canRedo, () => setState(_model.redo)),
        ),
        if (isWide) ...[
          const SizedBox(width: 8),
          if (fileService.canShare) ...[
            TextButton.icon(
              key: _shareKey,
              onPressed: share,
              icon: const Icon(Icons.ios_share),
              label: const Text('Share'),
            ),
            const SizedBox(width: 8),
          ],
          FilledButton.icon(
            onPressed: saveCopy,
            icon: const Icon(Icons.save_alt),
            label: const Text('Save a copy'),
          ),
          const SizedBox(width: 16),
        ] else ...[
          if (fileService.canShare)
            IconButton(key: _shareKey, tooltip: 'Share', icon: const Icon(Icons.ios_share), onPressed: share),
          IconButton(tooltip: 'Save a copy', icon: const Icon(Icons.save_alt), onPressed: saveCopy),
        ],
      ],
    );
  }

  PageAction get _selectAllAction => PageAction(
    label: 'Select all',
    icon: Icons.select_all,
    onPressed: _when(_isReady && !_model.isAllSelected, () => setState(_model.selectAll)),
  );

  PageAction get _addPdfAction => PageAction(
    label: 'Add PDF files',
    shortLabel: 'Add PDF',
    icon: Icons.note_add_outlined,
    onPressed: _when(true, _addPdfs),
  );

  PageAction get _addPicturesAction => PageAction(
    label: 'Add pictures',
    shortLabel: 'Add picture',
    icon: Icons.add_photo_alternate_outlined,
    onPressed: _when(true, _addPictures),
  );

  List<PageAction> get _moveActions => [
    PageAction(
      label: 'Move earlier',
      shortLabel: 'Earlier',
      icon: Icons.arrow_back,
      onPressed: _when(_model.canMoveEarlier, () => _moveSelected(_model.moveSelectedEarlier, later: false)),
    ),
    PageAction(
      label: 'Move later',
      shortLabel: 'Later',
      icon: Icons.arrow_forward,
      onPressed: _when(_model.canMoveLater, () => _moveSelected(_model.moveSelectedLater, later: true)),
    ),
  ];

  List<PageAction> get _turnActions => [
    PageAction(
      label: 'Turn left',
      icon: Icons.rotate_left,
      onPressed: _when(_model.hasSelection, () => setState(() => _model.turnSelected(-1))),
    ),
    PageAction(
      label: 'Turn right',
      icon: Icons.rotate_right,
      onPressed: _when(_model.hasSelection, () => setState(() => _model.turnSelected(1))),
    ),
  ];

  PageAction get _extractAction =>
      PageAction(label: 'Extract', icon: Icons.content_copy, onPressed: _when(_model.hasSelection, _extract));

  PageAction get _deleteAction =>
      PageAction(label: 'Delete', icon: Icons.delete_outline, onPressed: _when(_model.hasSelection, _delete));

  Widget _buildSidePanel() => ActionSidePanel(
    heading: _model.hasSelection ? _selectionText : _hint,
    groups: [
      [
        _selectAllAction,
        PageAction(
          label: 'Clear selection',
          icon: Icons.deselect,
          onPressed: _when(_model.hasSelection, () => setState(_model.clearSelection)),
        ),
      ],
      [..._moveActions, ..._turnActions],
      [_extractAction, _deleteAction],
      [_addPdfAction, _addPicturesAction],
    ],
  );

  Widget _buildBottomBar() => ActionBottomBar(
    hint: _model.hasSelection || _model.pages.isEmpty ? null : _hint,
    actions: _model.hasSelection
        ? [
            ..._moveActions,
            ..._turnActions,
            _deleteAction,
            _extractAction,
            PageAction(
              label: 'Add pages',
              shortLabel: 'Add',
              icon: Icons.add,
              onPressed: _when(true, _askWhatToAdd),
            ),
            _selectAllAction,
          ]
        : [_addPdfAction, _addPicturesAction, _selectAllAction],
  );

  Widget _buildPages() {
    final busy = _busy;
    return Stack(
      fit: StackFit.expand,
      children: [
        if (_model.pages.isNotEmpty)
          PageGrid(
            key: _gridKey,
            model: _model,
            sources: [
              for (final source in _sources)
                (document: source.opened.document, name: source.opened.file.name),
            ],
            showNames: _model.usedSources.length > 1,
            onTap: (page) => setState(() => _model.toggle(page)),
            onMove: (ids, slot) => setState(() => _model.move(ids, slot)),
          )
        else if (busy == null)
          const Center(
            child: Padding(
              padding: EdgeInsets.all(24),
              child: Text('No pages yet. Add a PDF or pictures to start.', textAlign: TextAlign.center),
            ),
          ),
        if (busy != null) _BusyCover(message: busy),
      ],
    );
  }

  static String _listNames(List<String> names) =>
      names.length < 2 ? names.join() : '${names.take(names.length - 1).join(', ')} and ${names.last}';
}

/// Blocks the pages and says what is going on.
class _BusyCover extends StatelessWidget {
  const _BusyCover({required this.message});
  final String message;

  @override
  Widget build(BuildContext context) => AbsorbPointer(
    child: ColoredBox(
      color: Theme.of(context).colorScheme.surface.withValues(alpha: 0.7),
      child: Center(
        child: Card(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              spacing: 16,
              children: [
                const CircularProgressIndicator(),
                Semantics(liveRegion: true, child: Text(message, textAlign: TextAlign.center)),
              ],
            ),
          ),
        ),
      ),
    ),
  );
}

import '../core/close_page.dart';

import 'package:flutter/gestures.dart';
import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/copy_buttons.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../words/name_text.dart';
import '../words/words.dart';
import 'page_grid.dart';
import 'photo_pages.dart';
import 'picture_page.dart';
import 'source_files.dart';

/// Joined files, and whether the person wants to arrange the pages next.
typedef CombinedFile = ({PdfFile file, bool arrangesPages});

/// Asks for files, lets the person put them in order, and joins them. [first] is there from the start. Does not ask when
/// it gets [files].
///
/// Null when the person turns back. Throws when the chosen files cannot be read.
Future<CombinedFile?> combineFiles(BuildContext context, {PdfFile? first, List<PdfFile>? files}) async {
  final picked = files ?? await fileService.pickPdfs();
  if (picked.isEmpty || !context.mounted) return null;
  return showDialog<CombinedFile>(
    context: context,
    // A tap beside the list should not lose it.
    barrierDismissible: false,
    useSafeArea: false,
    builder: (context) => Theme(
      // As around an open file.
      data: Theme.of(
        context,
      ).copyWith(visualDensity: VisualDensity.standard, materialTapTargetSize: MaterialTapTargetSize.padded),
      child: ScaffoldMessenger(child: _CombinePage(files: [?first, ...picked])),
    ),
  );
}

/// The files to join. It fills a phone, and lies over what was there before on a wider screen.
class _CombinePage extends StatefulWidget {
  const _CombinePage({required this.files});
  final List<PdfFile> files;

  @override
  State<_CombinePage> createState() => _CombinePageState();
}

class _CombinePageState extends State<_CombinePage> {
  final _files = <SourceFile>[];

  /// What is going on, shown over the list. Null when nothing is.
  Wording? _busy = (words) => words.opening;

  /// Whether the person has added, moved or removed a file, which would have to be done again.
  bool _isChanged = false;

  @override
  void initState() {
    super.initState();
    // Dialogs need the first frame.
    WidgetsBinding.instance.addPostFrameCallback((_) => _open(widget.files));
  }

  @override
  void dispose() {
    for (final file in _files) {
      file.document.dispose();
    }
    super.dispose();
  }

  Future<void> _open(List<PdfFile> picked, {PhotoPages? photoPages}) async {
    final notes = <String>[];
    var opened = const <SourceFile>[];
    try {
      opened = await openSourceFiles(context, picked, photoPages: photoPages, notes: notes);
    } on Object {
      notes.add(currentWords.filesNotAdded);
    }
    if (!mounted) {
      for (final file in opened) {
        file.document.dispose();
      }
      return;
    }
    setState(() {
      _files.addAll(opened);
      _busy = null;
    });
    await showNotes(context, notes);
  }

  Future<void> _add(Future<List<PdfFile>> Function() pick, {bool arePictures = false}) async {
    try {
      final picked = await pick();
      if (picked.isEmpty || !mounted) return;
      final photoPages = arePictures ? await askForPhotoPages(context) : null;
      if (arePictures && photoPages == null || !mounted) return;
      setState(() => _busy = (words) => words.adding);
      _isChanged = true;
      await _open(picked, photoPages: photoPages);
    } on Object {
      if (!mounted) return;
      setState(() => _busy = null);
      showMessage(context, context.words.filesNotAdded);
    }
  }

  void _move(int from, int to) => setState(() {
    _isChanged = true;
    _files.insert(to, _files.removeAt(from));
  });

  void _remove(SourceFile file) {
    setState(() {
      _isChanged = true;
      _files.remove(file);
    });
    // Its picture goes away with the next frame.
    WidgetsBinding.instance.addPostFrameCallback((_) => file.document.dispose());
  }

  /// The file that gives the new one its contents list, form and password.
  SourceFile get _base => _files.firstWhere((file) => !file.isPicture, orElse: () => _files.first);

  Future<void> _join({bool arrangesPages = false}) async {
    setState(() => _busy = (words) => words.joining);
    try {
      // Lets the cover show before the work starts.
      await WidgetsBinding.instance.endOfFrame;
      final base = _base;
      final sources = [base, ..._files.where((file) => file != base)];
      final bytes = await pdfEditor.arrange(
        sources: [for (final source in sources) source.file],
        pages: [
          for (final file in _files)
            for (var page = 0; page < file.document.pages.length; page++)
              PagePick(source: sources.indexOf(file), page: page),
        ],
      );
      if (!mounted) return;
      closePage(context, (
        file: PdfFile(name: 'Combined.pdf', bytes: bytes, password: base.file.password),
        arrangesPages: arrangesPages,
      ));
    } on PdfEditException catch (problem) {
      if (!mounted) return;
      setState(() => _busy = null);
      showMessage(context, context.words.filesStillHere(context.words.problem(problem)));
    } on Object {
      if (!mounted) return;
      setState(() => _busy = null);
      showMessage(context, context.words.joinFailed);
    }
  }

  Future<void> _leave() async {
    if (!_isChanged) return Navigator.pop(context);
    final leaves = await askYesOrNo(
      context,
      title: context.words.leaveCombineTitle,
      text: context.words.leaveCombineText,
      no: context.words.backToList,
      yes: context.words.leave,
      deletes: true,
    );
    if (leaves && mounted) closePage<void>(context);
  }

  // Screen

  @override
  Widget build(BuildContext context) {
    final cover = [
      if (_busy case final busy?) Positioned.fill(child: WorkingCover(label: busy(context.words))),
    ];
    return PopScope(
      canPop: _busy == null && _files.length < 2,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop && _busy == null) _leave();
      },
      child: ScreenKind.of(context) == ScreenKind.phone
          ? Stack(children: [_buildScreen(), ...cover])
          : Scaffold(
              backgroundColor: Colors.transparent,
              body: SafeArea(
                minimum: const EdgeInsets.all(24),
                child: Center(
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 600),
                    child: Material(
                      color: Theme.of(context).colorScheme.surfaceContainerLow,
                      borderRadius: BorderRadius.circular(28),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(children: [_buildPanel(), ...cover]),
                    ),
                  ),
                ),
              ),
            ),
    );
  }

  Widget _buildScreen() => Scaffold(
    appBar: AppBar(leading: const _CloseButton(), titleSpacing: 4, title: Text(context.words.toolCombine)),
    body: _buildList(true),
    bottomNavigationBar: Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Padding(padding: const EdgeInsets.fromLTRB(16, 8, 16, 12), child: _buildActions(true)),
      ),
    ),
  );

  Widget _buildPanel() => Column(
    mainAxisSize: MainAxisSize.min,
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Padding(
        padding: const EdgeInsetsDirectional.fromSTEB(24, 12, 12, 0),
        child: Row(
          children: [
            Expanded(
              child: Semantics(
                header: true,
                child: Text(context.words.toolCombine, style: Theme.of(context).textTheme.titleLarge),
              ),
            ),
            const _CloseButton(),
          ],
        ),
      ),
      Flexible(child: _buildList(false)),
      Padding(padding: const EdgeInsets.fromLTRB(24, 8, 24, 20), child: _buildActions(false)),
    ],
  );

  Widget _buildList(bool isPhone) {
    final side = isPhone ? 16.0 : 24.0;
    final locked = [
      for (final file in _files)
        if (file.file.password != null) file.file.name,
    ];
    final addButtons = [
      OutlinedButton.icon(
        onPressed: () => _add(fileService.pickPdfs),
        icon: const Icon(Icons.note_add_outlined),
        label: Text(context.words.addPdf),
      ),
      OutlinedButton.icon(
        onPressed: () => _add(fileService.pickPictures, arePictures: true),
        icon: const Icon(Icons.add_photo_alternate_outlined),
        label: Text(context.words.addPictures),
      ),
    ];
    return ReorderableListView.builder(
      shrinkWrap: !isPhone,
      padding: EdgeInsets.fromLTRB(side, 4, side, 16),
      buildDefaultDragHandles: false,
      // A shadow under the row that is being dragged, and not under the gap that belongs to it.
      proxyDecorator: (row, _, _) => Material(
        type: MaterialType.transparency,
        child: Stack(
          children: [
            const Positioned.fill(
              bottom: _FileRow.gap,
              child: DecoratedBox(
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.all(Radius.circular(12)),
                  boxShadow: [BoxShadow(color: Colors.black38, blurRadius: 8, offset: Offset(0, 2))],
                ),
              ),
            ),
            row,
          ],
        ),
      ),
      header: Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: Text(
          isPhone ? context.words.combineHint : context.words.combineHintArrows,
          style: Theme.of(context).textTheme.bodyMedium,
        ),
      ),
      itemCount: _files.length,
      onReorderItem: _move,
      itemBuilder: (context, index) => _FileRow(
        key: ObjectKey(_files[index].document),
        file: _files[index],
        index: index,
        hasArrows: !isPhone,
        onMoveUp: index == 0 ? null : () => _move(index, index - 1),
        onMoveDown: index == _files.length - 1 ? null : () => _move(index, index + 1),
        onRemove: () => _remove(_files[index]),
      ),
      footer: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          // Below each other when the letters are large.
          MediaQuery.textScalerOf(context).scale(1) > 1.3
              ? Column(crossAxisAlignment: CrossAxisAlignment.stretch, spacing: 8, children: addButtons)
              : Row(spacing: 8, children: [for (final button in addButtons) Expanded(child: button)]),
          if (locked.isNotEmpty)
            Text(
              _base.file.password == null
                  ? lostPasswordNote(context.words, locked)
                  : context.words.lockedLike(context.words.apart(_base.file.name)),
            ),
        ],
      ),
    );
  }

  Widget _buildActions(bool isPhone) {
    final pages = _files.fold(0, (sum, file) => sum + file.document.pages.length);
    final canJoin = _files.length > 1;
    final total = Semantics(
      liveRegion: true,
      child: Text(
        canJoin
            ? context.words.oneFilePages(pages)
            : _files.isEmpty
            ? context.words.addFilesToJoin
            : context.words.addAnotherToJoin,
        style: Theme.of(context).textTheme.titleSmall,
      ),
    );
    final arrange = TextButton(
      onPressed: canJoin ? () => _join(arrangesPages: true) : null,
      child: Text(context.words.arrangeItsPages),
    );
    final join = FilledButton.icon(
      onPressed: canJoin ? _join : null,
      icon: const Icon(Icons.library_add_outlined),
      label: Text(context.words.toolCombineShort),
    );
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: isPhone
          ? [
              OverflowBar(
                alignment: MainAxisAlignment.spaceBetween,
                overflowAlignment: OverflowBarAlignment.start,
                children: [total, arrange],
              ),
              join,
            ]
          : [
              total,
              const SizedBox(height: 12),
              OverflowBar(
                alignment: MainAxisAlignment.end,
                overflowAlignment: OverflowBarAlignment.end,
                spacing: 8,
                overflowSpacing: 8,
                children: [arrange, join],
              ),
            ],
    );
  }
}

class _CloseButton extends StatelessWidget {
  const _CloseButton();

  @override
  Widget build(BuildContext context) => IconButton(
    tooltip: context.words.close,
    icon: const Icon(Icons.close),
    onPressed: () => Navigator.maybePop(context),
  );
}

class _FileRow extends StatelessWidget {
  const _FileRow({
    super.key,
    required this.file,
    required this.index,
    required this.hasArrows,
    required this.onMoveUp,
    required this.onMoveDown,
    required this.onRemove,
  });
  final SourceFile file;
  final int index;

  /// Below the row.
  static const gap = 12.0;

  /// Or else a handle to drag at.
  final bool hasArrows;
  final VoidCallback? onMoveUp;
  final VoidCallback? onMoveDown;
  final VoidCallback onRemove;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final words = context.words;
    final name = words.apart(file.file.name);
    final count = file.document.pages.length;
    return _RowDragListener(
      index: index,
      child: Padding(
        padding: const EdgeInsets.only(bottom: gap),
        child: Material(
          color: theme.colorScheme.surfaceContainerHigh,
          borderRadius: BorderRadius.circular(12),
          child: Padding(
            padding: const EdgeInsetsDirectional.fromSTEB(12, 10, 4, 10),
            child: Row(
              children: [
                ExcludeSemantics(
                  child: SizedBox(
                    width: 44,
                    height: 60,
                    child: Center(child: PagePicture(document: file.document, page: 0)),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      NameText(file.file.name, maxLines: 2, style: theme.textTheme.titleSmall),
                      Text(words.pageCount(count), style: theme.textTheme.bodyMedium),
                    ],
                  ),
                ),
                if (hasArrows) ...[
                  IconButton(
                    tooltip: words.moveNameUp(name),
                    icon: const Icon(Icons.arrow_upward),
                    onPressed: onMoveUp,
                  ),
                  IconButton(
                    tooltip: words.moveNameDown(name),
                    icon: const Icon(Icons.arrow_downward),
                    onPressed: onMoveDown,
                  ),
                ],
                IconButton(
                  tooltip: words.removeName(name),
                  icon: const Icon(Icons.close),
                  onPressed: onRemove,
                ),
                if (!hasArrows)
                  ReorderableDragStartListener(
                    index: index,
                    child: const SizedBox(width: 48, height: 48, child: Icon(Icons.drag_indicator)),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Lets a mouse drag the row right away, because its wheel scrolls. A finger scrolls, so it has to rest on the row
/// first.
class _RowDragListener extends StatelessWidget {
  const _RowDragListener({required this.index, required this.child});
  final int index;
  final Widget child;

  @override
  Widget build(BuildContext context) => Listener(
    onPointerDown: (event) => SliverReorderableList.of(context).startItemDragReorder(
      index: index,
      event: event,
      recognizer:
          (event.kind == PointerDeviceKind.mouse
                ? ImmediateMultiDragGestureRecognizer(debugOwner: this)
                : DelayedMultiDragGestureRecognizer(debugOwner: this))
            ..gestureSettings = MediaQuery.maybeGestureSettingsOf(context),
    ),
    child: child,
  );
}

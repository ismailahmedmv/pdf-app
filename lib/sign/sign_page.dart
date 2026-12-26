import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/change_document.dart';
import '../core/copy_buttons.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../tools/document_tools.dart';
import '../workspace/working_file.dart';
import 'date_text.dart';
import 'field_text.dart';
import 'page_overlay.dart';
import 'selection_frame.dart';
import 'sign_session.dart';
import 'sign_tools.dart';
import 'signature_art.dart';
import 'signature_page.dart';
import 'stamp_drawing.dart';

/// Fill in form fields and place text, ticks, dates and signatures.
class SignPage extends StatefulWidget {
  const SignPage({super.key, required this.file, this.start});
  final WorkingFile file;
  final QuickTool? start;

  @override
  State<SignPage> createState() => _SignPageState();
}

class _SignPageState extends State<SignPage> {
  final _viewer = PdfViewerController();

  /// Has the focus whenever nothing is being typed.
  final _viewerFocus = FocusNode(debugLabel: 'Pages');
  OpenDocument? _opened;
  SignSession? _session;
  bool _isSaving = false;

  /// What was last brought into view, to notice when that must be done again.
  int? _shownItemId;
  String? _shownFieldId;
  double _shownHeight = 0;

  late final _actions = SignActions(
    chooseTool: _chooseTool,
    stepField: _stepField,
    save: _save,
    share: _share,
  );

  PdfDocument get _document => _opened!.document;

  @override
  void initState() {
    super.initState();
    PaintingBinding.instance.systemFonts.addListener(_fontsChanged);
    WidgetsBinding.instance.addPostFrameCallback((_) => _open());
  }

  @override
  void dispose() {
    PaintingBinding.instance.systemFonts.removeListener(_fontsChanged);
    _session?.dispose();
    _viewerFocus.dispose();
    _opened?.document.dispose();
    super.dispose();
  }

  void _fontsChanged() => _session?.fontsChanged();

  // Opening

  Future<void> _open() async {
    final ready = await openForChange(
      context,
      widget.file.file,
      isAllowed: (facts) => facts.allowsFilling,
      notAllowed: 'The author of this file does not allow it to be filled in or signed.',
      cannotChange: '${widget.file.file.name} cannot be filled in or signed.',
    );
    if (ready == null) return;
    final opened = ready.opened;
    if (!mounted) {
      await opened.document.dispose();
      return;
    }
    // From here on dispose closes the document.
    _opened = opened;

    var fields = const <PdfField>[];
    var couldReadFields = true;
    try {
      fields = await pdfEditor.readFields(opened.file);
    } on Object {
      couldReadFields = false;
    }
    if (!mounted) return;
    setState(() {
      _session = SignSession(
        fields: fields,
        pageSize: (page) => Size(_document.pages[page].width, _document.pages[page].height),
      )..addListener(_sessionChanged);
    });
    if (!couldReadFields) {
      showMessage(context, 'The form fields could not be read. You can still add text and marks.');
    }
  }

  Future<void> _askToLeave() async {
    if (_isSaving) return;
    final leaves = await askYesOrNo(
      context,
      title: 'Leave without saving?',
      text: 'What you filled in and added has not been saved.',
      no: 'Keep editing',
      yes: 'Leave',
    );
    if (leaves && mounted) Navigator.pop(context);
  }

  // Tools and fields

  Future<void> _chooseTool(SignTool tool) async {
    final session = _session!;
    if (session.tool == tool) return session.chooseTool(null);
    if (tool != SignTool.signature) return session.chooseTool(tool);

    session.chooseTool(null);
    final art = await Navigator.push<SignatureArt>(
      context,
      MaterialPageRoute(
        fullscreenDialog: true,
        builder: (context) => SignaturePage(lastUsed: session.signature),
      ),
    );
    if (art != null && mounted) session.chooseSignature(art);
  }

  void _place(int page, Offset point) => _session!.placeAt(
    page,
    point,
    today: dateText(DateTime.now(), WidgetsBinding.instance.platformDispatcher.locale),
  );

  Future<void> _useField(PdfField field) async {
    final session = _session!;
    session.activateField(field);
    switch (field.kind) {
      case PdfFieldKind.text:
        break;
      case PdfFieldKind.checkBox || PdfFieldKind.radioButton:
        _viewerFocus.requestFocus();
        session.toggle(field);
      case PdfFieldKind.comboBox || PdfFieldKind.listBox:
        _viewerFocus.requestFocus();
        final current = session.textOf(field);
        final chosen = await showDialog<String>(
          context: context,
          builder: (context) => _OptionsDialog(field: field, current: current),
        );
        if (chosen != null && mounted) session.setText(field, chosen);
    }
  }

  void _stepField(int step) {
    final session = _session!;
    final next = session.neighbourField(step);
    session.activateField(next);
    if (next?.kind != PdfFieldKind.text) _viewerFocus.requestFocus();
  }

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    final session = _session;
    if (_isSaving) return KeyEventResult.handled;
    if (session == null || event is KeyUpEvent) return KeyEventResult.ignored;
    final keyboard = HardwareKeyboard.instance;
    final key = event.logicalKey;
    final field = session.activeField;
    final isTyping = session.editing != null || field?.kind == PdfFieldKind.text;

    if (keyboard.isControlPressed || keyboard.isMetaPressed) {
      if (key == LogicalKeyboardKey.keyZ) {
        keyboard.isShiftPressed ? session.redo() : session.undo();
      } else if (key == LogicalKeyboardKey.keyY) {
        session.redo();
      } else if (key == LogicalKeyboardKey.keyS) {
        _save();
      } else {
        return KeyEventResult.ignored;
      }
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.escape) {
      if (session.editing != null) {
        session.finishEditing();
      } else {
        session
          ..chooseTool(null)
          ..activateField(null);
      }
      _viewerFocus.requestFocus();
      return KeyEventResult.handled;
    }
    if (key == LogicalKeyboardKey.tab && field != null) {
      _stepField(keyboard.isShiftPressed ? -1 : 1);
      return KeyEventResult.handled;
    }
    if (isTyping) return KeyEventResult.ignored;
    if (field != null && (key == LogicalKeyboardKey.space || key == LogicalKeyboardKey.enter)) {
      _useField(field);
      return KeyEventResult.handled;
    }
    final item = session.selected;
    if (item == null) return KeyEventResult.ignored;
    if (key == LogicalKeyboardKey.delete || key == LogicalKeyboardKey.backspace) {
      session.deleteSelected();
      return KeyEventResult.handled;
    }
    final nudge = switch (key) {
      LogicalKeyboardKey.arrowLeft => const Offset(-1, 0),
      LogicalKeyboardKey.arrowRight => const Offset(1, 0),
      LogicalKeyboardKey.arrowUp => const Offset(0, -1),
      LogicalKeyboardKey.arrowDown => const Offset(0, 1),
      _ => null,
    };
    if (nudge == null) return KeyEventResult.ignored;
    session.moveSelectedTo(item.position + nudge);
    return KeyEventResult.handled;
  }

  // Keeping what is being typed in view

  void _sessionChanged() {
    final session = _session!;
    final editing = session.editing;
    final field = session.activeField;
    final height = editing?.size.height ?? 0;
    if (session.selected != null && editing == null && !_viewerFocus.hasPrimaryFocus) {
      _viewerFocus.requestFocus();
    }
    if (editing?.id == _shownItemId && field?.id == _shownFieldId && height == _shownHeight) return;
    if (_shownItemId != null && editing == null && field == null) _viewerFocus.requestFocus();
    _shownItemId = editing?.id;
    _shownFieldId = field?.id;
    _shownHeight = height;
    _revealSoon();
  }

  void _revealSoon() => WidgetsBinding.instance.addPostFrameCallback((_) => _reveal());

  void _reveal() {
    final session = _session;
    if (!mounted || session == null || !_viewer.isReady) return;
    final editing = session.editing;
    final field = session.activeField;
    if (editing != null) {
      _show(editing.page, editing.rect, editing.fontSize);
    } else if (field != null) {
      _show(field.page, field.rect, fieldFontSize(field));
    }
  }

  /// Scrolls, and on a small screen zooms in, until [rect] can be read.
  void _show(int page, Rect rect, double fontSize) {
    const margin = 16.0;
    const readable = 15.0;
    final view = _viewer.viewSize;
    final place = _rectInDocument(page, rect);
    final perPoint = place.width / rect.width;
    final current = _viewer.currentZoom;
    final widest = max(current, (view.width - margin * 2) / max(place.width, 1));
    final zoom = max(current, min(readable / (fontSize * perPoint), widest));
    final visible = _viewer.visibleRect.deflate(margin / 2 / current);
    if (zoom == current && visible.top <= place.top && visible.bottom >= place.bottom) {
      if (visible.left <= place.left && visible.right >= place.right) return;
    }
    final space = Size(view.width / zoom, view.height / zoom);
    final edge = margin / zoom;
    final center = Offset(
      place.width + edge * 2 > space.width ? place.left - edge + space.width / 2 : place.center.dx,
      // The end of a long text is where the typing is.
      place.height + edge * 2 > space.height ? place.bottom + edge - space.height / 2 : place.center.dy,
    );
    _viewer.goTo(_viewer.makeMatrixInSafeRange(_viewer.calcMatrixFor(center, zoom: zoom)));
  }

  Rect _rectInDocument(int page, Rect rect) {
    final place = _viewer.layout.pageLayouts[page];
    final perPoint = place.width / _document.pages[page].width;
    return Rect.fromLTWH(
      place.left + rect.left * perPoint,
      place.top + rect.top * perPoint,
      rect.width * perPoint,
      rect.height * perPoint,
    );
  }

  // Saving

  /// Returns the copy and what is in it.
  Future<(PdfFile, SignContent)?> _makeCopy() async {
    final session = _session!
      ..finishEditing()
      ..activateField(null);
    final content = session.content;
    final file = _opened!.file;
    // Nothing may be typed while the copy is made, as it would be left out.
    _viewerFocus.requestFocus();
    setState(() => _isSaving = true);
    final PdfEditException problem;
    try {
      final stamps = [for (final item in content.items) await drawStamp(item)];
      final bytes = await pdfEditor.fill(file, values: SignSession.fieldValues(content), stamps: stamps);
      return (file.copyWith(name: copyName(file.name, 'signed'), bytes: bytes), content);
    } on PdfEditException catch (error) {
      problem = error;
    } on Object {
      if (mounted) showMessage(context, 'The copy could not be made. Your changes are still here.');
      return null;
    } finally {
      if (mounted) setState(() => _isSaving = false);
    }
    if (!mounted) return null;
    if (problem.reason == PdfEditReason.letters) {
      final moves = await _askToMoveText();
      if (!mounted) return null;
      if (moves) return _moveText(problem.fieldIds) ? _makeCopy() : null;
    } else {
      showMessage(context, problem.message);
    }
    final field = session.fields.where((field) => problem.fieldIds.contains(field.id)).firstOrNull;
    if (field != null) session.activateField(field);
    return null;
  }

  Future<bool> _askToMoveText() => askYesOrNo(
    context,
    title: 'Put the text on the page?',
    text:
        'Form fields can only show the letters of Western Europe, so some of what you typed would not be seen. '
        'The app can put it on the page instead, in the same place, and leave those fields empty. '
        'You can still move, change or undo it.',
    no: 'Go back',
    yes: 'Put it on the page',
  );

  /// False when a text does not fit, so that the person sees it before it is saved.
  bool _moveText(List<String> fieldIds) {
    final session = _session!;
    final tooLong = session.moveToPage(fieldIds);
    if (tooLong == null) return true;
    session.select(tooLong.id);
    _show(tooLong.page, tooLong.rect, tooLong.fontSize);
    showMessage(context, 'This text is too long for its field. Move it or make it shorter, then save again.');
    return false;
  }

  Future<void> _save() async {
    if (_isSaving) return;
    final made = await _makeCopy();
    if (made == null || !mounted) return;
    final (copy, content) = made;
    try {
      final saved = await fileService.saveCopy(copy);
      if (!saved || !mounted) return;
      _session!.markSaved(content);
      showMessage(context, kIsWeb ? '${copy.name} was downloaded.' : 'Saved ${copy.name}.');
    } on Object {
      if (mounted) showMessage(context, 'The copy could not be saved. Try another folder.');
    }
  }

  Future<void> _share(BuildContext button) async {
    if (_isSaving) return;
    final box = button.findRenderObject() as RenderBox?;
    final origin = box == null ? null : box.localToGlobal(Offset.zero) & box.size;
    final made = await _makeCopy();
    if (made == null || !mounted) return;
    final (copy, _) = made;
    try {
      await fileService.share(copy, origin: origin);
    } on Object {
      if (mounted) showMessage(context, 'Sharing did not work. Try saving a copy instead.');
    }
  }

  // Layout

  @override
  Widget build(BuildContext context) {
    final session = _session;
    if (session == null) {
      return Scaffold(
        appBar: AppBar(title: Text(widget.file.file.name)),
        body: const Center(child: CircularProgressIndicator(semanticsLabel: 'Opening')),
      );
    }
    final isWide = isWideLayout(context);
    return ListenableBuilder(
      listenable: session,
      child: _buildViewer(session),
      builder: (context, viewer) => PopScope(
        canPop: !session.hasUnsavedChanges && !_isSaving,
        onPopInvokedWithResult: (didPop, _) {
          if (!didPop) _askToLeave();
        },
        child: Focus(
          canRequestFocus: false,
          skipTraversal: true,
          onKeyEvent: _onKey,
          child: Stack(
            children: [
              Scaffold(
                appBar: AppBar(
                  title: Text(_opened!.file.name),
                  actions: [
                    if (isWide) ...[
                      IconButton(
                        tooltip: 'Zoom out',
                        onPressed: () => _viewer.zoomDown(),
                        icon: const Icon(Icons.zoom_out),
                      ),
                      IconButton(
                        tooltip: 'Zoom in',
                        onPressed: () => _viewer.zoomUp(),
                        icon: const Icon(Icons.zoom_in),
                      ),
                      const SizedBox(width: 16),
                    ],
                    IconButton(
                      tooltip: 'Undo',
                      onPressed: session.canUndo ? session.undo : null,
                      icon: const Icon(Icons.undo),
                    ),
                    IconButton(
                      tooltip: 'Redo',
                      onPressed: session.canRedo ? session.redo : null,
                      icon: const Icon(Icons.redo),
                    ),
                    if (!isWide) _SaveMenu(actions: _actions),
                    const SizedBox(width: 8),
                  ],
                ),
                body: Row(
                  children: [
                    Expanded(
                      child: Stack(
                        children: [
                          viewer!,
                          if (session.tool case final tool?) _Hint(text: tool.hint),
                        ],
                      ),
                    ),
                    if (isWide) ToolPanel(session: session, actions: _actions),
                  ],
                ),
                bottomNavigationBar: isWide
                    ? null
                    : _aboveKeyboard(ToolBar(session: session, actions: _actions)),
              ),
              if (_isSaving) const WorkingCover(),
            ],
          ),
        ),
      ),
    );
  }

  /// The bottom bar of a [Scaffold] stays behind the keyboard by itself.
  Widget _aboveKeyboard(Widget child) => Builder(
    builder: (context) => Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: child,
    ),
  );

  Widget _buildViewer(SignSession session) => PdfViewer(
    // The same file may be open in the reader, so this one needs its own key.
    PdfDocumentRefDirect(_document, autoDispose: false, key: PdfDocumentRefKey(_document.sourceName, [this])),
    controller: _viewer,
    params: PdfViewerParams(
      backgroundColor: Theme.of(context).colorScheme.surfaceContainerHighest,
      pageDropShadow: const BoxShadow(color: Colors.black26, blurRadius: 4, offset: Offset(0, 1)),
      textSelectionParams: const PdfTextSelectionParams(enabled: false),
      buildContextMenu: (context, _) => null,
      onGeneralTap: (_, _, _) {
        session
          ..select(null)
          ..activateField(null);
        return true;
      },
      keyHandlerParams: PdfViewerKeyHandlerParams(focusNode: _viewerFocus, autofocus: true),
      // Null scrolls the pages. False leaves the key to the field or item in use.
      onKey: (_, _, _) {
        final isFree =
            _viewerFocus.hasPrimaryFocus && session.selected == null && session.activeField == null;
        return isFree ? null : false;
      },
      onViewSizeChanged: (_, _, _) => _revealSoon(),
      pageOverlaysBuilder: (context, rect, page) => [
        Positioned.fill(
          child: PageOverlay(
            session: session,
            page: page.pageNumber - 1,
            scale: rect.width / page.width,
            onPlace: _place,
            onUseField: _useField,
            onFieldDone: (_) => _stepField(1),
          ),
        ),
      ],
      viewerOverlayBuilder: (context, size, _) => [
        ListenableBuilder(
          listenable: session,
          builder: (context, _) {
            final item = session.selected;
            if (item == null || session.editing != null) return const SizedBox.shrink();
            final rect = MatrixUtils.transformRect(_viewer.value, _rectInDocument(item.page, item.rect));
            return SelectionFrame(
              key: ValueKey(item.id),
              session: session,
              item: item,
              rect: rect,
              scale: rect.width / item.size.width,
              viewSize: size,
              onScroll: _viewer.handlePointerSignalEvent,
            );
          },
        ),
      ],
    ),
  );
}

class _SaveMenu extends StatelessWidget {
  const _SaveMenu({required this.actions});
  final SignActions actions;

  @override
  Widget build(BuildContext context) => MenuAnchor(
    menuChildren: [
      MenuItemButton(
        leadingIcon: const Icon(Icons.download),
        onPressed: actions.save,
        child: const Text('Save a copy'),
      ),
      if (fileService.canShare)
        MenuItemButton(
          leadingIcon: const Icon(Icons.share_outlined),
          onPressed: () => actions.share(context),
          child: const Text('Share'),
        ),
    ],
    builder: (context, menu, _) => Tooltip(
      message: 'Save or share',
      child: FilledButton(
        onPressed: () => menu.isOpen ? menu.close() : menu.open(),
        style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 16)),
        child: const Text('Save'),
      ),
    ),
  );
}

class _Hint extends StatelessWidget {
  const _Hint({required this.text});
  final String text;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Positioned(
      left: 16,
      right: 16,
      top: 12,
      child: IgnorePointer(
        child: Center(
          child: Material(
            color: colors.inverseSurface,
            borderRadius: BorderRadius.circular(20),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Semantics(
                liveRegion: true,
                child: Text(
                  text,
                  textAlign: TextAlign.center,
                  style: TextStyle(color: colors.onInverseSurface),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _OptionsDialog extends StatelessWidget {
  const _OptionsDialog({required this.field, required this.current});
  final PdfField field;
  final String current;

  @override
  Widget build(BuildContext context) => SimpleDialog(
    title: Text(field.name.isEmpty ? 'Choose one' : field.name),
    children: [
      for (final option in field.options)
        ListTile(
          contentPadding: const EdgeInsets.symmetric(horizontal: 24),
          selected: option == current,
          title: Text(option.isEmpty ? 'None' : option),
          trailing: option == current ? const Icon(Icons.check) : null,
          onTap: () => Navigator.pop(context, option),
        ),
    ],
  );
}

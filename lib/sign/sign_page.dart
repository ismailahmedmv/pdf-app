import 'dart:async';
import 'dart:math';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../reader/reader_dialogs.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/tool_frame.dart';
import '../workspace/tool_pages.dart';
import '../workspace/tool_work.dart';
import '../workspace/working_file.dart';
import 'date_text.dart';
import 'field_text.dart';
import 'form_fields.dart';
import 'page_overlay.dart';
import 'page_places.dart';
import 'placed_item.dart';
import 'repeat_dialog.dart';
import 'selection_frame.dart';
import 'sign_session.dart';
import 'sign_tools.dart';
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

/// The session, as the bars around the tool see it.
class _Work extends SignSession implements ToolWork {
  _Work({required super.pageSize, required this.onFinish});
  final Future<PdfFile?> Function() onFinish;

  @override
  Future<PdfFile?> finish() => onFinish();
}

class _SignPageState extends State<SignPage> {
  final _viewer = PdfViewerController();

  /// Has the focus whenever nothing is being typed.
  final _viewerFocus = FocusNode(debugLabel: 'Pages');

  late final PdfDocument _document = widget.file.document;
  late final _pages = PagesHandle(
    _viewer,
    _document,
    page: widget.file.place?.page ?? widget.file.reading.page,
  );
  late final _session = _Work(
    pageSize: (page) => Size(_document.pages[page].width, _document.pages[page].height),
    onFinish: _finish,
  );
  FileController? _controller;

  /// A phone and a tablet say which way of working the person came for.
  late final Wording _title;
  bool _isFinishing = false;

  /// What was last brought into view, to notice when that must be done again.
  int? _shownItemId;
  String? _shownFieldId;
  double _shownHeight = 0;

  late final _places = PagePlaces(_viewer, _document);

  late final _actions = SignActions(
    chooseTool: _chooseTool,
    stepField: _stepField,
    placeText: _placeText,
    changeSignature: _changeSignature,
    moveToPage: _pages.pageCount > 1 ? _moveToPage : null,
    repeat: _pages.pageCount > 1 ? _repeat : null,
  );

  @override
  void initState() {
    super.initState();
    PaintingBinding.instance.systemFonts.addListener(_session.fontsChanged);
    _title = widget.start == QuickTool.text ? QuickTool.text.label : signTool.label;
    if (widget.start == QuickTool.text) _session.chooseTool(SignTool.text);
    _session.addListener(_sessionChanged);
    unawaited(_readFields());
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_controller != null) return;
    _controller = FileController.of(context);
    _showQuickTool();
  }

  @override
  void didUpdateWidget(SignPage old) {
    super.didUpdateWidget(old);
    if (widget.start == old.start || widget.start == _quickTool) return;
    // Not now, because the bars around the tool are being built too.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      _session.chooseTool(widget.start == QuickTool.text ? SignTool.text : null);
      if (widget.start == QuickTool.fill) _startWithField();
    });
  }

  @override
  void dispose() {
    PaintingBinding.instance.systemFonts.removeListener(_session.fontsChanged);
    _session.dispose();
    _viewerFocus.dispose();
    _pages.dispose();
    super.dispose();
  }

  // Tools and fields

  /// Only while a text can be placed. So choosing it again in the quick bar places another one.
  QuickTool get _quickTool => _session.tool == SignTool.text ? QuickTool.text : QuickTool.fill;

  void _showQuickTool() => _controller?.showQuickTool(_quickTool);

  /// The pages can be used meanwhile.
  Future<void> _readFields() async {
    final List<PdfField> fields;
    try {
      fields = await formFieldsOf(widget.file);
    } on Object {
      if (!mounted) return;
      return showMessage(context, 'The form fields could not be read. You can still add text and marks.');
    }
    if (!mounted) return;
    _session.fields = fields;
    final isUntouched = _session.shownTool == null && !_session.canUndo;
    if (widget.start == QuickTool.fill && isUntouched) _startWithField();
  }

  /// Goes to the first field from the page in view on.
  void _startWithField() {
    final page = _pages.page.value - 1;
    final first = _session.editableFields.where((field) => field.page >= page).firstOrNull;
    if (first != null) _session.activateField(first);
  }

  Future<void> _chooseTool(SignTool tool) async {
    if (_session.tool == tool) return _session.chooseTool(null);
    if (tool != SignTool.signature) return _session.chooseTool(tool);

    _session.chooseTool(null);
    final art = await askForSignature(context, lastUsed: _session.signature);
    if (art == null || !mounted) return;
    _session.chooseSignature(art);
    // Or the form field that was in use gets the focus back, which ends placing the signature.
    _viewerFocus.requestFocus();
  }

  Future<void> _changeSignature() async {
    final art = await askForSignature(context, lastUsed: _session.signature);
    if (art != null && mounted) _session.changeSignature(art);
  }

  Future<void> _moveToPage() async {
    final page = await showDialog<int>(
      context: context,
      builder: (context) => GoToPageDialog(
        pageCount: _pages.pageCount,
        title: context.words.moveToPage,
        action: context.words.move,
      ),
    );
    if (page == null || !mounted) return;
    _session.moveSelectedToPage(page - 1);
    _showSelected();
    showMessage(context, context.words.movedToPage(page));
  }

  Future<void> _repeat() async {
    final item = _session.selected;
    if (item == null) return;
    final pages = await askWhereToRepeat(context, _document, page: item.page + 1);
    if (pages == null || !mounted) return;
    final count = _session.repeatSelected(pages.map((page) => page - 1));
    final others = pages.length - count;
    final words = context.words;
    showMessage(
      context,
      count == 0
          ? words.repeatedAlready
          : [words.repeatedOn(count), if (others > 0) words.othersHadIt(others)].join(' '),
    );
  }

  /// Also gives the keys back to the pages.
  void _showSelected() {
    _viewerFocus.requestFocus();
    if (_session.selected case final item?) _show(item.page, item.rect);
  }

  void _place(int page, Offset point) => _session.placeAt(
    page,
    point,
    today: dateText(DateTime.now(), WidgetsBinding.instance.platformDispatcher.locale),
  );

  Future<void> _useField(PdfField field) async {
    _session.activateField(field);
    switch (field.kind) {
      case PdfFieldKind.text:
        break;
      case PdfFieldKind.checkBox || PdfFieldKind.radioButton:
        _viewerFocus.requestFocus();
        _session.toggle(field);
      case PdfFieldKind.comboBox || PdfFieldKind.listBox:
        _viewerFocus.requestFocus();
        final current = _session.textOf(field);
        final chosen = await showDialog<String>(
          context: context,
          builder: (context) => _OptionsDialog(field: field, current: current),
        );
        if (chosen != null && mounted) _session.setText(field, chosen);
    }
  }

  void _stepField(int step) {
    final next = _session.neighbourField(step);
    _session.activateField(next);
    if (next?.kind != PdfFieldKind.text) _viewerFocus.requestFocus();
  }

  /// The text stays selected, so that it can be moved or made larger.
  void _placeText(PdfField field) {
    final tooLong = _session.moveFieldToPage(field);
    _session.select(_session.items.last.id);
    if (tooLong != null) _showTooLong(tooLong);
  }

  void _showTooLong(TextItem item) {
    _session.select(item.id);
    _show(item.page, item.rect, item.fontSize);
    showMessage(context, 'Too long for its field. Move it or make it shorter.');
  }

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    if (_isFinishing) return KeyEventResult.handled;
    final keyboard = HardwareKeyboard.instance;
    final isCommand = keyboard.isControlPressed || keyboard.isMetaPressed;
    if (event is KeyUpEvent || isCommand) return KeyEventResult.ignored;
    final session = _session;
    final key = event.logicalKey;
    final field = session.activeField;
    final isTyping = session.editing != null || field?.kind == PdfFieldKind.text;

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
    _showQuickTool();
    final session = _session;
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
    if (!mounted || !_viewer.isReady) return;
    final editing = _session.editing;
    final field = _session.activeField;
    if (editing != null) {
      _show(editing.page, editing.rect, editing.fontSize);
    } else if (field != null) {
      _show(field.page, field.rect, fieldFontSize(field));
    }
  }

  /// Scrolls until [rect] is in view. On a small screen, zooms in until letters of [fontSize] can be read.
  void _show(int page, Rect rect, [double fontSize = double.infinity]) {
    const margin = 16.0;
    const readable = 15.0;
    final view = _viewer.viewSize;
    final place = _places.inDocument(page, rect);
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

  // Putting the work into the file

  /// Null when something has to be done first. The person then sees what it is.
  Future<PdfFile?> _finish() async {
    _session
      ..finishEditing()
      ..activateField(null);
    final content = _session.content;
    // What was in the way last time.
    ScaffoldMessenger.of(context).removeCurrentSnackBar();
    // Nothing may change from here on, as it would be left out.
    _viewerFocus.requestFocus();
    _isFinishing = true;
    final PdfEditException problem;
    try {
      final stamps = await drawStamps(content.items);
      final bytes = await pdfEditor.fill(
        widget.file.file,
        values: SignSession.fieldValues(content),
        stamps: stamps,
      );
      return widget.file.file.copyWith(bytes: bytes);
    } on PdfEditException catch (error) {
      problem = error;
    } on Object {
      if (mounted) showMessage(context, 'Your changes could not be put into the file. They are still here.');
      return null;
    } finally {
      _isFinishing = false;
    }
    if (!mounted) return null;
    if (problem.reason == PdfEditReason.letters) {
      final moves = await _askToMoveText();
      if (!mounted) return null;
      if (moves) {
        final tooLong = _session.moveToPage(problem.fieldIds);
        if (tooLong == null) return _finish();
        // So that the person sees it before it is in the file.
        _showTooLong(tooLong);
        return null;
      }
    } else {
      showMessage(context, context.words.problem(problem));
    }
    final field = _session.fields.where((field) => problem.fieldIds.contains(field.id)).firstOrNull;
    if (field != null) _session.activateField(field);
    return null;
  }

  Future<bool> _askToMoveText() => askYesOrNo(
    context,
    title: 'Put the text on the page?',
    text:
        'Form fields can only show the letters of Western Europe, so some of what you typed would not be seen. '
        'The app can put it on the page instead, in the same place, and leave those fields empty. '
        'Go back if you want to move it or change its size first.',
    no: 'Go back',
    yes: 'Put it on the page',
  );

  // Layout

  @override
  Widget build(BuildContext context) {
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    return Focus(
      canRequestFocus: false,
      skipTraversal: true,
      onKeyEvent: _onKey,
      child: ListenableBuilder(
        listenable: _session,
        builder: (context, _) => ToolFrame(
          title: (isComputer ? signTool.label : _title)(context.words),
          work: _session,
          pages: _pages,
          bar: SignBar(session: _session, actions: _actions),
          panel: SignPanel(session: _session, actions: _actions),
          child: Stack(
            children: [
              _view,
              if (_session.tool case final tool?) _Hint(text: tool.hint, hasQuickBar: isComputer),
            ],
          ),
        ),
      ),
    );
  }

  /// Always the same one, so that the pages are not built again for everything that is typed or moved. The layers
  /// follow the session by themselves.
  late final _view = ToolPages(
    file: widget.file,
    pages: _pages,
    focusNode: _viewerFocus,
    // Null scrolls the pages. False leaves the key to the field or item in use.
    onKey: (_, _, _) {
      final isFree =
          _viewerFocus.hasPrimaryFocus && _session.selected == null && _session.activeField == null;
      return isFree ? null : false;
    },
    onTapOutside: () => _session
      ..select(null)
      ..activateField(null),
    onViewSizeChanged: _revealSoon,
    layer: (context, page, scale) => PageOverlay(
      session: _session,
      page: page,
      scale: scale,
      onPlace: _place,
      onUseField: _useField,
      onFieldDone: (_) => _stepField(1),
    ),
    over: (context, size) => [
      ListenableBuilder(
        listenable: _session,
        builder: (context, _) {
          final item = _session.selected;
          if (item == null || _session.editing != null) return const SizedBox.shrink();
          return SelectionFrame(
            key: ValueKey(item.id),
            session: _session,
            item: item,
            places: _places,
            viewSize: size,
            onScroll: _viewer.handlePointerSignalEvent,
          );
        },
      ),
    ],
  );
}

class _Hint extends StatelessWidget {
  const _Hint({required this.text, required this.hasQuickBar});
  final String text;
  final bool hasQuickBar;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final side = hasQuickBar ? 80.0 : 16.0;
    return Positioned(
      left: side,
      right: side,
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
    title: Text(fieldLabel(field).isEmpty ? 'Choose one' : fieldLabel(field)),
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

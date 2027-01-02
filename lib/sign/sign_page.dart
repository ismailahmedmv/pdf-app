import 'dart:async';
import 'dart:math';

import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/owner_password.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/reading_memory.dart';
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
import 'details_store.dart';
import 'field_text.dart';
import 'form_fields.dart';
import 'item_box.dart';
import 'item_words.dart';
import 'key_list.dart';
import 'key_mark.dart';
import 'keys_in_use.dart';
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

  /// Once the person has typed it here. To open the whole file again with it would lose the work.
  String? _ownerPassword;

  final _keys = KeysInUse();

  /// See [SignActions.toolFocus] and [SignActions.itemFocus].
  final _toolFocus = {for (final tool in SignTool.values) tool: FocusNode(debugLabel: tool.name)};
  final _itemFocus = FocusNode(debugLabel: 'Item buttons');

  /// Whose button gets the focus back when the keys leave the pages.
  SignTool _lastTool = SignTool.text;

  int? _selectedId;

  /// Read out by a screen reader when it changes, on systems that want no messages.
  final _news = ValueNotifier('');
  Timer? _newsEnds;

  /// Ends a run of moves with the keys, which is one step to undo.
  Timer? _runEnds;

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
    toolFocus: _toolFocus,
    itemFocus: _itemFocus,
  );

  /// Each of them says what has become of the item.
  late final _itemActions = ItemActions(
    move: (item, by) => _on(item, () => _moveSelected(by)),
    resize: (item, step) => _on(item, () => _growSelected(step)),
    delete: (item) => _on(item, _deleteSelected),
    moveToPage: _pages.pageCount > 1 ? (item) => _on(item, _moveToPage) : null,
  );

  void _on(PlacedItem item, VoidCallback action) {
    _session.select(item.id);
    action();
  }

  @override
  void initState() {
    super.initState();
    PaintingBinding.instance.systemFonts.addListener(_session.fontsChanged);
    _title = widget.start == QuickTool.text ? QuickTool.text.label : signTool.label;
    if (widget.start == QuickTool.text && !_isOnlyForFields) _session.chooseTool(SignTool.text);
    _session.addListener(_sessionChanged);
    unawaited(_readFields());
    // Without them there is nothing to choose.
    detailsStore.load().ignore();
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
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      if (!mounted) return;
      final isText = widget.start == QuickTool.text;
      if (isText && _isOnlyForFields && !await _asOwner()) return;
      _session.chooseTool(isText ? SignTool.text : null);
      if (widget.start == QuickTool.fill) _startWithField();
    });
  }

  @override
  void dispose() {
    PaintingBinding.instance.systemFonts.removeListener(_session.fontsChanged);
    _session.dispose();
    _runEnds?.cancel();
    _newsEnds?.cancel();
    _news.dispose();
    _keys.dispose();
    for (final focus in [_viewerFocus, _itemFocus, ..._toolFocus.values]) {
      focus.dispose();
    }
    _pages.dispose();
    super.dispose();
  }

  // Tools and fields

  /// Only while a text can be placed. So choosing it again in the quick bar places another one.
  QuickTool get _quickTool => _session.tool == SignTool.text ? QuickTool.text : QuickTool.fill;

  void _showQuickTool() => _controller?.showQuickTool(_quickTool);

  bool _isReading = true;

  /// The pages can be used meanwhile.
  Future<void> _readFields() async {
    final List<PdfField> fields;
    try {
      fields = await formFieldsOf(widget.file);
    } on Object {
      _session.endReading();
      if (!mounted) return;
      setState(() => _isReading = false);
      return showMessage(context, context.words.fieldsNotRead);
    }
    if (!mounted) return;
    _isReading = false;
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

  /// Whether the author allows only to fill in the fields, and not to put anything on the pages.
  bool get _isOnlyForFields => _ownerPassword == null && (widget.file.facts?.allowsOnlyFields ?? false);

  /// Asks for the password of the owner. False without it.
  Future<bool> _asOwner() async {
    final password = await askOwnerPassword(
      context,
      widget.file.file,
      problem: context.words.changeNotAllowed,
    );
    if (password == null || !mounted) return false;
    _ownerPassword = password;
    return true;
  }

  Future<void> _chooseTool(SignTool tool) async {
    _lastTool = tool;
    if (_session.tool == tool) return _session.chooseTool(null);
    if (_isOnlyForFields && !await _asOwner() || !mounted) return;
    if (tool != SignTool.signature) {
      _session.chooseTool(tool);
      // The next key puts it there.
      return _viewerFocus.requestFocus();
    }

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

  String get _today => dateText(DateTime.now(), WidgetsBinding.instance.platformDispatcher.locale);

  void _place(int page, Offset point) => _session.placeAt(page, point, today: _today);

  /// For the keys and a screen reader. It is in the page in view when there is no [page].
  void _placeInMiddle([int? page]) {
    if (!_viewer.isReady || _viewer.pageNumber == null) return;
    final to = page ?? _pages.page.value - 1;
    _session.placeAround(to, _places.middleInSight(to), today: _today);
    if (_session.selected case final item?) _say(item.describe(context.words));
  }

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
  Future<void> _placeText(PdfField field) async {
    if (_isOnlyForFields && !await _asOwner()) return;
    final tooLong = _session.moveFieldToPage(field);
    _session.select(_session.items.last.id);
    if (tooLong != null) _showTooLong(tooLong);
  }

  void _showTooLong(TextItem item) {
    _session.select(item.id);
    _show(item.page, item.rect, fontSize: item.fontSize, opens: true);
    showMessage(context, context.words.tooLongForField);
  }

  // Keys

  bool get _isTyping => _session.editing != null || _session.activeField?.kind == PdfFieldKind.text;

  /// These have no other use for something that is selected. An arrow then brings it back into view.
  static final _scrollKeys = {
    ...{LogicalKeyboardKey.pageUp, LogicalKeyboardKey.pageDown},
    ...{LogicalKeyboardKey.home, LogicalKeyboardKey.end},
  };

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    if (_isFinishing) return KeyEventResult.handled;
    if (event is KeyUpEvent) return KeyEventResult.ignored;
    final keyboard = HardwareKeyboard.instance;
    final key = event.logicalKey;
    final session = _session;
    // Otherwise a button has it, and the keys are for that.
    final isOnPages = _viewerFocus.hasFocus;
    if (isOnPages && !_isTyping && session.selected != null && !keyboard.isMetaPressed) {
      if (_arrow(key) case final way?) {
        final isFine = keyboard.isControlPressed || keyboard.isAltPressed;
        _moveSelected(way * (isFine ? 1 : centimetre * (keyboard.isShiftPressed ? 2 : 0.2)));
        return KeyEventResult.handled;
      }
    }
    if (keyboard.isControlPressed || keyboard.isMetaPressed) return KeyEventResult.ignored;
    switch (key) {
      case LogicalKeyboardKey.escape:
        _escape();
      case LogicalKeyboardKey.f6:
        isOnPages ? _goToButtons() : _viewerFocus.requestFocus();
      case LogicalKeyboardKey.f1:
        unawaited(showKeyList(context));
      case LogicalKeyboardKey.tab when isOnPages:
        _step(keyboard.isShiftPressed ? -1 : 1);
      case LogicalKeyboardKey.tab when keyboard.isShiftPressed:
        // Where this goes is known only then.
        WidgetsBinding.instance.addPostFrameCallback((_) => _comeBack());
        return KeyEventResult.ignored;
      case _ when _isTyping || !isOnPages:
        return KeyEventResult.ignored;
      case LogicalKeyboardKey.enter || LogicalKeyboardKey.numpadEnter || LogicalKeyboardKey.space:
        return _use(isEnter: key != LogicalKeyboardKey.space, isNew: event is KeyDownEvent);
      case LogicalKeyboardKey.delete || LogicalKeyboardKey.backspace when session.selected != null:
        _deleteSelected();
      case _ when session.selected != null:
        final step = _sizeStep(event);
        if (step == null) return KeyEventResult.ignored;
        _growSelected(step);
      default:
        return KeyEventResult.ignored;
    }
    return KeyEventResult.handled;
  }

  static Offset? _arrow(LogicalKeyboardKey key) => switch (key) {
    LogicalKeyboardKey.arrowLeft => const Offset(-1, 0),
    LogicalKeyboardKey.arrowRight => const Offset(1, 0),
    LogicalKeyboardKey.arrowUp => const Offset(0, -1),
    LogicalKeyboardKey.arrowDown => const Offset(0, 1),
    _ => null,
  };

  /// For plus and minus, wherever a keyboard has them. The plus often needs Shift, and does not here.
  static int? _sizeStep(KeyEvent event) => switch (event.logicalKey) {
    LogicalKeyboardKey.add || LogicalKeyboardKey.numpadAdd || LogicalKeyboardKey.equal => 1,
    LogicalKeyboardKey.minus || LogicalKeyboardKey.numpadSubtract => -1,
    _ => switch (event.character) {
      '+' => 1,
      '-' => -1,
      _ => null,
    },
  };

  /// Ends the newest thing: typing, then placing or having something selected, then being on the pages.
  void _escape() {
    if (_session.editing != null) {
      _session.finishEditing();
    } else if (_session.tool != null || _session.selected != null || _session.activeField != null) {
      _session.chooseTool(null);
    } else {
      return _toolFocus[_lastTool]!.requestFocus();
    }
    _viewerFocus.requestFocus();
  }

  /// To the buttons for what is selected or placed next, or else to the tools.
  void _goToButtons() {
    final others = _itemFocus.context == null ? const <FocusNode>[] : _itemFocus.traversalDescendants;
    (others.firstOrNull ?? _toolFocus[_lastTool]!).requestFocus();
  }

  bool get _isInUse => _session.selected != null || _session.activeField != null;

  /// To the next field or item. After the last one and before the first one the focus leaves the pages.
  void _step(int step) {
    final isUsed = _isInUse;
    // Before the first one comes the page itself.
    if ((isUsed || step > 0) && _goToNext(step)) return;
    _session
      ..select(null)
      ..activateField(null);
    _viewerFocus.requestFocus();
    if (step < 0) {
      if (!isUsed) _viewerFocus.previousFocus();
    } else if (isUsed) {
      // The buttons for what was in use are gone only then.
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) _viewerFocus.nextFocus();
      });
    } else {
      _viewerFocus.nextFocus();
    }
  }

  /// From a button after the pages, back to where Tab has left them.
  void _comeBack() {
    if (mounted && _viewerFocus.hasPrimaryFocus && !_isInUse) _goToNext(-1);
  }

  /// False when there is none.
  bool _goToNext(int step) {
    final next = _session.tool == null ? _session.neighbour(step, page: _pages.page.value - 1) : null;
    switch (next) {
      case final PdfField field:
        _session.activateField(field);
        if (field.kind != PdfFieldKind.text) _viewerFocus.requestFocus();
      case final PlacedItem item:
        _session.select(item.id);
        _showSelected();
    }
    return next != null;
  }

  /// A key that is held down does this only once.
  KeyEventResult _use({required bool isEnter, required bool isNew}) {
    final item = _session.selected;
    final VoidCallback action;
    if (_session.activeField case final field?) {
      action = () => _useField(field);
    } else if (_session.tool != null) {
      action = _placeInMiddle;
    } else if (item is TextItem && isEnter) {
      action = () => _session.startEditing(item.id);
    } else {
      return KeyEventResult.ignored;
    }
    if (isNew) action();
    return KeyEventResult.handled;
  }

  // Moving and changing without a finger

  void _moveSelected(Offset by) {
    _goOnWithRun();
    _session.moveSelectedTo(_session.selected!.position + by);
    final item = _session.selected!;
    _show(item.page, item.rect);
    _say(item.placeIn(context.words));
  }

  void _growSelected(int step) {
    _goOnWithRun();
    _session.growSelected(step);
    _say(_session.selected!.sizeIn(context.words));
  }

  void _deleteSelected() {
    _session.deleteSelected();
    _say(context.words.itemDeleted);
  }

  /// What is done while a key is held down, or soon after the last time, is one step to undo.
  void _goOnWithRun() {
    _runEnds?.cancel();
    _runEnds = Timer(const Duration(seconds: 1), () {
      if (HardwareKeyboard.instance.logicalKeysPressed.isNotEmpty) return _goOnWithRun();
      // Typing has steps of its own.
      if (_session.editing == null && _session.activeField == null) _session.endGesture();
    });
  }

  /// Lets a screen reader say [text].
  void _say(String text) {
    if (!SemanticsBinding.instance.semanticsEnabled) return;
    if (MediaQuery.supportsAnnounceOf(context)) {
      unawaited(SemanticsService.sendAnnouncement(View.of(context), text, Directionality.of(context)));
      return;
    }
    // The same words count as news only when something about them is different.
    _news.value = text == _news.value ? '$text ' : text;
    _newsEnds?.cancel();
    _newsEnds = Timer(const Duration(seconds: 5), () => _news.value = '');
  }

  // Keeping what is being typed in view

  void _sessionChanged() {
    _showQuickTool();
    final session = _session;
    if (session.canUndo && !readingMemory.current.value.knowsSigning) {
      readingMemory.changeSettings((old) => old.copyWith(knowsSigning: true)).ignore();
    }
    final editing = session.editing;
    final field = session.activeField;
    final height = editing?.size.height ?? 0;
    final selectedId = session.selected?.id;
    // The keys are for what was just selected. A button that is pressed again and again keeps the focus.
    if (selectedId != _selectedId && editing == null && field == null && !_viewerFocus.hasFocus) {
      _viewerFocus.requestFocus();
    }
    _selectedId = selectedId;
    _lastTool = session.shownTool ?? _lastTool;
    if (editing?.id == _shownItemId && field?.id == _shownFieldId && height == _shownHeight) return;
    if (_shownItemId != null && editing == null && field == null) _viewerFocus.requestFocus();
    final opens = editing?.id != _shownItemId || field?.id != _shownFieldId;
    _shownItemId = editing?.id;
    _shownFieldId = field?.id;
    _shownHeight = height;
    _revealSoon(opens: opens);
  }

  /// After the bars and the keyboard have taken their place. Small letters get larger only when a text or a field
  /// [opens], because the person may want to see more of the page meanwhile.
  void _revealSoon({bool opens = false}) =>
      WidgetsBinding.instance.addPostFrameCallback((_) => _reveal(opens: opens));

  void _reveal({required bool opens}) {
    if (!mounted || !_viewer.isReady) return;
    final editing = _session.editing;
    final field = _session.activeField;
    if (editing != null) {
      _show(editing.page, editing.rect, fontSize: editing.fontSize, opens: opens);
    } else if (field != null) {
      _show(field.page, field.rect, fontSize: fieldFontSize(field), opens: opens);
    }
  }

  /// Scrolls until [rect] is in view. On a small screen, zooms in until letters of [fontSize] can be read when it
  /// [opens]. Otherwise only a zoom that is on its way goes on.
  void _show(int page, Rect rect, {double fontSize = double.infinity, bool opens = false}) {
    const side = 16.0;
    const readable = 15.0;
    final view = _viewer.viewSize;
    final place = _places.inDocument(page, rect);
    final perPoint = place.width / rect.width;
    final current = _viewer.currentZoom;
    final widest = max(current, (view.width - side * 2) / max(place.width, 1));
    final zoom = opens ? max(current, min(readable / (fontSize * perPoint), widest)) : _places.nextZoom;
    // Of a long text, one line is enough.
    final line = min(rect.height, fontSize * 1.5) * perPoint * zoom;
    final margin = PagePlaces.marginFor(line, viewHeight: view.height);
    final visible = EdgeInsets.symmetric(
      horizontal: side / 2 / current,
      vertical: margin / 2 / current,
    ).deflateRect(_viewer.visibleRect);
    if (zoom == current && visible.top <= place.top && visible.bottom >= place.bottom) {
      if (visible.left <= place.left && visible.right >= place.right) return;
    }
    final space = Size(view.width / zoom, view.height / zoom);
    final edge = side / zoom, below = margin / zoom;
    final center = Offset(
      place.width + edge * 2 > space.width ? place.left - edge + space.width / 2 : place.center.dx,
      // The end of a long text is where the typing is.
      place.height + below * 2 > space.height ? place.bottom + below - space.height / 2 : place.center.dy,
    );
    _places.goTo(center, zoom: zoom).ignore();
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
    final file = widget.file.file.copyWith(password: _ownerPassword);
    final PdfEditException problem;
    try {
      final stamps = await drawStamps(content.items);
      final bytes = await pdfEditor.fill(file, values: SignSession.fieldValues(content), stamps: stamps);
      return file.copyWith(bytes: bytes);
    } on PdfEditException catch (error) {
      problem = error;
    } on Object {
      if (mounted) showMessage(context, context.words.changesNotPutIn);
      return null;
    } finally {
      _isFinishing = false;
    }
    if (!mounted) return null;
    if (problem.reason == PdfEditReason.letters) {
      final moves = await _askToMoveText() && (!_isOnlyForFields || await _asOwner());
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
    title: context.words.putOnPageTitle,
    text: context.words.putOnPageText,
    no: context.words.goBack,
    yes: context.words.putOnPage,
  );

  // Layout

  /// How to begin, for somebody who has never put anything into a file. Empty once that is done, or under way.
  ///
  /// Which one of these is right can only be told when the fields are read. Until then there is just room for it, because
  /// the pages stop gliding when they get less room.
  List<Wording> get _firstHints {
    final isBusy = _session.shownTool != null || _session.activeField != null || _session.selected != null;
    if (readingMemory.current.value.knowsSigning || _session.canUndo || isBusy) return const [];
    return _isOnlyForFields ? [_beginInOnlyFields] : [_beginInField, _beginWithTool];
  }

  Wording? get _firstHint {
    if (_isReading) return null;
    final hasFields = _session.editableFields.isNotEmpty;
    if (_isOnlyForFields) return hasFields ? _beginInOnlyFields : null;
    return hasFields ? _beginInField : _beginWithTool;
  }

  static String _beginInOnlyFields(Words words) => words.signHintOnlyFields;
  static String _beginInField(Words words) => words.signHintFields;
  static String _beginWithTool(Words words) => words.signHintFirst;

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
          belowPanel: _session.shownTool == null || _session.editing != null ? null : const KeyList(),
          insteadBelow: const KeyListButton(),
          child: LayoutBuilder(
            builder: (context, space) => Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Expanded(
                  child: Stack(
                    children: [
                      Semantics(container: true, label: context.words.pages, child: _view),
                      if (_session.tool case final tool?)
                        ValueListenableBuilder(
                          valueListenable: _keys,
                          builder: (context, hasKeys, _) => _Hint(
                            text: hasKeys ? context.words.enterHint : tool.hint(context.words),
                            // Who cannot see the page does not tap a place on it.
                            label: context.words.goesInMiddle,
                            hasQuickBar: isComputer,
                          ),
                        ),
                      Positioned(left: 0, top: 0, width: 1, height: 1, child: _News(_news)),
                    ],
                  ),
                ),
                if (_firstHints case final hints when hints.isNotEmpty)
                  _FirstHint(
                    text: _firstHint?.call(context.words),
                    label: _firstHint == _beginWithTool ? context.words.signHintSpoken : null,
                    all: [for (final hint in hints) hint(context.words)],
                    space: space.biggest,
                  ),
              ],
            ),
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
    // Null scrolls the pages. False leaves the key to the field or item in use, or to what is placed next.
    onKey: (_, key, _) {
      if (_isInUse && (_isTyping || !_scrollKeys.contains(key))) return false;
      return _session.tool != null && key == LogicalKeyboardKey.space ? false : null;
    },
    onTapOutside: () => _session
      ..select(null)
      ..activateField(null),
    onLessRoom: (before) {
      final isInSight = switch ((_session.editing, _session.activeField)) {
        (final item?, _) => _places.wasInSight(item.page, item.rect, before),
        (_, final field?) => _places.wasInSight(field.page, field.rect, before),
        _ => false,
      };
      if (isInSight) _revealSoon();
    },
    chosenZoom: () => _places.chosenZoom,
    layer: (context, page, scale) => PageOverlay(
      session: _session,
      page: page,
      pageInView: _pages.page,
      scale: scale,
      actions: _itemActions,
      onPlace: _place,
      onPlaceInMiddle: _placeInMiddle,
      onUseField: _useField,
      onFieldDone: (_) => _stepField(1),
    ),
    over: (context, size) => [
      ListenableBuilder(
        listenable: Listenable.merge([_keys, _viewerFocus, _session]),
        builder: (context, _) {
          if (!_keys.value || !_viewerFocus.hasFocus || _isInUse) return const SizedBox.shrink();
          final page = _pages.page.value - 1;
          return KeyMark(
            target: _session.tool == null
                ? null
                : _places.inView(page, _places.middleInSight(page) & Size.zero).topLeft,
          );
        },
      ),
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
            viewer: _viewer,
          );
        },
      ),
    ],
  );
}

/// For screen readers on systems that read out what changes on the screen.
class _News extends StatelessWidget {
  const _News(this.text);
  final ValueNotifier<String> text;

  @override
  Widget build(BuildContext context) => ValueListenableBuilder(
    valueListenable: text,
    builder: (context, text, _) => Semantics(
      container: true,
      liveRegion: true,
      label: text,
      textDirection: Directionality.of(context),
      child: const SizedBox.expand(),
    ),
  );
}

/// What a tap on the page does with the chosen tool, over the pages.
class _Hint extends StatelessWidget {
  const _Hint({required this.text, required this.hasQuickBar, required this.label});
  final String text;

  /// What a screen reader says instead.
  final String label;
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
                container: true,
                liveRegion: true,
                label: label,
                excludeSemantics: true,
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

/// Where to begin, below the pages. Over them it would cover the very fields that it speaks of.
class _FirstHint extends StatelessWidget {
  const _FirstHint({required this.text, required this.label, required this.all, required this.space});

  /// Null while it is not known.
  final String? text;

  /// What a screen reader says instead.
  final String? label;

  /// What [text] can be. There is room for each of them.
  final List<String> all;

  /// For the pages and this. Where it would take much of that, as with large text on a small screen, the page is worth
  /// more.
  final Size space;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final style = Theme.of(context).textTheme.bodyMedium!.copyWith(color: colors.onSurfaceVariant);
    const padding = EdgeInsets.symmetric(horizontal: 16, vertical: 8);
    final painter = TextPainter(
      textDirection: Directionality.of(context),
      textScaler: MediaQuery.textScalerOf(context),
    );
    var height = 0.0;
    for (final text in all) {
      painter
        ..text = TextSpan(text: text, style: style)
        ..layout(maxWidth: max(0, space.width - padding.horizontal));
      height = max(height, painter.height + padding.vertical);
    }
    painter.dispose();
    if (height > space.height * 0.4) return const SizedBox.shrink();
    return Container(
      height: height,
      color: colors.surfaceContainer,
      padding: padding,
      alignment: Alignment.center,
      child: switch (text) {
        final text? => Semantics(
          container: true,
          liveRegion: true,
          label: label ?? text,
          excludeSemantics: true,
          child: Text(text, textAlign: TextAlign.center, style: style),
        ),
        _ => null,
      },
    );
  }
}

class _OptionsDialog extends StatelessWidget {
  const _OptionsDialog({required this.field, required this.current});
  final PdfField field;
  final String current;

  @override
  Widget build(BuildContext context) => SimpleDialog(
    title: Text(fieldLabel(field).isEmpty ? context.words.chooseOne : context.words.apart(fieldLabel(field))),
    children: [
      for (final option in field.options)
        ListTile(
          contentPadding: const EdgeInsets.symmetric(horizontal: 24),
          selected: option == current,
          title: Text(option.isEmpty ? context.words.noChoice : context.words.apart(option)),
          trailing: option == current ? const Icon(Icons.check) : null,
          onTap: () => Navigator.pop(context, option),
        ),
    ],
  );
}

import 'dart:async';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../sign/page_places.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/tool_frame.dart';
import '../workspace/tool_pages.dart';
import '../workspace/working_file.dart';
import 'edit_bar.dart';
import 'edit_layer.dart';
import 'edit_session.dart';

/// Changes text and pictures that are on the pages already.
class EditPage extends StatefulWidget {
  const EditPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<EditPage> createState() => _EditPageState();
}

class _EditPageState extends State<EditPage> {
  final _viewer = PdfViewerController();
  late final PdfDocument _document = widget.file.document;
  late final _pages = PagesHandle(
    _viewer,
    _document,
    page: widget.file.place?.page ?? widget.file.reading.page,
  );
  late final _session = EditSession(
    file: widget.file.file,
    pageSizes: [for (final page in _document.pages) page.size],
    onProblem: (problem) {
      if (mounted) showMessage(context, context.words.problem(problem));
    },
  );
  late final _places = PagePlaces(_viewer, _document);
  final _pagesFocus = FocusNode(debugLabel: 'Pages');
  FileController? _controller;

  /// What was last brought into view, to notice when that must be done again.
  Object? _shown;
  PageLine? _typedIn;

  int get _page => _pages.page.value - 1;

  @override
  void initState() {
    super.initState();
    _session.addListener(_follow);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _controller ??= FileController.of(context)
      ..backHandlers.add(_goBack)
      ..showQuickTool(QuickTool.edit);
  }

  @override
  void dispose() {
    _controller?.backHandlers.remove(_goBack);
    _session.dispose();
    _pages.dispose();
    _pagesFocus.dispose();
    super.dispose();
  }

  void _follow() {
    final editing = _session.editing;
    // The keys work in the pages again after typing.
    if (_typedIn != null && editing == null) _pagesFocus.requestFocus();
    final opens = editing != null && editing.line != _typedIn;
    _typedIn = editing?.line;
    final shown = editing == null
        ? _session.selected
        : (editing.line, editing.text, editing.shownSize, _session.cursor);
    if (shown == _shown) return;
    _shown = shown;
    _revealSoon(opens: opens);
  }

  /// After the bars and the keyboard have taken their place. Small letters get larger only when a line [opens], because the
  /// person may want to see more of the page meanwhile.
  void _revealSoon({bool opens = false}) => WidgetsBinding.instance.addPostFrameCallback((_) {
    if (!mounted) return;
    if (_session.editing case final editing?) {
      _places.show(
        editing.page,
        editing.textBox,
        fontSize: opens ? editing.shownSize : null,
        end: editing.cursorAt(_session.cursor),
      );
    } else if (_session.selected case final selected?) {
      if (_boxOf(selected) case final box?) _places.show(selected.page, box);
    }
  });

  Rect? _boxOf(ItemKey key) =>
      _session.lineOf(key)?.box ??
      _session.itemsOn(key.page)?.pictures.where((picture) => picture.id == key.id).firstOrNull?.box;

  /// One step back out of what is in use. What was typed is kept.
  bool _goBack() {
    if (_session.editing == null && _session.selected == null) return false;
    _session.select(null);
    return true;
  }

  /// Asks what goes with a line of a list: once, or each time when it could be a cell of a table.
  Future<void> _delete() async {
    final marker = _session.markerToDelete, before = (_session.editing?.line, _session.selected);
    var goesToo = marker != null && marker.isSure ? _session.deletesMarkers[marker.isNumber] : null;
    if (marker != null && goesToo == null) {
      final words = context.words;
      final answer = await askWhich(
        context,
        title: words.editMarkerTitle,
        text: marker.isSure ? words.editMarkerText : words.editMarkerNumberText,
        no: words.editMarkerKeep,
        yes: words.editMarkerDelete,
        deletes: true,
      );
      if (answer == null || !mounted || before != (_session.editing?.line, _session.selected)) return;
      if (marker.isSure) _session.deletesMarkers[marker.isNumber] = answer;
      goesToo = answer;
    }
    _session.delete(marker: goesToo ?? false ? marker?.line : null);
  }

  void _addText() => _controller!.open(signTool, start: QuickTool.text).ignore();

  // Keys

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    if (event is KeyUpEvent) return KeyEventResult.ignored;
    final keyboard = HardwareKeyboard.instance;
    if (keyboard.isControlPressed || keyboard.isMetaPressed || keyboard.isAltPressed) {
      return KeyEventResult.ignored;
    }
    switch (event.logicalKey) {
      case LogicalKeyboardKey.escape when _goBack():
        return KeyEventResult.handled;
      case _ when _session.editing != null || !_pagesFocus.hasFocus:
        return KeyEventResult.ignored;
      case LogicalKeyboardKey.tab when _step(keyboard.isShiftPressed ? -1 : 1):
        return KeyEventResult.handled;
      case LogicalKeyboardKey.enter || LogicalKeyboardKey.numpadEnter:
        final key = _session.selected;
        final line = key == null ? null : _session.lineOf(key);
        if (line == null || !line.isLevel) return KeyEventResult.ignored;
        _session.edit(key!.page, line);
        return KeyEventResult.handled;
      case LogicalKeyboardKey.delete || LogicalKeyboardKey.backspace when _session.selected != null:
        unawaited(_delete());
        return KeyEventResult.handled;
      default:
        return KeyEventResult.ignored;
    }
  }

  /// Selects the next line or picture on the page, from top to bottom. False after the last one and before the first.
  bool _step(int step) {
    final page = _session.selected?.page ?? _page;
    final items = _session.itemsOn(page);
    if (items == null) return false;
    final all = <({int id, Rect box})>[
      for (final PageLine(:ids, :box) in items.lines)
        if (!(_session.changedLine((page: page, id: ids.first))?.isDeleted ?? false))
          (id: ids.first, box: box),
      for (final PictureOnPage(:id, :box) in items.pictures)
        if (!_session.isPictureDeleted((page: page, id: id))) (id: id, box: box),
    ]..sort((a, b) => a.box.top.compareTo(b.box.top));
    final now = all.indexWhere((item) => item.id == _session.selected?.id);
    final next = now < 0 ? (step > 0 ? 0 : -1) : now + step;
    if (next < 0 || next >= all.length) {
      if (_session.selected != null) _session.select(null);
      return false;
    }
    _session.select((page: page, id: all[next].id));
    return true;
  }

  @override
  Widget build(BuildContext context) => Focus(
    canRequestFocus: false,
    skipTraversal: true,
    onKeyEvent: _onKey,
    child: ToolFrame(
      title: context.words.toolEdit,
      work: _session,
      pages: _pages,
      bar: _following((_) => EditBar(session: _session, page: _page, onDelete: _delete, onAddText: _addText)),
      panel: _following(
        (_) => EditPanel(session: _session, page: _page, onDelete: _delete, onAddText: _addText),
      ),
      child: Semantics(container: true, label: context.words.pages, child: _view),
    ),
  );

  Widget _following(WidgetBuilder builder) => ListenableBuilder(
    listenable: Listenable.merge([_session, _pages.page]),
    builder: (context, _) => builder(context),
  );

  /// Always the same one, so that the pages are not built again for every letter. The layers follow the session.
  late final _view = ToolPages(
    file: widget.file,
    pages: _pages,
    focusNode: _pagesFocus,
    onTapOutside: () => _session.select(null),
    onLessRoom: (before) {
      final isInSight = switch ((_session.editing, _session.selected)) {
        (final editing?, _) => _places.wasInSight(editing.page, editing.textBox, before),
        (_, final selected?) => _places.wasInSight(selected.page, _boxOf(selected) ?? Rect.zero, before),
        _ => false,
      };
      if (isInSight) _revealSoon();
    },
    chosenZoom: () => _places.chosenZoom,
    roomBelow: (context) =>
        ScreenKind.of(context) == ScreenKind.computer ? 0 : EditNoticeBox.highestOn(context),
    over: (context, size) => [
      // A computer has it in the panel.
      if (ScreenKind.of(context) != ScreenKind.computer)
        Positioned(
          left: 0,
          right: 0,
          bottom: 0,
          child: _following((_) => EditNoticeBox(session: _session, page: _page, viewHeight: size.height)),
        ),
    ],
    layer: (context, page, scale) =>
        EditLayer(key: ValueKey(page), session: _session, page: page, scale: scale),
  );
}

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/side_panel.dart';
import '../workspace/tool_frame.dart';
import '../workspace/tool_pages.dart';
import '../workspace/working_file.dart';
import 'clean_pages.dart';
import 'comment_card.dart';
import 'comment_layer.dart';
import 'comment_list.dart';
import 'comment_session.dart';
import 'comment_tools.dart';
import 'file_comments.dart';

/// Highlight, underline, draw and add notes.
class CommentPage extends StatefulWidget {
  const CommentPage({super.key, required this.file, this.start});
  final WorkingFile file;
  final QuickTool? start;

  @override
  State<CommentPage> createState() => _CommentPageState();
}

class _CommentPageState extends State<CommentPage> {
  late final _session = CommentSession(
    widget.file.file,
    pageCount: widget.file.document.pages.length,
    onProblem: _tell,
  );
  late final _cleanPages = CleanPages(widget.file.file);
  late final _pages = PagesHandle(
    PdfViewerController(),
    widget.file.document,
    page: widget.file.place?.page ?? widget.file.reading.page,
  );
  final _pagesFocus = FocusNode(debugLabel: 'Pages');
  List<PdfComment> _inFile = const [];
  FileController? _controller;

  /// What was last brought into view, to notice when there is something else.
  Object? _shown;
  bool _wasWriting = false;

  /// Explains the way of working until the person has done it once.
  bool _hasHint = true;

  @override
  void initState() {
    super.initState();
    _session.kind = _kindFor(widget.start);
    _session.addListener(_follow);
    _read();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_controller != null) return;
    _controller = FileController.of(context)
      ..backHandlers.add(_goBack)
      ..showQuickTool(_quickTool);
  }

  @override
  void didUpdateWidget(CommentPage old) {
    super.didUpdateWidget(old);
    final start = widget.start;
    if (start == null || start == old.start || start == _quickTool) return;
    // The rest of the screen is just being built.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _session.kind = _kindFor(start);
    });
  }

  @override
  void dispose() {
    _controller?.backHandlers.remove(_goBack);
    _session.dispose();
    _cleanPages.dispose();
    _pages.dispose();
    _pagesFocus.dispose();
    super.dispose();
  }

  static CommentKind _kindFor(QuickTool? start) => switch (start) {
    QuickTool.highlight => CommentKind.highlight,
    QuickTool.draw => CommentKind.drawing,
    _ => CommentKind.note,
  };

  QuickTool get _quickTool => switch (_session.kind) {
    CommentKind.drawing => QuickTool.draw,
    CommentKind.note => QuickTool.note,
    _ => QuickTool.highlight,
  };

  void _tell(String message) {
    if (mounted) showMessage(context, message);
  }

  Future<void> _read() async {
    try {
      _inFile = await commentsOf(widget.file);
      if (mounted) _session.addFromFile(_inFile);
    } on PdfEditException {
      _session.endReading();
      if (mounted) _tell(context.words.commentsNotReadStill);
    }
  }

  /// The rest of the screen follows what happens in the session.
  void _follow() {
    _controller?.showQuickTool(_quickTool);
    // After going on with unfinished work, the comments may not be read yet.
    if (_inFile.isNotEmpty) _cleanPages.show(_session.removed, _inFile);
    if (_session.added.isNotEmpty) _hasHint = false;
    // The keys work in the pages again after something was written.
    final isWriting = _session.writing != null;
    if (_wasWriting && !isWriting) _pagesFocus.requestFocus();
    _wasWriting = isWriting;
    final shown = _session.writing ?? _session.open;
    if (shown != null && shown != _shown) _showSoon();
    _shown = shown;
    if (mounted) setState(() {});
  }

  /// After the bars and panels have taken their place.
  void _showSoon() => WidgetsBinding.instance.addPostFrameCallback((_) {
    final shown = _session.writing ?? _session.open;
    if (mounted && shown != null) showOnPage(_pages.viewer, shown.page, shown.bounds);
  });

  void _openFromList(PdfComment comment) {
    _session.choose(comment, opens: true);
    showOnPage(_pages.viewer, comment.page, comment.bounds);
  }

  /// One step back out of what is open. Words are kept.
  bool _goBack() {
    if (_session.writing == null && _session.chosen == null) return false;
    _session.open == null ? _session.choose(null) : _session.close();
    return true;
  }

  String get _hint {
    final words = context.words;
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    return switch (_session.kind) {
      CommentKind.drawing when _session.isRubbing => words.rubHint,
      CommentKind.drawing when isComputer => words.drawHintMouse,
      CommentKind.drawing => words.drawHint,
      _ when isComputer => words.markHintMouse,
      _ => words.markHint,
    };
  }

  @override
  Widget build(BuildContext context) {
    final kind = ScreenKind.of(context);
    final comment = _session.writing ?? _session.open;
    return CallbackShortcuts(
      bindings: {
        const SingleActivator(LogicalKeyboardKey.escape): _goBack,
        if (_session.writing == null)
          for (final key in const [LogicalKeyboardKey.delete, LogicalKeyboardKey.backspace])
            SingleActivator(key): () {
              if (_session.chosen case final chosen? when chosen.canRemove) _session.delete(chosen);
            },
      },
      child: ToolFrame(
        title: kind == ScreenKind.computer || _session.kind == CommentKind.note
            ? context.words.toolComment
            : modeLabel(context.words, _session.kind),
        work: _session,
        pages: _pages,
        bar: CommentBar(session: _session),
        panel: CommentPanel(session: _session),
        comments: CommentRows(
          file: widget.file,
          comments: _session.comments,
          chosen: comment ?? _session.chosen,
          onOpen: _openFromList,
        ),
        right:
            kind == ScreenKind.tablet &&
                comment != null &&
                !(_session.writing != null && isLowScreen(context))
            ? SidePanel(
                title: _session.writing == null
                    ? titleOf(context.words, comment)
                    : CommentWriter.titleFor(context.words, comment),
                onClose: _goBack,
                child: Align(
                  alignment: Alignment.topCenter,
                  child: CommentWords(session: _session, hasTitle: false),
                ),
              )
            : null,
        child: Stack(
          children: [
            Positioned.fill(
              child: ToolPages(
                file: widget.file,
                pages: _pages,
                focusNode: _pagesFocus,
                onTapOutside: () => _session.choose(null),
                onViewSizeChanged: _showSoon,
                layer: (context, page, scale) => CommentLayer(
                  key: ValueKey(page),
                  session: _session,
                  page: widget.file.document.pages[page],
                  scale: scale,
                  cleanPages: _cleanPages,
                  onNoText: () => _tell(context.words.noTextToMark),
                ),
              ),
            ),
            if (_session.kind != CommentKind.note &&
                _session.chosen == null &&
                (_hasHint || _session.isRubbing))
              Positioned(left: 16, right: 16, bottom: 12, child: _Hint(_hint)),
          ],
        ),
      ),
    );
  }
}

class _Hint extends StatelessWidget {
  const _Hint(this.text);
  final String text;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return IgnorePointer(
      child: Center(
        heightFactor: 1,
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
    );
  }
}

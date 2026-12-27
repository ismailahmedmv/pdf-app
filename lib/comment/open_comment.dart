import '../core/close_page.dart';

import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/working_file.dart';
import 'comment_card.dart';
import 'file_comments.dart';

/// Opens the comment that is tapped while reading.
///
/// [builder] gets a function to call with a tap on a page, counted from 0, the point on it, measured like
/// [PdfComment.rect], and how many pixels of the screen are one of those points. It returns whether there is a comment.
class CommentTaps extends StatefulWidget {
  const CommentTaps({super.key, required this.file, required this.builder});
  final WorkingFile file;
  final Widget Function(bool Function(int page, Offset point, double scale) onTapPage) builder;

  @override
  State<CommentTaps> createState() => _CommentTapsState();
}

class _CommentTapsState extends State<CommentTaps> {
  List<PdfComment> _comments = const [];

  /// The state of the file that [_comments] are from. Their ids mean nothing in another one.
  PdfFile? _source;

  /// Fingers land beside small things. This is in pixels, and less than while commenting, because a tap here can also
  /// be meant for the bars.
  static const _reach = 12.0;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // Comes back here when the file changes.
    FileController.of(context);
    _read();
  }

  @override
  void didUpdateWidget(CommentTaps old) {
    super.didUpdateWidget(old);
    _read();
  }

  Future<void> _read() async {
    final source = widget.file.file;
    if (_source == source) return;
    try {
      final comments = await commentsOf(widget.file);
      if (!mounted || widget.file.file != source) return;
      _comments = comments;
      _source = source;
    } on PdfEditException {
      // The list of comments says so. Here it would only be in the way of reading.
    }
  }

  bool _open(int page, Offset point, double scale) {
    if (_source != widget.file.file) return false;
    final comment = commentAt(_comments, page, point, reach: _reach / scale);
    if (comment == null) return false;
    openComment(context, widget.file, comment);
    return true;
  }

  @override
  Widget build(BuildContext context) => widget.builder(_open);
}

/// Shows a comment in [file] while reading: what it says, the answers, and buttons to change or delete it.
///
/// [comment] is one of [commentsOf] for the file as it is now.
Future<void> openComment(BuildContext context, WorkingFile file, PdfComment comment) async {
  final controller = FileController.of(context);
  final comments = await commentsOf(file);
  if (!context.mounted) return;
  Widget build(BuildContext _) =>
      _CommentSheet(file: file, controller: controller, comment: comment, comments: comments);
  await (ScreenKind.of(context) == ScreenKind.phone
      ? showModalBottomSheet<void>(
          context: context,
          isScrollControlled: true,
          useSafeArea: true,
          showDragHandle: true,
          // The comment on the page stays easy to see.
          barrierColor: Colors.transparent,
          builder: (context) => Padding(
            padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
            child: SafeArea(top: false, child: build(context)),
          ),
        )
      : showDialog<void>(
          context: context,
          builder: (context) => Dialog(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 420),
              child: Padding(padding: const EdgeInsets.only(top: 8), child: build(context)),
            ),
          ),
        ));
}

class _CommentSheet extends StatefulWidget {
  const _CommentSheet({
    required this.file,
    required this.controller,
    required this.comment,
    required this.comments,
  });
  final WorkingFile file;
  final FileController controller;
  final PdfComment comment;
  final List<PdfComment> comments;

  @override
  State<_CommentSheet> createState() => _CommentSheetState();
}

class _CommentSheetState extends State<_CommentSheet> {
  bool _isWriting = false;
  late String _text = widget.comment.text;

  /// The sheet stays while the file is changed, so that nothing else can happen to it.
  bool _isWorking = false;
  String? _problem;

  /// Whether it may be changed at all. A certificate in the file makes the app ask first.
  Future<bool> _mayChange() async {
    final facts = widget.file.facts;
    if (facts == null) return true;
    return mayChange(
      context,
      facts,
      size: widget.file.file.bytes.length,
      isAllowed: facts.allowsCommenting,
      liftLimits: () => widget.controller.liftLimits(problem: context.words.changeNotAllowed),
      isFirstChange: !widget.file.isChanged,
    );
  }

  Future<void> _write() async {
    if (await _mayChange() && mounted) setState(() => _isWriting = true);
  }

  Future<void> _delete() async {
    if (await _mayChange()) await _change(removed: {widget.comment.id});
  }

  Future<void> _change({Map<String, String> texts = const {}, Set<String> removed = const {}}) async {
    if (!mounted || _isWorking) return;
    setState(() {
      _isWorking = true;
      _problem = null;
    });
    final file = widget.file.file;
    try {
      final bytes = await pdfEditor.changeComments(file, texts: texts, removed: removed);
      if (!mounted) return;
      if (!await widget.controller.keep(file.copyWith(bytes: bytes), 'commented')) {
        if (mounted) setState(() => _isWorking = false);
        return;
      }
      if (mounted) closePage<void>(context);
    } on PdfEditException catch (problem) {
      if (!mounted) return;
      setState(() {
        _isWorking = false;
        _problem = context.words.problem(problem);
      });
    }
  }

  bool get _hasNews => _isWriting && _text.trim() != widget.comment.text;

  Future<void> _keepWords() => _change(texts: {widget.comment.id: _text.trim()});

  @override
  Widget build(BuildContext context) {
    final comment = widget.comment;
    final facts = widget.file.facts;
    return PopScope(
      canPop: !_isWorking && !_hasNews,
      // A touch beside the sheet must not cost the words. Cancel throws them away.
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop && _hasNews) unawaited(_keepWords());
      },
      child: AbsorbPointer(
        absorbing: _isWorking,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (_isWorking) LinearProgressIndicator(semanticsLabel: context.words.makingChangesLabel),
            Flexible(
              child: _isWriting
                  ? CommentWriter(
                      comment: comment,
                      text: _text,
                      onChanged: (text) => setState(() => _text = text),
                      onCancel: () => setState(() {
                        _isWriting = false;
                        _text = comment.text;
                      }),
                      onDone: () => _hasNews ? _keepWords() : Navigator.pop(context),
                    )
                  : CommentCard(
                      comment: comment,
                      comments: widget.comments,
                      onEdit: _write,
                      onDelete: _delete,
                      onClose: () => Navigator.pop(context),
                      canChange: facts == null || facts.allowsCommenting && !facts.isDynamicForm,
                    ),
            ),
            if (_problem case final problem?)
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 12),
                child: Text(problem, style: TextStyle(color: Theme.of(context).colorScheme.error)),
              ),
          ],
        ),
      ),
    );
  }
}

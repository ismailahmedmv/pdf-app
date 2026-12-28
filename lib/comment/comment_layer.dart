import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import '../workspace/page_gestures.dart';
import 'clean_pages.dart';
import 'comment_look.dart';
import 'comment_session.dart';
import 'file_comments.dart';
import 'one_finger.dart';
import 'page_words.dart';

/// Everything the Comment tool lays over one page: what is new, and where to mark, draw and tap.
class CommentLayer extends StatefulWidget {
  const CommentLayer({
    super.key,
    required this.session,
    required this.page,
    required this.scale,
    required this.cleanPages,
    required this.onNoText,
  });
  final CommentSession session;
  final PdfPage page;

  /// Screen pixels in one point.
  final double scale;
  final CleanPages cleanPages;

  /// Someone tried to mark text on a page without any.
  final VoidCallback onNoText;

  @override
  State<CommentLayer> createState() => _CommentLayerState();
}

class _CommentLayerState extends State<CommentLayer> {
  /// Fingers land beside small things. This is half of a 48 pixel target.
  static const _reach = 24.0;

  CommentSession get _session => widget.session;
  int get _page => widget.page.pageNumber - 1;
  Size get _size => widget.page.size;

  /// What is being drawn or marked right now.
  final _draft = ValueNotifier<PdfComment?>(null);

  late final Future<PageWords> _loading = PageWords.load(widget.page).then((words) => _words = words);
  PageWords? _words;

  /// Where the finger or the mouse is while it marks text, and the letter it started with.
  Offset? _pointer;
  int? _first;
  bool _isFinger = false;

  final _stroke = <Offset>[];

  /// Where the pen came down, for as long as it can still be a tap.
  Offset? _tapped;

  /// A finger never lies quite still. A pen and a mouse do.
  double _slop = 0;

  /// What a tap there chooses, instead of making a dot.
  PdfComment? _under;

  @override
  void dispose() {
    _draft.dispose();
    super.dispose();
  }

  /// The pages may move under the finger, so the place is worked out anew each time.
  Offset _pointAt(Offset global) =>
      (context.findRenderObject()! as RenderBox).globalToLocal(global) / widget.scale;

  Offset _inside(Offset point) => Offset(point.dx.clamp(0, _size.width), point.dy.clamp(0, _size.height));

  void _tap(Offset local) {
    final point = local / widget.scale;
    final session = _session;
    // On text there can be a mark everywhere, and a note has to go somewhere too.
    final isForNotes = session.kind == CommentKind.note;
    final found = commentAt(
      isForNotes ? _withoutMarks : session.comments,
      _page,
      point,
      reach: (isForNotes ? _reach : _reach / 2) / widget.scale,
      lineReach: (isForNotes ? _reach / 2 : _reach) / widget.scale,
    );
    if (found != null) {
      _choose(found);
    } else if (isForNotes && session.writing == null && session.chosen == null) {
      session.startNote(_page, _placeForNote(point));
    } else {
      session.choose(null);
    }
  }

  List<PdfComment> get _withoutMarks => [
    for (final comment in _session.comments)
      if (!comment.kind.isMark) comment,
  ];

  void _choose(PdfComment comment) {
    final says = comment.kind == CommentKind.note || comment.text.isNotEmpty;
    _session.choose(comment, opens: says || answersTo(comment, _session.comments).isNotEmpty);
  }

  Rect _placeForNote(Offset point) {
    const size = CommentSession.noteSize;
    return Rect.fromLTWH(
      (point.dx - size / 2).clamp(0, _size.width - size),
      (point.dy - size / 2).clamp(0, _size.height - size),
      size,
      size,
    );
  }

  // Marking text

  void _startMark(Offset global, {required bool isFinger}) {
    _isFinger = isFinger;
    _first = null;
    _mark(global);
    if (_first != null && isFinger) HapticFeedback.selectionClick();
  }

  void _mark(Offset global) {
    _pointer = _pointAt(global);
    if (_words == null) _loading.then((_) => _showMark()).ignore();
    _showMark();
  }

  void _showMark() {
    final (words, pointer) = (_words, _pointer);
    if (words == null || pointer == null || !mounted) return;
    // The mark starts where the text is reached. From there on, the nearest letter counts.
    _first ??= words.letterAt(pointer, reach: _reach / widget.scale);
    final (first, last) = (_first, words.letterAt(pointer));
    if (first == null || last == null) return;
    final lines = words.linesBetween(first, last, wholeWords: _isFinger);
    if (lines.isNotEmpty) _draft.value = _session.markOn(_page, lines);
  }

  void _endMark() {
    _pointer = null;
    final mark = _draft.value;
    _draft.value = null;
    if (mark != null) {
      _session.addMark(_page, mark.lines);
    } else if (_words?.isEmpty ?? false) {
      widget.onNoText();
    }
  }

  void _cancelMark() => _pointer = _draft.value = null;

  // Drawing

  void _startStroke(Offset global, PointerDeviceKind device) {
    _session.startRubbing();
    _stroke.clear();
    final isFinger = device == PointerDeviceKind.touch;
    _tapped = _session.isRubbing ? null : global;
    _slop = isFinger ? 8 : 3;
    _under = _session.isRubbing
        ? null
        : _commentUnder(_pointAt(global), (isFinger ? _reach : _reach / 3) / widget.scale);
    _draw(global);
  }

  PdfComment? _commentUnder(Offset point, double reach) {
    final found = commentAt(
      [
        for (final comment in _session.comments)
          if (comment.kind == CommentKind.drawing || comment.kind == CommentKind.note) comment,
      ],
      _page,
      point,
      lineReach: reach,
    );
    // The dot on an i lands close to the letter that was just drawn.
    final isDot = found != null && _session.isGrowing(found) && found.distanceTo(point) > reach / 2;
    return isDot ? null : found;
  }

  void _draw(Offset global) {
    final point = _inside(_pointAt(global));
    if (_tapped case final tapped? when (tapped - global).distance > _slop) _tapped = _under = null;
    if (_session.isRubbing) {
      // Only from here on, because the first touch can still be one of two fingers.
      if (_stroke.isNotEmpty) _session.rubAt(_page, point, _reach / 2 / widget.scale);
      _stroke.add(point);
      return;
    }
    // Points closer than a pixel add nothing but size.
    if (_stroke.isNotEmpty && (_stroke.last - point).distance * widget.scale < 1) return;
    _stroke.add(point);
    if (_under == null) _draft.value = _session.strokeOn(_page, [..._stroke]);
  }

  void _endStroke() {
    _draft.value = null;
    if (_stroke.isEmpty) return;
    if (_under case final comment?) return _choose(comment);
    // A tap beside the chosen one is about that, and not a dot.
    if (_tapped != null && _session.chosen != null) return _session.choose(null);
    _session.isRubbing
        ? _session.rubAt(_page, _stroke.last, _reach / 2 / widget.scale)
        : _session.addStroke(_page, [..._stroke]);
  }

  void _cancelStroke() {
    _stroke.clear();
    _draft.value = null;
  }

  Map<Type, GestureRecognizerFactory> get _gestures {
    if (_session.kind == CommentKind.drawing) {
      return {
        OneFingerRecognizer: GestureRecognizerFactoryWithHandlers<OneFingerRecognizer>(
          OneFingerRecognizer.new,
          (recognizer) => recognizer
            ..onStart = _startStroke
            ..onMove = _draw
            ..onEnd = _endStroke
            ..onCancel = _cancelStroke,
        ),
      };
    }
    if (!_session.kind.isMark) return const {};
    return {
      // A finger on the page scrolls, so it marks only after it has rested on a word.
      LongPressGestureRecognizer: GestureRecognizerFactoryWithHandlers<LongPressGestureRecognizer>(
        () => LongPressGestureRecognizer(
          duration: const Duration(milliseconds: 350),
          supportedDevices: const {PointerDeviceKind.touch},
        ),
        (recognizer) => recognizer
          ..onLongPressStart = ((details) => _startMark(details.globalPosition, isFinger: true))
          ..onLongPressMoveUpdate = ((details) => _mark(details.globalPosition))
          ..onLongPressEnd = ((_) => _endMark())
          ..onLongPressCancel = _cancelMark,
      ),
      PanGestureRecognizer: GestureRecognizerFactoryWithHandlers<PanGestureRecognizer>(
        () => PanGestureRecognizer(
          supportedDevices: const {
            PointerDeviceKind.mouse,
            PointerDeviceKind.stylus,
            PointerDeviceKind.invertedStylus,
          },
        ),
        (recognizer) => recognizer
          ..dragStartBehavior = DragStartBehavior.down
          ..onStart = ((details) => _startMark(details.globalPosition, isFinger: false))
          ..onUpdate = ((details) => _mark(details.globalPosition))
          ..onEnd = ((_) => _endMark())
          ..onCancel = _cancelMark,
      ),
    };
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: _session,
    builder: (context, _) {
      final kind = _session.kind;
      // So that the text is there when the first word is touched.
      if (kind.isMark) _loading.ignore();
      final chosen = _session.writing ?? _session.chosen;
      return PassThrough(
        child: Stack(
          children: [
            CleanPatch(cleanPages: widget.cleanPages, page: _page, scale: widget.scale),
            Positioned.fill(
              child: MouseRegion(
                cursor: kind.isMark ? SystemMouseCursors.text : SystemMouseCursors.precise,
                child: RawGestureDetector(
                  behavior: HitTestBehavior.opaque,
                  excludeFromSemantics: true,
                  gestures: _gestures,
                  child: Semantics(
                    label: kind == CommentKind.note ? context.words.pageNumber(_page + 1) : null,
                    onTapHint: kind == CommentKind.note ? context.words.addNoteTapHint : null,
                    onTap: kind == CommentKind.note
                        ? () => _session.startNote(_page, _placeForNote(_size.center(Offset.zero)))
                        : null,
                    child: kind == CommentKind.drawing ? null : QuickTap(onTap: _tap),
                  ),
                ),
              ),
            ),
            Positioned.fill(
              child: IgnorePointer(
                child: CustomPaint(
                  painter: _CommentPainter(
                    comments: [
                      for (final comment in _session.added)
                        if (comment.page == _page) comment,
                    ],
                    chosen: chosen?.page == _page ? chosen : null,
                    draft: _draft,
                    scale: widget.scale,
                    outline: appRed,
                  ),
                ),
              ),
            ),
            for (final comment in _session.comments)
              if (comment.page == _page && comment.answerTo.isEmpty)
                Positioned.fromRect(
                  rect: Rect.fromPoints(
                    comment.bounds.topLeft * widget.scale,
                    comment.bounds.bottomRight * widget.scale,
                  ),
                  child: Semantics(
                    label: [
                      context.words.commentKind(comment.kind.name),
                      if (comment.text.isNotEmpty) comment.text,
                    ].join(': '),
                    button: true,
                    selected: comment.id == chosen?.id,
                    onTap: () => _session.choose(comment, opens: true),
                  ),
                ),
          ],
        ),
      );
    },
  );
}

class _CommentPainter extends CustomPainter {
  _CommentPainter({
    required this.comments,
    required this.chosen,
    required this.draft,
    required this.scale,
    required this.outline,
  }) : super(repaint: draft);

  final List<PdfComment> comments;
  final PdfComment? chosen;
  final ValueListenable<PdfComment?> draft;
  final double scale;
  final Color outline;

  @override
  void paint(Canvas canvas, Size size) {
    canvas
      ..clipRect(Offset.zero & size)
      ..scale(scale);
    for (final comment in comments) {
      paintComment(canvas, comment);
    }
    if (draft.value case final draft?) paintComment(canvas, draft);
    final chosen = this.chosen;
    if (chosen == null) return;
    // A new note while it is being written.
    if (chosen.id.isEmpty) paintComment(canvas, chosen);
    var around = Path();
    for (final box in chosen.lines.isEmpty ? [chosen.bounds] : chosen.lines) {
      final frame = RRect.fromRectAndRadius(box.inflate(4 / scale), Radius.circular(4 / scale));
      around = Path.combine(PathOperation.union, around, Path()..addRRect(frame));
    }
    canvas.drawPath(
      around,
      Paint()
        ..color = outline
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2 / scale,
    );
  }

  @override
  bool shouldRepaint(_CommentPainter old) =>
      !listEquals(old.comments, comments) ||
      old.chosen != chosen ||
      old.draft != draft ||
      old.scale != scale ||
      old.outline != outline;
}

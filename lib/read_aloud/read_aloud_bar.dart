import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../words/words.dart';
import 'read_aloud_session.dart';
import 'reading_text.dart';
import 'speaker.dart';
import 'spoken_mark.dart';

export 'speaker.dart' show canReadAloud;

final List<(double, Wording)> _speeds = [
  (0.75, (words) => words.speedSlow),
  (1.0, (words) => words.speedNormal),
  (1.25, (words) => words.speedFaster),
  (1.5, (words) => words.speedFast),
  (2.0, (words) => words.speedVeryFast),
];

/// Reads the document aloud, with its controls. Shown under the pages. Reading stops when it goes away.
class ReadAloudBar extends StatefulWidget {
  const ReadAloudBar({
    super.key,
    required this.document,
    required this.controller,
    required this.mark,
    required this.onClose,
  });
  final PdfDocument document;
  final PdfViewerController controller;

  /// Painted by the viewer.
  final SpokenMark mark;
  final VoidCallback onClose;

  @override
  State<ReadAloudBar> createState() => _ReadAloudBarState();
}

class _ReadAloudBarState extends State<ReadAloudBar> {
  /// Kept until the app closes.
  static double _speed = 1;

  late final ReadAloudSession _session;
  Sentence? _marked;

  /// The next sentence comes into view even if the person has scrolled away from this one.
  bool _follows = false;

  PdfViewerController get _controller => widget.controller;

  @override
  void initState() {
    super.initState();
    _session = ReadAloudSession(
      pageCount: widget.document.pages.length,
      loadText: (page) => widget.document.pages[page - 1].loadText(),
      speaker: createSpeaker(),
      deviceLanguages: [
        for (final locale in WidgetsBinding.instance.platformDispatcher.locales) locale.toLanguageTag(),
      ],
      speed: _speed,
    )..addListener(_showPlace);
    unawaited(_session.start(_pageInView));
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // Off while another screen covers this one, where these controls cannot be reached.
    if (!TickerMode.valuesOf(context).enabled) unawaited(_session.pause());
  }

  @override
  void dispose() {
    _session.dispose();
    widget.mark.lines = const [];
    if (_controller.isReady) _controller.invalidate();
    super.dispose();
  }

  int get _pageInView => _controller.isReady ? _controller.pageNumber ?? 1 : 1;

  /// Marks the sentence that is read and scrolls to it.
  void _showPlace() {
    final sentence = _session.sentence;
    if (identical(sentence, _marked) || !_controller.isReady) return;
    final before = _box;
    final follows = _follows || before == null || _controller.visibleRect.overlaps(before);
    _follows = false;
    _marked = sentence;
    widget.mark
      ..page = _session.page
      ..lines = _session.lines;
    _controller.invalidate();
    if (_box case final box? when follows) _scrollTo(box);
  }

  /// Where the mark is in the viewer.
  Rect? get _box {
    final SpokenMark(:page, :lines) = widget.mark;
    if (lines.isEmpty) return null;
    return _controller.calcRectForRectInsidePage(pageNumber: page, rect: lines.reduce((a, b) => a.merge(b)));
  }

  /// Keeps the zoom, and leaves room for the page controls.
  void _scrollTo(Rect box) {
    final view = _controller.visibleRect;
    final edge = 72 / _controller.currentZoom;
    final fitsAcross = box.left >= view.left && box.right <= view.right || box.width > view.width;
    if (fitsAcross && box.top >= view.top && box.bottom <= view.bottom - edge) return;
    unawaited(
      _controller.goTo(
        _controller.calcMatrixFor(
          Offset(fitsAcross ? view.center.dx : box.center.dx, box.top + view.height * 0.3),
        ),
      ),
    );
  }

  void _step(Future<void> Function() step) {
    _follows = true;
    unawaited(step());
  }

  void _play() {
    if (_session.state == ReadAloudState.finished) {
      unawaited(_session.start(_pageInView));
    } else {
      if (_box case final box?) _scrollTo(box);
      unawaited(_session.play());
    }
  }

  @override
  Widget build(BuildContext context) => Material(
    color: Theme.of(context).colorScheme.surfaceContainer,
    child: SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsetsDirectional.fromSTEB(16, 8, 8, 8),
        child: LayoutBuilder(
          builder: (context, constraints) => ListenableBuilder(
            listenable: _session,
            builder: (context, _) =>
                constraints.maxWidth >= 560 ? _buildWide(context) : _buildNarrow(context),
          ),
        ),
      ),
    ),
  );

  Widget _buildWide(BuildContext context) => Row(
    mainAxisAlignment: MainAxisAlignment.center,
    spacing: 8,
    children: [
      Flexible(child: _buildScrolling(context, [_buildPlace(context), ?_buildNotice(context)])),
      _buildControls(spacing: 8),
      _buildSpeed(),
      _buildClose(),
    ],
  );

  Widget _buildNarrow(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Row(
        spacing: 8,
        children: [
          Expanded(child: _buildPlace(context)),
          _buildSpeed(),
          _buildClose(),
        ],
      ),
      _buildControls(spacing: 16),
      if (_buildNotice(context) ?? _buildHint(context) case final text?)
        Padding(padding: const EdgeInsets.only(top: 8), child: _buildScrolling(context, [text])),
    ],
  );

  /// Not where the pages need the room.
  Widget? _buildHint(BuildContext context) =>
      MediaQuery.heightOf(context) < 640 * MediaQuery.textScalerOf(context).scale(1)
      ? null
      : Text(
          context.words.voiceHint,
          textAlign: TextAlign.center,
          style: Theme.of(context).textTheme.bodySmall,
        );

  /// A long text in large letters scrolls, so that the pages keep their room.
  Widget _buildScrolling(BuildContext context, List<Widget> texts) => ConstrainedBox(
    constraints: BoxConstraints(maxHeight: MediaQuery.heightOf(context) * 0.2),
    child: SingleChildScrollView(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: texts),
    ),
  );

  Widget _buildPlace(BuildContext context) {
    final words = context.words;
    final page = _session.page;
    return Semantics(
      container: true,
      child: Text(switch (_session.state) {
        ReadAloudState.preparing => words.readAloudPreparing,
        ReadAloudState.reading => words.readAloudPage(page),
        ReadAloudState.paused => words.readAloudPaused(page),
        ReadAloudState.finished => words.readAloudFinished,
      }, style: Theme.of(context).textTheme.titleSmall),
    );
  }

  Widget? _buildNotice(BuildContext context) => switch (_session.notice) {
    null => null,
    final notice => Semantics(
      liveRegion: true,
      child: Text(notice(context.words), style: Theme.of(context).textTheme.bodyMedium),
    ),
  };

  Widget _buildClose() => IconButton(
    tooltip: context.words.stopReadingAloud,
    icon: const Icon(Icons.close),
    onPressed: widget.onClose,
  );

  Widget _buildSpeed() => PopupMenuButton<double>(
    tooltip: context.words.speed,
    initialValue: _session.speed,
    onSelected: (speed) => _session.setSpeed(_speed = speed),
    itemBuilder: (context) => [
      for (final (speed, label) in _speeds)
        CheckedPopupMenuItem(
          value: speed,
          checked: speed == _session.speed,
          child: Text(label(context.words)),
        ),
    ],
    child: Container(
      constraints: const BoxConstraints(minWidth: 56, minHeight: 48),
      alignment: Alignment.center,
      padding: const EdgeInsets.symmetric(horizontal: 8),
      decoration: ShapeDecoration(
        shape: RoundedRectangleBorder(
          side: BorderSide(color: Theme.of(context).colorScheme.outline),
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      child: Text(
        '${_session.speed}×',
        textDirection: TextDirection.ltr,
        semanticsLabel: context.words.speedOf('${_session.speed}'),
      ),
    ),
  );

  /// In the same order in every language, like the buttons of a music player.
  Widget _buildControls({required double spacing}) {
    final words = context.words;
    final isActive = _session.state == ReadAloudState.reading || _session.state == ReadAloudState.preparing;
    return Row(
      mainAxisSize: MainAxisSize.min,
      textDirection: TextDirection.ltr,
      spacing: spacing,
      children: [
        IconButton(
          tooltip: words.sentenceBack,
          icon: const Icon(Icons.skip_previous),
          onPressed: _session.sentence == null ? null : () => _step(_session.previous),
        ),
        IconButton.filled(
          tooltip: isActive ? words.pause : words.play,
          iconSize: 32,
          padding: const EdgeInsets.all(12),
          icon: Icon(isActive ? Icons.pause : Icons.play_arrow),
          onPressed: isActive ? _session.pause : _play,
        ),
        IconButton(
          tooltip: words.sentenceForward,
          icon: const Icon(Icons.skip_next),
          onPressed: _session.sentence == null ? null : () => _step(_session.next),
        ),
      ],
    );
  }
}

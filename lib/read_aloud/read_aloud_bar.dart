import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import 'read_aloud_session.dart';
import 'reading_text.dart';
import 'speaker.dart';
import 'spoken_mark.dart';

export 'speaker.dart' show canReadAloud;

const _speeds = [
  (0.75, 'Slow'),
  (1.0, 'Normal'),
  (1.25, 'A little faster'),
  (1.5, 'Fast'),
  (2.0, 'Very fast'),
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
    color: Theme.of(context).colorScheme.surfaceContainerHigh,
    child: SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(12, 4, 4, 4),
        child: LayoutBuilder(
          builder: (context, constraints) => ListenableBuilder(
            listenable: _session,
            builder: (context, _) {
              final isWide = constraints.maxWidth >= 560;
              // A long notice in large letters scrolls, so that the pages keep their room.
              final place = Expanded(
                child: ConstrainedBox(
                  constraints: BoxConstraints(maxHeight: MediaQuery.heightOf(context) * 0.3),
                  child: SingleChildScrollView(child: _buildPlace(context)),
                ),
              );
              final close = IconButton(
                tooltip: 'Stop reading aloud',
                icon: const Icon(Icons.close),
                onPressed: widget.onClose,
              );
              final controls = _buildControls();
              if (isWide) return Row(children: [...controls, const SizedBox(width: 12), place, close]);
              return Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(children: [place, close]),
                  Row(mainAxisAlignment: MainAxisAlignment.center, spacing: 12, children: controls),
                ],
              );
            },
          ),
        ),
      ),
    ),
  );

  Widget _buildPlace(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final place = 'Page ${_session.page} of ${_session.pageCount}';
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(switch (_session.state) {
          ReadAloudState.preparing => 'Getting ready to read…',
          ReadAloudState.reading => place,
          ReadAloudState.paused => '$place, paused',
          ReadAloudState.finished => 'Finished reading',
        }, style: text.titleSmall),
        if (_session.notice case final notice?)
          Semantics(liveRegion: true, child: Text(notice, style: text.bodyMedium)),
      ],
    );
  }

  List<Widget> _buildControls() {
    final isActive = _session.state == ReadAloudState.reading || _session.state == ReadAloudState.preparing;
    return [
      PopupMenuButton<double>(
        tooltip: 'Speed',
        icon: const Icon(Icons.speed),
        initialValue: _session.speed,
        onSelected: (speed) => _session.setSpeed(_speed = speed),
        itemBuilder: (context) => [
          for (final (speed, label) in _speeds)
            CheckedPopupMenuItem(value: speed, checked: speed == _session.speed, child: Text(label)),
        ],
      ),
      IconButton(
        tooltip: 'Back one sentence',
        icon: const Icon(Icons.skip_previous),
        onPressed: _session.sentence == null ? null : () => _step(_session.previous),
      ),
      IconButton.filled(
        tooltip: isActive ? 'Pause' : 'Play',
        icon: Icon(isActive ? Icons.pause : Icons.play_arrow),
        onPressed: isActive ? _session.pause : _play,
      ),
      IconButton(
        tooltip: 'Forward one sentence',
        icon: const Icon(Icons.skip_next),
        onPressed: _session.sentence == null ? null : () => _step(_session.next),
      ),
    ];
  }
}

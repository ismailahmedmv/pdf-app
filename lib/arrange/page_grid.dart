import 'package:flutter/gestures.dart';
import 'package:flutter/scheduler.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';
import '../words/words.dart';
import 'arrange_model.dart';
import 'grid_geometry.dart';
import 'source_files.dart';

/// All pages as small pictures that can be selected and dragged.
class PageGrid extends StatefulWidget {
  const PageGrid({
    super.key,
    required this.model,
    required this.sources,
    required this.showNames,
    required this.onTap,
    required this.onMove,
  });

  final ArrangeModel model;
  final List<SourceFile> sources;
  final bool showNames;
  final ValueChanged<ArrangedPage> onTap;

  /// Asks to move the pages with these ids into the gap before a position.
  final void Function(Set<int> ids, int slot) onMove;

  @override
  State<PageGrid> createState() => PageGridState();
}

class _PageDrag {
  const _PageDrag({required this.page, required this.ids, required this.point});
  final ArrangedPage page;
  final Set<int> ids;
  final Offset point;

  _PageDrag at(Offset point) => _PageDrag(page: page, ids: ids, point: point);
}

class PageGridState extends State<PageGrid> with SingleTickerProviderStateMixin {
  static const _edge = 72.0;
  static const _fastestScroll = 900.0;

  final _areaKey = GlobalKey();
  final _scroll = ScrollController();
  final _drag = ValueNotifier<_PageDrag?>(null);
  late final Ticker _autoScroll = createTicker(_scrollNearEdge);
  Duration _lastTick = Duration.zero;
  late GridGeometry _geometry;

  List<ArrangedPage> get _pages => widget.model.pages;
  double get _offset => _scroll.hasClients ? _scroll.offset : 0;

  @override
  void dispose() {
    _autoScroll.dispose();
    _scroll.dispose();
    _drag.dispose();
    super.dispose();
  }

  /// Scrolls just enough to show the page at [index].
  void reveal(int index) {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || !_scroll.hasClients) return;
      final position = _scroll.position;
      final top = _geometry.rowTop(index) - GridGeometry.padding;
      final bottom = _geometry.rowTop(index) + _geometry.tileHeight + GridGeometry.padding;
      var target = position.pixels;
      if (bottom > target + position.viewportDimension) target = bottom - position.viewportDimension;
      if (top < target) target = top;
      target = target.clamp(0, position.maxScrollExtent);
      if (target == position.pixels) return;
      if (MediaQuery.disableAnimationsOf(context)) {
        _scroll.jumpTo(target);
      } else {
        _scroll.animateTo(target, duration: const Duration(milliseconds: 250), curve: Curves.easeOut);
      }
    });
  }

  Offset _toLocal(Offset global) =>
      (_areaKey.currentContext!.findRenderObject()! as RenderBox).globalToLocal(global);

  bool _isOnPage(Offset global) => _geometry.indexAt(_toLocal(global), _offset) != null;

  Drag? _startDrag(Offset global) {
    final point = _toLocal(global);
    final index = _geometry.indexAt(point, _offset);
    if (index == null || _drag.value != null) return null;
    final page = _pages[index];
    _drag.value = _PageDrag(page: page, ids: widget.model.idsMovingWith(page), point: point);
    _lastTick = Duration.zero;
    _autoScroll.start();
    return _DragUpdates(
      onMove: (global) => _drag.value = _drag.value?.at(_toLocal(global)),
      onEnd: ({required bool dropped}) {
        final drag = _drag.value;
        if (drag == null) return;
        _autoScroll.stop();
        _drag.value = null;
        if (dropped) widget.onMove(drag.ids, _geometry.dropAt(drag.point, _offset).slot);
      },
    );
  }

  void _scrollNearEdge(Duration elapsed) {
    final seconds = (elapsed - _lastTick).inMicroseconds / Duration.microsecondsPerSecond;
    _lastTick = elapsed;
    final drag = _drag.value;
    if (drag == null || !_scroll.hasClients) return;
    final position = _scroll.position;
    final fromBottom = position.viewportDimension - drag.point.dy;
    final double pull;
    if (drag.point.dy < _edge) {
      pull = drag.point.dy / _edge - 1;
    } else if (fromBottom < _edge) {
      pull = 1 - fromBottom / _edge;
    } else {
      return;
    }
    final target = (position.pixels + pull.clamp(-1, 1) * _fastestScroll * seconds).clamp(
      0.0,
      position.maxScrollExtent,
    );
    if (target != position.pixels) _scroll.jumpTo(target);
  }

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final scaler = MediaQuery.textScalerOf(context);
      final growth = (scaler.scale(14) / 14).clamp(1.0, 1.5);
      _geometry = GridGeometry(
        width: constraints.maxWidth,
        count: _pages.length,
        minTileWidth: (isWideLayout(context) ? 150 : 104) * growth,
        captionHeight: scaler.scale(widget.showNames ? 44 : 24) + 4,
        isRightToLeft: Directionality.of(context) == TextDirection.rtl,
      );
      // The dragged pages may be scrolled out of sight, so gestures belong to
      // the whole area and not to a single picture.
      return Scrollbar(
        controller: _scroll,
        child: RawGestureDetector(
          key: _areaKey,
          gestures: {
            _MouseDrag: GestureRecognizerFactoryWithHandlers<_MouseDrag>(
              () => _MouseDrag(_isOnPage),
              (recognizer) => recognizer.onStart = _startDrag,
            ),
            _TouchDrag: GestureRecognizerFactoryWithHandlers<_TouchDrag>(
              () => _TouchDrag(_isOnPage),
              (recognizer) => recognizer.onStart = _startDrag,
            ),
          },
          child: ClipRect(
            child: Stack(
              fit: StackFit.expand,
              children: [
                ScrollConfiguration(
                  behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
                  child: ValueListenableBuilder(
                    valueListenable: _drag,
                    builder: (context, drag, _) => _buildGrid(drag?.ids ?? const {}),
                  ),
                ),
                _buildDragMarks(),
              ],
            ),
          ),
        ),
      );
    },
  );

  Widget _buildGrid(Set<int> movingIds) => GridView.builder(
    controller: _scroll,
    padding: const EdgeInsets.all(GridGeometry.padding),
    gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
      crossAxisCount: _geometry.columns,
      mainAxisExtent: _geometry.tileHeight,
      mainAxisSpacing: GridGeometry.gap,
      crossAxisSpacing: GridGeometry.gap,
    ),
    itemCount: _pages.length,
    findChildIndexCallback: (key) {
      final index = _pages.indexWhere((page) => ValueKey(page.id) == key);
      return index < 0 ? null : index;
    },
    itemBuilder: (context, index) {
      final page = _pages[index];
      return Opacity(
        key: ValueKey(page.id),
        opacity: movingIds.contains(page.id) ? 0.35 : 1,
        child: _PageTile(
          number: index + 1,
          name: widget.showNames ? widget.sources[page.source].file.nameWithoutExtension : null,
          isSelected: widget.model.isSelected(page),
          onTap: () => widget.onTap(page),
          picture: PagePicture(
            document: widget.sources[page.source].document,
            page: page.page,
            quarterTurns: page.quarterTurns,
          ),
        ),
      );
    },
  );

  /// The line where the pages will go, and the picture under the finger.
  Widget _buildDragMarks() => IgnorePointer(
    child: ListenableBuilder(
      listenable: Listenable.merge([_drag, _scroll]),
      builder: (context, _) {
        final drag = _drag.value;
        if (drag == null) return const SizedBox.shrink();
        final colors = Theme.of(context).colorScheme;
        final size = Size(_geometry.tileWidth * 0.7, _geometry.tileWidth * 0.91);
        return Stack(
          children: [
            Positioned.fromRect(
              rect: _geometry.dropAt(drag.point, _offset).marker,
              child: DecoratedBox(
                key: const ValueKey('drop marker'),
                decoration: BoxDecoration(color: colors.primary, borderRadius: BorderRadius.circular(2)),
              ),
            ),
            Positioned.fromRect(
              rect: Rect.fromCenter(center: drag.point, width: size.width, height: size.height),
              child: Badge(
                isLabelVisible: drag.ids.length > 1,
                label: Text('${drag.ids.length}'),
                largeSize: 24,
                textStyle: Theme.of(context).textTheme.labelLarge,
                backgroundColor: colors.primary,
                textColor: colors.onPrimary,
                child: Opacity(
                  opacity: 0.85,
                  child: Center(
                    child: PagePicture(
                      document: widget.sources[drag.page.source].document,
                      page: drag.page.page,
                      quarterTurns: drag.page.quarterTurns,
                    ),
                  ),
                ),
              ),
            ),
          ],
        );
      },
    ),
  );
}

/// One page drawn small, with the turns that the person gave it.
class PagePicture extends StatelessWidget {
  const PagePicture({super.key, required this.document, required this.page, this.quarterTurns = 0});
  final PdfDocument document;

  /// Counted from 0.
  final int page;
  final int quarterTurns;

  @override
  Widget build(BuildContext context) => RotatedBox(
    quarterTurns: quarterTurns,
    child: PdfPageView(
      document: document,
      pageNumber: page + 1,
      decoration: BoxDecoration(
        color: Colors.white,
        boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.35), blurRadius: 3)],
      ),
    ),
  );
}

class _PageTile extends StatelessWidget {
  const _PageTile({
    required this.number,
    required this.name,
    required this.isSelected,
    required this.onTap,
    required this.picture,
  });

  final int number;
  final String? name;
  final bool isSelected;
  final VoidCallback onTap;
  final Widget picture;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final words = context.words;
    final name = this.name == null ? null : words.apart(this.name!);
    final textColor = isSelected ? colors.onSecondaryContainer : colors.onSurface;
    return Semantics(
      container: true,
      button: true,
      selected: isSelected,
      label: name == null ? words.pageNumber(number) : words.pageFrom(number, name),
      child: Material(
        color: isSelected ? colors.secondaryContainer : colors.surfaceContainerHigh,
        clipBehavior: Clip.antiAlias,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: isSelected ? BorderSide(color: colors.primary, width: 3) : BorderSide.none,
        ),
        child: InkWell(
          onTap: onTap,
          child: Stack(
            children: [
              ExcludeSemantics(
                child: Column(
                  children: [
                    Expanded(
                      child: Padding(
                        padding: const EdgeInsets.fromLTRB(10, 10, 10, 6),
                        child: Center(child: picture),
                      ),
                    ),
                    Text(
                      '$number',
                      style: theme.textTheme.titleSmall?.copyWith(color: textColor, height: 1.3),
                    ),
                    if (name != null)
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 8),
                        child: Text(
                          name,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: theme.textTheme.bodySmall?.copyWith(color: textColor, height: 1.3),
                        ),
                      ),
                    const SizedBox(height: 6),
                  ],
                ),
              ),
              if (isSelected)
                PositionedDirectional(
                  top: 6,
                  end: 6,
                  child: CircleAvatar(
                    radius: 13,
                    backgroundColor: colors.primary,
                    child: Icon(Icons.check, size: 18, color: colors.onPrimary),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

class _DragUpdates extends Drag {
  _DragUpdates({required this.onMove, required this.onEnd});
  final ValueChanged<Offset> onMove;
  final void Function({required bool dropped}) onEnd;

  @override
  void update(DragUpdateDetails details) => onMove(details.globalPosition);
  @override
  void end(DragEndDetails details) => onEnd(dropped: true);
  @override
  void cancel() => onEnd(dropped: false);
}

/// A mouse drags right away. Its wheel is for scrolling.
class _MouseDrag extends ImmediateMultiDragGestureRecognizer {
  _MouseDrag(this.canStart) : super(supportedDevices: const {PointerDeviceKind.mouse});
  final bool Function(Offset global) canStart;

  @override
  bool isPointerAllowed(PointerDownEvent event) => canStart(event.position) && super.isPointerAllowed(event);
}

/// A finger scrolls, so it has to rest on a page first to drag it.
class _TouchDrag extends DelayedMultiDragGestureRecognizer {
  _TouchDrag(this.canStart)
    : super(
        supportedDevices: const {
          PointerDeviceKind.touch,
          PointerDeviceKind.stylus,
          PointerDeviceKind.invertedStylus,
          PointerDeviceKind.unknown,
        },
      );
  final bool Function(Offset global) canStart;

  @override
  bool isPointerAllowed(PointerDownEvent event) => canStart(event.position) && super.isPointerAllowed(event);
}

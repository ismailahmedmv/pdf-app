import 'dart:math';

import 'package:flutter/gestures.dart';
import 'package:flutter/scheduler.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../workspace/page_gestures.dart';
import 'item_box.dart';
import 'page_places.dart';
import 'placed_item.dart';
import 'sign_session.dart';

/// The outline around the selected item, with a corner to resize it by.
///
/// It fills the viewer rather than the page, so that an item at the edge of a
/// page can still be grabbed, and be carried over to another page.
class SelectionFrame extends StatefulWidget {
  const SelectionFrame({
    super.key,
    required this.session,
    required this.item,
    required this.places,
    required this.viewSize,
    required this.viewer,
  });

  final SignSession session;
  final PlacedItem item;
  final PagePlaces places;
  final Size viewSize;
  final PdfViewerController viewer;

  @override
  State<SelectionFrame> createState() => _SelectionFrameState();
}

class _SelectionFrameState extends State<SelectionFrame> with SingleTickerProviderStateMixin {
  static const _line = Color(0xFF1B5FAA);
  static const _target = 48.0;

  /// The least distance between the middle of an item and its corner.
  static const _reach = 24.0;

  /// Where [SelectionFrame.item] is in the viewer.
  Rect get _rect => widget.places.inView(widget.item.page, widget.item.rect);

  // Moving

  /// The item while it is dragged, where it would be on the page below it.
  PlacedItem? _carried;

  /// Where the finger is, and from there the way to the middle of the item.
  Offset _finger = Offset.zero;
  Offset _hold = Offset.zero;

  /// Where the finger took hold of the item.
  Offset _from = Offset.zero;

  Offset _inView(Offset global) => (context.findRenderObject()! as RenderBox).globalToLocal(global);

  void _pickUp(DragStartDetails details) {
    _finger = _from = _inView(details.globalPosition);
    _hold = _rect.center - _finger;
    _carried = widget.item;
    widget.session.pickUp();
  }

  void _carry(DragUpdateDetails details) {
    if (_carried == null) return;
    _finger = _inView(details.globalPosition);
    if (_pull == Offset.zero) {
      _scroller.stop();
    } else if (!_scroller.isActive) {
      _lastScroll = Duration.zero;
      _scroller.start();
    }
    _follow();
  }

  void _follow() {
    final (page, middle) = widget.places.at(_finger + _hold);
    final last = _carried!;
    final item = page == last.page ? last : widget.session.onPage(widget.item, page);
    setState(() => _carried = item.movedTo(middle - item.size.center(Offset.zero)));
  }

  void _putDown([_]) {
    _scroller.stop();
    final item = _carried;
    _carried = null;
    if (item != null) widget.session.putDown(item);
  }

  /// Turning the phone puts the finger on another place, so that ends what it does. The keyboard only changes the height.
  @override
  void didUpdateWidget(SelectionFrame old) {
    super.didUpdateWidget(old);
    if (widget.viewSize.width == old.viewSize.width) return;
    _scroller.stop();
    _sizeStart = null;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _putDown();
    });
  }

  // Scrolling, while the finger is near an edge

  late final Ticker _scroller = createTicker(_scroll);
  Duration _lastScroll = Duration.zero;

  /// In pixels a second.
  static const _fastest = 800.0;
  static const _edge = 64.0;

  void _scroll(Duration now) {
    final seconds = (now - _lastScroll).inMicroseconds / Duration.microsecondsPerSecond;
    _lastScroll = now;
    widget.places.scrollBy(_pull * _fastest * seconds);
    _follow();
  }

  /// Which way the pages go, and how fast, from 0 to 1.
  Offset get _pull {
    double along(double place, double from, double end) {
      final edge = min(_edge, end / 5);
      // An item that lies near an edge can be moved there without scrolling.
      final before = min(edge, from) - place;
      final after = place - max(end - edge, from);
      return before > 0
          ? -min(1.0, before / edge)
          : after > 0
          ? min(1.0, after / edge)
          : 0.0;
    }

    final Size(:width, :height) = widget.viewSize;
    return Offset(along(_finger.dx, _from.dx, width), along(_finger.dy, _from.dy, height));
  }

  @override
  void dispose() {
    _scroller.dispose();
    super.dispose();
  }

  // Resizing

  Offset _dragStart = Offset.zero;
  Size? _sizeStart;

  void _startResizing(DragStartDetails details) {
    _dragStart = details.globalPosition;
    _sizeStart = widget.item.size;
  }

  void _resize(DragUpdateDetails details) {
    final start = _sizeStart;
    if (start == null) return;
    final moved = (details.globalPosition - _dragStart) / widget.places.scaleOf(widget.item.page);
    widget.session.resizeSelectedTo(start + moved);
  }

  void _endResizing([_]) => widget.session.endGesture();

  /// [position] is in the viewer.
  void _tap(Offset position) {
    final item = widget.item;
    final (_, point) = widget.places.at(position);
    // The room around a small item may lie over another one.
    final other = item.rect.contains(point) ? null : widget.session.itemAt(item.page, point);
    if (other != null) {
      widget.session.select(other.id);
    } else if (item is TextItem) {
      widget.session.startEditing(item.id);
    }
  }

  @override
  Widget build(BuildContext context) {
    final carried = _carried;
    final item = carried ?? widget.item;
    final scale = widget.places.scaleOf(item.page);
    final rect = carried == null
        ? _rect
        : Rect.fromCenter(
            center: _finger + _hold,
            width: carried.size.width * scale,
            height: carried.size.height * scale,
          );
    final body = Rect.fromCenter(
      center: rect.center,
      width: rect.width < _target ? _target : rect.width,
      height: rect.height < _target ? _target : rect.height,
    );
    // At the corner, but clear of the middle of a small item, where a person takes hold to move it.
    final corner = Offset(
      max(rect.right, rect.center.dx + _reach),
      max(rect.bottom, rect.center.dy + _reach),
    );
    var handle = Rect.fromLTWH(corner.dx - 10, corner.dy - 10, _target, _target);
    handle = handle.shift(
      Offset(
        handle.right > widget.viewSize.width && rect.right <= widget.viewSize.width
            ? widget.viewSize.width - handle.right
            : 0,
        handle.bottom > widget.viewSize.height && rect.bottom <= widget.viewSize.height
            ? widget.viewSize.height - handle.bottom
            : 0,
      ),
    );
    final isText = item is TextItem;
    return ScrollThrough(
      viewer: widget.viewer,
      child: Stack(
        children: [
          Positioned.fromRect(
            rect: body,
            child: MouseRegion(
              cursor: SystemMouseCursors.move,
              child: GestureDetector(
                key: const Key('move'),
                behavior: HitTestBehavior.opaque,
                excludeFromSemantics: true,
                supportedDevices: ScrollThrough.otherDevices,
                dragStartBehavior: DragStartBehavior.down,
                onTapUp: (details) => _tap(body.topLeft + details.localPosition),
                onPanStart: _pickUp,
                onPanUpdate: _carry,
                onPanEnd: _putDown,
                onPanCancel: _putDown,
              ),
            ),
          ),
          Positioned.fromRect(
            rect: rect.inflate(2),
            child: IgnorePointer(
              child: DecoratedBox(
                decoration: BoxDecoration(border: Border.all(color: _line, width: 1.5)),
                child: carried == null
                    ? null
                    : Padding(
                        padding: const EdgeInsets.all(2),
                        child: CustomPaint(painter: ItemPainter(carried, scale)),
                      ),
              ),
            ),
          ),
          Positioned.fromRect(
            rect: handle,
            child: MouseRegion(
              cursor: isText ? SystemMouseCursors.resizeLeftRight : SystemMouseCursors.resizeDownRight,
              child: GestureDetector(
                key: const Key('resize'),
                behavior: HitTestBehavior.opaque,
                excludeFromSemantics: true,
                supportedDevices: ScrollThrough.otherDevices,
                dragStartBehavior: DragStartBehavior.down,
                onPanStart: _startResizing,
                onPanUpdate: _resize,
                onPanEnd: _endResizing,
                onPanCancel: _endResizing,
                child: CustomPaint(painter: _HandlePainter(corner - handle.topLeft)),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _HandlePainter extends CustomPainter {
  const _HandlePainter(this.center);
  final Offset center;

  @override
  void paint(Canvas canvas, Size size) => canvas
    ..drawCircle(center, 8, Paint()..color = Colors.white)
    ..drawCircle(center, 6, Paint()..color = _SelectionFrameState._line);

  @override
  bool shouldRepaint(_HandlePainter old) => old.center != center;
}

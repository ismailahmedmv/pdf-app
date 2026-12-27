import 'dart:math';

import 'package:flutter/gestures.dart';
import 'package:material_ui/material_ui.dart';

import 'placed_item.dart';
import 'sign_session.dart';

/// The outline around the selected item, with a corner to resize it by.
///
/// It fills the viewer rather than the page, so that an item at the edge of a
/// page can still be grabbed.
class SelectionFrame extends StatefulWidget {
  const SelectionFrame({
    super.key,
    required this.session,
    required this.item,
    required this.rect,
    required this.scale,
    required this.viewSize,
    required this.onScroll,
  });

  final SignSession session;
  final PlacedItem item;

  /// Where [item] is in the viewer.
  final Rect rect;

  /// Screen pixels in one point.
  final double scale;
  final Size viewSize;
  final void Function(PointerSignalEvent event) onScroll;

  @override
  State<SelectionFrame> createState() => _SelectionFrameState();
}

class _SelectionFrameState extends State<SelectionFrame> {
  static const _line = Color(0xFF1B5FAA);
  static const _target = 48.0;

  /// The least distance between the middle of an item and its corner.
  static const _reach = 24.0;

  Offset _dragStart = Offset.zero;
  Offset _itemStart = Offset.zero;
  Size _sizeStart = Size.zero;

  void _start(DragStartDetails details) {
    _dragStart = details.globalPosition;
    _itemStart = widget.item.position;
    _sizeStart = widget.item.size;
  }

  Offset _moved(DragUpdateDetails details) => (details.globalPosition - _dragStart) / widget.scale;

  void _end([_]) => widget.session.endGesture();

  /// [position] is in the viewer.
  void _tap(Offset position) {
    final item = widget.item;
    final point = item.position + (position - widget.rect.topLeft) / widget.scale;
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
    final session = widget.session;
    final rect = widget.rect;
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
    final isText = widget.item is TextItem;
    return Listener(
      onPointerSignal: widget.onScroll,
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
                dragStartBehavior: DragStartBehavior.down,
                onTapUp: (details) => _tap(body.topLeft + details.localPosition),
                onPanStart: _start,
                onPanUpdate: (details) => session.moveSelectedTo(_itemStart + _moved(details)),
                onPanEnd: _end,
                onPanCancel: _end,
              ),
            ),
          ),
          Positioned.fromRect(
            rect: rect.inflate(2),
            child: IgnorePointer(
              child: DecoratedBox(
                decoration: BoxDecoration(border: Border.all(color: _line, width: 1.5)),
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
                dragStartBehavior: DragStartBehavior.down,
                onPanStart: _start,
                onPanUpdate: (details) {
                  final moved = _moved(details);
                  session.resizeSelectedTo(Size(_sizeStart.width + moved.dx, _sizeStart.height + moved.dy));
                },
                onPanEnd: _end,
                onPanCancel: _end,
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

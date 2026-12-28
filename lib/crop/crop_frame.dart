import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';
import '../words/words.dart';
import '../workspace/page_gestures.dart';
import 'crop_work.dart';

/// Lies over one page and shows which part of it stays. The page [isCurrent] has corners to drag it by.
class CropFrame extends StatelessWidget {
  const CropFrame({
    super.key,
    required this.work,
    required this.page,
    required this.isCurrent,
    required this.viewer,
  });
  final CropWork work;

  /// Counted from 1.
  final int page;
  final bool isCurrent;
  final PdfViewerController viewer;

  /// Pages are white whatever theme the app is in.
  static const _line = appRed;

  @override
  Widget build(BuildContext context) {
    final part = work.partOf(page);
    final hasCorners = isCurrent && work.mayCrop(page);
    return LayoutBuilder(
      builder: (context, constraints) => Stack(
        clipBehavior: Clip.none,
        children: [
          Positioned.fill(
            child: IgnorePointer(
              child: CustomPaint(
                painter: _PartPainter(part, hasLine: hasCorners || part != CropWork.wholePage),
              ),
            ),
          ),
          if (hasCorners)
            for (final corner in _Corner.values)
              _CornerHandle(
                key: ValueKey(corner),
                corner: corner,
                work: work,
                page: page,
                size: constraints.biggest,
                viewer: viewer,
              ),
        ],
      ),
    );
  }
}

class _PartPainter extends CustomPainter {
  const _PartPainter(this.part, {required this.hasLine});
  final Rect part;
  final bool hasLine;

  @override
  void paint(Canvas canvas, Size size) {
    final stays = Rect.fromLTRB(
      part.left * size.width,
      part.top * size.height,
      part.right * size.width,
      part.bottom * size.height,
    );
    canvas.drawDRRect(
      RRect.fromRectXY(Offset.zero & size, 0, 0),
      RRect.fromRectXY(stays, 0, 0),
      Paint()..color = const Color(0x80000000),
    );
    if (!hasLine) return;
    canvas.drawRect(
      stays,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2
        ..color = CropFrame._line,
    );
  }

  @override
  bool shouldRepaint(_PartPainter old) => old.part != part || old.hasLine != hasLine;
}

enum _Corner {
  topLeft(SystemMouseCursors.resizeUpLeftDownRight),
  topRight(SystemMouseCursors.resizeUpRightDownLeft),
  bottomLeft(SystemMouseCursors.resizeUpRightDownLeft),
  bottomRight(SystemMouseCursors.resizeUpLeftDownRight);

  const _Corner(this.cursor);
  final MouseCursor cursor;

  String label(Words words) => switch (this) {
    topLeft => words.topLeftCorner,
    topRight => words.topRightCorner,
    bottomLeft => words.bottomLeftCorner,
    bottomRight => words.bottomRightCorner,
  };

  Offset of(Rect rect) => switch (this) {
    topLeft => rect.topLeft,
    topRight => rect.topRight,
    bottomLeft => rect.bottomLeft,
    bottomRight => rect.bottomRight,
  };

  bool get isLeft => this == topLeft || this == bottomLeft;
  bool get isTop => this == topLeft || this == topRight;

  void move(CropWork work, int page, Offset place, {required Object step}) => work.moveEdges(
    page,
    left: isLeft ? place.dx : null,
    right: isLeft ? null : place.dx,
    top: isTop ? place.dy : null,
    bottom: isTop ? null : place.dy,
    step: step,
  );
}

class _CornerHandle extends StatefulWidget {
  const _CornerHandle({
    super.key,
    required this.corner,
    required this.work,
    required this.page,
    required this.size,
    required this.viewer,
  });
  final _Corner corner;
  final CropWork work;
  final int page;

  /// Of the page on the screen.
  final Size size;
  final PdfViewerController viewer;

  @override
  State<_CornerHandle> createState() => _CornerHandleState();
}

class _CornerHandleState extends State<_CornerHandle> {
  static const _target = 48.0;
  static const _radius = 11.0;

  /// For each press of an arrow key, as a part of the page.
  static const _keyStep = 0.01;

  Offset _grabbedAt = Offset.zero;
  Offset _placeThen = Offset.zero;
  Size _sizeThen = Size.zero;
  Object _drag = Object();
  bool _hasFocus = false;

  _Corner get _corner => widget.corner;
  Offset get _place => _corner.of(widget.work.partOf(widget.page));

  void _start(DragStartDetails details) {
    _grabbedAt = details.globalPosition;
    _placeThen = _place;
    _sizeThen = widget.size;
    _drag = Object();
  }

  void _update(DragUpdateDetails details) {
    // The phone was turned, or the page zoomed. The finger is on another place of the page now.
    if ((widget.size.width - _sizeThen.width).abs() > 1) return;
    final moved = details.globalPosition - _grabbedAt;
    _corner.move(
      widget.work,
      widget.page,
      _placeThen + Offset(moved.dx / widget.size.width, moved.dy / widget.size.height),
      step: _drag,
    );
  }

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    final direction = switch (event.logicalKey) {
      LogicalKeyboardKey.arrowLeft => const Offset(-1, 0),
      LogicalKeyboardKey.arrowRight => const Offset(1, 0),
      LogicalKeyboardKey.arrowUp => const Offset(0, -1),
      LogicalKeyboardKey.arrowDown => const Offset(0, 1),
      _ => null,
    };
    if (direction == null) return KeyEventResult.ignored;
    if (event is! KeyUpEvent) {
      _corner.move(
        widget.work,
        widget.page,
        _place + direction * _keyStep,
        step: ('keys', widget.page, _corner),
      );
    }
    return KeyEventResult.handled;
  }

  @override
  Widget build(BuildContext context) {
    final Size(:width, :height) = widget.size;
    final place = _place;
    // Touches beside the page do not arrive here, so the whole target stays on it.
    double inside(double middle, double reach, double length) =>
        length < 2 * reach ? length / 2 : middle.clamp(reach, length - reach);
    final dot = Offset(inside(place.dx * width, _radius, width), inside(place.dy * height, _radius, height));
    final target = Rect.fromCenter(
      center: Offset(inside(dot.dx, _target / 2, width), inside(dot.dy, _target / 2, height)),
      width: _target,
      height: _target,
    );
    return Positioned.fromRect(
      rect: target,
      child: Focus(
        onKeyEvent: _onKey,
        onFocusChange: (hasFocus) => setState(() => _hasFocus = hasFocus),
        child: Semantics(
          container: true,
          label: _corner.label(context.words),
          hint: context.words.cornerHint,
          child: MouseRegion(
            cursor: _corner.cursor,
            child: ScrollThrough(
              viewer: widget.viewer,
              child: RawGestureDetector(
                behavior: HitTestBehavior.opaque,
                excludeFromSemantics: true,
                gestures: {
                  _Grab: GestureRecognizerFactoryWithHandlers<_Grab>(
                    _Grab.new,
                    (grab) => grab
                      ..dragStartBehavior = DragStartBehavior.down
                      ..onStart = _start
                      ..onUpdate = _update,
                  ),
                },
                child: CustomPaint(painter: _DotPainter(dot - target.topLeft, hasFocus: _hasFocus)),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Takes the finger at once, before the pages below move with it.
class _Grab extends PanGestureRecognizer {
  _Grab() : super(supportedDevices: ScrollThrough.otherDevices);

  @override
  void addAllowedPointer(PointerDownEvent event) {
    super.addAllowedPointer(event);
    resolve(GestureDisposition.accepted);
  }
}

class _DotPainter extends CustomPainter {
  const _DotPainter(this.middle, {required this.hasFocus});
  final Offset middle;
  final bool hasFocus;

  @override
  void paint(Canvas canvas, Size size) {
    if (hasFocus) canvas.drawCircle(middle, 17, Paint()..color = const Color(0xFFFFB300));
    canvas
      ..drawCircle(middle, _CornerHandleState._radius, Paint()..color = Colors.white)
      ..drawCircle(middle, _CornerHandleState._radius - 2, Paint()..color = CropFrame._line);
  }

  @override
  bool shouldRepaint(_DotPainter old) => old.middle != middle || old.hasFocus != hasFocus;
}

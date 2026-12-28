import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

/// Puts [below] under [child] when both fit into [height], and [instead] otherwise.
class RoomBelow extends StatefulWidget {
  const RoomBelow({super.key, required this.height, required this.child, this.below, this.instead});
  final double height;
  final Widget child;
  final Widget? below;
  final Widget? instead;

  @override
  State<RoomBelow> createState() => _RoomBelowState();
}

class _RoomBelowState extends State<RoomBelow> {
  bool _hasRoom = true;

  /// It is known only once everything is laid out.
  void _noteRoom(bool hasRoom) => WidgetsBinding.instance.addPostFrameCallback((_) {
    if (mounted && hasRoom != _hasRoom) setState(() => _hasRoom = hasRoom);
  });

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      _RoomBelow(height: widget.height, onRoom: _noteRoom, below: widget.below, child: widget.child),
      if (!_hasRoom && widget.below != null) ?widget.instead,
    ],
  );
}

class _RoomBelow extends MultiChildRenderObjectWidget {
  _RoomBelow({required this.height, required this.onRoom, required Widget? below, required Widget child})
    : super(children: [child, ?below]);
  final double height;
  final ValueChanged<bool> onRoom;

  @override
  RenderObject createRenderObject(BuildContext context) => _RenderRoomBelow(height, onRoom);

  @override
  void updateRenderObject(BuildContext context, covariant RenderObject renderObject) =>
      (renderObject as _RenderRoomBelow).height = height;
}

class _Place extends ContainerBoxParentData<RenderBox> {}

class _RenderRoomBelow extends RenderBox
    with ContainerRenderObjectMixin<RenderBox, _Place>, RenderBoxContainerDefaultsMixin<RenderBox, _Place> {
  _RenderRoomBelow(this._height, this._onRoom);

  /// Told whenever [_hasRoom] is different.
  final ValueChanged<bool> _onRoom;
  double _height;
  set height(double height) {
    if (height == _height) return;
    _height = height;
    markNeedsLayout();
  }

  /// Whether all of it is seen, touched and read out.
  bool _hasRoom = true;

  @override
  void setupParentData(RenderBox child) {
    if (child.parentData is! _Place) child.parentData = _Place();
  }

  @override
  void performLayout() {
    final loose = constraints.copyWith(minHeight: 0);
    final child = firstChild!..layout(loose, parentUsesSize: true);
    size = constraints.constrain(child.size);
    final below = childAfter(child);
    if (below == null) return;
    below.layout(loose, parentUsesSize: true);
    (below.parentData! as _Place).offset = Offset(0, child.size.height);
    final height = child.size.height + below.size.height;
    final hasRoom = height <= _height;
    if (hasRoom != _hasRoom) _onRoom(_hasRoom = hasRoom);
    if (_hasRoom) size = constraints.constrain(Size(child.size.width, height));
  }

  @override
  void paint(PaintingContext context, Offset offset) =>
      _hasRoom ? defaultPaint(context, offset) : context.paintChild(firstChild!, offset);

  @override
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) => _hasRoom
      ? defaultHitTestChildren(result, position: position)
      : firstChild!.hitTest(result, position: position);

  @override
  void visitChildrenForSemantics(RenderObjectVisitor visitor) =>
      _hasRoom ? visitChildren(visitor) : visitor(firstChild!);
}

import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

/// Puts something under [child] when both fit into [height]. Otherwise there is only [child].
class RoomBelow extends MultiChildRenderObjectWidget {
  RoomBelow({super.key, required this.height, required Widget child, Widget? below})
    : super(children: [child, ?below]);
  final double height;

  @override
  RenderObject createRenderObject(BuildContext context) => _RenderRoomBelow(height);

  @override
  void updateRenderObject(BuildContext context, covariant RenderObject renderObject) =>
      (renderObject as _RenderRoomBelow).height = height;
}

class _Place extends ContainerBoxParentData<RenderBox> {}

class _RenderRoomBelow extends RenderBox
    with ContainerRenderObjectMixin<RenderBox, _Place>, RenderBoxContainerDefaultsMixin<RenderBox, _Place> {
  _RenderRoomBelow(this._height);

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
    _hasRoom = height <= _height;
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

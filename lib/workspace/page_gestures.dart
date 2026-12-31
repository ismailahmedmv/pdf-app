import 'package:flutter/gestures.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

/// Lets touches that land on [child] also reach what lies below it, so the
/// viewer can still scroll and zoom from there.
class PassThrough extends SingleChildRenderObjectWidget {
  const PassThrough({super.key, super.child});

  @override
  RenderObject createRenderObject(BuildContext context) => _RenderPassThrough();
}

class _RenderPassThrough extends RenderProxyBox {
  @override
  bool hitTest(BoxHitTestResult result, {required Offset position}) {
    super.hitTest(result, position: position);
    return false;
  }
}

/// Lets the mouse wheel and a touchpad scroll the pages also from [child], which takes fingers and the mouse button.
class ScrollThrough extends StatelessWidget {
  const ScrollThrough({super.key, required this.viewer, required this.child});
  final PdfViewerController viewer;
  final Widget child;

  /// What is left for [child]. Two fingers on a touchpad would otherwise be a drag.
  static final otherDevices = {...PointerDeviceKind.values}..remove(PointerDeviceKind.trackpad);

  @override
  Widget build(BuildContext context) => Listener(
    onPointerSignal: viewer.handlePointerSignalEvent,
    onPointerPanZoomStart: viewer.handlePointerPanZoomEvent,
    onPointerPanZoomUpdate: viewer.handlePointerPanZoomEvent,
    onPointerPanZoomEnd: viewer.handlePointerPanZoomEvent,
    child: child,
  );
}

/// Reports a tap as soon as the finger lifts. A plain tap would wait to see
/// whether the viewer below gets a double tap.
class QuickTap extends StatelessWidget {
  const QuickTap({super.key, required this.onTap, this.child});
  final void Function(Offset localPosition) onTap;
  final Widget? child;

  @override
  Widget build(BuildContext context) => RawGestureDetector(
    behavior: HitTestBehavior.opaque,
    excludeFromSemantics: true,
    gestures: {
      _QuickTapRecognizer: GestureRecognizerFactoryWithHandlers<_QuickTapRecognizer>(
        _QuickTapRecognizer.new,
        (recognizer) => recognizer.onTapUp = (details) => onTap(details.localPosition),
      ),
    },
    child: child,
  );
}

class _QuickTapRecognizer extends TapGestureRecognizer {
  @override
  void handlePrimaryPointer(PointerEvent event) {
    super.handlePrimaryPointer(event);
    if (event is PointerUpEvent) resolve(GestureDisposition.accepted);
  }
}

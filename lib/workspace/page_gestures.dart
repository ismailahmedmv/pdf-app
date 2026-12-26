import 'package:flutter/gestures.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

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

/// Reports a tap as soon as the finger lifts. A plain tap would wait to see
/// whether the viewer below gets a double tap.
class QuickTap extends StatelessWidget {
  const QuickTap({super.key, required this.onTap});
  final void Function(Offset localPosition) onTap;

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
  );
}

class _QuickTapRecognizer extends TapGestureRecognizer {
  @override
  void handlePrimaryPointer(PointerEvent event) {
    super.handlePrimaryPointer(event);
    if (event is PointerUpEvent) resolve(GestureDisposition.accepted);
  }
}

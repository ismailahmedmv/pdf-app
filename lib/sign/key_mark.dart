import 'package:material_ui/material_ui.dart';

/// Shows that the pages have the focus of the keyboard, and where Enter puts something.
class KeyMark extends StatelessWidget {
  const KeyMark({super.key, this.target});

  /// In the view. Null when there is nothing to place.
  final Offset? target;

  @override
  Widget build(BuildContext context) => IgnorePointer(
    child: Container(
      decoration: BoxDecoration(border: Border.all(color: Theme.of(context).colorScheme.primary, width: 3)),
      child: target == null ? null : CustomPaint(painter: _TargetPainter(target!), size: Size.infinite),
    ),
  );
}

/// A cross in a circle. Its light rim keeps it in sight on dark parts of a page.
class _TargetPainter extends CustomPainter {
  const _TargetPainter(this.middle);
  final Offset middle;

  @override
  void paint(Canvas canvas, Size size) {
    for (final (color, width) in [(Colors.white, 5.0), (const Color(0xFF1B5FAA), 2.0)]) {
      final pen = Paint()
        ..color = color
        ..style = PaintingStyle.stroke
        ..strokeWidth = width;
      canvas
        ..drawCircle(middle, 9, pen)
        ..drawLine(middle - const Offset(16, 0), middle + const Offset(16, 0), pen)
        ..drawLine(middle - const Offset(0, 16), middle + const Offset(0, 16), pen);
    }
  }

  @override
  bool shouldRepaint(_TargetPainter old) => old.middle != middle;
}

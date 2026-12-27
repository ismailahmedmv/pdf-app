import 'dart:async';

import 'package:flutter/rendering.dart';
import 'package:material_ui/material_ui.dart';

/// Calls [onSeen] once for each [about], when the person had [time] to read [child]: the app was in front of others, no
/// file or question covered the page, and the child was not scrolled away, all without a break.
class WhenSeen extends StatefulWidget {
  const WhenSeen({super.key, required this.about, required this.onSeen, required this.child});
  final Object about;
  final VoidCallback onSeen;
  final Widget child;

  static const time = Duration(seconds: 5);

  @override
  State<WhenSeen> createState() => _WhenSeenState();
}

class _WhenSeenState extends State<WhenSeen> {
  late final _lifecycle = AppLifecycleListener(onStateChange: (_) => _look());
  ScrollPosition? _scrolling;
  bool _isCovered = false;

  /// Runs while the child is in sight.
  Timer? _reading;
  Object? _seen;

  @override
  void initState() {
    super.initState();
    _lifecycle;
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // The home screen is kept behind an open file, with its movement stopped.
    _isCovered = !TickerMode.valuesOf(context).enabled || !(ModalRoute.isCurrentOf(context) ?? true);
    _scrolling?.removeListener(_lookSoon);
    _scrolling = Scrollable.maybeOf(context)?.position?..addListener(_lookSoon);
    _lookSoon();
  }

  @override
  void didUpdateWidget(WhenSeen old) {
    super.didUpdateWidget(old);
    _lookSoon();
  }

  @override
  void dispose() {
    _reading?.cancel();
    _scrolling?.removeListener(_lookSoon);
    _lifecycle.dispose();
    super.dispose();
  }

  /// Only after the next frame is known what is where.
  void _lookSoon() {
    if (_seen == widget.about) return;
    WidgetsBinding.instance
      ..addPostFrameCallback((_) => _look())
      ..ensureVisualUpdate();
  }

  void _look() {
    if (!mounted || _seen == widget.about) return;
    if (_isInSight) {
      _reading ??= Timer(WhenSeen.time, _finish);
    } else {
      _reading?.cancel();
      _reading = null;
    }
  }

  void _finish() {
    _reading = null;
    // The page may have grown above it.
    if (!_isInSight) return;
    _seen = widget.about;
    widget.onSeen();
  }

  bool get _isInSight {
    final state = WidgetsBinding.instance.lifecycleState ?? AppLifecycleState.resumed;
    if (_isCovered || state != AppLifecycleState.resumed) return false;
    final box = context.findRenderObject()! as RenderBox;
    if (!box.hasSize) return false;
    final middle = box.localToGlobal(box.size.center(Offset.zero));
    return switch (RenderAbstractViewport.maybeOf(box)) {
      final RenderBox view => view.size.contains(view.globalToLocal(middle)),
      _ => true,
    };
  }

  @override
  Widget build(BuildContext context) => widget.child;
}

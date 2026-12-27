import 'package:flutter/rendering.dart';
import 'package:material_ui/material_ui.dart';

/// Calls [onSeen] once for each [about], when [child] is really in front of the person: the app is in sight, no file or
/// question covers the page, and the child is not scrolled away.
class WhenSeen extends StatefulWidget {
  const WhenSeen({super.key, required this.about, required this.onSeen, required this.child});
  final Object about;
  final VoidCallback onSeen;
  final Widget child;

  @override
  State<WhenSeen> createState() => _WhenSeenState();
}

class _WhenSeenState extends State<WhenSeen> {
  late final _lifecycle = AppLifecycleListener(onShow: _lookSoon);
  ScrollPosition? _scrolling;
  bool _isCovered = false;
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
    if (!mounted || _isCovered || _seen == widget.about) return;
    if (const {
      AppLifecycleState.hidden,
      AppLifecycleState.paused,
      AppLifecycleState.detached,
    }.contains(WidgetsBinding.instance.lifecycleState)) {
      return;
    }
    final box = context.findRenderObject()! as RenderBox;
    if (!box.hasSize) return;
    final middle = box.localToGlobal(box.size.center(Offset.zero));
    final around = RenderAbstractViewport.maybeOf(box);
    if (around case final RenderBox view when !view.size.contains(view.globalToLocal(middle))) return;
    _seen = widget.about;
    widget.onSeen();
  }

  @override
  Widget build(BuildContext context) => widget.child;
}

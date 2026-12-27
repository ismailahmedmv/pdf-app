import 'package:flutter/widgets.dart';

/// Takes over the focus of the pages while [isInUse], so that a screen reader is where the keys are.
///
/// The pages can scroll [child] out of the tree. They have the focus themselves then, and the keys go on working.
class InUseFocus extends StatefulWidget {
  const InUseFocus({super.key, required this.isInUse, required this.child});
  final bool isInUse;
  final Widget child;

  @override
  State<InUseFocus> createState() => _InUseFocusState();
}

class _InUseFocusState extends State<InUseFocus> {
  final _focus = FocusNode(debugLabel: 'In use');
  late FocusNode _pages;

  /// Also called when the focus of the pages has changed.
  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _pages = Focus.of(context);
    _takeOver();
  }

  @override
  void didUpdateWidget(InUseFocus old) {
    super.didUpdateWidget(old);
    if (old.isInUse && !widget.isInUse && _focus.hasPrimaryFocus) _pages.requestFocus();
    _takeOver();
  }

  void _takeOver() {
    if (!widget.isInUse || !_pages.hasPrimaryFocus) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || !widget.isInUse || !_pages.hasPrimaryFocus) return;
      // A window that has just opened gets the focus in a moment.
      if (ModalRoute.of(context)?.isCurrent ?? true) _focus.requestFocus();
    });
  }

  @override
  void dispose() {
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      Focus(focusNode: _focus, canRequestFocus: widget.isInUse, skipTraversal: true, child: widget.child);
}

import 'package:material_ui/material_ui.dart';

import '../words/words.dart';

/// A panel beside the pages, with a title and a button to close it.
class SidePanel extends StatelessWidget {
  const SidePanel({
    super.key,
    required this.title,
    required this.onClose,
    required this.child,
    this.onBack,
    this.actions = const [],
    this.width = 280,
  });
  final String title;

  /// To all tools.
  final VoidCallback? onBack;
  final VoidCallback onClose;
  final Widget child;

  /// Stay in sight below [child].
  final List<Widget> actions;
  final double width;

  /// How wide a panel is, with room for large letters.
  static double widthOf(BuildContext context, [double width = 280]) =>
      (width * MediaQuery.textScalerOf(context).scale(1)).clamp(width, 400);

  @override
  Widget build(BuildContext context) => Material(
    color: Theme.of(context).colorScheme.surfaceContainerLow,
    child: SizedBox(
      width: widthOf(context, width),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: EdgeInsetsDirectional.fromSTEB(onBack == null ? 16 : 4, 4, 4, 4),
            child: Row(
              children: [
                if (onBack != null)
                  IconButton(
                    tooltip: context.words.allTools,
                    icon: const Icon(Icons.arrow_back),
                    onPressed: onBack,
                  ),
                Expanded(
                  child: Semantics(
                    header: true,
                    child: Text(title, style: Theme.of(context).textTheme.titleMedium),
                  ),
                ),
                IconButton(
                  tooltip: context.words.closeNamed(title),
                  icon: const Icon(Icons.close),
                  onPressed: onClose,
                ),
              ],
            ),
          ),
          Expanded(child: child),
          if (actions.isNotEmpty)
            Padding(
              padding: const EdgeInsets.all(12),
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, spacing: 8, children: actions),
            ),
        ],
      ),
    ),
  );
}

/// Scrolls what is in a panel. The scroll bar stays in sight, so that nobody misses what is further down.
class PanelScroll extends StatefulWidget {
  const PanelScroll({super.key, required this.child, this.padding});
  final Widget child;
  final EdgeInsetsGeometry? padding;

  @override
  State<PanelScroll> createState() => _PanelScrollState();
}

class _PanelScrollState extends State<PanelScroll> {
  final _controller = ScrollController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scrollbar(
    controller: _controller,
    thumbVisibility: true,
    child: ScrollConfiguration(
      // Without the scroll bar that a computer adds by itself.
      behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
      child: SingleChildScrollView(controller: _controller, padding: widget.padding, child: widget.child),
    ),
  );
}

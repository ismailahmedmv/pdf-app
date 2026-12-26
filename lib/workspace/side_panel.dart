import 'package:material_ui/material_ui.dart';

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
      MediaQuery.textScalerOf(context).scale(width).clamp(width, 400);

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
                  IconButton(tooltip: 'All tools', icon: const Icon(Icons.arrow_back), onPressed: onBack),
                Expanded(
                  child: Semantics(
                    header: true,
                    child: Text(title, style: Theme.of(context).textTheme.titleMedium),
                  ),
                ),
                IconButton(tooltip: 'Close $title', icon: const Icon(Icons.close), onPressed: onClose),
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

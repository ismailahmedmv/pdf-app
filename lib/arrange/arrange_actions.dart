import 'package:material_ui/material_ui.dart';

/// A button for changing pages. Greyed out when [onPressed] is null.
class PageAction {
  const PageAction({required this.label, required this.icon, required this.onPressed, String? shortLabel})
    : shortLabel = shortLabel ?? label;

  final String label;

  /// For the bottom bar, where space is tight. The tooltip has the full label.
  final String shortLabel;
  final IconData icon;
  final VoidCallback? onPressed;
}

/// Actions at the bottom of a narrow screen, four to a row.
class ActionBottomBar extends StatelessWidget {
  const ActionBottomBar({super.key, required this.actions, this.hint});
  final List<PageAction> actions;

  /// A line of help above the buttons.
  final String? hint;

  static const _perRow = 4;

  @override
  Widget build(BuildContext context) => Material(
    color: Theme.of(context).colorScheme.surfaceContainer,
    child: SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (hint case final hint?)
              Padding(
                padding: const EdgeInsets.fromLTRB(12, 8, 12, 0),
                child: Text(hint, textAlign: TextAlign.center, style: Theme.of(context).textTheme.bodySmall),
              ),
            for (var start = 0; start < actions.length; start += _perRow)
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  for (final action in actions.skip(start).take(_perRow))
                    Expanded(child: _BarButton(action: action)),
                ],
              ),
          ],
        ),
      ),
    ),
  );
}

class _BarButton extends StatelessWidget {
  const _BarButton({required this.action});
  final PageAction action;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final color = action.onPressed == null ? colors.onSurface.withValues(alpha: 0.38) : colors.onSurface;
    return Tooltip(
      message: action.label,
      excludeFromSemantics: true,
      child: Semantics(
        button: true,
        enabled: action.onPressed != null,
        label: action.label,
        child: InkWell(
          onTap: action.onPressed,
          borderRadius: BorderRadius.circular(12),
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 56),
            child: ExcludeSemantics(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(action.icon, color: color),
                  const SizedBox(height: 2),
                  Text(
                    action.shortLabel,
                    textAlign: TextAlign.center,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    textScaler: MediaQuery.textScalerOf(context).clamp(maxScaleFactor: 1.3),
                    style: Theme.of(context).textTheme.labelMedium?.copyWith(color: color),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Actions beside the pages on a wide screen, in groups.
class ActionSidePanel extends StatelessWidget {
  const ActionSidePanel({super.key, required this.heading, required this.groups});
  final String heading;
  final List<List<PageAction>> groups;

  @override
  Widget build(BuildContext context) => SizedBox(
    width: 232,
    child: Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Semantics(
                liveRegion: true,
                child: Text(heading, style: Theme.of(context).textTheme.titleSmall),
              ),
            ),
            for (final (index, group) in groups.indexed) ...[
              if (index > 0) const Divider(),
              for (final action in group)
                TextButton.icon(
                  onPressed: action.onPressed,
                  icon: Icon(action.icon, size: 24),
                  label: Text(action.label),
                  style: TextButton.styleFrom(
                    minimumSize: const Size.fromHeight(48),
                    alignment: AlignmentDirectional.centerStart,
                    foregroundColor: Theme.of(context).colorScheme.onSurface,
                  ),
                ),
            ],
          ],
        ),
      ),
    ),
  );
}

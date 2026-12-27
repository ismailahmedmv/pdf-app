import 'package:material_ui/material_ui.dart';

/// A button for changing pages. Greyed out when [onPressed] is null.
class PageAction {
  const PageAction({
    required this.label,
    required this.icon,
    required this.onPressed,
    String? shortLabel,
    this.buttonKey,
  }) : shortLabel = shortLabel ?? label;

  final String label;

  /// For a narrow screen. The tooltip has the full label.
  final String shortLabel;
  final IconData icon;
  final VoidCallback? onPressed;

  /// To find out where the button is.
  final GlobalKey? buttonKey;
}

/// Actions at the bottom of a phone or a tablet, in as few rows as they fit in.
class ActionBar extends StatelessWidget {
  const ActionBar({super.key, required this.actions, required this.hasShortLabels, this.hint});
  final List<PageAction> actions;
  final bool hasShortLabels;

  /// A line of help above the buttons.
  final String? hint;

  static const _padding = 4.0;

  @override
  Widget build(BuildContext context) {
    // The icons say most, and larger letters would leave no room for the pages.
    final scaler = MediaQuery.textScalerOf(context).clamp(maxScaleFactor: 1.3);
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: _padding, vertical: 2),
          child: LayoutBuilder(
            builder: (context, constraints) {
              final narrowest = (hasShortLabels ? 56 : 84) * scaler.scale(1);
              var rows = 1;
              while (constraints.maxWidth / (actions.length / rows).ceil() < narrowest) {
                rows++;
              }
              final perRow = (actions.length / rows).ceil();
              return Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (hint case final hint?)
                    Padding(
                      padding: const EdgeInsets.fromLTRB(12, 8, 12, 0),
                      child: Text(
                        hint,
                        textAlign: TextAlign.center,
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                    ),
                  for (var start = 0; start < actions.length; start += perRow)
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        for (final action in actions.skip(start).take(perRow))
                          Expanded(
                            child: _BarButton(
                              key: action.buttonKey,
                              action: action,
                              text: hasShortLabels ? action.shortLabel : action.label,
                              scaler: scaler,
                            ),
                          ),
                      ],
                    ),
                ],
              );
            },
          ),
        ),
      ),
    );
  }
}

class _BarButton extends StatelessWidget {
  const _BarButton({super.key, required this.action, required this.text, required this.scaler});
  final PageAction action;
  final String text;
  final TextScaler scaler;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final color = action.onPressed == null
        ? colors.onSurface.withValues(alpha: 0.38)
        : colors.onSurfaceVariant;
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
            constraints: const BoxConstraints(minHeight: 60),
            child: ExcludeSemantics(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                spacing: 4,
                children: [
                  Icon(action.icon, color: color),
                  Text(
                    text,
                    textAlign: TextAlign.center,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    textScaler: scaler,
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

/// Actions below each other, in the panel of a computer.
class ActionList extends StatelessWidget {
  const ActionList({super.key, required this.actions});
  final List<PageAction> actions;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      for (final action in actions)
        TextButton.icon(
          key: action.buttonKey,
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
  );
}

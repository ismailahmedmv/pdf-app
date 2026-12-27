import 'package:material_ui/material_ui.dart';

/// An icon with its label underneath.
class ToolButton extends StatelessWidget {
  const ToolButton({super.key, required this.icon, required this.label, required this.onPressed});
  final IconData icon;
  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final color = theme.colorScheme.onSurfaceVariant;
    return MergeSemantics(
      child: Semantics(
        button: true,
        child: InkWell(
          onTap: onPressed,
          borderRadius: BorderRadius.circular(12),
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 56, minWidth: 48),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 8),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                spacing: 4,
                children: [
                  Icon(icon, color: color),
                  // Never in two lines, which would break words.
                  FittedBox(
                    fit: BoxFit.scaleDown,
                    child: Text(label, style: theme.textTheme.labelMedium?.copyWith(color: color)),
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

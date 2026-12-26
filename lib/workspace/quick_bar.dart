import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../tools/document_tools.dart';
import 'button_in_use.dart';
import 'file_controller.dart';

/// The most used tools, at the bottom of a phone.
class QuickBar extends StatelessWidget {
  const QuickBar({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final buttons = [
      for (final quick in QuickTool.values)
        _ToolButton(
          icon: quick.icon,
          label: quick.shortLabel,
          onPressed: () => controller.open(quick.tool, start: quick),
        ),
      _ToolButton(icon: Icons.handyman_outlined, label: 'All tools', onPressed: controller.toggleAllTools),
    ];
    // Large letters need two rows.
    final isOneRow = MediaQuery.sizeOf(context).width >= MediaQuery.textScalerOf(context).scale(270);
    final perRow = isOneRow ? buttons.length : buttons.length ~/ 2;
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.all(4),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              for (var start = 0; start < buttons.length; start += perRow)
                Row(
                  children: [for (final button in buttons.skip(start).take(perRow)) Expanded(child: button)],
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// The same tools beside the pages of a wide screen.
class FloatingQuickBar extends StatelessWidget {
  const FloatingQuickBar({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainerLow,
      elevation: 3,
      borderRadius: BorderRadius.circular(28),
      clipBehavior: Clip.antiAlias,
      child: Padding(
        padding: const EdgeInsets.all(4),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              if (isComputer)
                _button(
                  context,
                  // The arrow of a mouse, which points the other way.
                  Transform.flip(flipX: true, child: const Icon(Icons.near_me_outlined)),
                  'Read and select text',
                  isSelected: controller.tool?.isPanel ?? true,
                  onPressed: controller.finishTool,
                ),
              for (final quick in QuickTool.values)
                _button(
                  context,
                  Icon(quick.icon),
                  quick.label,
                  isSelected: controller.quickTool == quick,
                  onPressed: () => controller.open(quick.tool, start: quick),
                ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _button(
    BuildContext context,
    Widget icon,
    String label, {
    required bool isSelected,
    required VoidCallback onPressed,
  }) => IconButton(
    tooltip: label,
    icon: icon,
    isSelected: isSelected,
    style: styleInUse(context, isInUse: isSelected),
    onPressed: onPressed,
  );
}

/// An icon with its label underneath.
class _ToolButton extends StatelessWidget {
  const _ToolButton({required this.icon, required this.label, required this.onPressed});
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

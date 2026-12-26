import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../reader/tool_button.dart';
import '../tools/document_tools.dart';
import 'file_controller.dart';

/// The most used tools, at the bottom of a phone.
class QuickBar extends StatelessWidget {
  const QuickBar({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 4),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (final quick in QuickTool.values)
                Expanded(
                  child: ToolButton(
                    icon: quick.icon,
                    label: quick.shortLabel,
                    onPressed: () => controller.open(quick.tool, start: quick),
                  ),
                ),
              Expanded(
                child: ToolButton(
                  icon: Icons.handyman_outlined,
                  label: 'All tools',
                  onPressed: controller.toggleAllTools,
                ),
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
                  Icons.near_me_outlined,
                  'Read and select text',
                  controller.quickTool == null,
                  () {
                    controller.finishTool();
                  },
                ),
              for (final quick in QuickTool.values)
                _button(context, quick.icon, quick.label, controller.quickTool == quick, () {
                  controller.open(quick.tool, start: quick);
                }),
            ],
          ),
        ),
      ),
    );
  }

  Widget _button(BuildContext context, IconData icon, String label, bool isSelected, VoidCallback onPressed) {
    final colors = Theme.of(context).colorScheme;
    return IconButton(
      tooltip: label,
      icon: Icon(icon),
      isSelected: isSelected,
      style: isSelected
          ? IconButton.styleFrom(
              backgroundColor: colors.secondaryContainer,
              foregroundColor: colors.onSecondaryContainer,
            )
          : null,
      onPressed: onPressed,
    );
  }
}

import 'dart:math';

import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'button_in_use.dart';
import 'file_controller.dart';
import 'tool_button.dart';

/// The most used tools, at the bottom of a phone.
class QuickBar extends StatelessWidget {
  const QuickBar({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final buttons = [
      for (final quick in QuickTool.values)
        ToolButton(
          icon: quick.icon,
          label: quick.shortLabel(context.words),
          onPressed: () => controller.open(quick.tool, start: quick),
        ),
      ToolButton(
        icon: Icons.handyman_outlined,
        label: context.words.allTools,
        onPressed: controller.toggleAllTools,
      ),
    ];
    // Large letters need two rows, and so do fingers on a small phone. One that lies on its side has no room for two.
    final Size(:width, :height) = MediaQuery.sizeOf(context);
    final perButton = height < 400 ? 48.0 : max(48.0, 45 * MediaQuery.textScalerOf(context).scale(1));
    final isOneRow = width - 8 >= perButton * buttons.length;
    final perRow = isOneRow ? buttons.length : (buttons.length / 2).ceil();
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
                  context.words.readAndSelect,
                  isSelected: controller.tool?.isPanel ?? true,
                  onPressed: controller.finishTool,
                ),
              for (final quick in QuickTool.values)
                _button(
                  context,
                  Icon(quick.icon),
                  quick.label(context.words),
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

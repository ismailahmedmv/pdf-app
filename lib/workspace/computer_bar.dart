import 'package:material_ui/material_ui.dart';

import '../files/file_service.dart';
import '../reader/reader_menu.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'button_in_use.dart';
import 'file_controller.dart';

/// The bar above an open file on a computer.
class ComputerBar extends StatelessWidget {
  const ComputerBar({super.key});

  /// How much room a button with [label] takes, with its icon and the space around them.
  static double _widthOf(BuildContext context, String label) {
    final text = TextPainter(
      text: TextSpan(text: label, style: Theme.of(context).textTheme.labelLarge),
      textScaler: MediaQuery.textScalerOf(context),
      textDirection: Directionality.of(context),
    )..layout();
    final width = text.width;
    text.dispose();
    return width + 72;
  }

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final colors = Theme.of(context).colorScheme;
    final isChanged = controller.file.isChanged || (controller.work?.hasChanges ?? false);
    final words = context.words;
    final save = controller.saveLabel(words);
    final tools = [arrangeTool, editTool, signTool];
    // The tools at the left lose their labels first, then the button to save. Dhivehi words need more room than English.
    const icon = 48.0;
    final width = MediaQuery.sizeOf(context).width;
    final others = 20 + icon * (fileService.canShare ? 6 : 5);
    final hasSaveLabel = width >= others + icon * (1 + tools.length) + _widthOf(context, save);
    final labels = [words.allTools, for (final shown in tools) shown.label(words), save];
    final hasLabels = width >= labels.fold(others, (sum, label) => sum + _widthOf(context, label));
    Widget tool(IconData icon, String label, bool isOpen, VoidCallback onPressed) {
      final style =
          styleInUse(context, isInUse: isOpen) ?? TextButton.styleFrom(foregroundColor: colors.onSurface);
      return Semantics(
        selected: isOpen,
        child: hasLabels
            ? TextButton.icon(onPressed: onPressed, style: style, icon: Icon(icon), label: Text(label))
            : IconButton(tooltip: label, style: style, icon: Icon(icon), onPressed: onPressed),
      );
    }

    final onSave = controller.savesInPanel ? null : controller.saveCopy;
    const saveIcon = Icon(Icons.save_alt);
    return Material(
      color: colors.surface,
      child: Container(
        decoration: BoxDecoration(
          border: Border(bottom: BorderSide(color: colors.outlineVariant)),
        ),
        constraints: const BoxConstraints(minHeight: 56),
        padding: const EdgeInsets.symmetric(horizontal: 8),
        child: Row(
          children: [
            tool(
              Icons.handyman_outlined,
              words.allTools,
              controller.showsAllTools,
              controller.toggleAllTools,
            ),
            for (final shown in tools)
              tool(shown.icon, shown.label(words), controller.tool == shown, () => controller.open(shown)),
            const Spacer(),
            IconButton(
              tooltip: words.undo,
              icon: const Icon(Icons.undo),
              onPressed: controller.canUndo ? controller.undo : null,
            ),
            IconButton(
              tooltip: words.redo,
              icon: const Icon(Icons.redo),
              onPressed: controller.canRedo ? controller.redo : null,
            ),
            IconButton(tooltip: words.search, icon: const Icon(Icons.search), onPressed: controller.search),
            IconButton(
              tooltip: words.print,
              icon: const Icon(Icons.print_outlined),
              onPressed: controller.print,
            ),
            if (fileService.canShare)
              Builder(
                builder: (context) => IconButton(
                  tooltip: words.share,
                  icon: const Icon(Icons.share_outlined),
                  onPressed: controller.savesInPanel ? null : () => controller.share(context),
                ),
              ),
            const SizedBox(width: 4),
            if (hasSaveLabel)
              isChanged
                  ? FilledButton.icon(onPressed: onSave, icon: saveIcon, label: Text(save))
                  : OutlinedButton.icon(onPressed: onSave, icon: saveIcon, label: Text(save))
            else
              isChanged
                  ? IconButton.filled(tooltip: save, onPressed: onSave, icon: saveIcon)
                  : IconButton.outlined(tooltip: save, onPressed: onSave, icon: saveIcon),
            const MoreButton(),
          ],
        ),
      ),
    );
  }
}

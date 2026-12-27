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

  /// Narrower than this, with letters of the usual size, the tools at the left show only their icons.
  static const _roomForLabels = 920.0;

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final colors = Theme.of(context).colorScheme;
    final isChanged = controller.file.isChanged || (controller.work?.hasChanges ?? false);
    final scale = MediaQuery.textScalerOf(context).scale(1);
    final hasLabels = MediaQuery.sizeOf(context).width >= _roomForLabels * scale;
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

    final words = context.words;
    final save = Text(hasLabels ? words.saveCopy : words.save);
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
            for (final shown in [arrangeTool, signTool])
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
            isChanged
                ? FilledButton.icon(
                    onPressed: controller.savesInPanel ? null : controller.saveCopy,
                    icon: const Icon(Icons.save_alt),
                    label: save,
                  )
                : OutlinedButton.icon(
                    onPressed: controller.savesInPanel ? null : controller.saveCopy,
                    icon: const Icon(Icons.save_alt),
                    label: save,
                  ),
            const MoreButton(),
          ],
        ),
      ),
    );
  }
}

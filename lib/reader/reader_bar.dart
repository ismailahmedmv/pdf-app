import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../files/file_service.dart';
import '../words/name_text.dart';
import '../words/words.dart';
import '../workspace/button_in_use.dart';
import '../workspace/file_controller.dart';
import 'find_place.dart';
import 'reader_menu.dart';

/// The bar above the pages of a phone or a tablet.
class ReaderBar extends StatelessWidget implements PreferredSizeWidget {
  const ReaderBar({super.key, required this.reader});
  final ReaderActions reader;

  /// Whether there is room for more of the button to save than its icon, and for some of the name of the file.
  static bool _hasRoomForSave(BuildContext context, {required bool isTablet}) {
    final forText = MediaQuery.textScalerOf(context).scale(1);
    // A tablet has more buttons, and one of them has text too.
    return MediaQuery.sizeOf(context).width >= (isTablet ? 380 + 320 * forText : 360 * forText);
  }

  @override
  Size get preferredSize => const Size.fromHeight(kToolbarHeight);

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final isTablet = ScreenKind.of(context) == ScreenKind.tablet;
    final file = controller.file;
    final list = controller.sideList;
    final words = context.words;
    final save = controller.saveLabel(words);
    Widget panelButton(String label, SideList opens, {required bool isOpen}) => IconButton(
      tooltip: label,
      icon: Icon(opens.icon),
      isSelected: isOpen,
      style: styleInUse(context, isInUse: isOpen),
      onPressed: () => controller.showSideList(isOpen ? null : opens),
    );
    return AppBar(
      leading: IconButton(
        tooltip: words.back,
        icon: const Icon(Icons.arrow_back),
        onPressed: controller.closeFile,
      ),
      titleSpacing: 0,
      title: NameText(file.file.nameWithoutExtension, style: Theme.of(context).textTheme.titleMedium),
      actions: [
        if (isTablet) ...[
          Semantics(
            selected: controller.showsAllTools,
            child: TextButton.icon(
              onPressed: controller.toggleAllTools,
              style:
                  styleInUse(context, isInUse: controller.showsAllTools) ??
                  TextButton.styleFrom(foregroundColor: Theme.of(context).colorScheme.onSurface),
              icon: const Icon(Icons.handyman_outlined),
              label: Text(words.allTools),
            ),
          ),
          panelButton(words.comments, SideList.comments, isOpen: list == SideList.comments),
          panelButton(
            words.contentsPagesBookmarks,
            SideList.contents,
            isOpen: list != null && list != SideList.comments,
          ),
        ] else if (!file.isChanged)
          IconButton(
            tooltip: words.comments,
            icon: const Icon(Icons.forum_outlined),
            onPressed: () => showComments(context, reader),
          ),
        IconButton(tooltip: words.search, icon: const Icon(Icons.search), onPressed: reader.search),
        if (fileService.canShare)
          Builder(
            builder: (context) => IconButton(
              tooltip: words.share,
              icon: const Icon(Icons.share_outlined),
              onPressed: () => controller.share(context),
            ),
          ),
        if (file.isChanged)
          _hasRoomForSave(context, isTablet: isTablet)
              ? FilledButton(
                  onPressed: controller.saveCopy,
                  style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 16)),
                  child: Text(save),
                )
              : IconButton.filled(
                  tooltip: save,
                  // The bar has a colour of its own for icons, which cannot be seen on a filled button.
                  style: IconButton.styleFrom(foregroundColor: Theme.of(context).colorScheme.onPrimary),
                  icon: const Icon(Icons.save_alt),
                  onPressed: controller.saveCopy,
                ),
        const MoreButton(),
      ],
    );
  }
}

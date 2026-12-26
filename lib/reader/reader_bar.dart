import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../files/file_service.dart';
import '../workspace/file_controller.dart';
import 'dark_pages.dart';
import 'find_place.dart';
import 'reader_menu.dart';

/// The bar above the pages of a phone or a tablet.
class ReaderBar extends StatelessWidget implements PreferredSizeWidget {
  const ReaderBar({super.key, required this.reader, required this.lightPages});
  final ReaderActions reader;
  final LightPages lightPages;

  @override
  Size get preferredSize => const Size.fromHeight(kToolbarHeight);

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final isTablet = ScreenKind.of(context) == ScreenKind.tablet;
    final file = controller.file;
    void toggle(SideList list) => controller.showSideList(controller.sideList == list ? null : list);
    return AppBar(
      leading: IconButton(
        tooltip: 'Back',
        icon: const Icon(Icons.arrow_back),
        onPressed: controller.closeFile,
      ),
      titleSpacing: 0,
      title: Text(file.file.nameWithoutExtension, style: Theme.of(context).textTheme.titleMedium),
      actions: [
        if (isTablet) ...[
          TextButton.icon(
            onPressed: controller.toggleAllTools,
            icon: const Icon(Icons.handyman_outlined),
            label: const Text('All tools'),
          ),
          IconButton(
            tooltip: 'Comments',
            icon: const Icon(Icons.forum_outlined),
            onPressed: () => toggle(SideList.comments),
          ),
          IconButton(
            tooltip: 'Contents, pages and bookmarks',
            icon: const Icon(Icons.format_list_bulleted),
            onPressed: () => controller.sideList == null || controller.sideList == SideList.comments
                ? toggle(SideList.contents)
                : controller.showSideList(null),
          ),
        ] else if (!file.isChanged)
          IconButton(
            tooltip: 'Comments',
            icon: const Icon(Icons.forum_outlined),
            onPressed: () => showComments(context, reader),
          ),
        IconButton(tooltip: 'Search', icon: const Icon(Icons.search), onPressed: reader.search),
        if (fileService.canShare)
          Builder(
            builder: (context) => IconButton(
              tooltip: 'Share',
              icon: const Icon(Icons.share_outlined),
              onPressed: () => controller.share(context),
            ),
          ),
        if (file.isChanged)
          FilledButton(
            onPressed: controller.saveCopy,
            style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 16)),
            child: const Text('Save'),
          ),
        MoreButton(reader: reader, lightPages: lightPages),
      ],
    );
  }
}

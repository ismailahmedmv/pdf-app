import 'package:material_ui/material_ui.dart';

import '../tools/document_tools.dart';
import '../workspace/file_controller.dart';
import '../workspace/side_lists.dart';
import 'dark_pages.dart';

/// Contents, pages and bookmarks on a phone.
Future<void> showFindPlace(BuildContext context, ReaderActions reader, {LightPages? lightPages}) {
  const lists = [SideList.contents, SideList.pages, SideList.bookmarks];
  return _showSheet(
    context,
    title: 'Find your place',
    child: DefaultTabController(
      length: lists.length,
      child: Column(
        children: [
          TabBar(
            isScrollable: true,
            tabAlignment: TabAlignment.center,
            tabs: [for (final list in lists) Tab(text: list.label)],
          ),
          Expanded(
            child: Builder(
              builder: (context) => TabBarView(
                children: [
                  for (final list in lists)
                    SideListView(
                      list: list,
                      pages: reader.pages,
                      lightPages: lightPages,
                      onOpened: () => Navigator.pop(context),
                    ),
                ],
              ),
            ),
          ),
        ],
      ),
    ),
  );
}

/// The comments in the file on a phone.
Future<void> showComments(BuildContext context, ReaderActions reader) {
  final controller = FileController.of(context);
  return _showSheet(
    context,
    title: 'Comments',
    child: Builder(
      builder: (context) => Column(
        children: [
          Expanded(
            child: SideListView(
              list: SideList.comments,
              pages: reader.pages,
              onOpened: () => Navigator.pop(context),
            ),
          ),
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: FilledButton.icon(
                onPressed: () {
                  Navigator.pop(context);
                  controller.open(commentTool, start: QuickTool.note);
                },
                icon: const Icon(Icons.add),
                label: const Text('Add a comment'),
              ),
            ),
          ),
        ],
      ),
    ),
  );
}

/// A sheet has its own place in the tree, so it needs the controller handed over.
Future<void> _showSheet(BuildContext context, {required String title, required Widget child}) {
  final controller = FileController.of(context);
  return showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    showDragHandle: true,
    builder: (context) => FileScope(
      controller: controller,
      state: controller.file,
      child: FractionallySizedBox(
        heightFactor: 0.75,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsetsDirectional.only(start: 24, end: 8),
              child: Row(
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text(title, style: Theme.of(context).textTheme.titleMedium),
                    ),
                  ),
                  IconButton(
                    tooltip: 'Close',
                    icon: const Icon(Icons.close),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
            Expanded(child: child),
          ],
        ),
      ),
    ),
  );
}

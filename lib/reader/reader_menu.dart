import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../read_aloud/read_aloud_bar.dart';
import '../tools/document_tools.dart';
import '../workspace/file_controller.dart';
import '../workspace/side_lists.dart';
import 'dark_pages.dart';
import 'find_place.dart';
import 'reader_dialogs.dart';

/// Everything about the open file that has no button of its own.
class MoreButton extends StatelessWidget {
  const MoreButton({super.key, required this.reader, this.lightPages});

  /// Null while a tool shows its own pages.
  final ReaderActions? reader;
  final LightPages? lightPages;

  List<_Choice?> _choices(BuildContext context) {
    final controller = FileController.of(context);
    final kind = ScreenKind.of(context);
    final file = controller.file;
    final reading = file.reading;
    final reader = this.reader;
    final page = reader?.pages.page.value;
    final allowsPrinting = file.facts?.allowsPrinting ?? true;
    return [
      if (kind == ScreenKind.phone && file.canUndo)
        _Choice(Icons.undo, 'Undo the last change', controller.undo),
      if (kind == ScreenKind.phone && file.canRedo) _Choice(Icons.redo, 'Redo', controller.redo),
      if (reader != null) ...[
        _Choice(Icons.tune, 'View settings', () => showViewSettings(context, reader)),
        if (kind == ScreenKind.phone) ...[
          _Choice(
            Icons.format_list_bulleted,
            'Contents, pages and bookmarks',
            () => showFindPlace(context, reader, lightPages: reading.darkPages ? lightPages : null),
          ),
          if (file.isChanged) _Choice(Icons.forum_outlined, 'Comments', () => showComments(context, reader)),
        ],
        reading.bookmarkOn(page!) == null
            ? _Choice(
                Icons.bookmark_add_outlined,
                'Bookmark this page',
                () => editBookmark(context, file, page),
              )
            : _Choice(Icons.bookmark, 'Change this bookmark', () => editBookmark(context, file, page)),
        if (canReadAloud) _Choice(Icons.volume_up_outlined, 'Read aloud', reader.toggleReadAloud),
        null,
      ],
      if (kind != ScreenKind.computer) ...[
        if (!file.isChanged || kind == ScreenKind.tablet)
          _Choice(Icons.save_alt, 'Save a copy', controller.saveCopy),
        _Choice(
          Icons.print_outlined,
          'Print',
          controller.print,
          whyNot: allowsPrinting ? null : printingNotAllowed,
        ),
      ],
      _Choice(shrinkTool.icon, shrinkTool.label, () => controller.open(shrinkTool)),
      _Choice(protectTool.icon, protectTool.label, () => controller.open(protectTool)),
    ];
  }

  Future<void> _showSheet(BuildContext context) async {
    final choices = _choices(context);
    final name = FileController.of(context).file.file.name;
    final chosen = await showModalBottomSheet<VoidCallback>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      showDragHandle: true,
      builder: (context) => ListView(
        shrinkWrap: true,
        padding: const EdgeInsets.only(bottom: 16),
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 0, 24, 8),
            child: Semantics(header: true, child: Text(name, style: Theme.of(context).textTheme.titleMedium)),
          ),
          for (final choice in choices)
            choice == null
                ? const Divider()
                : ListTile(
                    contentPadding: const EdgeInsets.symmetric(horizontal: 24),
                    enabled: choice.whyNot == null,
                    leading: Icon(choice.icon),
                    title: Text(choice.label),
                    subtitle: choice.whyNot == null ? null : Text(choice.whyNot!),
                    onTap: () => Navigator.pop(context, choice.action),
                  ),
        ],
      ),
    );
    chosen?.call();
  }

  @override
  Widget build(BuildContext context) {
    if (ScreenKind.of(context) == ScreenKind.phone) {
      return IconButton(
        tooltip: 'More',
        icon: const Icon(Icons.more_vert),
        onPressed: () => _showSheet(context),
      );
    }
    return PopupMenuButton<VoidCallback>(
      tooltip: 'More',
      onSelected: (action) => action(),
      itemBuilder: (_) => [
        for (final choice in _choices(context))
          choice == null
              ? const PopupMenuDivider()
              : PopupMenuItem(
                  value: choice.action,
                  enabled: choice.whyNot == null,
                  child: ListTile(
                    enabled: choice.whyNot == null,
                    leading: Icon(choice.icon),
                    title: Text(choice.label),
                    subtitle: choice.whyNot == null ? null : Text(choice.whyNot!),
                  ),
                ),
      ],
    );
  }
}

class _Choice {
  const _Choice(this.icon, this.label, this.action, {this.whyNot});
  final IconData icon;
  final String label;
  final VoidCallback action;

  /// Greyed out with this reason, unless null.
  final String? whyNot;
}

/// How pages are shown: a sheet on a phone, and a window elsewhere.
Future<void> showViewSettings(BuildContext context, ReaderActions reader) {
  final reading = FileController.of(context).file.reading;
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: reading,
    builder: (context, _) => SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsetsDirectional.only(start: 8),
            child: Row(
              children: [
                Expanded(
                  child: Semantics(
                    header: true,
                    child: Text('View settings', style: Theme.of(context).textTheme.titleMedium),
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
          RadioGroup<bool>(
            groupValue: reading.onePage,
            onChanged: (onePage) => reader.showOnePage(onePage!),
            child: const Column(
              children: [
                RadioListTile(
                  value: false,
                  title: Text('Scroll all pages'),
                  subtitle: Text('Pages follow each other'),
                ),
                RadioListTile(
                  value: true,
                  title: Text('One page at a time'),
                  subtitle: Text('Each page fits the window'),
                ),
              ],
            ),
          ),
          SwitchListTile(
            secondary: const Icon(Icons.dark_mode_outlined),
            title: const Text('Dark pages'),
            subtitle: const Text('The page and the bars go dark'),
            value: reading.darkPages,
            onChanged: reading.setDarkPages,
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () {
              Navigator.pop(context);
              reader.fit();
            },
            icon: const Icon(Icons.fit_screen_outlined),
            label: Text(reading.onePage ? 'Fit the page' : 'Fit to width'),
          ),
        ],
      ),
    ),
  );
  if (ScreenKind.of(context) == ScreenKind.phone) {
    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      showDragHandle: true,
      builder: build,
    );
  }
  return showDialog<void>(
    context: context,
    builder: (context) => Dialog(
      alignment: AlignmentDirectional.topEnd,
      insetPadding: const EdgeInsets.all(16),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 360),
        child: Padding(padding: const EdgeInsets.only(top: 8), child: build(context)),
      ),
    ),
  );
}

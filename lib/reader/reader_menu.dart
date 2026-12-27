import '../core/close_page.dart';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../read_aloud/read_aloud_bar.dart';
import '../tools/document_tools.dart';
import '../workspace/file_controller.dart';
import '../workspace/side_lists.dart';
import '../workspace/working_file.dart';
import 'find_place.dart';
import 'one_page_view.dart';
import 'reader_dialogs.dart';

/// Everything about the open file that has no button of its own.
class MoreButton extends StatelessWidget {
  const MoreButton({super.key});

  /// Null is a line between two groups.
  List<_Choice?> _choices(BuildContext context) {
    final controller = FileController.of(context);
    final kind = ScreenKind.of(context);
    final isPhone = kind == ScreenKind.phone;
    final file = controller.file;
    // There is none while a tool shows its own pages.
    final reader = controller.reader;
    final allowsPrinting = file.facts?.allowsPrinting ?? true;
    final look = [
      if (reader != null)
        _Choice(
          Icons.tune,
          'View settings',
          () => showViewSettings(reader.context, reader),
          note: isPhone ? 'Scrolling, dark pages, fit' : 'One page, dark pages, fit',
        ),
    ];
    final place = [
      if (reader != null) ...[
        _bookmarkChoice(reader.context, file, reader.pages.page.value),
        _Choice(
          Icons.volume_up_outlined,
          'Read aloud',
          reader.toggleReadAloud,
          isPossible: canReadAloud,
          note: canReadAloud
              ? null
              : kIsWeb
              ? 'Not in this browser'
              : 'Not on Linux',
        ),
      ],
    ];
    return [
      if (kind != ScreenKind.computer) ...[
        if (file.canUndo) _Choice(Icons.undo, 'Undo the last change', controller.undo),
        if (file.canRedo) _Choice(Icons.redo, 'Redo', controller.redo),
      ],
      if (isPhone) ...[
        ...look,
        if (reader != null) ...[
          _Choice(
            Icons.format_list_bulleted,
            'Contents, pages and bookmarks',
            () => showFindPlace(reader.context, reader),
          ),
          if (file.isChanged)
            _Choice(Icons.forum_outlined, 'Comments', () => showComments(reader.context, reader)),
        ],
        ...place,
      ] else ...[
        if (controller.canHaveStar)
          _Choice(
            controller.isStarred ? Icons.star : Icons.star_border,
            controller.isStarred ? 'Remove star' : 'Add star',
            controller.toggleStar,
          ),
        ...place,
        ...look,
      ],
      if (reader != null || controller.canHaveStar) null,
      if (kind != ScreenKind.computer) ...[
        if (!file.isChanged) _Choice(Icons.save_alt, 'Save a copy', controller.saveCopy),
        _Choice(
          Icons.print_outlined,
          'Print',
          controller.print,
          isPossible: allowsPrinting,
          note: allowsPrinting ? null : printingNotAllowed,
        ),
      ],
      for (final tool in [shrinkTool, protectTool])
        _Choice(tool.icon, tool.label, () => controller.open(tool)),
    ];
  }

  static _Choice _bookmarkChoice(BuildContext context, WorkingFile file, int page) {
    final hasBookmark = file.reading.bookmarkOn(page) != null;
    return _Choice(
      hasBookmark ? Icons.bookmark : Icons.bookmark_border,
      hasBookmark ? 'Change this bookmark' : 'Bookmark this page',
      () => editBookmark(context, file, page),
    );
  }

  Widget _buildTile(BuildContext context, _Choice choice, {VoidCallback? onTap}) => ListTile(
    contentPadding: EdgeInsets.symmetric(horizontal: onTap == null ? 0 : 24),
    enabled: choice.isPossible,
    iconColor: Theme.of(context).colorScheme.primary,
    leading: Icon(choice.icon),
    title: Text(choice.label),
    subtitle: choice.note == null ? null : Text(choice.note!),
    onTap: onTap,
  );

  Future<void> _showSheet(BuildContext context) async {
    final controller = FileController.of(context);
    final choices = _choices(context);
    final chosen = await showModalBottomSheet<VoidCallback>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      showDragHandle: true,
      builder: (context) => SingleChildScrollView(
        padding: const EdgeInsets.only(bottom: 16),
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsetsDirectional.only(start: 24, end: 8, bottom: 8),
              child: Row(
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text(controller.file.file.name, style: Theme.of(context).textTheme.titleMedium),
                    ),
                  ),
                  if (controller.canHaveStar) _StarButton(controller),
                  IconButton(
                    tooltip: 'Close',
                    icon: const Icon(Icons.close),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
            for (final choice in choices)
              choice == null
                  ? const Divider()
                  : _buildTile(context, choice, onTap: () => Navigator.pop(context, choice.action)),
          ],
        ),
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
      position: PopupMenuPosition.under,
      constraints: const BoxConstraints(minWidth: 280, maxWidth: 400),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      clipBehavior: Clip.antiAlias,
      onSelected: (action) => action(),
      itemBuilder: (_) => [
        for (final choice in _choices(context))
          choice == null
              ? const PopupMenuDivider()
              : PopupMenuItem(
                  value: choice.action,
                  enabled: choice.isPossible,
                  child: _buildTile(context, choice),
                ),
      ],
    );
  }
}

class _Choice {
  const _Choice(this.icon, this.label, this.action, {this.note, this.isPossible = true});
  final IconData icon;
  final String label;
  final VoidCallback action;

  /// What is behind it, or why it is not possible.
  final String? note;
  final bool isPossible;
}

/// Gives the open file a star or takes it away, without closing the menu.
class _StarButton extends StatefulWidget {
  const _StarButton(this.controller);
  final FileController controller;

  @override
  State<_StarButton> createState() => _StarButtonState();
}

class _StarButtonState extends State<_StarButton> {
  bool _isBusy = false;

  Future<void> _toggle() async {
    if (_isBusy) return;
    _isBusy = true;
    final isDone = await widget.controller.toggleStar();
    _isBusy = false;
    if (!mounted) return;
    // The reason is below the menu.
    isDone ? setState(() {}) : closePage<void>(context);
  }

  @override
  Widget build(BuildContext context) {
    final isStarred = widget.controller.isStarred;
    return IconButton(
      tooltip: isStarred ? 'Remove star' : 'Add star',
      icon: Icon(isStarred ? Icons.star : Icons.star_border, color: Theme.of(context).colorScheme.primary),
      onPressed: _toggle,
    );
  }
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
            child: Column(
              spacing: 8,
              children: [
                _ViewChoice(
                  onePage: false,
                  title: 'Scroll all pages',
                  subtitle: 'Pages follow each other',
                  isChosen: !reading.onePage,
                ),
                _ViewChoice(
                  onePage: true,
                  title: 'One page at a time',
                  subtitle: pageTurnAxis == Axis.horizontal
                      ? 'Swipe to turn the page'
                      : 'Each page fits the window',
                  isChosen: reading.onePage,
                ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          SwitchListTile(
            secondary: Icon(Icons.dark_mode_outlined, color: Theme.of(context).colorScheme.primary),
            title: const Text('Dark pages'),
            subtitle: const Text('The page and the bars go dark'),
            contentPadding: const EdgeInsets.symmetric(horizontal: 8),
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
  // Below the button that opens it.
  final bars = ScreenKind.of(context) == ScreenKind.computer ? 108.0 : 60.0;
  return showDialog<void>(
    context: context,
    builder: (context) => Dialog(
      alignment: AlignmentDirectional.topEnd,
      insetPadding: EdgeInsets.fromLTRB(16, bars, 16, 16),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 360),
        child: Padding(padding: const EdgeInsets.only(top: 8), child: build(context)),
      ),
    ),
  );
}

class _ViewChoice extends StatelessWidget {
  const _ViewChoice({
    required this.onePage,
    required this.title,
    required this.subtitle,
    required this.isChosen,
  });
  final bool onePage;
  final String title;
  final String subtitle;
  final bool isChosen;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return RadioListTile(
      value: onePage,
      title: Text(title),
      subtitle: Text(subtitle),
      contentPadding: const EdgeInsetsDirectional.only(start: 4, end: 16),
      tileColor: isChosen ? colors.secondaryContainer : colors.surface,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: isChosen
            ? BorderSide(color: colors.primary, width: 2)
            : BorderSide(color: colors.outlineVariant),
      ),
    );
  }
}

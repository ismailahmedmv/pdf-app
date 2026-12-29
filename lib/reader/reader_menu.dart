import '../core/close_page.dart';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../read_aloud/read_aloud_bar.dart';
import '../tools/document_tools.dart';
import '../tools/tool_list.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/file_limits.dart';
import '../workspace/side_lists.dart';
import '../workspace/working_file.dart';
import 'find_place.dart';
import 'one_page_view.dart';

/// Everything about the open file that has no button of its own.
class MoreButton extends StatelessWidget {
  const MoreButton({super.key, this.hasComments = false, this.hasLimits = false});

  /// Whether the comments, or the lock of a limited file, had no room in the bar.
  final bool hasComments;
  final bool hasLimits;

  /// Null is a line between two groups.
  List<_Choice?> _choices(BuildContext context) {
    final controller = FileController.of(context);
    final kind = ScreenKind.of(context);
    final isPhone = kind == ScreenKind.phone;
    final file = controller.file;
    final words = context.words;
    // There is none while a tool shows its own pages.
    final reader = controller.reader;
    // The pages can come anew while the menu is open, as after an undo, and then with another reader.
    VoidCallback inReader(void Function(BuildContext context, ReaderActions reader) action) => () {
      if (controller.reader case final reader?) action(reader.context, reader);
    };
    final facts = file.facts;
    final limitsPrinting = facts != null && facts.isKnown && !facts.allowsPrinting;
    final look = [
      if (reader != null)
        _Choice(
          Icons.tune,
          words.viewSettings,
          inReader(showViewSettings),
          note: isPhone ? words.viewSettingsHintPhone : words.viewSettingsHint,
        ),
    ];
    final place = [
      if (reader != null) ...[
        _bookmarkChoice(words, file, reader.pages.page.value, inReader),
        _Choice(
          Icons.volume_up_outlined,
          words.readAloud,
          inReader((_, reader) => reader.toggleReadAloud()),
          isPossible: canReadAloud,
          note: canReadAloud
              ? null
              : kIsWeb
              ? words.notInBrowser
              : words.notOnLinux,
        ),
      ],
    ];
    // The star keeps a file in that list.
    final needsList = controller.canHaveStar && !file.reading.isRemembered;
    final star = [
      if (needsList)
        _Choice(
          Icons.star_border,
          words.addStar,
          () {},
          isPossible: false,
          note: words.starNeedsList(words.whatAppKeeps),
        )
      else if (controller.canHaveStar && !isPhone)
        _Choice(
          controller.isStarred ? Icons.star : Icons.star_border,
          controller.isStarred ? words.removeStar : words.addStar,
          controller.toggleStar,
        ),
    ];
    return [
      if (hasLimits && reader != null)
        _Choice(
          limitsIcon(file),
          limitsTitle(words, file),
          inReader((context, _) => showLimits(context, controller)),
        ),
      if (kind != ScreenKind.computer) ...[
        if (file.canUndo) _Choice(Icons.undo, words.undoLast, controller.undo),
        if (file.canRedo) _Choice(Icons.redo, words.redo, controller.redo),
      ],
      if (isPhone) ...[
        ...look,
        if (reader != null) ...[
          _Choice(Icons.format_list_bulleted, words.contentsPagesBookmarks, inReader(showFindPlace)),
          if (hasComments) _Choice(Icons.forum_outlined, words.comments, inReader(showComments)),
        ],
        ...place,
        ...star,
      ] else ...[
        ...star,
        ...place,
        ...look,
      ],
      if (reader != null || controller.canHaveStar) null,
      if (kind != ScreenKind.computer) ...[
        if (!file.isChanged) _Choice(Icons.save_alt, words.saveCopy, controller.saveCopy),
        _Choice(
          Icons.print_outlined,
          words.print,
          controller.print,
          note: limitsPrinting ? words.printingNotAllowed : null,
          needsOwner: limitsPrinting,
        ),
      ],
      for (final tool in [shrinkTool, protectTool])
        _Choice(
          tool.icon,
          tool.label(words),
          () => controller.open(tool),
          needsOwner: needsOwner(facts, tool),
        ),
    ];
  }

  static _Choice _bookmarkChoice(
    Words words,
    WorkingFile file,
    int page,
    VoidCallback Function(void Function(BuildContext context, ReaderActions reader)) inReader,
  ) {
    final hasBookmark = file.reading.bookmarkOn(page) != null;
    return _Choice(
      hasBookmark ? Icons.bookmark : Icons.bookmark_border,
      hasBookmark ? words.changeBookmark : words.bookmarkThisPage,
      inReader((context, _) => editBookmark(context, file, page)),
    );
  }

  Widget _buildTile(BuildContext context, _Choice choice, {VoidCallback? onTap}) => ListTile(
    contentPadding: EdgeInsets.symmetric(horizontal: onTap == null ? 0 : 24),
    enabled: choice.isPossible,
    iconColor: Theme.of(context).colorScheme.primary,
    leading: Icon(choice.icon),
    title: Text(choice.label),
    subtitle: choice.note == null ? null : Text(choice.note!),
    trailing: choice.needsOwner ? const OwnerLock() : null,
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
                      child: Text(
                        context.words.apart(controller.file.file.name),
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                    ),
                  ),
                  if (controller.canHaveStar && controller.file.reading.isRemembered) _StarButton(controller),
                  IconButton(
                    tooltip: context.words.close,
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
        tooltip: context.words.more,
        icon: const Icon(Icons.more_vert),
        onPressed: () => _showSheet(context),
      );
    }
    return PopupMenuButton<VoidCallback>(
      tooltip: context.words.more,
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
  const _Choice(
    this.icon,
    this.label,
    this.action, {
    this.note,
    this.isPossible = true,
    this.needsOwner = false,
  });
  final IconData icon;
  final String label;
  final VoidCallback action;

  /// What is behind it, or why it is not possible.
  final String? note;
  final bool isPossible;

  /// Whether it asks for the owner password.
  final bool needsOwner;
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
      tooltip: isStarred ? context.words.removeStar : context.words.addStar,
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
                    child: Text(context.words.viewSettings, style: Theme.of(context).textTheme.titleMedium),
                  ),
                ),
                IconButton(
                  tooltip: context.words.close,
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
                  title: context.words.scrollPages,
                  subtitle: context.words.scrollPagesHint,
                  isChosen: !reading.onePage,
                ),
                _ViewChoice(
                  onePage: true,
                  title: context.words.onePage,
                  subtitle: pageTurnAxis == Axis.horizontal
                      ? context.words.onePageSwipe
                      : context.words.onePageFits,
                  isChosen: reading.onePage,
                ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          SwitchListTile(
            secondary: Icon(Icons.dark_mode_outlined, color: Theme.of(context).colorScheme.primary),
            title: Text(context.words.darkPages),
            subtitle: Text(context.words.darkPagesHint),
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
            label: Text(reading.onePage ? context.words.fitPage : context.words.fitWidth),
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

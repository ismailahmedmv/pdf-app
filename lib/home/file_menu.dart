import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../files/recent_files.dart';
import '../words/words.dart';
import 'file_list.dart';
import 'file_previews.dart';

/// Something to do with a recent file.
class FileAction {
  const FileAction(this.icon, this.label, this.run, {this.note});
  final IconData icon;
  final String label;
  final VoidCallback run;
  final String? note;
}

/// Shows [actions] in a sheet, or in a menu beside the [button] on a computer, and runs the chosen one.
Future<void> showFileMenu(
  BuildContext button,
  RecentFile file, {
  required FilePreviews previews,
  required RecentFiles recentFiles,
  required List<FileAction> actions,
}) async {
  final chosen = ScreenKind.of(button) == ScreenKind.computer
      ? await _showBeside(button, actions)
      : await showModalBottomSheet<FileAction>(
          context: button,
          isScrollControlled: true,
          useSafeArea: true,
          builder: (context) =>
              _FileSheet(file: file, previews: previews, recentFiles: recentFiles, actions: actions),
        );
  chosen?.run();
}

Future<FileAction?> _showBeside(BuildContext button, List<FileAction> actions) {
  final screen = Offset.zero & MediaQuery.sizeOf(button);
  return showMenu<FileAction>(
    context: button,
    position: RelativeRect.fromRect(placeOf(button)!, screen),
    items: [
      for (final action in actions)
        PopupMenuItem(
          value: action,
          child: Row(
            spacing: 12,
            children: [
              Icon(action.icon),
              Flexible(child: Text(action.label)),
            ],
          ),
        ),
    ],
  );
}

/// Where the widget of [context] is on the screen.
Rect? placeOf(BuildContext context) {
  final box = context.findRenderObject() as RenderBox?;
  return box == null || !box.hasSize ? null : box.localToGlobal(Offset.zero) & box.size;
}

class _FileSheet extends StatefulWidget {
  const _FileSheet({
    required this.file,
    required this.previews,
    required this.recentFiles,
    required this.actions,
  });
  final RecentFile file;
  final FilePreviews previews;
  final RecentFiles recentFiles;
  final List<FileAction> actions;

  @override
  State<_FileSheet> createState() => _FileSheetState();
}

class _FileSheetState extends State<_FileSheet> {
  int? _pageCount;
  int _lastPage = 1;

  @override
  void initState() {
    super.initState();
    widget.previews.of(widget.file).then((preview) {
      if (mounted) setState(() => _pageCount = preview?.pageCount);
    });
    _findLastPage();
  }

  Future<void> _findLastPage() async {
    try {
      final page = await widget.recentFiles.lastPage(widget.file);
      if (mounted) setState(() => _lastPage = page);
    } on Object {
      // The menu works without it.
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final words = context.words;
    final facts = [
      if (_pageCount case final count?) words.pageCount(count),
      words.apart(formatSize(widget.file.size)),
      if (widget.file.isLimited) words.limitedFile,
      if (_lastPage > 1) words.lastReadAt(_lastPage),
    ];
    return SafeArea(
      top: false,
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              margin: const EdgeInsets.fromLTRB(16, 0, 16, 8),
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: theme.colorScheme.surfaceContainerHigh,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                spacing: 16,
                children: [
                  FilePicture(file: widget.file, previews: widget.previews, width: 52),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(words.apart(widget.file.name), style: theme.textTheme.titleMedium),
                        Text(facts.join(words.listGap), style: theme.textTheme.bodyMedium),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            for (final action in widget.actions)
              ListTile(
                leading: Icon(action.icon, color: theme.colorScheme.primary),
                title: Text(action.label),
                subtitle: action.note == null ? null : Text(action.note!),
                onTap: () => Navigator.pop(context, action),
              ),
          ],
        ),
      ),
    );
  }
}

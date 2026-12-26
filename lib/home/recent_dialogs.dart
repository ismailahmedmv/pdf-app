import 'package:material_ui/material_ui.dart';

import '../files/recent_files.dart';

/// For a file whose copy was removed behind the app's back.
String goneText(RecentFile file) => '${file.name} is no longer here.';

/// What goes when a file with a star or with bookmarks is removed from the list.
String removeText({required bool isStarred, required int bookmarks}) {
  final parts = [
    'the copy in this app',
    if (isStarred) 'its star',
    'the page where you stopped',
    if (bookmarks == 1) 'your bookmark',
    if (bookmarks > 1) 'your $bookmarks bookmarks',
  ];
  final last = parts.removeLast();
  return 'This removes ${parts.join(', ')} and $last. Your own file stays.';
}

/// Pops with whether to keep the starred files, or with null to change nothing.
class ClearRecentDialog extends StatelessWidget {
  const ClearRecentDialog({super.key, required this.starred});

  /// How many files have a star.
  final int starred;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: const Text('Clear the list of recent files?'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Your own files are not deleted. The copies in this app go, and so do the pages and bookmarks it '
          'remembers.',
        ),
        if (starred > 0) ...[
          const SizedBox(height: 16),
          Text(
            starred == 1
                ? 'One file has a star. You can keep it, with its bookmarks.'
                : '$starred files have a star. You can keep them, with their bookmarks.',
          ),
        ],
      ],
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      if (starred > 0) ...[
        TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Clear everything')),
        FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('Keep starred')),
      ] else
        FilledButton(onPressed: () => Navigator.pop(context, false), child: const Text('Clear the list')),
    ],
  );
}

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../files/reading_memory.dart';
import 'reading_session.dart';

const bookmarksNote =
    'Bookmarks are kept in this ${kIsWeb ? 'browser' : 'app'}. They do not travel with the file.';

/// The person's own bookmarks, and a button for the page in view.
class BookmarkList extends StatelessWidget {
  const BookmarkList({
    super.key,
    required this.session,
    required this.currentPage,
    required this.onOpen,
    required this.onEdit,
    required this.onRemove,
  });

  final ReadingSession session;
  final ValueListenable<int> currentPage;
  final ValueChanged<int> onOpen;

  /// Adds or changes the bookmark on a page.
  final ValueChanged<int> onEdit;
  final ValueChanged<int> onRemove;

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: Listenable.merge([session, currentPage]),
    builder: (context, _) {
      final page = currentPage.value;
      final hasBookmark = session.bookmarkOn(page) != null;
      return ListView(
        padding: const EdgeInsets.only(bottom: 16),
        children: [
          for (final bookmark in session.bookmarks) _buildRow(context, bookmark),
          Align(
            alignment: AlignmentDirectional.centerStart,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: OutlinedButton.icon(
                onPressed: () => onEdit(page),
                icon: Icon(hasBookmark ? Icons.bookmark : Icons.bookmark_add_outlined),
                label: Text(hasBookmark ? 'Change this bookmark' : 'Bookmark page $page'),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Text(bookmarksNote, style: Theme.of(context).textTheme.bodySmall),
          ),
        ],
      );
    },
  );

  Widget _buildRow(BuildContext context, Bookmark bookmark) {
    final label = 'Page ${bookmark.page}';
    return ListTile(
      minTileHeight: 48,
      contentPadding: const EdgeInsetsDirectional.only(start: 16, end: 4),
      leading: Icon(Icons.bookmark, color: Theme.of(context).colorScheme.primary),
      title: Text(
        bookmark.name.isEmpty ? label : bookmark.name,
        maxLines: 3,
        overflow: TextOverflow.ellipsis,
      ),
      subtitle: bookmark.name.isEmpty ? null : Text(label),
      onTap: () => onOpen(bookmark.page),
      trailing: PopupMenuButton<ValueChanged<int>>(
        tooltip: 'Change bookmark on page ${bookmark.page}',
        onSelected: (change) => change(bookmark.page),
        itemBuilder: (_) => [
          PopupMenuItem(value: onEdit, child: const Text('Rename')),
          PopupMenuItem(value: onRemove, child: const Text('Remove')),
        ],
      ),
    );
  }
}

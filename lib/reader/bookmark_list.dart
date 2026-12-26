import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../files/reading_memory.dart';
import 'reading_session.dart';

const bookmarksNote = kIsWeb
    ? 'Bookmarks are kept in this browser, not in the PDF.'
    : 'Bookmarks are kept in this app, not in the PDF.';

/// The person's own bookmarks, and a button for the page in view.
class BookmarkList extends StatelessWidget {
  const BookmarkList({
    super.key,
    required this.session,
    required this.currentPage,
    required this.onOpen,
    required this.onEdit,
  });

  final ReadingSession session;
  final ValueListenable<int> currentPage;
  final ValueChanged<int> onOpen;

  /// Adds or changes the bookmark on a page.
  final ValueChanged<int> onEdit;

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: Listenable.merge([session, currentPage]),
    builder: (context, _) {
      final page = currentPage.value;
      final hasBookmark = session.bookmarkOn(page) != null;
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 0),
            child: FilledButton.tonalIcon(
              onPressed: () => onEdit(page),
              icon: Icon(hasBookmark ? Icons.edit_outlined : Icons.bookmark_add_outlined),
              label: Text(hasBookmark ? 'Change this bookmark' : 'Bookmark page $page'),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(vertical: 8),
              children: [
                const Padding(padding: EdgeInsets.fromLTRB(16, 0, 16, 8), child: Text(bookmarksNote)),
                for (final bookmark in session.bookmarks) _buildRow(bookmark, isHere: bookmark.page == page),
              ],
            ),
          ),
        ],
      );
    },
  );

  Widget _buildRow(Bookmark bookmark, {required bool isHere}) {
    final label = 'Page ${bookmark.page}';
    return ListTile(
      minTileHeight: 48,
      contentPadding: const EdgeInsets.only(left: 16, right: 4),
      selected: isHere,
      title: Text(
        bookmark.name.isEmpty ? label : bookmark.name,
        maxLines: 3,
        overflow: TextOverflow.ellipsis,
      ),
      subtitle: bookmark.name.isEmpty ? null : Text(label),
      onTap: () => onOpen(bookmark.page),
      trailing: IconButton(
        tooltip: 'Change bookmark on page ${bookmark.page}',
        icon: const Icon(Icons.edit_outlined),
        onPressed: () => onEdit(bookmark.page),
      ),
    );
  }
}

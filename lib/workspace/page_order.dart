import '../files/reading_memory.dart';

/// Where the pages of a changed file come from: for each of them its place among the old pages, counted from 0, or null
/// for one that is new.
typedef PageOrder = List<int?>;

/// The place and the bookmarks in [notes], on the same pages after a change. A bookmark goes with its page.
ReadingNotes notesAfter(ReadingNotes notes, PageOrder order) {
  int? newPage(int page) {
    final index = order.indexOf(page - 1);
    return index < 0 ? null : index + 1;
  }

  var result = ReadingNotes(page: newPage(notes.page) ?? notes.page.clamp(1, order.length));
  for (final Bookmark(:page, :name) in notes.bookmarks) {
    if (newPage(page) case final page?) result = result.withBookmark(Bookmark(page, name));
  }
  return result;
}

/// The other way round, for when the change is undone. [before] has the bookmarks of the pages that come back.
ReadingNotes notesBefore(ReadingNotes notes, PageOrder order, ReadingNotes before) {
  int? oldPage(int page) => page > order.length ? null : order[page - 1];

  var result = ReadingNotes(page: (oldPage(notes.page) ?? before.page - 1) + 1);
  for (final bookmark in before.bookmarks) {
    if (!order.contains(bookmark.page - 1)) result = result.withBookmark(bookmark);
  }
  for (final Bookmark(:page, :name) in notes.bookmarks) {
    if (oldPage(page) case final old?) result = result.withBookmark(Bookmark(old + 1, name));
  }
  return result;
}

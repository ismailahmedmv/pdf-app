import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/workspace/page_order.dart';

void main() {
  ReadingNotes notes(int page, Map<int, String> bookmarks) {
    var notes = ReadingNotes(page: page);
    for (final MapEntry(key: page, value: name) in bookmarks.entries) {
      notes = notes.withBookmark(Bookmark(page, name));
    }
    return notes;
  }

  String shown(ReadingNotes notes) =>
      '${notes.page}: ${{for (final bookmark in notes.bookmarks) bookmark.page: bookmark.name}}';

  test('the place and the bookmarks go with their pages', () {
    final before = notes(3, {1: 'Start', 2: 'Middle', 3: 'End'});
    // The last page comes first, the second is gone, and a new one is between.
    const order = [2, null, 0];
    final after = notesAfter(before, order);
    expect(shown(after), '1: {1: End, 3: Start}');
    expect(shown(notesBefore(after, order, before)), shown(before));
  });

  test('what changed after the pages did is kept when they go back', () {
    final before = notes(1, {1: 'Start', 2: 'Middle'});
    const order = [2, null, 0];
    // The bookmark on the first page was taken away, and two were added, one of them on a new page.
    final later = notes(2, {1: 'End', 2: 'New page'});
    expect(shown(notesBefore(later, order, before)), '1: {2: Middle, 3: End}');
  });

  test('a page that is gone leaves the place as near as it can be', () {
    expect(notesAfter(notes(5, {}), [0, 1]).page, 2);
  });
}

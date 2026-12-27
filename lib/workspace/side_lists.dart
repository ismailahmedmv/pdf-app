import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../comment/comment_list.dart';
import '../comment/file_comments.dart';
import '../core/open_document.dart';
import '../files/reading_memory.dart';
import '../reader/bookmark_list.dart';
import '../reader/contents_list.dart';
import '../reader/dark_pages.dart';
import '../reader/page_thumbnails.dart';
import '../reader/reader_dialogs.dart';
import 'file_controller.dart';
import 'pages_handle.dart';
import 'working_file.dart';

/// The contents of a [SideList], for the pages behind [pages].
class SideListView extends StatefulWidget {
  const SideListView({super.key, required this.list, required this.pages, this.onOpened, this.lightPages});
  final SideList list;
  final PagesHandle pages;

  /// After a place was chosen. A sheet closes then.
  final VoidCallback? onOpened;
  final LightPages? lightPages;

  @override
  State<SideListView> createState() => _SideListViewState();
}

class _SideListViewState extends State<SideListView> {
  late Future<List<PdfOutlineNode>> _outline = widget.pages.document.loadOutline();

  @override
  void didUpdateWidget(SideListView old) {
    super.didUpdateWidget(old);
    if (old.pages.document != widget.pages.document) _outline = widget.pages.document.loadOutline();
  }

  void Function(T) _then<T>(void Function(T) open) => (place) {
    widget.onOpened?.call();
    open(place);
  };

  @override
  Widget build(BuildContext context) {
    final file = FileController.of(context).file;
    final pages = widget.pages;
    return switch (widget.list) {
      SideList.contents => ContentsList(
        outline: _outline,
        currentPage: pages.page,
        onOpen: _then(pages.goToDest),
      ),
      SideList.pages => PageThumbnails(
        document: pages.document,
        currentPage: pages.page,
        onOpen: _then(pages.goToPage),
        lightPages: widget.lightPages,
      ),
      SideList.bookmarks => BookmarkList(
        session: file.reading,
        currentPage: pages.page,
        onOpen: _then(pages.goToPage),
        onEdit: (page) => editBookmark(context, file, page),
        onRemove: (page) => _keepBookmark(context, () => file.reading.removeBookmark(page)),
      ),
      SideList.comments => CommentList(
        file: file,
        onOpen: _then(
          FileController.of(context).reader?.showComment ??
              (comment) => showOnPage(pages.viewer, comment.page, comment.bounds),
        ),
      ),
    };
  }
}

/// Lets the person name, change or remove the bookmark on [page].
Future<void> editBookmark(BuildContext context, WorkingFile file, int page) async {
  final reading = file.reading;
  final answer = await showDialog<Object>(
    context: context,
    builder: (context) =>
        BookmarkDialog(page: page, name: reading.bookmarkOn(page)?.name, isKept: reading.isRemembered),
  );
  if (answer == null || !context.mounted) return;
  await _keepBookmark(
    context,
    () => answer is String ? reading.setBookmark(Bookmark(page, answer)) : reading.removeBookmark(page),
  );
}

Future<void> _keepBookmark(BuildContext context, Future<void> Function() change) async {
  try {
    await change();
  } on Object {
    if (context.mounted) {
      showMessage(context, 'This change to your bookmarks could not be kept for next time.');
    }
  }
}

/// Asks for a page and goes there.
Future<void> askForPage(BuildContext context, PagesHandle pages) async {
  final page = await showDialog<int>(
    context: context,
    builder: (context) => GoToPageDialog(pageCount: pages.pageCount),
  );
  if (page != null) pages.goToPage(page);
}

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/side_lists.dart';
import 'dark_pages.dart';
import 'search_results.dart';

/// The contents, the pages and the bookmarks behind three tabs, for a phone and a tablet.
class FindPlace extends StatefulWidget {
  const FindPlace({
    super.key,
    this.list,
    this.onChanged,
    required this.pages,
    this.lightPages,
    this.onOpened,
  });

  /// The one in view. Null when it is of no interest to others.
  final SideList? list;

  /// The person has chosen another one.
  final ValueChanged<SideList>? onChanged;
  final PagesHandle pages;
  final LightPages? lightPages;

  /// See [SideListView.onOpened].
  final VoidCallback? onOpened;

  @override
  State<FindPlace> createState() => _FindPlaceState();
}

class _FindPlaceState extends State<FindPlace> with SingleTickerProviderStateMixin {
  static const _lists = [SideList.contents, SideList.pages, SideList.bookmarks];

  late final _tabs = TabController(length: _lists.length, initialIndex: _index, vsync: this);

  int get _index => widget.list == null ? 0 : _lists.indexOf(widget.list!);

  @override
  void initState() {
    super.initState();
    _tabs.addListener(() {
      if (!_tabs.indexIsChanging && _tabs.index != _index) widget.onChanged?.call(_lists[_tabs.index]);
    });
  }

  @override
  void didUpdateWidget(FindPlace old) {
    super.didUpdateWidget(old);
    if (old.list != widget.list) _tabs.animateTo(_index);
  }

  @override
  void dispose() {
    _tabs.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Column(
      children: [
        Container(
          margin: const EdgeInsets.fromLTRB(12, 0, 12, 8),
          decoration: ShapeDecoration(
            shape: StadiumBorder(side: BorderSide(color: colors.outlineVariant)),
          ),
          child: TabBar(
            controller: _tabs,
            dividerHeight: 0,
            indicatorSize: TabBarIndicatorSize.tab,
            indicator: ShapeDecoration(shape: const StadiumBorder(), color: colors.secondaryContainer),
            splashBorderRadius: BorderRadius.circular(24),
            labelColor: colors.onSecondaryContainer,
            unselectedLabelColor: colors.onSurface,
            labelPadding: const EdgeInsets.symmetric(horizontal: 6),
            tabs: [
              for (final list in _lists)
                Tab(
                  height: 48,
                  // Large letters fit only by shrinking, each word by another amount.
                  child: MediaQuery.withClampedTextScaling(
                    maxScaleFactor: 1.2,
                    child: FittedBox(fit: BoxFit.scaleDown, child: Text(list.label(context.words))),
                  ),
                ),
            ],
          ),
        ),
        Expanded(
          child: TabBarView(
            controller: _tabs,
            children: [
              for (final list in _lists)
                SideListView(
                  list: list,
                  pages: widget.pages,
                  lightPages: widget.lightPages,
                  onOpened: widget.onOpened,
                ),
            ],
          ),
        ),
      ],
    );
  }
}

/// A [FindPlace] on a phone.
Future<void> showFindPlace(BuildContext context, ReaderActions reader) => _showSheet(
  context,
  title: context.words.findPlace,
  child: Builder(
    builder: (context) =>
        FindPlace(pages: reader.pages, lightPages: reader.lightPages, onOpened: () => Navigator.pop(context)),
  ),
);

/// The comments in the file on a phone.
Future<void> showComments(BuildContext context, ReaderActions reader) {
  final controller = FileController.of(context);
  return _showSheet(
    context,
    title: context.words.comments,
    child: Builder(
      builder: (context) => Column(
        children: [
          Expanded(
            child: SideListView(
              list: SideList.comments,
              pages: reader.pages,
              onOpened: () => Navigator.pop(context),
            ),
          ),
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: FilledButton.icon(
                onPressed: () {
                  Navigator.pop(context);
                  controller.open(commentTool, start: QuickTool.note);
                },
                icon: const Icon(Icons.add),
                label: Text(context.words.addComment),
              ),
            ),
          ),
        ],
      ),
    ),
  );
}

/// What a search has found, on a phone.
Future<void> showSearchResults(BuildContext context, PdfTextSearchSession searcher, PdfDocument document) =>
    _showSheet(
      context,
      title: context.words.searchResults,
      child: Builder(
        builder: (context) => SearchResults(
          searcher: searcher,
          document: document,
          margin: 24,
          onOpen: (index) {
            Navigator.pop(context);
            searcher.goToMatchOfIndex(index);
          },
        ),
      ),
    );

/// A sheet has its own place in the tree, so it needs the controller handed over.
Future<void> _showSheet(BuildContext context, {required String title, required Widget child}) {
  final controller = FileController.of(context);
  return showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    showDragHandle: true,
    builder: (context) => FileScope(
      controller: controller,
      state: controller.file,
      child: FractionallySizedBox(
        heightFactor: 0.75,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsetsDirectional.only(start: 24, end: 8),
              child: Row(
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text(title, style: Theme.of(context).textTheme.titleMedium),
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
            Expanded(child: child),
          ],
        ),
      ),
    ),
  );
}

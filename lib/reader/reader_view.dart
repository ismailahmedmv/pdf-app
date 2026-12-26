import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../files/reading_memory.dart';
import '../read_aloud/read_aloud_bar.dart';
import '../read_aloud/spoken_mark.dart';
import '../tools/document_tools.dart';
import 'bookmark_list.dart';
import 'contents_list.dart';
import 'dark_pages.dart';
import 'even_width_layout.dart';
import 'one_page_view.dart';
import 'page_controls.dart';
import 'page_thumbnails.dart';
import 'reader_dialogs.dart';
import 'reader_search_bar.dart';
import 'reading_session.dart';
import 'tool_button.dart';

enum _Panel { contents, pages, bookmarks }

/// The reading screen for a document that is already open. The caller owns
/// [document] and [session], and disposes them after this widget is gone. It
/// builds this widget again when [session] changes.
class ReaderView extends StatefulWidget {
  const ReaderView({
    super.key,
    required this.document,
    required this.file,
    required this.session,
    this.facts,
  });
  final PdfDocument document;
  final PdfFile file;
  final ReadingSession session;
  final PdfFacts? facts;

  @override
  State<ReaderView> createState() => _ReaderViewState();
}

class _ReaderViewState extends State<ReaderView> {
  final _controller = PdfViewerController();
  late final _page = ValueNotifier(_session.page.clamp(1, _pageCount));
  final _lightPages = LightPages();
  final _searchFocus = FocusNode(debugLabel: 'Search');
  final _menuKey = GlobalKey();
  final _spokenMark = SpokenMark();

  late final _documentRef = PdfDocumentRefDirect(
    widget.document,
    autoDispose: false,
    // The default key is the file name, which two open readers could share.
    key: PdfDocumentRefKey(widget.document.sourceName, [identityHashCode(widget.document)]),
  );
  late final _searcher = PdfTextSearchSession(_controller, contextLength: 0, onNavigateToMatch: _showMatch);
  late final Future<List<PdfOutlineNode>> _outline = widget.document.loadOutline();

  bool _ready = false;
  bool _searching = false;
  bool _isPrinting = false;
  bool _isReadingAloud = false;
  _Panel? _panel;
  bool _fits = true;
  Size? _viewSize;

  ReadingSession get _session => widget.session;
  int get _pageCount => widget.document.pages.length;
  bool get _allowsPrinting => widget.facts?.allowsPrinting ?? true;
  bool get _allowsCopying => widget.facts?.allowsCopying ?? true;

  @override
  void initState() {
    super.initState();
    _controller.addListener(_noteZoom);
    _lightPages.addListener(_paintAgain);
  }

  @override
  void dispose() {
    _searcher.dispose();
    _controller.removeListener(_noteZoom);
    _lightPages.dispose();
    _page.dispose();
    _searchFocus.dispose();
    super.dispose();
  }

  void _paintAgain() {
    if (_ready) _controller.invalidate();
  }

  // Zoom and position

  /// Shows the full width while scrolling, or the whole page with one page at a time.
  double get _fitZoom => _session.onePage ? _controller.coverScale : _widthZoom(_controller);

  static double _widthZoom(PdfViewerController controller) =>
      controller.viewSize.width / controller.documentSize.width;

  void _noteZoom() {
    // While the view is changing size the zoom has not caught up yet.
    if (!_ready || _controller.viewSize != _viewSize) return;
    _fits = (_controller.currentZoom - _fitZoom).abs() < 0.001;
  }

  void _onViewSizeChanged(Size size, Size? oldSize, PdfViewerController controller) {
    final keepFit = _ready && _fits && !_session.onePage;
    _viewSize = size;
    // Only when needed, because this would stop a scroll to a search match.
    if (keepFit && (_controller.currentZoom - _fitZoom).abs() >= 0.001) _fitWidth(keepTop: true);
  }

  void _fit() => _session.onePage ? _fitPage() : _fitWidth();

  void _fitPage() {
    if (!_ready) return;
    final page = _controller.layout.pageLayouts[_page.value - 1];
    _controller.goTo(_controller.calcMatrixFor(page.center, zoom: _fitZoom));
  }

  void _fitWidth({bool keepTop = false}) {
    if (!_ready) return;
    final zoom = _fitZoom;
    final view = _controller.visibleRect;
    final centre = Offset(
      _controller.documentSize.width / 2,
      keepTop ? view.top + _controller.viewSize.height / 2 / zoom : view.center.dy,
    );
    _fits = true;
    _controller.goTo(
      _controller.calcMatrixFor(centre, zoom: zoom),
      duration: keepTop ? Duration.zero : const Duration(milliseconds: 200),
    );
  }

  void _zoomIn() {
    if (_ready) _controller.zoomUp();
  }

  void _zoomOut() {
    if (_ready) _controller.zoomDown();
  }

  void _goToPage(int page) {
    if (_ready) _controller.goToPage(pageNumber: page, anchor: PdfPageAnchor.top);
  }

  void _toggleOnePage() {
    final page = _page.value;
    unawaited(_session.setOnePage(!_session.onePage));
    // The viewer first places the pages anew, and then moves to where it was.
    WidgetsBinding.instance.addPostFrameCallback(
      (_) => scheduleMicrotask(() {
        if (!mounted || !_ready) return;
        final place = _controller.layout.pageLayouts[page - 1];
        final view = _controller.viewSize / _fitZoom;
        final centre = _session.onePage ? place.center : place.topCenter + Offset(0, view.height / 2);
        _fits = true;
        _controller.goTo(_controller.calcMatrixFor(centre, zoom: _fitZoom), duration: Duration.zero);
      }),
    );
  }

  /// With one page at a time, moves over a page that is larger than the window, and turns it otherwise.
  bool _onArrow(Offset direction, {required bool isRealKeyPress}) {
    final view = _controller.visibleRect;
    final page = _controller.layout.pageLayouts[_page.value - 1].inflate(_controller.layout.margin);
    final moved = moveOnPage(view, page, direction * 64 / _controller.currentZoom);
    if (moved != null) {
      _controller.goTo(_controller.calcMatrixFor(moved.center), duration: const Duration(milliseconds: 100));
    } else if (isRealKeyPress || _fits) {
      final next = _page.value + (direction.dx + direction.dy).round();
      if (next >= 1 && next <= _pageCount) _goToPage(next);
    }
    return true;
  }

  /// Follows a contents entry or link, keeping the zoom the person chose.
  void _goToDest(PdfDest dest) {
    if (!_ready || dest.pageNumber < 1 || dest.pageNumber > _pageCount) return;
    final params = dest.params;
    final hasPosition = params != null && params.length >= 2 && params[1] != null;
    if (dest.command == PdfDestCommand.xyz && hasPosition) {
      _controller.goToDest(PdfDest(dest.pageNumber, PdfDestCommand.xyz, [params[0], params[1], 0]));
    } else if (dest.command == PdfDestCommand.fitH || dest.command == PdfDestCommand.fitBH) {
      _controller.goToDest(dest);
    } else {
      _goToPage(dest.pageNumber);
    }
  }

  Future<void> _askForPage() async {
    final page = await showDialog<int>(
      context: context,
      builder: (context) => GoToPageDialog(pageCount: _pageCount),
    );
    if (page != null) _goToPage(page);
  }

  // Search

  void _openSearch() {
    if (!_searching) setState(() => _searching = true);
    // After the frame that builds the field. Its own autofocus does not take focus from the page.
    WidgetsBinding.instance.addPostFrameCallback((_) => _searchFocus.requestFocus());
  }

  void _closeSearch() {
    if (!_searching) return;
    _searcher.resetTextSearch();
    setState(() => _searching = false);
    if (_ready) _controller.requestFocus();
  }

  /// Scrolls a match clear of the edges and the page controls without changing the zoom.
  Future<void> _showMatch(PdfViewerController controller, PdfTextSearchResult match) async {
    final rect = controller.calcRectForRectInsidePage(pageNumber: match.pageNumber, rect: match.bounds);
    final view = controller.visibleRect;
    if (_session.onePage) {
      final page = controller.layout.pageLayouts[match.pageNumber - 1].inflate(controller.layout.margin);
      final centred = Rect.fromCenter(center: rect.center, width: view.width, height: view.height);
      await controller.goTo(controller.calcMatrixFor(keepOnPage(centred, page).center));
      return;
    }
    final edge = 72 / controller.currentZoom;
    final fitsAcross = rect.left >= view.left && rect.right <= view.right;
    final fitsDown = rect.top >= view.top + edge / 4 && rect.bottom <= view.bottom - edge;
    if (fitsAcross && fitsDown) return;
    await controller.goTo(
      controller.calcMatrixFor(
        Offset(fitsAcross ? view.center.dx : rect.center.dx, fitsDown ? view.center.dy : rect.center.dy),
      ),
    );
  }

  // Tools and menu

  void _use(DocumentTool tool) =>
      Navigator.push(context, MaterialPageRoute<void>(builder: (context) => tool.page(widget.file)));

  Future<void> _showMoreTools() async {
    final tool = await showModalBottomSheet<DocumentTool>(
      context: context,
      useSafeArea: true,
      showDragHandle: true,
      isScrollControlled: true,
      builder: (context) => ListView(
        shrinkWrap: true,
        padding: const EdgeInsets.only(bottom: 16),
        children: [
          for (final tool in moreTools)
            ListTile(
              contentPadding: const EdgeInsets.symmetric(horizontal: 24),
              leading: Icon(tool.icon),
              title: Text(tool.label),
              subtitle: Text(tool.description),
              onTap: () => Navigator.pop(context, tool),
            ),
        ],
      ),
    );
    if (tool != null && mounted) _use(tool);
  }

  void _readAloud() => setState(() => _isReadingAloud = !_isReadingAloud);

  Future<void> _share() async {
    final box = _menuKey.currentContext?.findRenderObject() as RenderBox?;
    final origin = box == null ? null : box.localToGlobal(Offset.zero) & box.size;
    try {
      await fileService.share(widget.file, origin: origin);
    } on Object {
      _tell('This file could not be shared.');
    }
  }

  Future<void> _saveCopy() async {
    try {
      if (await fileService.saveCopy(widget.file)) _tell(kIsWeb ? 'Download started' : 'Copy saved');
    } on Object {
      _tell('The copy could not be saved.');
    }
  }

  Future<void> _print() async {
    if (!_allowsPrinting) {
      _tell(printingNotAllowed);
      return;
    }
    if (_isPrinting) return;
    _isPrinting = true;
    try {
      await fileService.printPdf(await _withoutPassword(widget.file));
    } on Object {
      _tell('This file could not be printed.');
    } finally {
      _isPrinting = false;
    }
  }

  /// Printers cannot ask for a password, so they get an open copy of the pages.
  Future<PdfFile> _withoutPassword(PdfFile file) async {
    if (!(widget.facts?.isEncrypted ?? false)) return file;
    final bytes = await pdfEditor.arrange(
      sources: [file],
      pages: [for (var page = 0; page < _pageCount; page++) PagePick(source: 0, page: page)],
      keepDocument: false,
    );
    return PdfFile(name: file.name, bytes: bytes);
  }

  void _tell(String message) {
    if (mounted) showMessage(context, message);
  }

  // Bookmarks

  Future<void> _editBookmark(int page) async {
    final answer = await showDialog<Object>(
      context: context,
      builder: (context) => BookmarkDialog(page: page, name: _session.bookmarkOn(page)?.name),
    );
    if (answer == null || !mounted) return;
    try {
      await (answer is String ? _session.setBookmark(Bookmark(page, answer)) : _session.removeBookmark(page));
    } on Object {
      _tell('This change to your bookmarks could not be kept for next time.');
    }
  }

  void _onLinkTap(PdfLink link) {
    if (link.dest case final dest?) {
      _goToDest(dest);
    } else if (link.url case final url?) {
      showDialog<bool>(
        context: context,
        builder: (context) => LinkDialog(url: url),
      ).then((copied) {
        if (copied ?? false) _tell('Link copied');
      });
    }
  }

  bool? _onViewerKey(PdfViewerKeyHandlerParams params, LogicalKeyboardKey key, bool isRealKeyPress) {
    final keyboard = HardwareKeyboard.instance;
    final arrow = switch (key) {
      LogicalKeyboardKey.arrowLeft => const Offset(-1, 0),
      LogicalKeyboardKey.arrowRight => const Offset(1, 0),
      LogicalKeyboardKey.arrowUp => const Offset(0, -1),
      LogicalKeyboardKey.arrowDown => const Offset(0, 1),
      _ => null,
    };
    if (_session.onePage && _ready && arrow != null) return _onArrow(arrow, isRealKeyPress: isRealKeyPress);
    final isCopy =
        key == LogicalKeyboardKey.keyC &&
        (keyboard.isControlPressed || keyboard.isMetaPressed) &&
        isRealKeyPress;
    if (!isCopy || _allowsCopying) return null;
    _tell(copyingNotAllowed);
    return true;
  }

  Map<ShortcutActivator, VoidCallback> get _shortcuts {
    final apple =
        defaultTargetPlatform == TargetPlatform.macOS || defaultTargetPlatform == TargetPlatform.iOS;
    SingleActivator command(LogicalKeyboardKey key, {bool shift = false}) =>
        SingleActivator(key, control: !apple, meta: apple, shift: shift);
    return {
      command(LogicalKeyboardKey.keyF): _openSearch,
      command(LogicalKeyboardKey.keyP): _print,
      const SingleActivator(LogicalKeyboardKey.escape): _closeSearch,
      for (final key in [LogicalKeyboardKey.equal, LogicalKeyboardKey.add]) ...{
        command(key): _zoomIn,
        command(key, shift: true): _zoomIn,
      },
      command(LogicalKeyboardKey.numpadAdd): _zoomIn,
      command(LogicalKeyboardKey.minus): _zoomOut,
      command(LogicalKeyboardKey.numpadSubtract): _zoomOut,
      command(LogicalKeyboardKey.digit0): _fit,
      command(LogicalKeyboardKey.numpad0): _fit,
    };
  }

  // Layout

  Widget _contents({required void Function(PdfDest) onOpen}) =>
      ContentsList(outline: _outline, onOpen: onOpen);

  Widget _thumbnails({required void Function(int) onOpen}) => PageThumbnails(
    document: widget.document,
    currentPage: _page,
    onOpen: onOpen,
    lightPages: _session.darkPages ? _lightPages : null,
  );

  Widget _bookmarks({required void Function(int) onOpen}) =>
      BookmarkList(session: _session, currentPage: _page, onOpen: onOpen, onEdit: _editBookmark);

  void _showSheet() => showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    showDragHandle: true,
    builder: (sheetContext) {
      void closeThen(VoidCallback action) {
        Navigator.pop(sheetContext);
        action();
      }

      return FractionallySizedBox(
        heightFactor: 0.75,
        child: DefaultTabController(
          length: _Panel.values.length,
          child: Column(
            children: [
              const TabBar(
                isScrollable: true,
                tabAlignment: TabAlignment.center,
                tabs: [
                  Tab(text: 'Contents'),
                  Tab(text: 'Pages'),
                  Tab(text: 'Bookmarks'),
                ],
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    _contents(onOpen: (dest) => closeThen(() => _goToDest(dest))),
                    _thumbnails(onOpen: (page) => closeThen(() => _goToPage(page))),
                    _bookmarks(onOpen: (page) => closeThen(() => _goToPage(page))),
                  ],
                ),
              ),
            ],
          ),
        ),
      );
    },
  );

  AppBar _buildAppBar(bool wide) => AppBar(
    title: Text(widget.file.name),
    actions: [
      IconButton(tooltip: 'Search', icon: const Icon(Icons.search), onPressed: _openSearch),
      if (!wide)
        IconButton(
          tooltip: 'Contents, pages and bookmarks',
          icon: const Icon(Icons.format_list_bulleted),
          onPressed: _showSheet,
        ),
      PopupMenuButton<VoidCallback>(
        key: _menuKey,
        tooltip: 'More',
        onSelected: (action) => action(),
        itemBuilder: (context) => [
          if (fileService.canShare) _menuItem(Icons.share_outlined, 'Share', _share),
          _menuItem(Icons.save_alt, 'Save a copy', _saveCopy),
          _menuItem(
            Icons.print_outlined,
            'Print',
            _print,
            whyNot: _allowsPrinting ? null : printingNotAllowed,
          ),
          if (canReadAloud) _menuItem(Icons.volume_up_outlined, 'Read aloud', _readAloud),
          const PopupMenuDivider(),
          _session.bookmarkOn(_page.value) == null
              ? _menuItem(Icons.bookmark_add_outlined, 'Bookmark this page', () => _editBookmark(_page.value))
              : _menuItem(Icons.bookmark, 'Change this bookmark', () => _editBookmark(_page.value)),
          _menuItem(Icons.fit_screen_outlined, _session.onePage ? 'Fit the page' : 'Fit to width', _fit),
          const PopupMenuDivider(),
          _menuSwitch(
            Icons.dark_mode_outlined,
            'Dark pages',
            _session.darkPages,
            () => _session.setDarkPages(!_session.darkPages),
          ),
          _menuSwitch(Icons.auto_stories_outlined, 'One page at a time', _session.onePage, _toggleOnePage),
        ],
      ),
    ],
  );

  PopupMenuItem<VoidCallback> _menuItem(IconData icon, String label, VoidCallback action, {String? whyNot}) =>
      PopupMenuItem(
        value: action,
        enabled: whyNot == null,
        child: ListTile(
          enabled: whyNot == null,
          leading: Icon(icon),
          title: Text(label),
          subtitle: whyNot == null ? null : Text(whyNot),
        ),
      );

  PopupMenuItem<VoidCallback> _menuSwitch(IconData icon, String label, bool isOn, VoidCallback toggle) =>
      PopupMenuItem(
        value: toggle,
        child: Semantics(
          toggled: isOn,
          child: ListTile(
            leading: Icon(icon),
            title: Text(label),
            trailing: ExcludeSemantics(
              child: IgnorePointer(
                child: Switch(value: isOn, onChanged: (_) {}),
              ),
            ),
          ),
        ),
      );

  Widget _buildRail() {
    void toggle(_Panel panel) => setState(() => _panel = _panel == panel ? null : panel);
    final width = MediaQuery.textScalerOf(context).scale(88).clamp(88.0, 160.0);
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        right: false,
        child: SizedBox(
          width: width,
          child: ListView(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
            children: [
              for (final tool in mainTools)
                ToolButton(icon: tool.icon, label: tool.label, onPressed: () => _use(tool)),
              ToolButton(icon: Icons.more_horiz, label: 'More tools', onPressed: _showMoreTools),
              const Divider(),
              ToolButton(
                icon: Icons.format_list_bulleted,
                label: 'Contents',
                isSelected: _panel == _Panel.contents,
                onPressed: () => toggle(_Panel.contents),
              ),
              ToolButton(
                icon: Icons.grid_view,
                label: 'Pages',
                isSelected: _panel == _Panel.pages,
                onPressed: () => toggle(_Panel.pages),
              ),
              ToolButton(
                icon: Icons.bookmark_outline,
                label: 'Bookmarks',
                isSelected: _panel == _Panel.bookmarks,
                onPressed: () => toggle(_Panel.bookmarks),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildPanel(_Panel panel) => Material(
    color: Theme.of(context).colorScheme.surfaceContainerLow,
    child: SizedBox(
      width: 272,
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 4, 4, 4),
            child: Row(
              children: [
                Expanded(
                  child: Semantics(
                    header: true,
                    child: Text(switch (panel) {
                      _Panel.contents => 'Contents',
                      _Panel.pages => 'Pages',
                      _Panel.bookmarks => 'Bookmarks',
                    }, style: Theme.of(context).textTheme.titleMedium),
                  ),
                ),
                IconButton(
                  tooltip: 'Close panel',
                  icon: const Icon(Icons.close),
                  onPressed: () => setState(() => _panel = null),
                ),
              ],
            ),
          ),
          Expanded(
            child: switch (panel) {
              _Panel.contents => _contents(onOpen: _goToDest),
              _Panel.pages => _thumbnails(onOpen: _goToPage),
              _Panel.bookmarks => _bookmarks(onOpen: _goToPage),
            },
          ),
        ],
      ),
    ),
  );

  Widget _buildPhoneTools() => Material(
    color: Theme.of(context).colorScheme.surfaceContainer,
    child: SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final tool in mainTools)
              Expanded(
                child: ToolButton(icon: tool.icon, label: tool.label, onPressed: () => _use(tool)),
              ),
            Expanded(
              child: ToolButton(icon: Icons.more_horiz, label: 'More tools', onPressed: _showMoreTools),
            ),
          ],
        ),
      ),
    ),
  );

  Widget _buildViewer() {
    final colors = Theme.of(context).colorScheme;
    final isDark = colors.brightness == Brightness.dark;
    final background = isDark ? colors.surfaceContainerLowest : colors.surfaceContainerHighest;
    final onePage = _session.onePage;
    final controls = PageControls(
      page: _page,
      pageCount: _pageCount,
      onAskForPage: _askForPage,
      onZoomIn: _zoomIn,
      onZoomOut: _zoomOut,
      onTurn: onePage && _pageCount > 1 ? _goToPage : null,
    );
    return ColoredBox(
      color: background,
      child: Column(
        children: [
          Expanded(
            child: Stack(
              children: [
                PdfViewer(
                  _documentRef,
                  controller: _controller,
                  initialPageNumber: _page.value,
                  params: _viewerParams(background),
                ),
                if (!onePage)
                  Positioned(
                    left: 8,
                    right: 8,
                    bottom: _controlsGap,
                    child: Center(child: controls),
                  ),
              ],
            ),
          ),
          // Below the page, which has to be in sight as a whole.
          if (onePage) Padding(padding: const EdgeInsets.fromLTRB(8, 0, 8, _controlsGap), child: controls),
        ],
      ),
    );
  }

  static const _controlsGap = 12.0;

  PdfViewerParams _viewerParams(Color background) {
    final dark = _session.darkPages;
    final onePage = _session.onePage;
    return PdfViewerParams(
      layoutStrategy: onePage ? onePageLayout : const EvenWidthLayout(),
      paging: onePage ? const PdfPaging() : null,
      // The wheel turns pages in both directions of swiping.
      scrollHorizontallyByMouseWheel: onePage && pageTurnAxis == Axis.horizontal,
      backgroundColor: background,
      pageDropShadow: BoxShadow(color: Colors.black.withAlpha(60), blurRadius: 4),
      boundaryMargin: onePage ? null : const EdgeInsets.only(bottom: pageControlsSpace),
      sizeDelegateProvider: PdfViewerSizeDelegateProviderLegacy(
        // A fixed limit. The default depends on the view's height and would change the
        // zoom whenever the on-screen keyboard opens.
        useAlternativeFitScaleAsMinScale: false,
        minScale: 0.25,
        calculateInitialZoom: _initialZoom,
      ),
      darkMode: dark ? darkPageColors : null,
      // Clear enough on white and on dark pages.
      matchTextColor: const Color(0x66FFD400),
      activeMatchTextColor: const Color(0x99FF7A00),
      pagePaintCallbacks: [
        if (dark) _lightPages.paint,
        _searcher.pageTextMatchPaintCallback,
        _spokenMark.paint,
      ],
      linkHandlerParams: PdfLinkHandlerParams(
        onLinkTap: _onLinkTap,
        linkColor: dark ? const Color(0x337FE0D8) : const Color(0x220B6E69),
      ),
      keyHandlerParams: const PdfViewerKeyHandlerParams(autofocus: true),
      onKey: _onViewerKey,
      customizeContextMenuItems: _customizeContextMenu,
      onPageChanged: (page) {
        if (page != null) _session.page = _page.value = page;
      },
      onViewSizeChanged: _onViewSizeChanged,
      onViewerReady: (document, controller) {
        _ready = true;
        _viewSize = controller.viewSize;
      },
      viewerOverlayBuilder: (context, size, handleLinkTap) => [
        if (_pageCount > 1 && !onePage) PageScrollHandle(controller: _controller),
      ],
    );
  }

  static double _initialZoom(PdfDocument _, PdfViewerController controller, double _, double coverScale) =>
      controller.layout.fitMode == PdfFitMode.fit ? coverScale : _widthZoom(controller);

  void _customizeContextMenu(PdfViewerContextMenuBuilderParams params, List<ContextMenuButtonItem> items) {
    if (params.textSelectionDelegate.isCopyAllowed || !params.textSelectionDelegate.hasSelectedText) return;
    items.insert(0, const ContextMenuButtonItem(onPressed: null, label: 'Copying is not allowed'));
  }

  @override
  Widget build(BuildContext context) {
    final wide = isWideLayout(context);
    final panel = _panel;
    return CallbackShortcuts(
      bindings: _shortcuts,
      child: PopScope(
        canPop: !_searching,
        onPopInvokedWithResult: (didPop, _) {
          if (!didPop) _closeSearch();
        },
        child: Scaffold(
          appBar: _searching ? null : _buildAppBar(wide),
          body: Column(
            children: [
              if (_searching)
                ReaderSearchBar(
                  key: const ValueKey('search'),
                  searcher: _searcher,
                  focusNode: _searchFocus,
                  currentPage: _page,
                  onClose: _closeSearch,
                ),
              Expanded(
                key: const ValueKey('body'),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (wide) _buildRail(),
                    if (wide && panel != null) _buildPanel(panel),
                    Expanded(key: const ValueKey('viewer'), child: _buildViewer()),
                  ],
                ),
              ),
              if (_isReadingAloud)
                MediaQuery.removePadding(
                  key: const ValueKey('read aloud'),
                  context: context,
                  // The tools below it make room for the edge of the screen themselves.
                  removeBottom: !wide && !_searching,
                  child: ReadAloudBar(
                    document: widget.document,
                    controller: _controller,
                    mark: _spokenMark,
                    onClose: () => setState(() => _isReadingAloud = false),
                  ),
                ),
              if (!wide && !_searching) _buildPhoneTools(),
            ],
          ),
        ),
      ),
    );
  }
}

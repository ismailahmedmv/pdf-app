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
import '../read_aloud/read_aloud_bar.dart';
import '../read_aloud/spoken_mark.dart';
import '../tools/document_tools.dart';
import 'contents_list.dart';
import 'even_width_layout.dart';
import 'page_controls.dart';
import 'page_thumbnails.dart';
import 'reader_dialogs.dart';
import 'reader_search_bar.dart';
import 'tool_button.dart';

enum _Panel { contents, pages }

/// The reading screen for a document that is already open. The caller owns
/// [document] and disposes it after this widget is gone.
class ReaderView extends StatefulWidget {
  const ReaderView({super.key, required this.document, required this.file, this.facts});
  final PdfDocument document;
  final PdfFile file;
  final PdfFacts? facts;

  @override
  State<ReaderView> createState() => _ReaderViewState();
}

class _ReaderViewState extends State<ReaderView> {
  final _controller = PdfViewerController();
  final _page = ValueNotifier(1);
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
  bool _fitsWidth = true;
  Size? _viewSize;

  int get _pageCount => widget.document.pages.length;
  bool get _allowsPrinting => widget.facts?.allowsPrinting ?? true;
  bool get _allowsCopying => widget.facts?.allowsCopying ?? true;

  @override
  void initState() {
    super.initState();
    _controller.addListener(_noteZoom);
  }

  @override
  void dispose() {
    _searcher.dispose();
    _controller.removeListener(_noteZoom);
    _page.dispose();
    _searchFocus.dispose();
    super.dispose();
  }

  // Zoom and position

  double get _widthZoom => _controller.viewSize.width / _controller.documentSize.width;

  void _noteZoom() {
    // While the view is changing size the zoom has not caught up yet.
    if (!_ready || _controller.viewSize != _viewSize) return;
    _fitsWidth = (_controller.currentZoom - _widthZoom).abs() < 0.001;
  }

  void _onViewSizeChanged(Size size, Size? oldSize, PdfViewerController controller) {
    final keepFit = _ready && _fitsWidth;
    _viewSize = size;
    // Only when needed, because this would stop a scroll to a search match.
    if (keepFit && (_controller.currentZoom - _widthZoom).abs() >= 0.001) _fitWidth(keepTop: true);
  }

  void _fitWidth({bool keepTop = false}) {
    if (!_ready) return;
    final zoom = _widthZoom;
    final view = _controller.visibleRect;
    final centre = Offset(
      _controller.documentSize.width / 2,
      keepTop ? view.top + _controller.viewSize.height / 2 / zoom : view.center.dy,
    );
    _fitsWidth = true;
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
      command(LogicalKeyboardKey.digit0): _fitWidth,
      command(LogicalKeyboardKey.numpad0): _fitWidth,
    };
  }

  // Layout

  Widget _contents({required void Function(PdfDest) onOpen}) =>
      ContentsList(outline: _outline, onOpen: onOpen);

  Widget _thumbnails({required void Function(int) onOpen}) =>
      PageThumbnails(document: widget.document, currentPage: _page, onOpen: onOpen);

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
          length: 2,
          child: Column(
            children: [
              const TabBar(
                tabs: [
                  Tab(text: 'Contents'),
                  Tab(text: 'Pages'),
                ],
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    _contents(onOpen: (dest) => closeThen(() => _goToDest(dest))),
                    _thumbnails(onOpen: (page) => closeThen(() => _goToPage(page))),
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
          tooltip: 'Contents and pages',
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
          _menuItem(Icons.fit_screen_outlined, 'Fit to width', _fitWidth),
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
                    child: Text(
                      panel == _Panel.contents ? 'Contents' : 'Pages',
                      style: Theme.of(context).textTheme.titleMedium,
                    ),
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
    return Stack(
      children: [
        PdfViewer(
          _documentRef,
          controller: _controller,
          params: PdfViewerParams(
            layoutStrategy: const EvenWidthLayout(),
            backgroundColor: isDark ? colors.surfaceContainerLowest : colors.surfaceContainerHighest,
            pageDropShadow: BoxShadow(color: Colors.black.withAlpha(60), blurRadius: 4),
            boundaryMargin: const EdgeInsets.only(bottom: pageControlsSpace),
            sizeDelegateProvider: PdfViewerSizeDelegateProviderLegacy(
              // A fixed limit. The default depends on the view's height and would change the
              // zoom whenever the on-screen keyboard opens.
              useAlternativeFitScaleAsMinScale: false,
              minScale: 0.25,
              calculateInitialZoom: _initialZoom,
            ),
            // Pages stay white in both themes, so one pair of colours suits both.
            matchTextColor: const Color(0x66FFD400),
            activeMatchTextColor: const Color(0x99FF7A00),
            pagePaintCallbacks: [_searcher.pageTextMatchPaintCallback, _spokenMark.paint],
            linkHandlerParams: PdfLinkHandlerParams(
              onLinkTap: _onLinkTap,
              linkColor: const Color(0x220B6E69),
            ),
            keyHandlerParams: const PdfViewerKeyHandlerParams(autofocus: true),
            onKey: _onViewerKey,
            customizeContextMenuItems: _customizeContextMenu,
            onPageChanged: (page) => _page.value = page ?? _page.value,
            onViewSizeChanged: _onViewSizeChanged,
            onViewerReady: (document, controller) {
              _ready = true;
              _viewSize = controller.viewSize;
            },
            viewerOverlayBuilder: (context, size, handleLinkTap) => [
              if (_pageCount > 1) PageScrollHandle(controller: _controller),
            ],
          ),
        ),
        Positioned(
          left: 8,
          right: 8,
          bottom: 12,
          child: Center(
            child: PageControls(
              page: _page,
              pageCount: _pageCount,
              onAskForPage: _askForPage,
              onZoomIn: _zoomIn,
              onZoomOut: _zoomOut,
            ),
          ),
        ),
      ],
    );
  }

  static double _initialZoom(PdfDocument _, PdfViewerController controller, double _, double _) =>
      controller.viewSize.width / controller.documentSize.width;

  void _customizeContextMenu(PdfViewerContextMenuBuilderParams params, List<ContextMenuButtonItem> items) {
    if (params.textSelectionDelegate.isCopyAllowed || !params.textSelectionDelegate.hasSelectedText) return;
    items.insert(0, const ContextMenuButtonItem(onPressed: null, label: 'Copying is not allowed'));
  }

  @override
  Widget build(BuildContext context) {
    final wide = isWideLayout(context);
    final panel = _panel;
    return Theme(
      // Desktop systems shrink buttons by default, but many of their screens are touch screens.
      data: Theme.of(
        context,
      ).copyWith(visualDensity: VisualDensity.standard, materialTapTargetSize: MaterialTapTargetSize.padded),
      child: CallbackShortcuts(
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
      ),
    );
  }
}

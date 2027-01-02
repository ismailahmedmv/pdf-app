import 'dart:async';
import 'dart:math';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../comment/file_comments.dart';
import '../comment/open_comment.dart';
import '../core/open_document.dart';
import '../core/open_link.dart';
import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../read_aloud/read_aloud_bar.dart';
import '../read_aloud/spoken_mark.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_frame.dart';
import '../workspace/pages_handle.dart';
import '../workspace/quick_bar.dart';
import '../workspace/side_lists.dart';
import '../workspace/side_panel.dart';
import '../workspace/view_place.dart';
import '../workspace/working_file.dart';
import 'dark_pages.dart';
import 'even_width_layout.dart';
import 'find_place.dart';
import 'link_address.dart';
import 'one_page_view.dart';
import 'page_controls.dart';
import 'reader_bar.dart';
import 'reader_dialogs.dart';
import 'reader_search_bar.dart';
import 'reading_session.dart';
import 'search_results.dart';

/// The pages of the open file, to read.
///
/// It is made anew when the file has changed, and starts at the place where the last view was.
class ReaderView extends StatefulWidget {
  const ReaderView({super.key, required this.file, this.left, this.note, this.onTapPage});
  final WorkingFile file;

  /// A panel at the left of the pages on a wide screen.
  final Widget? left;

  /// Something to know about the file, between the pages and the quick bar. It goes away together with the bars, and
  /// while the person searches or listens.
  final Widget? note;

  /// Gets a tap on a page that no link has used: the page, counted from 0, the point on it, measured like
  /// `PdfComment.rect`, and how many pixels one of those points is. Returns whether it has used the tap. Otherwise the
  /// bars come or go.
  final bool Function(int page, Offset point, double scale)? onTapPage;

  @override
  State<ReaderView> createState() => _ReaderViewState();
}

class _ReaderViewState extends State<ReaderView> implements ReaderActions {
  final _viewer = PdfViewerController();
  @override
  late final pages = PagesHandle(
    _viewer,
    _document,
    page: widget.file.place?.page ?? _reading.page,
    onFit: fit,
  );
  final _lightPages = LightPages();
  final _links = PageLinks();
  final _searchFocus = FocusNode(debugLabel: 'Search');
  final _spokenMark = SpokenMark();
  @override
  final ValueNotifier<bool> hasSelection = ValueNotifier(false);

  late final PdfDocument _document = widget.file.document;
  late final _documentRef = PdfDocumentRefDirect(
    _document,
    autoDispose: false,
    // The default key is the file name, which two open readers could share.
    key: PdfDocumentRefKey(_document.sourceName, [identityHashCode(_document)]),
  );
  late final _searcher = PdfTextSearchSession(_viewer, contextLength: 0, onNavigateToMatch: _showMatch);
  FileController? _controller;

  bool _ready = false;
  bool _searching = false;

  /// Whether the matches are in a list beside the pages, on a wide screen.
  bool _listsMatches = false;

  /// The list whose place the matches have taken. It comes back after them.
  SideList? _listBefore;

  /// Off while a phone or a tablet shows nothing but the pages.
  bool _showsBars = true;

  /// Whether the person has been told how the bars come back.
  bool _knowsBars = false;

  /// On until the person asks for the full width. See [PagesHandle.startZoom].
  bool _isAtStart = true;
  bool _fits = true;
  Size? _viewSize;

  ReadingSession get _reading => widget.file.reading;
  ValueNotifier<int> get _page => pages.page;
  int get _pageCount => pages.pageCount;
  PdfFacts? get _facts => widget.file.facts;
  bool get _allowsCopying => _facts?.allowsCopying ?? true;

  @override
  void initState() {
    super.initState();
    _viewer.addListener(_noteView);
    _lightPages.addListener(_paintAgain);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    pages.fitOn(ScreenKind.of(context));
    // Somebody who opens another list wants to see that one.
    if (_listsMatches && FileController.of(context).sideList != null) _listsMatches = false;
    if (_controller != null) return;
    _controller = FileController.of(context)
      ..reader = this
      ..backHandlers.add(_goBack);
    if (!_controller!.startsWithSearch) return;
    _controller!.startsWithSearch = false;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) search();
    });
  }

  @override
  void dispose() {
    _controller?.backHandlers.remove(_goBack);
    // Another one may have taken its place.
    if (_controller?.reader == this) _controller!.reader = null;
    if ((_controller, _listBefore) case (final controller?, final list?) when _listsMatches) {
      // A tool takes the place of the pages. The list comes back with them.
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (controller.mounted && controller.sideList == null) controller.showSideList(list);
      });
    }
    _searcher.dispose();
    _viewer.removeListener(_noteView);
    _lightPages.dispose();
    _links.dispose();
    pages.dispose();
    _searchFocus.dispose();
    hasSelection.dispose();
    super.dispose();
  }

  void _paintAgain() {
    if (_ready) _viewer.invalidate();
  }

  /// The system's way back first ends a search or the reading aloud, then brings back the bars. On a tablet, the panel
  /// of a tool is over them all.
  bool _goBack() {
    if (_controller!.tool != null && ScreenKind.of(context) == ScreenKind.tablet) return false;
    if (_searching) {
      _closeSearch();
    } else if (isReadingAloud) {
      toggleReadAloud();
    } else if (!_showsBars) {
      _toggleBars();
    } else {
      return false;
    }
    return true;
  }

  /// How much of the view the bars leave free when they go, measured like the pages. Without this room, the ends of the
  /// file could not stay where they are.
  EdgeInsets _roomOfBars = EdgeInsets.zero;
  EdgeInsets get _freeRoom => _showsBars || _alwaysShowsBars ? EdgeInsets.zero : _roomOfBars;

  /// Where the pages have to be once the view has its new size. Until then they may go beyond their ends.
  Matrix4? _nextPlace;
  final _turner = GlobalKey();

  void _toggleBars() {
    if (_ready && !_alwaysShowsBars) _keepPlace();
    setState(() => _showsBars = !_showsBars);
    if (_showsBars) {
      ScaffoldMessenger.of(context).hideCurrentSnackBar();
    } else if (!_knowsBars) {
      _knowsBars = true;
      _tell(context.words.barsHint);
    }
  }

  /// Keeps what is under the finger there while the top of the view moves.
  void _keepPlace() {
    final below =
        MediaQuery.sizeOf(context).height -
        _viewer.localToGlobal(_viewer.viewSize.bottomLeft(Offset.zero))!.dy;
    if (_showsBars) {
      // The page buttons stay, and so does the bar for listening.
      final buttons = _turner.currentContext?.size?.height;
      final stays = buttons == null ? 0 : buttons + max(_controlsGap, MediaQuery.paddingOf(context).bottom);
      _roomOfBars =
          EdgeInsets.only(top: kToolbarHeight, bottom: isReadingAloud ? 0 : below - stays) /
          (_reading.onePage ? 1 : _viewer.currentZoom);
    }
    final by = _showsBars ? kToolbarHeight : -kToolbarHeight;
    final place = Matrix4.translationValues(0, by, 0).multiplied(_viewer.value);
    _nextPlace = _turnsSideways ? _placeOnePage(place) : place;
    _viewer.value = _nextPlace!;
    // The viewer tells its new size right after the frame. It has none when the bars are back in the same moment.
    WidgetsBinding.instance.addPostFrameCallback((_) => scheduleMicrotask(() => _nextPlace = null));
  }

  bool get _turnsSideways => _reading.onePage && pageTurnAxis == Axis.horizontal;

  /// Where the page in sight is in [layout], which has fewer pages for a moment when some were deleted.
  Rect _pageIn(PdfPageLayout layout) => layout.pageLayouts[min(_page.value, layout.pageLayouts.length) - 1];

  /// Where the page has to be in the new view, so that it looks as it does at [place] now, or fits.
  Matrix4 _placeOnePage(Matrix4 place) {
    final layout = OnePageLayout(room: _showsBars ? _roomOfBars : EdgeInsets.zero);
    final size = (_showsBars ? _roomOfBars : -_roomOfBars).inflateSize(_viewer.viewSize);
    final page = _pageIn(
      layout.resolve(PdfPageLayoutContext(pages: _document.pages, viewport: size, paged: true)),
    );
    final shown = MatrixUtils.transformRect(place, _pageIn(_viewer.layout));
    final zoom = _fits ? 1.0 : max(1.0, shown.width / page.width);
    final at = shown.center - page.center * zoom;
    return Matrix4.diagonal3Values(zoom, zoom, zoom)..setTranslationRaw(at.dx, zoom > 1 ? at.dy : 0, 0);
  }

  Matrix4 _keepInSight(Matrix4 place, Size viewSize, PdfPageLayout layout, PdfViewerController? viewer) {
    if (_nextPlace != null || viewer == null) return place;
    final inside = viewer.calcMatrixForClampedToNearestBoundary(place, viewSize: viewSize);
    if (!_turnsSideways) return inside;
    // A page that is larger than the view goes as far as it does with the bars, so that it can stay when they are back.
    final page = _pageIn(layout).inflate(layout.margin);
    final most = max(0.0, (place.zoom - 1) * viewSize.height);
    double beyond(double bar, double free) => min(most, bar - place.zoom * min(bar, free));
    final lowest = beyond(_freeRoom.top, page.top);
    final highest = -most - beyond(_freeRoom.bottom, viewSize.height - page.bottom);
    return inside.clone()..yZoomed = place.yZoomed.clamp(min(highest, lowest), lowest);
  }

  // Zoom and position

  /// Shows the full width while scrolling, or the whole page with one page at a time.
  double get _fitZoom => _reading.onePage
      ? _viewer.coverScale
      : _isAtStart
      ? pages.startZoom
      : pages.widthZoom;

  void _noteView() {
    // While the view is changing size the zoom has not caught up yet.
    if (!_ready || _viewer.viewSize != _viewSize) return;
    _fits = (_viewer.currentZoom - _fitZoom).abs() < 0.001;
    widget.file.place = ViewPlace.of(_viewer);
  }

  void _onViewSizeChanged(Size size, Size? oldSize, PdfViewerController controller) {
    final keepFit = _ready && _fits && !_reading.onePage;
    _viewSize = size;
    if (_nextPlace case final place?) {
      _nextPlace = null;
      controller.value = place;
    }
    // Only when needed, because this would stop a scroll to a search match.
    if (keepFit && (_viewer.currentZoom - _fitZoom).abs() >= 0.001) _fitWidth(keepTop: true);
    // A file that nobody has moved yet has none, so that a tool starts at the top as well.
    if (_ready && widget.file.place != null) widget.file.place = ViewPlace.of(_viewer);
  }

  @override
  void fit() {
    _isAtStart = false;
    _reading.onePage ? _fitPage() : _fitWidth();
  }

  void _fitPage() {
    if (!_ready) return;
    final page = _pageIn(_viewer.layout);
    _viewer.goTo(_viewer.calcMatrixFor(page.center, zoom: _fitZoom));
  }

  void _fitWidth({bool keepTop = false}) {
    if (!_ready) return;
    final zoom = _fitZoom;
    final view = _viewer.visibleRect;
    final centre = Offset(
      _viewer.documentSize.width / 2,
      keepTop ? view.top + _viewer.viewSize.height / 2 / zoom : view.center.dy,
    );
    _fits = true;
    _viewer.goTo(
      _viewer.calcMatrixFor(centre, zoom: zoom),
      duration: keepTop ? Duration.zero : const Duration(milliseconds: 200),
    );
  }

  @override
  void showOnePage(bool onePage) {
    if (onePage == _reading.onePage) return;
    final page = _page.value;
    unawaited(_reading.setOnePage(onePage));
    // The viewer first places the pages anew, and then moves to where it was.
    WidgetsBinding.instance.addPostFrameCallback(
      (_) => scheduleMicrotask(() {
        if (!mounted || !_ready) return;
        final place = _viewer.layout.pageLayouts[page - 1];
        final view = _viewer.viewSize / _fitZoom;
        final centre = _reading.onePage ? place.center : place.topCenter + Offset(0, view.height / 2);
        _fits = true;
        _viewer.goTo(_viewer.calcMatrixFor(centre, zoom: _fitZoom), duration: Duration.zero);
      }),
    );
  }

  /// With one page at a time, moves over a page that is larger than the window, and turns it otherwise.
  bool _onArrow(Offset direction, {required bool isRealKeyPress}) {
    final view = _viewer.visibleRect;
    final page = _pageIn(_viewer.layout).inflate(_viewer.layout.margin);
    final moved = _fits ? null : moveOnPage(view, page, direction * 64 / _viewer.currentZoom);
    if (moved != null) {
      _viewer.goTo(_viewer.calcMatrixFor(moved.center), duration: const Duration(milliseconds: 100));
    } else if (isRealKeyPress || _fits) {
      final next = _page.value + (direction.dx + direction.dy).round();
      if (next >= 1 && next <= _pageCount) pages.goToPage(next);
    }
    return true;
  }

  // Search

  @override
  void search() {
    if (!_searching) setState(() => _searching = true);
    // After the frame that builds the field. Its own autofocus does not take focus from the page.
    WidgetsBinding.instance.addPostFrameCallback((_) => _searchFocus.requestFocus());
  }

  void _closeSearch() {
    if (!_searching) return;
    _searcher.resetTextSearch();
    setState(() => _searching = false);
    _hideMatches();
    takeFocus();
  }

  void _hideMatches() {
    if (!_listsMatches) return;
    setState(() => _listsMatches = false);
    if (_listBefore case final list?) _controller!.showSideList(list);
  }

  void _listMatches() {
    if (ScreenKind.of(context) != ScreenKind.phone) {
      if (_listsMatches) return _hideMatches();
      setState(() => _listsMatches = true);
      _listBefore = _controller!.sideList;
      if (_listBefore != null) _controller!.showSideList(null);
      return;
    }
    // The keyboard would come back with the pages.
    _searchFocus.unfocus();
    showSearchResults(context, _searcher, _document).ignore();
  }

  @override
  void takeFocus() {
    if (_ready) _viewer.requestFocus();
  }

  @override
  LightPages? get lightPages => _reading.darkPages ? _lightPages : null;

  /// Scrolls a match clear of the edges and the page controls without changing the zoom.
  Future<void> _showMatch(PdfViewerController controller, PdfTextSearchResult match) async {
    final rect = controller.calcRectForRectInsidePage(pageNumber: match.pageNumber, rect: match.bounds);
    final view = controller.visibleRect;
    if (_reading.onePage) {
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

  @override
  bool isReadingAloud = false;

  @override
  void toggleReadAloud() => setState(() => isReadingAloud = !isReadingAloud);

  @override
  void showComment(PdfComment comment) {
    showOnPage(_viewer, comment.page, comment.bounds);
    unawaited(openComment(context, widget.file, comment));
  }

  void _tell(String message) {
    if (mounted) showMessage(context, message);
  }

  void _onLinkTap(PdfLink link) {
    if (link.dest case final dest?) {
      pages.goToDest(dest);
    } else if (link.url case final url?) {
      unawaited(_askAboutLink(fullLink(url)));
    } else if (_viewer.globalToDocument(_lastTouch) case final position?) {
      // The viewer also takes comments with words, and form fields, for links.
      _tapPage(position);
    }
  }

  Future<void> _askAboutLink(Uri link) async {
    final choice = await showDialog<LinkChoice>(
      context: context,
      builder: (context) => LinkDialog(link: link),
    );
    switch (choice) {
      case LinkChoice.open:
        if (await openLink(link)) return;
        await copyLink(link);
        _tell(currentWords.linkNotOpened);
      case LinkChoice.copied:
        _tell(link.isScheme('mailto') ? currentWords.addressCopied : currentWords.linkCopied);
      case null:
    }
  }

  /// Where a finger or the mouse was last put down, because a tap on a link comes without its place.
  Offset _lastTouch = Offset.zero;

  bool? _onViewerKey(PdfViewerKeyHandlerParams params, LogicalKeyboardKey key, bool isRealKeyPress) {
    final keyboard = HardwareKeyboard.instance;
    final arrow = switch (key) {
      LogicalKeyboardKey.arrowLeft => const Offset(-1, 0),
      LogicalKeyboardKey.arrowRight => const Offset(1, 0),
      LogicalKeyboardKey.arrowUp => const Offset(0, -1),
      LogicalKeyboardKey.arrowDown => const Offset(0, 1),
      _ => null,
    };
    if (_reading.onePage && _ready && arrow != null) return _onArrow(arrow, isRealKeyPress: isRealKeyPress);
    final isCopy =
        key == LogicalKeyboardKey.keyC &&
        (keyboard.isControlPressed || keyboard.isMetaPressed) &&
        isRealKeyPress;
    if (!isCopy || _allowsCopying) return null;
    _askToCopy();
    return true;
  }

  void _askToCopy() {
    final words = context.words;
    unawaited(_controller!.liftLimits(problem: words.copyingNotAllowed, news: words.canCopyNow));
  }

  void _noteSelection(PdfTextSelection selection) => hasSelection.value = selection.hasSelectedText;

  @override
  void copySelection() {
    if (!_allowsCopying) return _askToCopy();
    unawaited(_viewer.textSelectionDelegate.copyTextSelection());
  }

  @override
  void selectAll() {
    if (_ready) unawaited(_viewer.textSelectionDelegate.selectAllText());
  }

  // Layout

  Widget _buildViewer() {
    final colors = Theme.of(context).colorScheme;
    final isDark = colors.brightness == Brightness.dark;
    final background = isDark ? colors.surfaceContainerLowest : colors.surfaceContainerHighest;
    final kind = ScreenKind.of(context);
    final isComputer = kind == ScreenKind.computer;
    final onePage = _reading.onePage;
    final hidesPlace = !_showsBars || kind == ScreenKind.phone && isReadingAloud;
    return ColoredBox(
      color: background,
      child: Column(
        children: [
          Expanded(
            child: Stack(
              children: [
                Padding(
                  // A page that is in view as a whole must not be below the quick bar.
                  padding: EdgeInsets.symmetric(
                    horizontal: onePage && kind != ScreenKind.phone ? PagesHandle.roomForQuickBar : 0,
                  ),
                  child: Listener(
                    onPointerDown: (event) => _lastTouch = event.position,
                    child: LinkAddress(
                      viewer: _viewer,
                      links: _links,
                      child: PdfViewer(
                        _documentRef,
                        controller: _viewer,
                        initialPageNumber: _page.value,
                        params: _viewerParams(background),
                      ),
                    ),
                  ),
                ),
                if (!isComputer && !onePage && !hidesPlace && _pageCount > 1)
                  PositionedDirectional(
                    end: 0,
                    top: 0,
                    bottom: 0,
                    child: Center(
                      child: PageHandle(
                        page: _page,
                        pageCount: _pageCount,
                        onPressed: () => askForPage(context, pages),
                      ),
                    ),
                  ),
              ],
            ),
          ),
          // Below the page, which has to be in sight as a whole.
          if (onePage && !isComputer && _pageCount > 1)
            SafeArea(
              // Another bar below it has made room for the buttons of the system already.
              top: false,
              bottom: !isReadingAloud,
              minimum: const EdgeInsets.fromLTRB(8, 0, 8, _controlsGap),
              child: PageTurner(key: _turner, pages: pages, onAskForPage: () => askForPage(context, pages)),
            ),
        ],
      ),
    );
  }

  static const _controlsGap = 12.0;

  PdfViewerParams _viewerParams(Color background) {
    final dark = _reading.darkPages;
    final onePage = _reading.onePage;
    return PdfViewerParams(
      // The pictures of a file behind another one would only take memory.
      isVisible: TickerMode.valuesOf(context).enabled,
      layoutStrategy: onePage ? OnePageLayout(room: _freeRoom) : const EvenWidthLayout(),
      paging: onePage ? const PdfPaging() : null,
      // The wheel turns pages in both directions of swiping.
      scrollHorizontallyByMouseWheel: onePage && pageTurnAxis == Axis.horizontal,
      backgroundColor: background,
      pageDropShadow: BoxShadow(color: Colors.black.withAlpha(60), blurRadius: 4),
      boundaryMargin: onePage ? null : const EdgeInsets.only(bottom: 24) + _freeRoom,
      normalizeMatrix: _keepInSight,
      underflowAnchor: onePage ? null : PdfPageAnchor.topCenter,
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
        (_spokenMark..isDark = dark).paint,
      ],
      linkHandlerParams: PdfLinkHandlerParams(
        onLinkTap: _onLinkTap,
        customPainter: (canvas, pageRect, page, links) {
          _links[page.pageNumber] = links;
          final paint = Paint()..color = dark ? const Color(0x40FF8F8A) : const Color(0x22B3122A);
          // The others are comments and form fields, see [_onLinkTap].
          for (final link in links.where((link) => link.dest != null || link.url != null)) {
            for (final rect in link.rects) {
              canvas.drawRect(rect.toRectInDocument(page: page, pageRect: pageRect), paint);
            }
          }
        },
      ),
      // Not while a question is open over it, which needs the keyboard itself.
      keyHandlerParams: PdfViewerKeyHandlerParams(autofocus: ModalRoute.isCurrentOf(context) ?? true),
      textSelectionParams: PdfTextSelectionParams(onTextSelectionChange: _noteSelection),
      onKey: _onViewerKey,
      onGeneralTap: _onTap,
      customizeContextMenuItems: _customizeContextMenu,
      onPageChanged: (page) {
        if (page != null) _reading.page = _page.value = page;
      },
      onViewSizeChanged: _onViewSizeChanged,
      onViewerReady: (document, controller) {
        _ready = true;
        _viewSize = controller.viewSize;
        widget.file.place?.show(controller);
      },
      viewerOverlayBuilder: (context, size, handleLinkTap) => [
        if (_pageCount > 1 && !onePage && _isComputerScreen) PageScrollHandle(controller: _viewer),
      ],
    );
  }

  double _initialZoom(PdfDocument _, PdfViewerController controller, double _, double coverScale) =>
      controller.layout.fitMode == PdfFitMode.fit ? coverScale : pages.startZoom;

  void _customizeContextMenu(PdfViewerContextMenuBuilderParams params, List<ContextMenuButtonItem> items) {
    if (_allowsCopying || !params.textSelectionDelegate.hasSelectedText) return;
    void ask() {
      params.dismissContextMenu();
      _askToCopy();
    }

    // In a browser the viewer does not know about the limits.
    items
      ..removeWhere((item) => item.type == ContextMenuButtonType.copy)
      ..insert(0, ContextMenuButtonItem(onPressed: ask, label: context.words.copyingNotAllowedShort));
  }

  bool get _isComputerScreen => ScreenKind.of(context) == ScreenKind.computer;

  /// On a phone and a tablet, a tap that has nothing else to do hides the bars or brings them back.
  bool _onTap(BuildContext _, PdfViewerController viewer, PdfViewerGeneralTapHandlerDetails details) {
    final isTap = details.type == PdfViewerGeneralTapType.tap;
    if (!isTap || viewer.textSelectionDelegate.hasSelectedText) return false;
    if (_tapPage(details.documentPosition)) return true;
    if (_searching || _alwaysShowsBars) return false;
    _toggleBars();
    return true;
  }

  /// Whether [ReaderView.onTapPage] has used the tap.
  bool _tapPage(Offset position) {
    final index = _viewer.layout.pageLayouts.indexWhere((page) => page.contains(position));
    if (index < 0) return false;
    final place = _viewer.layout.pageLayouts[index];
    final scale = place.width / _document.pages[index].width;
    return widget.onTapPage?.call(index, (position - place.topLeft) / scale, scale * _viewer.currentZoom) ??
        false;
  }

  /// A computer has room for them. With a screen reader they would be hard to bring back.
  bool get _alwaysShowsBars => _isComputerScreen || MediaQuery.accessibleNavigationOf(context);

  @override
  Widget build(BuildContext context) {
    final kind = ScreenKind.of(context);
    final isPhone = kind == ScreenKind.phone;
    final showsBars = _showsBars || _alwaysShowsBars;
    // Searching and listening have bars of their own, and a phone has room for no more.
    final showsTools = showsBars && !_searching && !isReadingAloud;
    return Scaffold(
      appBar: kind == ScreenKind.computer || !showsBars || isPhone && _searching
          ? null
          : ReaderBar(reader: this),
      body: SafeArea(
        // Nothing is over the pages then.
        top: !showsBars,
        bottom: false,
        child: Column(
          children: [
            if (_searching)
              ReaderSearchBar(
                key: const ValueKey('search'),
                searcher: _searcher,
                focusNode: _searchFocus,
                currentPage: _page,
                onList: _listMatches,
                isListed: !isPhone && _listsMatches,
                onClose: _closeSearch,
              ),
            Expanded(
              key: const ValueKey('body'),
              child: PagesFrame(
                pages: pages,
                left: widget.left,
                lightPages: lightPages,
                // A phone has them in a sheet. The window can become as narrow as one while they are here.
                results: !isPhone && _searching && _listsMatches
                    ? SidePanel(
                        title: context.words.searchResults,
                        onClose: _hideMatches,
                        child: SearchResults(
                          searcher: _searcher,
                          document: _document,
                          onOpen: (index) => _searcher.goToMatchOfIndex(index),
                        ),
                      )
                    : null,
                hasQuickBar: showsBars,
                child: _buildViewer(),
              ),
            ),
            // It stays, because one that has to look for its answer again would come late and move the pages.
            if (widget.note case final note?)
              Visibility(visible: showsTools, maintainState: true, child: note),
            if (isReadingAloud)
              ReadAloudBar(
                key: const ValueKey('read aloud'),
                document: _document,
                controller: _viewer,
                mark: _spokenMark,
                onClose: toggleReadAloud,
              ),
          ],
        ),
      ),
      bottomNavigationBar: isPhone && showsTools ? const QuickBar() : null,
    );
  }
}

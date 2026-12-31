import 'dart:math';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';
import '../reader/even_width_layout.dart';
import 'pages_handle.dart';
import 'view_place.dart';
import 'working_file.dart';

/// The pages of the open file below a tool, one below the other, with a layer of the tool over each.
///
/// They start at the place where the last view of the file was. Pages are white here, also while reading dark ones.
class ToolPages extends StatefulWidget {
  const ToolPages({
    super.key,
    required this.file,
    required this.pages,
    required this.layer,
    this.over,
    this.roomBelow,
    this.focusNode,
    this.onKey,
    this.onTapOutside,
    this.onReady,
    this.onViewSizeChanged,
    this.onLessRoom,
    this.chosenZoom,
    this.textSelection = const PdfTextSelectionParams(enabled: false),
  });
  final WorkingFile file;
  final PagesHandle pages;

  /// Lies over a page, counted from 0, and gets all touches first. `scale` is how many pixels one point has.
  final Widget Function(BuildContext context, int page, double scale) layer;

  /// Lies over the whole view and does not move with the pages.
  final List<Widget> Function(BuildContext context, Size size)? over;

  /// How far the end of the last page can be moved up from the edge of the view, for something that lies [over] it.
  final double Function(BuildContext context)? roomBelow;

  /// Has the focus while nothing in a layer has it.
  final FocusNode? focusNode;

  /// See [PdfViewerParams.onKey].
  final PdfViewerOnKeyCallback? onKey;

  /// A tap beside the pages, or one that no layer has used.
  final VoidCallback? onTapOutside;

  /// The pages can be moved from now on.
  final VoidCallback? onReady;
  final VoidCallback? onViewSizeChanged;

  /// The view has got lower than it was [before], or has another width, so that what was in sight may not be any more.
  /// When it only gets higher, as when the keyboard goes, everything stays in sight.
  final void Function(Size before)? onLessRoom;

  /// The zoom with which the next view goes on, for a tool that also zooms by itself.
  final double Function()? chosenZoom;
  final PdfTextSelectionParams textSelection;

  @override
  State<ToolPages> createState() => _ToolPagesState();
}

class _ToolPagesState extends State<ToolPages> {
  PagesHandle get _pages => widget.pages;

  @override
  void initState() {
    super.initState();
    _pages.viewer.addListener(_notePlace);
  }

  @override
  void dispose() {
    _pages.viewer.removeListener(_notePlace);
    super.dispose();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _pages.fitOn(ScreenKind.of(context));
  }

  bool _isReady = false;

  void _notePlace() {
    if (!_isReady) return;
    widget.file.place = ViewPlace.of(_pages.viewer, zoom: widget.chosenZoom?.call()) ?? widget.file.place;
  }

  @override
  Widget build(BuildContext context) => PdfViewer(
    // The same file may be open in another view, so this one needs its own key.
    PdfDocumentRefDirect(
      _pages.document,
      autoDispose: false,
      key: PdfDocumentRefKey(_pages.document.sourceName, [this]),
    ),
    controller: _pages.viewer,
    initialPageNumber: _pages.page.value,
    params: PdfViewerParams(
      layoutStrategy: const EvenWidthLayout(),
      backgroundColor: Theme.of(context).colorScheme.surfaceContainerHighest,
      pageDropShadow: const BoxShadow(color: Colors.black26, blurRadius: 4, offset: Offset(0, 1)),
      // It grows with the pages.
      boundaryMargin: EdgeInsets.only(
        bottom: max(
          24,
          (widget.roomBelow?.call(context) ?? 0) / _pages.startZoomIn(MediaQuery.sizeOf(context).width),
        ),
      ),
      // As in the reader.
      sizeDelegateProvider: PdfViewerSizeDelegateProviderLegacy(
        useAlternativeFitScaleAsMinScale: false,
        minScale: 0.25,
        calculateInitialZoom: (_, _, _, _) => _pages.startZoom,
      ),
      underflowAnchor: PdfPageAnchor.topCenter,
      textSelectionParams: widget.textSelection,
      buildContextMenu: (context, _) => null,
      onGeneralTap: (_, _, _) {
        widget.onTapOutside?.call();
        return widget.onTapOutside != null;
      },
      keyHandlerParams: PdfViewerKeyHandlerParams(focusNode: widget.focusNode, autofocus: true),
      onKey: widget.onKey,
      onPageChanged: (page) {
        if (page != null) widget.file.reading.page = _pages.page.value = page;
      },
      onViewSizeChanged: (size, old, _) {
        widget.onViewSizeChanged?.call();
        if (old == null) return;
        if (size.height < old.height || size.width != old.width) widget.onLessRoom?.call(old);
      },
      onViewerReady: (_, viewer) {
        _isReady = true;
        widget.file.place?.show(viewer);
        widget.onReady?.call();
      },
      pageOverlaysBuilder: (context, rect, page) => [
        Positioned.fill(child: widget.layer(context, page.pageNumber - 1, rect.width / page.width)),
      ],
      viewerOverlayBuilder: widget.over == null ? null : (context, size, _) => widget.over!(context, size),
    ),
  );
}

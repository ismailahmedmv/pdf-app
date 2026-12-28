import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../words/words.dart';
import 'dark_pages.dart';

/// Small pictures of every page. Only the ones on screen are drawn.
class PageThumbnails extends StatefulWidget {
  const PageThumbnails({
    super.key,
    required this.document,
    required this.currentPage,
    required this.onOpen,
    this.lightPages,
  });
  final PdfDocument document;
  final ValueListenable<int> currentPage;
  final ValueChanged<int> onOpen;

  /// Given when the pages are shown dark.
  final LightPages? lightPages;

  @override
  State<PageThumbnails> createState() => _PageThumbnailsState();
}

class _PageThumbnailsState extends State<PageThumbnails> {
  static const _gap = 8.0;
  static const _padding = 12.0;

  ScrollController? _scroll;

  @override
  void dispose() {
    _scroll?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final columns = max(2, constraints.maxWidth ~/ 120);
      final cellWidth = (constraints.maxWidth - 2 * _padding - (columns - 1) * _gap) / columns;
      final cellHeight = cellWidth * 1.3 + 20 * MediaQuery.textScalerOf(context).scale(1) + 12;
      final pageCount = widget.document.pages.length;
      _scroll ??= ScrollController(
        initialScrollOffset: _offsetOfCurrentPage(pageCount, columns, cellHeight, constraints.maxHeight),
      );
      return Scrollbar(
        controller: _scroll,
        child: GridView.builder(
          controller: _scroll,
          padding: const EdgeInsets.all(_padding),
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: columns,
            mainAxisExtent: cellHeight,
            mainAxisSpacing: _gap,
            crossAxisSpacing: _gap,
          ),
          itemCount: pageCount,
          itemBuilder: (context, index) => ValueListenableBuilder(
            valueListenable: widget.currentPage,
            builder: (context, current, _) => _Thumbnail(
              document: widget.document,
              page: index + 1,
              isCurrent: current == index + 1,
              lightPages: widget.lightPages,
              onTap: () => widget.onOpen(index + 1),
            ),
          ),
        ),
      );
    },
  );

  double _offsetOfCurrentPage(int pageCount, int columns, double cellHeight, double viewHeight) {
    final rowHeight = cellHeight + _gap;
    final row = (widget.currentPage.value - 1) ~/ columns;
    final contentHeight = (pageCount / columns).ceil() * rowHeight - _gap + 2 * _padding;
    return (row * rowHeight + _padding - (viewHeight - cellHeight) / 2).clamp(
      0.0,
      max(0.0, contentHeight - viewHeight),
    );
  }
}

class _Thumbnail extends StatelessWidget {
  const _Thumbnail({
    required this.document,
    required this.page,
    required this.isCurrent,
    required this.lightPages,
    required this.onTap,
  });

  final PdfDocument document;
  final int page;
  final bool isCurrent;
  final LightPages? lightPages;
  final VoidCallback onTap;

  Widget _decorate(BuildContext context, Size size, PdfPage page, RawImage? picture) => Center(
    child: AspectRatio(
      aspectRatio: size.aspectRatio,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: lightPages == null ? Colors.white : darkPaper,
          boxShadow: [BoxShadow(color: Colors.black.withAlpha(60), blurRadius: 3)],
        ),
        child: picture == null || lightPages == null
            ? picture
            : CustomPaint(foregroundPainter: _DarkPainter(lightPages!, page), child: picture),
      ),
    ),
  );

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Semantics(
      button: true,
      selected: isCurrent,
      label: context.words.pageNumber(page),
      excludeSemantics: true,
      onTap: onTap,
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(8),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: Column(
            children: [
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(6, 6, 6, 4),
                  child: PdfPageView(
                    document: document,
                    pageNumber: page,
                    darkMode: lightPages == null ? null : darkPageColors,
                    decorationBuilder: _decorate,
                  ),
                ),
              ),
              Container(
                margin: const EdgeInsets.only(bottom: 4),
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 2),
                decoration: isCurrent
                    ? ShapeDecoration(shape: const StadiumBorder(), color: colors.primary)
                    : null,
                child: Text(
                  '$page',
                  style: theme.textTheme.labelMedium?.copyWith(
                    color: isCurrent ? colors.onPrimary : colors.onSurfaceVariant,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _DarkPainter extends CustomPainter {
  _DarkPainter(this.lightPages, this.page) : super(repaint: lightPages);
  final LightPages lightPages;
  final PdfPage page;

  @override
  void paint(Canvas canvas, Size size) => lightPages.paint(canvas, Offset.zero & size, page);

  @override
  bool shouldRepaint(_DarkPainter old) => old.lightPages != lightPages || old.page != page;
}

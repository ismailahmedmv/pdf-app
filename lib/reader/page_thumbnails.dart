import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

/// Small pictures of every page. Only the ones on screen are drawn.
class PageThumbnails extends StatefulWidget {
  const PageThumbnails({super.key, required this.document, required this.currentPage, required this.onOpen});
  final PdfDocument document;
  final ValueListenable<int> currentPage;
  final ValueChanged<int> onOpen;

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
      final columns = max(2, constraints.maxWidth ~/ 150);
      final cellWidth = (constraints.maxWidth - 2 * _padding - (columns - 1) * _gap) / columns;
      final cellHeight = cellWidth * 1.3 + MediaQuery.textScalerOf(context).scale(20) + 8;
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
    required this.onTap,
  });

  final PdfDocument document;
  final int page;
  final bool isCurrent;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Semantics(
      button: true,
      selected: isCurrent,
      label: 'Page $page',
      excludeSemantics: true,
      onTap: onTap,
      child: Material(
        color: isCurrent ? colors.secondaryContainer : Colors.transparent,
        borderRadius: BorderRadius.circular(8),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: Column(
            children: [
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(8, 8, 8, 4),
                  child: PdfPageView(
                    document: document,
                    pageNumber: page,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      boxShadow: [BoxShadow(color: Colors.black.withAlpha(60), blurRadius: 3)],
                    ),
                  ),
                ),
              ),
              Padding(
                padding: const EdgeInsets.only(bottom: 4),
                child: Text(
                  '$page',
                  style: theme.textTheme.labelMedium?.copyWith(
                    color: isCurrent ? colors.onSecondaryContainer : colors.onSurfaceVariant,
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

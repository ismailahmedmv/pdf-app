import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

/// Empty space below the last page, so it can be scrolled clear of [PageControls].
const pageControlsSpace = 56.0;

/// Zoom out, "4 / 20" and zoom in, with a button at each end to turn the page when [onTurn] is given.
class PageControls extends StatelessWidget {
  const PageControls({
    super.key,
    required this.page,
    required this.pageCount,
    required this.onAskForPage,
    required this.onZoomIn,
    required this.onZoomOut,
    this.onTurn,
  });

  final ValueListenable<int> page;
  final int pageCount;
  final VoidCallback onAskForPage;
  final VoidCallback onZoomIn;
  final VoidCallback onZoomOut;

  /// Gets the page to turn to.
  final ValueChanged<int>? onTurn;

  Widget _buildTurn(int step, String label, IconData icon) => ValueListenableBuilder(
    valueListenable: page,
    builder: (context, page, _) {
      final next = page + step;
      return IconButton(
        tooltip: label,
        icon: Icon(icon),
        onPressed: next >= 1 && next <= pageCount ? () => onTurn!(next) : null,
      );
    },
  );

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Material(
      color: theme.colorScheme.surfaceContainerHigh,
      elevation: 3,
      shape: const StadiumBorder(),
      clipBehavior: Clip.antiAlias,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (onTurn != null) _buildTurn(-1, 'Previous page', Icons.chevron_left),
          IconButton(tooltip: 'Zoom out', icon: const Icon(Icons.remove), onPressed: onZoomOut),
          Flexible(
            child: ValueListenableBuilder(
              valueListenable: page,
              builder: (context, page, _) => Tooltip(
                message: 'Go to a page',
                excludeFromSemantics: true,
                child: TextButton(
                  style: TextButton.styleFrom(
                    foregroundColor: theme.colorScheme.onSurface,
                    minimumSize: const Size(64, 48),
                    padding: const EdgeInsets.symmetric(horizontal: 8),
                  ),
                  onPressed: onAskForPage,
                  child: Text(
                    '$page / $pageCount',
                    semanticsLabel: 'Page $page of $pageCount. Go to a page',
                    textAlign: TextAlign.center,
                  ),
                ),
              ),
            ),
          ),
          IconButton(tooltip: 'Zoom in', icon: const Icon(Icons.add), onPressed: onZoomIn),
          if (onTurn != null) _buildTurn(1, 'Next page', Icons.chevron_right),
        ],
      ),
    );
  }
}

/// A handle at the edge that can be dragged to move quickly through a long file.
class PageScrollHandle extends StatelessWidget {
  const PageScrollHandle({super.key, required this.controller});
  final PdfViewerController controller;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return PdfViewerScrollThumb(
      controller: controller,
      thumbSize: const Size.square(48),
      margin: 0,
      thumbBuilder: (context, size, page, controller) => ExcludeSemantics(
        child: ColoredBox(
          color: Colors.transparent,
          child: Align(
            alignment: Alignment.centerRight,
            child: Container(
              width: 20,
              height: 44,
              decoration: BoxDecoration(
                color: colors.surfaceContainerHigh,
                borderRadius: const BorderRadius.horizontal(left: Radius.circular(10)),
                boxShadow: kElevationToShadow[2],
              ),
              child: Icon(Icons.unfold_more, size: 18, color: colors.onSurfaceVariant),
            ),
          ),
        ),
      ),
    );
  }
}

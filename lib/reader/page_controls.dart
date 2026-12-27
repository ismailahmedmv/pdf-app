import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../words/words.dart';
import '../workspace/pages_handle.dart';

/// The number of the page in view, at the edge of the pages. Asks for another one.
class PageHandle extends StatelessWidget {
  const PageHandle({super.key, required this.page, required this.pageCount, required this.onPressed});
  final ValueListenable<int> page;
  final int pageCount;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return ValueListenableBuilder(
      valueListenable: page,
      builder: (context, page, _) => Semantics(
        // Without this, the button would be the whole screen for a screen reader.
        container: true,
        button: true,
        label: context.words.pageOfGoTo(page, pageCount),
        excludeSemantics: true,
        onTap: onPressed,
        child: Tooltip(
          message: context.words.goToAPage,
          child: Material(
            color: colors.surfaceContainerHigh,
            elevation: 3,
            borderRadius: const BorderRadiusDirectional.horizontal(start: Radius.circular(24))
                .resolve(Directionality.of(context)),
            clipBehavior: Clip.antiAlias,
            child: InkWell(
              onTap: onPressed,
              child: ConstrainedBox(
                constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                child: Padding(
                  padding: const EdgeInsetsDirectional.only(start: 16, end: 4),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text('$page', style: Theme.of(context).textTheme.titleSmall),
                      Icon(Icons.unfold_more, size: 20, color: colors.onSurfaceVariant),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// "4 / 20" with a button at each side to turn the page.
class PageTurner extends StatelessWidget {
  const PageTurner({super.key, required this.pages, required this.onAskForPage});
  final PagesHandle pages;
  final VoidCallback onAskForPage;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    // Pages follow each other to the right in every language.
    return Directionality(
      textDirection: TextDirection.ltr,
      child: Material(
        color: colors.surfaceContainerHigh,
        elevation: 3,
        shape: const StadiumBorder(),
        clipBehavior: Clip.antiAlias,
        child: ValueListenableBuilder(
          valueListenable: pages.page,
          builder: (context, page, _) => Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              IconButton(
                tooltip: context.words.previousPage,
                icon: const Icon(Icons.chevron_left),
                onPressed: page > 1 ? () => pages.goToPage(page - 1) : null,
              ),
              Flexible(
                child: Tooltip(
                  message: context.words.goToAPage,
                  excludeFromSemantics: true,
                  child: TextButton(
                    style: TextButton.styleFrom(
                      foregroundColor: colors.onSurface,
                      minimumSize: const Size(64, 48),
                      padding: const EdgeInsets.symmetric(horizontal: 8),
                    ),
                    onPressed: onAskForPage,
                    child: Text(
                      '$page / ${pages.pageCount}',
                      semanticsLabel: context.words.pageOfGoTo(page, pages.pageCount),
                      textAlign: TextAlign.center,
                    ),
                  ),
                ),
              ),
              IconButton(
                tooltip: context.words.nextPage,
                icon: const Icon(Icons.chevron_right),
                onPressed: page < pages.pageCount ? () => pages.goToPage(page + 1) : null,
              ),
            ],
          ),
        ),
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
    final isMirrored = Directionality.of(context) == TextDirection.rtl;
    return PdfViewerScrollThumb(
      controller: controller,
      orientation: isMirrored ? ScrollbarOrientation.left : ScrollbarOrientation.right,
      thumbSize: const Size.square(48),
      margin: 0,
      thumbBuilder: (context, size, page, controller) => ExcludeSemantics(
        child: ColoredBox(
          color: Colors.transparent,
          child: Align(
            alignment: AlignmentDirectional.centerEnd,
            child: Container(
              width: 20,
              height: 44,
              decoration: BoxDecoration(
                color: colors.surfaceContainerHigh,
                borderRadius: const BorderRadiusDirectional.horizontal(start: Radius.circular(10)),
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

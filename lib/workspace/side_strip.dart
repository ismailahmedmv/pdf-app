import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import 'button_in_use.dart';
import 'file_controller.dart';
import 'pages_handle.dart';

/// The edge at the right of the pages on a computer: lists to open at the top, and the page and zoom at the bottom.
class SideStrip extends StatelessWidget {
  const SideStrip({super.key, required this.pages, required this.onAskForPage});
  final PagesHandle pages;
  final VoidCallback onAskForPage;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final controller = FileController.of(context);
    return Material(
      color: colors.surfaceContainerLow,
      shape: BorderDirectional(start: BorderSide(color: colors.outlineVariant)),
      child: SizedBox(
        width: 56,
        child: LayoutBuilder(
          builder: (context, constraints) => SingleChildScrollView(
            child: ConstrainedBox(
              constraints: BoxConstraints(minHeight: constraints.maxHeight),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    children: [
                      const SizedBox(height: 4),
                      for (final list in SideList.values)
                        IconButton(
                          tooltip: list.label(context.words),
                          icon: Icon(list.icon),
                          isSelected: controller.sideList == list,
                          style: styleInUse(context, isInUse: controller.sideList == list),
                          onPressed: () => controller.showSideList(controller.sideList == list ? null : list),
                        ),
                    ],
                  ),
                  ListenableBuilder(
                    listenable: Listenable.merge([pages.page, pages.viewer]),
                    builder: (context, _) => _buildPlace(context),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// The strip is narrow, and does not grow with the letters.
  static Widget _fit(Widget text) => FittedBox(fit: BoxFit.scaleDown, child: text);

  Widget _buildPlace(BuildContext context) {
    final text = Theme.of(context).textTheme.labelMedium;
    final page = pages.page.value;
    final words = context.words;
    return Column(
      children: [
        Tooltip(
          message: words.goToAPage,
          excludeFromSemantics: true,
          child: OutlinedButton(
            style: OutlinedButton.styleFrom(
              padding: const EdgeInsets.symmetric(horizontal: 4),
              minimumSize: const Size(44, 40),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
            ),
            onPressed: onAskForPage,
            child: _fit(Text('$page', semanticsLabel: words.pageOfGoTo(page, pages.pageCount))),
          ),
        ),
        const SizedBox(height: 4),
        ExcludeSemantics(
          child: _fit(
            // Numbers go from left to right in both languages.
            Text(words.ofPages(pages.pageCount), style: text, textDirection: TextDirection.ltr),
          ),
        ),
        IconButton(
          tooltip: words.previousPage,
          icon: const Icon(Icons.keyboard_arrow_up),
          onPressed: page > 1 ? () => pages.goToPage(page - 1) : null,
        ),
        IconButton(
          tooltip: words.nextPage,
          icon: const Icon(Icons.keyboard_arrow_down),
          onPressed: page < pages.pageCount ? () => pages.goToPage(page + 1) : null,
        ),
        const Divider(indent: 12, endIndent: 12, height: 8),
        IconButton(tooltip: words.zoomIn, icon: const Icon(Icons.add), onPressed: pages.zoomIn),
        if (pages.percent case final percent?) _fit(Text('$percent%', style: text)),
        IconButton(tooltip: words.zoomOut, icon: const Icon(Icons.remove), onPressed: pages.zoomOut),
        IconButton(
          tooltip: words.fitWidth,
          icon: const Icon(Icons.fit_screen_outlined),
          onPressed: pages.fit,
        ),
        const SizedBox(height: 4),
      ],
    );
  }
}

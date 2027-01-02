import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../reader/dark_pages.dart';
import '../reader/find_place.dart';
import '../words/words.dart';
import 'file_controller.dart';
import 'pages_handle.dart';
import 'quick_bar.dart';
import 'side_lists.dart';
import 'side_panel.dart';
import 'side_strip.dart';

/// Puts panels, the quick bar and the page controls around the pages on a wide screen. Only the pages on a phone.
///
/// The Tab key goes through each of them before it goes to the next one.
class PagesFrame extends StatelessWidget {
  const PagesFrame({
    super.key,
    required this.child,
    this.pages,
    this.left,
    this.comments,
    this.right,
    this.results,
    this.lightPages,
    this.hasQuickBar = true,
  });

  /// The pages.
  final Widget child;

  /// Null for a tool that shows something else than one page below the other. There are no lists and no zoom then.
  final PagesHandle? pages;

  /// A panel at the left.
  final Widget? left;

  /// Takes the place of the list of comments in the file, for a tool that has newer ones.
  final Widget? comments;

  /// Takes the place of any list, for a tool that has something to say or to ask at the right.
  final SidePanel? right;

  /// What a search has found. Takes the place of any list too.
  final SidePanel? results;
  final LightPages? lightPages;
  final bool hasQuickBar;

  /// When less than this is left for the pages, the list at the right lies over them instead of beside them.
  static const _roomForPages = 400.0;

  @override
  Widget build(BuildContext context) {
    final kind = ScreenKind.of(context);
    final controller = FileController.of(context);
    final pages = this.pages;
    final list = kind == ScreenKind.phone || pages == null ? null : controller.sideList;
    // The strip of a computer has a button for each list.
    final hasTabs = kind == ScreenKind.tablet && list != SideList.comments;
    final border = BorderSide(color: Theme.of(context).colorScheme.outlineVariant);
    final panel =
        right ??
        results ??
        (list == null
            ? null
            : SidePanel(
                title: hasTabs ? context.words.findPlace : list.label(context.words),
                onClose: () => controller.showSideList(null),
                child: list == SideList.comments && comments != null
                    ? comments!
                    : hasTabs
                    ? FindPlace(
                        list: list,
                        onChanged: controller.showSideList,
                        pages: pages!,
                        lightPages: lightPages,
                      )
                    : SideListView(list: list, pages: pages!, lightPages: lightPages),
              ));
    final side = panel == null
        ? null
        : DecoratedBox(
            position: DecorationPosition.foreground,
            decoration: BoxDecoration(border: BorderDirectional(start: border)),
            child: FocusTraversalGroup(child: panel),
          );
    final left = kind == ScreenKind.phone ? null : this.left;
    final panels = SidePanel.widthOf(context) * (left == null ? 1 : 2);
    // What a tool asks is about something on the pages, so that stays in sight.
    final isBeside = right != null || MediaQuery.sizeOf(context).width - panels >= _roomForPages;
    return Row(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (left != null)
          DecoratedBox(
            position: DecorationPosition.foreground,
            decoration: BoxDecoration(border: BorderDirectional(end: border)),
            child: FocusTraversalGroup(child: left),
          ),
        Expanded(
          // Keeps its state while panels come and go.
          key: const ValueKey('pages'),
          child: FocusTraversalGroup(
            child: Stack(
              children: [
                Positioned.fill(child: child),
                if (hasQuickBar && kind != ScreenKind.phone)
                  PositionedDirectional(
                    start: 12,
                    top: 12,
                    bottom: 12,
                    child: Align(
                      alignment: Alignment.topCenter,
                      widthFactor: 1,
                      child: FocusTraversalGroup(child: FloatingQuickBar()),
                    ),
                  ),
                if (side != null && !isBeside)
                  Positioned.fill(
                    // Narrower than usual when the panel at the left leaves no more.
                    child: Align(
                      alignment: AlignmentDirectional.centerEnd,
                      child: Material(elevation: 6, child: side),
                    ),
                  ),
              ],
            ),
          ),
        ),
        if (isBeside) ?side,
        if (kind == ScreenKind.computer && pages != null)
          FocusTraversalGroup(
            child: SideStrip(pages: pages, onAskForPage: () => askForPage(context, pages)),
          ),
      ],
    );
  }
}

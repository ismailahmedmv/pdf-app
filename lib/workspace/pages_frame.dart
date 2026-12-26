import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../reader/dark_pages.dart';
import 'file_controller.dart';
import 'pages_handle.dart';
import 'quick_bar.dart';
import 'side_lists.dart';
import 'side_panel.dart';
import 'side_strip.dart';

/// Puts panels, the quick bar and the page controls around the pages on a wide screen. Only the pages on a phone.
class PagesFrame extends StatelessWidget {
  const PagesFrame({
    super.key,
    required this.child,
    this.pages,
    this.left,
    this.comments,
    this.right,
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
  final LightPages? lightPages;
  final bool hasQuickBar;

  /// Narrower than this, the list at the right lies over the pages instead of beside them.
  static const _roomForLists = 1100.0;

  @override
  Widget build(BuildContext context) {
    final kind = ScreenKind.of(context);
    final controller = FileController.of(context);
    final pages = this.pages;
    final list = kind == ScreenKind.phone || pages == null ? null : controller.sideList;
    final side =
        right ??
        (list == null
            ? null
            : SidePanel(
                title: list.label,
                onClose: () => controller.showSideList(null),
                child: list == SideList.comments && comments != null
                    ? comments!
                    : SideListView(list: list, pages: pages!, lightPages: lightPages),
              ));
    // What a tool asks is about something on the pages, so that stays in sight.
    final isBeside = right != null || MediaQuery.sizeOf(context).width >= _roomForLists;
    return Row(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (kind != ScreenKind.phone) ?left,
        Expanded(
          // Keeps its state while panels come and go.
          key: const ValueKey('pages'),
          child: Stack(
            children: [
              Positioned.fill(child: child),
              if (hasQuickBar && kind != ScreenKind.phone)
                const PositionedDirectional(
                  start: 12,
                  top: 12,
                  bottom: 12,
                  child: _AtTop(FloatingQuickBar()),
                ),
              if (side != null && !isBeside)
                PositionedDirectional(end: 0, top: 0, bottom: 0, child: Material(elevation: 6, child: side)),
            ],
          ),
        ),
        if (isBeside) ?side,
        if (kind == ScreenKind.computer && pages != null)
          SideStrip(pages: pages, onAskForPage: () => askForPage(context, pages)),
      ],
    );
  }
}

class _AtTop extends StatelessWidget {
  const _AtTop(this.child);
  final Widget child;

  @override
  Widget build(BuildContext context) => Align(alignment: Alignment.topLeft, widthFactor: 1, child: child);
}

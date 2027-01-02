import 'dart:math';
import 'dart:ui' show SemanticsRole;

import 'package:material_ui/material_ui.dart';

/// Opens a menu at the button with this [context] that stays above the keyboard. Those of Flutter open behind it, because
/// they take the whole screen for free.
///
/// The keyboard stays when the menu does not [takeFocus]. With real keys, they have to reach it. Gives what was chosen.
Future<T?> showMenuAboveKeyboard<T>(
  BuildContext context,
  List<PopupMenuEntry<T>> items, {
  required bool takeFocus,
}) {
  final navigator = Navigator.of(context);
  final button = context.findRenderObject()! as RenderBox;
  final place = button.localToGlobal(Offset.zero, ancestor: navigator.overlay!.context.findRenderObject());
  return navigator.push(
    _MenuRoute<T>(
      button: place & button.size,
      items: items,
      themes: InheritedTheme.capture(from: context, to: navigator.context),
      barrierLabel: MaterialLocalizations.of(context).menuDismissLabel,
      requestFocus: takeFocus,
    ),
  );
}

class _MenuRoute<T> extends PopupRoute<T> {
  _MenuRoute({
    required this.button,
    required this.items,
    required this.themes,
    required this.barrierLabel,
    super.requestFocus,
  }) : super(traversalEdgeBehavior: TraversalEdgeBehavior.closedLoop);

  /// Where the button is on the screen.
  final Rect button;
  final List<PopupMenuEntry<T>> items;
  final CapturedThemes themes;

  @override
  final String barrierLabel;
  @override
  bool get barrierDismissible => true;
  @override
  Color? get barrierColor => null;
  @override
  Duration get transitionDuration => const Duration(milliseconds: 150);

  @override
  Widget buildTransitions(
    BuildContext context,
    Animation<double> animation,
    Animation<double> secondaryAnimation,
    Widget child,
  ) => FadeTransition(opacity: animation, child: child);

  @override
  Widget buildPage(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation) =>
      CustomSingleChildLayout(
        delegate: _MenuPlace(
          button,
          MediaQuery.paddingOf(context) + MediaQuery.viewInsetsOf(context) + const EdgeInsets.all(8),
        ),
        child: themes.wrap(
          Builder(
            builder: (context) => Material(
              color: Theme.of(context).colorScheme.surfaceContainer,
              elevation: 3,
              borderRadius: BorderRadius.circular(4),
              // For the colour of an entry that is only partly in sight.
              clipBehavior: Clip.antiAlias,
              child: ConstrainedBox(
                constraints: const BoxConstraints(minWidth: 200, maxWidth: 320),
                child: IntrinsicWidth(
                  stepWidth: 56,
                  child: Semantics(
                    role: SemanticsRole.menu,
                    scopesRoute: true,
                    namesRoute: true,
                    explicitChildNodes: true,
                    label: MaterialLocalizations.of(context).popupMenuLabel,
                    child: SingleChildScrollView(
                      padding: const EdgeInsets.symmetric(vertical: 8),
                      child: ListBody(children: items),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
}

/// Over the button, or as near to it as there is room.
class _MenuPlace extends SingleChildLayoutDelegate {
  const _MenuPlace(this.button, this.taken);
  final Rect button;

  /// By the system and the keyboard, at each edge of the screen.
  final EdgeInsets taken;

  @override
  BoxConstraints getConstraintsForChild(BoxConstraints constraints) =>
      BoxConstraints.loose(constraints.biggest).deflate(taken);

  @override
  Offset getPositionForChild(Size size, Size childSize) {
    final isAtEnd = button.center.dx > size.width / 2;
    final x = isAtEnd ? button.right - childSize.width : button.left;
    return Offset(
      min(max(x, taken.left), size.width - taken.right - childSize.width),
      min(max(button.top, taken.top), size.height - taken.bottom - childSize.height),
    );
  }

  @override
  bool shouldRelayout(_MenuPlace old) => button != old.button || taken != old.taken;
}

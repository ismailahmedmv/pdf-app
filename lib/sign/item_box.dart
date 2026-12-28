import 'package:flutter/semantics.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../words/words.dart';
import 'in_use_focus.dart';
import 'item_words.dart';
import 'placed_item.dart';
import 'sign_session.dart';

/// What a screen reader can do with something on a page. The others use fingers, a mouse or keys for it.
class ItemActions {
  const ItemActions({
    required this.move,
    required this.resize,
    required this.delete,
    required this.moveToPage,
  });
  final void Function(PlacedItem item, Offset by) move;

  /// One step larger, or smaller with -1.
  final void Function(PlacedItem item, int step) resize;
  final void Function(PlacedItem item) delete;

  /// Asks for the page. Null in a file with one page.
  final void Function(PlacedItem item)? moveToPage;
}

/// Something on a page, in the middle of this box. The page itself handles taps, which may land just beside it.
class ItemBox extends StatelessWidget {
  const ItemBox({
    super.key,
    required this.session,
    required this.item,
    required this.scale,
    required this.actions,
    required this.sortKey,
  });
  final SignSession session;
  final PlacedItem item;

  /// Screen pixels in one point.
  final double scale;
  final ItemActions actions;
  final SemanticsSortKey sortKey;

  /// Far enough to hear the difference, and near enough to reach a line.
  static const _step = centimetre / 2;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final item = this.item;
    final isSelected = session.selected?.id == item.id;
    CustomSemanticsAction action(String label) => CustomSemanticsAction(label: label);
    void edit() => session.startEditing(item.id);
    return InUseFocus(
      isInUse: isSelected,
      child: Semantics(
        label: item.describe(words),
        // Only phones and tablets have the actions below.
        hint: ScreenKind.hasWindows ? words.cornerHint : null,
        selected: isSelected,
        button: true,
        sortKey: sortKey,
        onTap: isSelected && item is TextItem ? edit : () => session.select(item.id),
        customSemanticsActions: {
          action(words.moveUp): () => actions.move(item, const Offset(0, -_step)),
          action(words.moveDown): () => actions.move(item, const Offset(0, _step)),
          action(words.moveLeft): () => actions.move(item, const Offset(-_step, 0)),
          action(words.moveRight): () => actions.move(item, const Offset(_step, 0)),
          action(words.itemLarger): () => actions.resize(item, 1),
          action(words.itemSmaller): () => actions.resize(item, -1),
          if (item is TextItem) action(words.editText): edit,
          action(words.delete): () => actions.delete(item),
          if (actions.moveToPage case final move?) action(words.moveToPage): () => move(item),
        },
        child: Center(
          child: CustomPaint(
            key: ValueKey('item ${item.id}'),
            painter: ItemPainter(item, scale),
            size: item.size * scale,
          ),
        ),
      ),
    );
  }
}

/// Draws [item], where one point has [scale] pixels.
class ItemPainter extends CustomPainter {
  const ItemPainter(this.item, this.scale);
  final PlacedItem item;
  final double scale;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(scale);
    item.paint(canvas);
  }

  // Repaints always, as the size of text can change with the system's fonts.
  @override
  bool shouldRepaint(ItemPainter old) => true;

  @override
  bool? hitTest(Offset position) => false;
}

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'field_box.dart';
import '../workspace/page_gestures.dart';
import 'placed_item.dart';
import 'sign_session.dart';
import 'text_direction.dart';

/// Everything laid over one page: its form fields and what has been placed.
class PageOverlay extends StatelessWidget {
  const PageOverlay({
    super.key,
    required this.session,
    required this.page,
    required this.scale,
    required this.onPlace,
    required this.onUseField,
    required this.onFieldDone,
  });

  final SignSession session;
  final int page;

  /// Screen pixels in one point.
  final double scale;
  final void Function(int page, Offset point) onPlace;
  final void Function(PdfField field) onUseField;
  final void Function(PdfField field) onFieldDone;

  /// Fingers land beside small things. This is half of a 48 pixel target.
  static const _reach = 24.0;

  void _tap(Offset position) {
    final point = position / scale;
    final reach = _reach / scale;
    if (session.tool != null) {
      onPlace(page, point);
      return;
    }
    final item = session.itemAt(page, point, slop: reach);
    final field = _fieldAt(point, reach);
    if (item != null && (item.rect.contains(point) || !(field?.rect.contains(point) ?? false))) {
      session.select(item.id);
    } else if (field != null) {
      onUseField(field);
    } else {
      session
        ..select(null)
        ..activateField(null);
    }
  }

  PdfField? _fieldAt(Offset point, double reach) {
    PdfField? nearest;
    var shortest = reach;
    for (final field in session.editableFields) {
      if (field.page != page) continue;
      final closest = Offset(
        point.dx.clamp(field.rect.left, field.rect.right),
        point.dy.clamp(field.rect.top, field.rect.bottom),
      );
      final distance = (point - closest).distance;
      if (distance < shortest) {
        nearest = field;
        shortest = distance;
      }
    }
    return nearest;
  }

  Widget _at(Rect rect, {required Key key, required Widget child}) => Positioned(
    key: key,
    left: rect.left * scale,
    top: rect.top * scale,
    width: rect.width * scale,
    height: rect.height * scale,
    child: child,
  );

  @override
  Widget build(BuildContext context) => Theme(
    // Pages are white whatever theme the app is in.
    data: ThemeData(
      colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF1B5FAA)),
      // Desktop density would trim the padding that keeps typed text in place.
      visualDensity: VisualDensity.standard,
    ),
    child: ListenableBuilder(
      listenable: session,
      builder: (context, _) {
        final editing = session.editing;
        return PassThrough(
          child: Stack(
            clipBehavior: Clip.none,
            children: [
              Positioned.fill(
                child: MouseRegion(
                  cursor: session.tool == null ? MouseCursor.defer : SystemMouseCursors.precise,
                  child: QuickTap(onTap: _tap),
                ),
              ),
              for (final field in session.fields)
                if (field.page == page)
                  _at(
                    field.rect,
                    key: ValueKey('field ${field.id}'),
                    child: IgnorePointer(
                      ignoring: session.tool != null,
                      child: FieldBox(
                        session: session,
                        field: field,
                        scale: scale,
                        onUse: () => onUseField(field),
                        onSubmitted: () => onFieldDone(field),
                      ),
                    ),
                  ),
              for (final item in session.items)
                if (item.page == page && item.id != editing?.id && !session.isCarried(item))
                  _at(
                    item.rect,
                    key: ValueKey('item ${item.id}'),
                    child: Semantics(
                      label: item.label(context.words),
                      selected: session.selected?.id == item.id,
                      button: true,
                      onTap: () => session.select(item.id),
                      child: CustomPaint(painter: ItemPainter(item, scale), child: const SizedBox.expand()),
                    ),
                  ),
              if (editing != null && editing.page == page)
                Positioned(
                  key: ValueKey('edit ${editing.id}'),
                  left: editing.rect.left * scale,
                  top: editing.rect.top * scale,
                  // Room for the caret, so lines break where they will be drawn.
                  width: editing.size.width * scale + TextBox.caretRoom,
                  child: TextBox(session: session, item: editing, scale: scale),
                ),
            ],
          ),
        );
      },
    ),
  );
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

/// Typing straight onto the page, looking just as it will when drawn.
class TextBox extends StatefulWidget {
  const TextBox({super.key, required this.session, required this.item, required this.scale});
  final SignSession session;
  final TextItem item;
  final double scale;

  static const _cursorWidth = 2.0;
  static const caretRoom = _cursorWidth + 1;

  @override
  State<TextBox> createState() => _TextBoxState();
}

class _TextBoxState extends State<TextBox> {
  late final _controller = TextEditingController(text: widget.item.text);
  final _focus = FocusNode();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _focus.requestFocus();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final item = widget.item;
    return MediaQuery.withNoTextScaling(
      child: DecoratedBox(
        position: DecorationPosition.foreground,
        decoration: BoxDecoration(
          border: Border.all(color: const Color(0xFF1B5FAA), strokeAlign: BorderSide.strokeAlignOutside),
        ),
        child: Semantics(
          label: context.words.textOnPage,
          // Laid out in points and enlarged, so lines sit just where they will be drawn.
          child: FittedBox(
            fit: BoxFit.fitWidth,
            alignment: Alignment.topLeft,
            child: SizedBox(
              width: item.size.width + TextBox.caretRoom / widget.scale,
              child: TextField(
                controller: _controller,
                focusNode: _focus,
                maxLines: null,
                keyboardType: TextInputType.multiline,
                style: TextItem.style(item.fontSize, item.ink),
                strutStyle: StrutStyle.disabled,
                textDirection: directionOf(_controller.text),
                cursorWidth: TextBox._cursorWidth / widget.scale,
                cursorColor: const Color(0xFF1B5FAA),
                inputFormatters: [
                  TextInputFormatter.withFunction(
                    (old, next) => widget.session.hasRoomFor(next.text) ? next : old,
                  ),
                ],
                decoration: InputDecoration(
                  isCollapsed: true,
                  border: InputBorder.none,
                  contentPadding: const EdgeInsets.all(TextItem.padding),
                ),
                onChanged: widget.session.editText,
              ),
            ),
          ),
        ),
      ),
    );
  }
}

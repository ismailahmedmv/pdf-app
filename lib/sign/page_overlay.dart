import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import '../workspace/page_gestures.dart';
import 'field_box.dart';
import 'in_use_focus.dart';
import 'item_box.dart';
import 'placed_item.dart';
import 'reading_order.dart';
import 'sign_session.dart';
import 'text_direction.dart';

/// Everything laid over one page: its form fields and what has been placed.
class PageOverlay extends StatelessWidget {
  const PageOverlay({
    super.key,
    required this.session,
    required this.page,
    required this.pageInView,
    required this.scale,
    required this.actions,
    required this.onPlace,
    required this.onPlaceInMiddle,
    required this.onUseField,
    required this.onFieldDone,
  });

  final SignSession session;
  final int page;

  /// Counted from 1.
  final ValueListenable<int> pageInView;

  /// Screen pixels in one point.
  final double scale;
  final ItemActions actions;
  final void Function(int page, Offset point) onPlace;

  /// In the middle of what is in sight of the page.
  final void Function(int page) onPlaceInMiddle;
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

  /// As large as a finger needs to find [item] with a screen reader, unless something else is there.
  Rect _areaOf(PlacedItem item, Iterable<Rect> others) {
    final rect = item.rect;
    final area = Rect.fromCenter(
      center: rect.center,
      width: max(rect.width, 2 * _reach / scale),
      height: max(rect.height, 2 * _reach / scale),
    );
    return others.any((other) => other != rect && other.overlaps(area)) ? rect : area;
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
      listenable: Listenable.merge([session, pageInView]),
      builder: (context, _) {
        final editing = session.editing;
        final fields = [
          for (final field in session.fields)
            if (field.page == page) field,
        ];
        final items = [
          for (final item in session.items)
            if (item.page == page && !session.isCarried(item)) item,
        ];
        final order = {
          for (final (index, thing) in inReadingOrder(fields, items).indexed)
            thing: OrdinalSortKey(index.toDouble()),
        };
        final places = [for (final field in fields) field.rect, for (final item in items) item.rect];
        return Semantics(
          container: true,
          explicitChildNodes: true,
          // After the words of the page, which the viewer reads out with the number of the page as their key.
          sortKey: OrdinalSortKey(page + 1.5),
          child: PassThrough(
            child: Stack(
              clipBehavior: Clip.none,
              children: [
                Positioned.fill(
                  child: MouseRegion(
                    cursor: session.tool == null ? MouseCursor.defer : SystemMouseCursors.precise,
                    child: QuickTap(onTap: _tap),
                  ),
                ),
                if (session.tool case final tool?)
                  Positioned.fill(
                    child: _WholePage(
                      tool: tool,
                      page: page,
                      isInView: page == pageInView.value - 1,
                      onUse: () => onPlaceInMiddle(page),
                    ),
                  ),
                for (final field in fields)
                  _at(
                    field.rect,
                    key: ValueKey('field ${field.id}'),
                    child: IgnorePointer(
                      ignoring: session.tool != null,
                      child: Semantics(
                        sortKey: order[field],
                        child: FieldBox(
                          session: session,
                          field: field,
                          scale: scale,
                          onUse: () => onUseField(field),
                          onSubmitted: () => onFieldDone(field),
                        ),
                      ),
                    ),
                  ),
                for (final item in items)
                  if (item.id != editing?.id)
                    _at(
                      _areaOf(item, places),
                      key: ValueKey('area ${item.id}'),
                      child: ItemBox(
                        session: session,
                        item: item,
                        scale: scale,
                        actions: actions,
                        sortKey: order[item]!,
                      ),
                    ),
                if (editing != null && editing.page == page)
                  Positioned(
                    key: ValueKey('edit ${editing.id}'),
                    left: editing.rect.left * scale,
                    top: editing.rect.top * scale,
                    // Room for the caret, so lines break where they will be drawn.
                    width: editing.size.width * scale + TextBox.caretRoom,
                    child: Semantics(
                      sortKey: order[editing],
                      child: TextBox(session: session, item: editing, scale: scale),
                    ),
                  ),
              ],
            ),
          ),
        );
      },
    ),
  );
}

/// Puts something on the page for a person who cannot point at a place on it. Fingers and a mouse go through it.
class _WholePage extends StatelessWidget {
  const _WholePage({required this.tool, required this.page, required this.isInView, required this.onUse});
  final SignTool tool;
  final int page;
  final bool isInView;
  final VoidCallback onUse;

  @override
  Widget build(BuildContext context) => InUseFocus(
    isInUse: isInView,
    child: Semantics(
      button: true,
      // The texts cannot have a choice with the name date.
      label: context.words.placeOn(tool == SignTool.date ? 'day' : tool.name, page + 1),
      hint: context.words.goesInMiddle,
      sortKey: const OrdinalSortKey(-1),
      onTap: onUse,
      child: const SizedBox.expand(),
    ),
  );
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
      if (!mounted || !widget.session.wantsKeyboard && !ScreenKind.hasWindows) return;
      widget.session.wantsKeyboard = false;
      _focus.requestFocus();
    });
  }

  @override
  void didUpdateWidget(TextBox old) {
    super.didUpdateWidget(old);
    final text = widget.item.text;
    // Such as after the name was chosen from the details.
    if (_controller.text == text) return;
    _controller.value = TextEditingValue(
      text: text,
      selection: TextSelection.collapsed(offset: text.length),
    );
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
        child: MergeSemantics(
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
      ),
    );
  }
}

import 'dart:math';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'field_text.dart';
import 'in_use_focus.dart';
import 'placed_item.dart';
import 'sign_session.dart';
import 'ink_color.dart';
import 'text_direction.dart';

const _fieldFill = Color(0xFFE9F1FB);
const _fieldLine = Color(0xFF7FA3CC);
const _activeLine = Color(0xFF1B5FAA);

String _labelOf(Words words, PdfField field) {
  final label = fieldLabel(field);
  return label.isEmpty ? words.field : words.apart(label);
}

/// One form field, laid exactly over its place on the page.
///
/// Taps on boxes and lists are handled by the page, which allows for a finger
/// landing just beside them. Only text needs a control of its own.
class FieldBox extends StatelessWidget {
  const FieldBox({
    super.key,
    required this.session,
    required this.field,
    required this.scale,
    required this.onUse,
    required this.onSubmitted,
  });

  final SignSession session;
  final PdfField field;

  /// Screen pixels in one point.
  final double scale;
  final VoidCallback onUse;
  final VoidCallback onSubmitted;

  bool get _isActive => session.activeField?.id == field.id;

  @override
  Widget build(BuildContext context) {
    final label = _labelOf(context.words, field);
    final checked = session.isChecked(field);
    // The page itself already shows what a read-only field holds.
    if (field.isReadOnly) {
      return Semantics(
        label: context.words.fieldFixed(label),
        value: session.textOf(field),
        child: const SizedBox.expand(),
      );
    }
    switch (field.kind) {
      case PdfFieldKind.text:
        return _FieldText(
          session: session,
          field: field,
          scale: scale,
          isActive: _isActive,
          onUse: onUse,
          onSubmitted: onSubmitted,
        );
      case PdfFieldKind.checkBox || PdfFieldKind.radioButton:
        final isRadio = field.kind == PdfFieldKind.radioButton;
        return InUseFocus(
          isInUse: _isActive,
          child: Semantics(
            label: label,
            checked: checked,
            inMutuallyExclusiveGroup: isRadio,
            onTap: onUse,
            child: CustomPaint(
              painter: _BoxPainter(isRadio: isRadio, checked: checked, isActive: _isActive),
              child: const SizedBox.expand(),
            ),
          ),
        );
      case PdfFieldKind.comboBox || PdfFieldKind.listBox:
        return InUseFocus(
          isInUse: _isActive,
          child: Semantics(
            button: true,
            label: label,
            value: session.textOf(field),
            onTap: onUse,
            excludeSemantics: true,
            child: _ListValue(text: session.textOf(field), scale: scale, field: field, isActive: _isActive),
          ),
        );
    }
  }
}

BoxDecoration _fieldDecoration(bool isActive) => BoxDecoration(
  color: _fieldFill,
  border: Border.all(color: isActive ? _activeLine : _fieldLine, width: isActive ? 2 : 1),
);

class _ListValue extends StatelessWidget {
  const _ListValue({required this.text, required this.scale, required this.field, required this.isActive});
  final String text;
  final double scale;
  final PdfField field;
  final bool isActive;

  @override
  Widget build(BuildContext context) {
    final size = fieldFontSize(field) * scale;
    return IgnorePointer(
      child: DecoratedBox(
        decoration: _fieldDecoration(isActive),
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: fieldPadding * scale),
          child: Row(
            // As on the page, whatever language the app is in.
            textDirection: TextDirection.ltr,
            children: [
              Expanded(
                child: Text(
                  text,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  textDirection: directionOf(text),
                  textScaler: TextScaler.noScaling,
                  style: TextItem.style(size, InkColor.black),
                ),
              ),
              if (field.rect.width > 24) Icon(Icons.arrow_drop_down, size: size * 1.4, color: _activeLine),
            ],
          ),
        ),
      ),
    );
  }
}

class _BoxPainter extends CustomPainter {
  const _BoxPainter({required this.isRadio, required this.checked, required this.isActive});
  final bool isRadio;
  final bool checked;
  final bool isActive;

  @override
  void paint(Canvas canvas, Size size) {
    final fill = Paint()..color = _fieldFill;
    final line = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = isActive ? 2 : 1
      ..color = isActive ? _activeLine : _fieldLine;
    final side = size.shortestSide;
    if (isRadio) {
      final center = size.center(Offset.zero);
      canvas
        ..drawCircle(center, side / 2, fill)
        ..drawCircle(center, max(0, side / 2 - line.strokeWidth / 2), line);
      if (checked) canvas.drawCircle(center, side * 0.26, Paint()..color = InkColor.black.color);
    } else {
      final box = Offset.zero & size;
      canvas
        ..drawRect(box, fill)
        ..drawRect(box.deflate(line.strokeWidth / 2), line);
      if (checked) {
        canvas.translate((size.width - side) / 2, (size.height - side) / 2);
        MarkItem.paintMark(canvas, Mark.tick, side, InkColor.black.color);
      }
    }
  }

  @override
  bool shouldRepaint(_BoxPainter old) =>
      old.isRadio != isRadio || old.checked != checked || old.isActive != isActive;

  @override
  bool? hitTest(Offset position) => false;
}

class _FieldText extends StatefulWidget {
  const _FieldText({
    required this.session,
    required this.field,
    required this.scale,
    required this.isActive,
    required this.onUse,
    required this.onSubmitted,
  });
  final SignSession session;
  final PdfField field;
  final double scale;
  final bool isActive;
  final VoidCallback onUse;
  final VoidCallback onSubmitted;

  @override
  State<_FieldText> createState() => _FieldTextState();
}

class _FieldTextState extends State<_FieldText> {
  late final _controller = TextEditingController(text: _value);

  /// The page goes from field to field, also over those that are not in sight yet.
  final _focus = FocusNode(skipTraversal: true);

  String get _value => widget.session.textOf(widget.field);

  @override
  void initState() {
    super.initState();
    _focus.addListener(_onFocus);
    if (widget.isActive) _takeFocus();
  }

  @override
  void didUpdateWidget(_FieldText old) {
    super.didUpdateWidget(old);
    if (_controller.text != _value) {
      _controller.value = TextEditingValue(
        text: _value,
        selection: TextSelection.collapsed(offset: _value.length),
      );
    }
    if (widget.isActive && !old.isActive) _takeFocus();
    if (!widget.isActive && old.isActive) _focus.unfocus();
  }

  void _takeFocus() => WidgetsBinding.instance.addPostFrameCallback((_) {
    if (!mounted || !widget.isActive) return;
    if (widget.session.wantsKeyboard || ScreenKind.hasWindows) _focus.requestFocus();
  });

  void _onFocus() {
    if (_focus.hasFocus) {
      widget.session.wantsKeyboard = false;
      widget.session.activateField(widget.field);
    } else {
      widget.session.endGesture();
    }
  }

  @override
  void dispose() {
    _focus.dispose();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final field = widget.field;
    final scale = widget.scale;
    final fontSize = fieldFontSize(field) * scale;
    return MediaQuery.withNoTextScaling(
      // The text itself has the name then, and not only what is around it.
      child: MergeSemantics(
        child: Semantics(
          label: _labelOf(context.words, field),
          onTap: widget.isActive ? null : widget.onUse,
          // Until it is being filled in, the page can be scrolled from here.
          child: IgnorePointer(
            ignoring: !widget.isActive,
            child: DecoratedBox(
              decoration: _fieldDecoration(widget.isActive),
              child: Align(
                alignment: Alignment.centerLeft,
                child: TextField(
                  controller: _controller,
                  focusNode: _focus,
                  style: TextItem.style(fontSize, InkColor.black),
                  strutStyle: StrutStyle.disabled,
                  textDirection: directionOf(_controller.text),
                  textAlignVertical: TextAlignVertical.top,
                  expands: field.isMultiline,
                  maxLines: field.isMultiline ? null : 1,
                  keyboardType: field.isMultiline ? TextInputType.multiline : TextInputType.text,
                  textInputAction: field.isMultiline ? TextInputAction.newline : TextInputAction.next,
                  inputFormatters: [
                    if (field.maxLength case final longest? when longest > 0)
                      LengthLimitingTextInputFormatter(longest),
                  ],
                  cursorWidth: 1.5,
                  decoration: InputDecoration(
                    isCollapsed: true,
                    border: InputBorder.none,
                    contentPadding: EdgeInsets.symmetric(
                      horizontal: fieldPadding * scale,
                      vertical: field.isMultiline ? 2 * scale : 0,
                    ),
                  ),
                  onChanged: (text) => widget.session.setText(field, text),
                  onEditingComplete: field.isMultiline ? null : widget.onSubmitted,
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

import 'dart:async';
import 'dart:math';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import '../workspace/page_gestures.dart';
import 'edit_session.dart';
import 'edited_line.dart';

const _blue = Color(0xFF1B5FAA);

/// Everything the Edit tool lays over one page: what can be tapped, what is different, and the line being typed in.
class EditLayer extends StatefulWidget {
  const EditLayer({super.key, required this.session, required this.page, required this.scale});
  final EditSession session;

  /// Counted from 0.
  final int page;

  /// Screen pixels in one point.
  final double scale;

  @override
  State<EditLayer> createState() => _EditLayerState();
}

typedef _Left = ({List<({PageLine line, Rect box})> lines, List<PictureOnPage> pictures});

class _EditLayerState extends State<EditLayer> {
  EditSession get _session => widget.session;
  int get _page => widget.page;
  double get _scale => widget.scale;

  /// Fingers land beside small things. This is half of a 48 pixel target.
  static const _reach = 24.0;

  Map<int, Patch> get _patches => _session.patchesOn(_page);
  bool _isDrawing = false;

  @override
  void initState() {
    super.initState();
    _session
      ..addListener(_follow)
      ..enter(_page);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    unawaited(_drawPatches());
  }

  @override
  void didUpdateWidget(EditLayer old) {
    super.didUpdateWidget(old);
    if (old.scale != _scale) unawaited(_drawPatches());
  }

  @override
  void dispose() {
    _session
      ..removeListener(_follow)
      ..leave(_page);
    super.dispose();
  }

  void _follow() {
    setState(() {});
    unawaited(_drawPatches());
  }

  // Patches

  /// The places on this page where something is gone, by id. The line being typed in comes first, because it waits.
  Map<int, Rect> get _gone => {
    for (final line in [?_editingHere, ..._session.changedLines(_page)]) line.line.ids.first: line.line.area,
    for (final picture in _session.itemsOn(_page)?.pictures ?? const <PictureOnPage>[])
      if (_session.isPictureDeleted((page: _page, id: picture.id))) picture.id: picture.box,
  };

  EditedLine? get _editingHere => switch (_session.editing) {
    final editing? when editing.page == _page => editing,
    _ => null,
  };

  Future<void> _drawPatches() async {
    if (_isDrawing) return;
    _isDrawing = true;
    try {
      while (mounted) {
        final gone = _gone;
        for (final id in _patches.keys.toList()) {
          if (!gone.containsKey(id)) setState(() => _patches.remove(id)?.image?.dispose());
        }
        final next = gone.entries.where((entry) => _isOld(entry.key, entry.value, gone)).firstOrNull;
        if (next == null) return;
        await _drawPatch(next.key, next.value, gone);
      }
    } finally {
      _isDrawing = false;
    }
  }

  double _sharpnessFor(Rect area) {
    final needed = _scale * MediaQuery.devicePixelRatioOf(context);
    // Small enough for any device.
    return min(needed, 4000 / max(area.longestSide, 1));
  }

  bool _isOld(int id, Rect box, Map<int, Rect> gone) {
    final patch = _patches[id];
    if (patch == null) return true;
    bool isMissing(Map<int, Rect> one, Map<int, Rect> other) => one.entries.any((entry) {
      return !other.containsKey(entry.key) && entry.value.inflate(2).overlaps(patch.area);
    });
    if (isMissing(gone, patch.gone) || isMissing(patch.gone, gone)) return true;
    // While zooming, a little too blurred is better than drawing it again and again.
    return patch.image != null && patch.sharpness * 1.5 < _sharpnessFor(box);
  }

  Future<void> _drawPatch(int id, Rect box, Map<int, Rect> gone) async {
    final removed = _session.removedOn(_page);
    final sharpness = _sharpnessFor(box);
    final size = _session.pageSizes[_page];
    // Whole pixels, so that the patch lies exactly over what it covers.
    double down(double value) => (value * sharpness).floorToDouble() / sharpness;
    double up(double value) => (value * sharpness).ceilToDouble() / sharpness;
    final around = box.inflate(1.5).intersect(Offset.zero & size);
    final area = Rect.fromLTRB(down(around.left), down(around.top), up(around.right), up(around.bottom));
    ui.Image? image;
    try {
      final picture = await pdfEditor.drawWithout(
        _session.file,
        _page,
        removed,
        area: area,
        scale: sharpness,
      );
      final done = Completer<ui.Image>();
      ui.decodeImageFromPixels(
        picture.pixels,
        picture.width,
        picture.height,
        ui.PixelFormat.rgba8888,
        done.complete,
      );
      image = await done.future;
    } on PdfEditException {
      // The new words then stay on white until the work is done.
    }
    if (!mounted) return image?.dispose();
    setState(() {
      _patches[id]?.image?.dispose();
      _patches[id] = (area: area, gone: gone, sharpness: sharpness, image: image);
    });
  }

  // Taps

  void _tap(Offset position) {
    final point = position / _scale;
    final line = _nearest(point, [
      for (final line in _session.itemsOn(_page)?.lines ?? const <PageLine>[])
        if (_session.boxOf(_page, line) case final box?) (item: line, box: box),
    ]);
    final picture = _nearest(point, [
      for (final picture in _session.itemsOn(_page)?.pictures.reversed ?? const <PictureOnPage>[])
        if (!_session.isPictureDeleted((page: _page, id: picture.id))) (item: picture, box: picture.box),
    ]);
    // Words are often on a picture, and it is hard to hit them exactly.
    if (line != null &&
        (picture == null || line.distance <= picture.distance || line.distance * _scale < 8)) {
      _session.edit(_page, line.item, point: point);
    } else if (picture != null) {
      _session.select((page: _page, id: picture.item.id));
    } else {
      _session.miss(_page);
    }
  }

  ({T item, double distance})? _nearest<T>(Offset point, List<({T item, Rect box})> things) {
    ({T item, double distance})? nearest;
    for (final (:item, :box) in things) {
      final beside = Offset(point.dx.clamp(box.left, box.right), point.dy.clamp(box.top, box.bottom));
      final distance = (point - beside).distance;
      if (distance * _scale > _reach || distance >= (nearest?.distance ?? double.infinity)) continue;
      nearest = (item: item, distance: distance);
    }
    return nearest;
  }

  _Left? _left;
  Object? _leftFor;

  /// The lines and pictures that can be tapped. The same ones for as long as only the line being typed in changes, because
  /// there can be thousands.
  _Left get _whatIsLeft {
    final items = _session.itemsOn(_page), editing = _editingHere?.line.ids.first;
    final others = [
      for (final line in _session.changedLines(_page))
        if (line.line.ids.first != editing) line,
    ];
    final pictures = [
      for (final picture in items?.pictures ?? const <PictureOnPage>[])
        if (!_session.isPictureDeleted((page: _page, id: picture.id))) picture,
    ];
    if (_leftFor case (final PageItems? oldItems, final int? oldEditing, final List<EditedLine> oldOthers)
        when identical(oldItems, items) &&
            oldEditing == editing &&
            listEquals(oldOthers, others) &&
            listEquals(_left?.pictures, pictures)) {
      return _left!;
    }
    _leftFor = (items, editing, others);
    return _left = (
      lines: [
        for (final line in items?.lines ?? const <PageLine>[])
          if (line.ids.first != editing)
            if (_session.boxOf(_page, line) case final box?) (line: line, box: box),
      ],
      pictures: pictures,
    );
  }

  Widget? _targets;
  Object? _targetsKey;

  /// What a screen reader finds, laid out in points. Flutter skips it when it is the same as before, so that a zoom does
  /// not build thousands of lines again.
  Widget _targetsFor(List<({PageLine line, Rect box})> lines, List<PictureOnPage> pictures) {
    final selected = _session.selected, words = context.words;
    final key = (lines, pictures, selected, words.localeName);
    if (key == _targetsKey) return _targets!;
    _targetsKey = key;
    return _targets = Stack(
      clipBehavior: Clip.none,
      children: [
        for (final (:line, :box) in lines)
          Positioned.fromRect(
            rect: box,
            child: Semantics(
              button: true,
              selected: selected == line.keyOn(_page),
              label: switch (_session.changedLine(line.keyOn(_page))?.text ?? line.text) {
                '' => words.editUnknownLine,
                final text => text,
              },
              onTapHint: words.editLineTapHint,
              sortKey: OrdinalSortKey(box.top),
              onTap: () => _session.edit(_page, line),
            ),
          ),
        for (final picture in pictures)
          Positioned.fromRect(
            rect: picture.box,
            child: Semantics(
              button: true,
              image: true,
              selected: selected == (page: _page, id: picture.id),
              label: words.editPicture,
              sortKey: OrdinalSortKey(picture.box.top),
              onTap: () => _session.select((page: _page, id: picture.id)),
            ),
          ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final editing = _editingHere;
    final selected = _session.selected;
    final (:lines, :pictures) = _whatIsLeft;
    final gone = _gone;
    bool isReady(EditedLine line) => _patches[line.line.ids.first]?.image != null;
    return Semantics(
      container: true,
      explicitChildNodes: true,
      // After the words of this page, which the viewer reads out by itself.
      sortKey: OrdinalSortKey(_page + 1.5),
      child: PassThrough(
        child: Stack(
          clipBehavior: Clip.none,
          children: [
            Positioned.fill(
              child: MouseRegion(
                cursor: SystemMouseCursors.text,
                child: QuickTap(onTap: _tap),
              ),
            ),
            for (final MapEntry(key: id, value: patch) in _patches.entries)
              // One for a line that was only looked at would hide it until the next one is drawn.
              if (patch.image case final image? when gone.containsKey(id))
                Positioned.fromRect(
                  key: ValueKey('patch $id'),
                  rect: _scaled(patch.area),
                  child: IgnorePointer(
                    child: RawImage(image: image, fit: BoxFit.fill),
                  ),
                ),
            Positioned.fill(
              child: IgnorePointer(
                child: CustomPaint(
                  painter: _EditPainter(
                    lines: [
                      for (final line in _session.changedLines(_page))
                        if (!line.isDeleted && line.line.ids.first != editing?.line.ids.first) line,
                    ],
                    // Nobody waits for the change. A page with thousands of shapes takes long to draw.
                    covers: [
                      for (final line in _session.changedLines(_page))
                        // One at an angle would take its neighbours along.
                        if (!isReady(line) && line.line.isLevel) line.line,
                    ],
                    // While typing, only the line itself stands out.
                    words: editing != null ? const [] : lines,
                    pictures: editing != null ? const [] : pictures,
                    selected: switch (selected) {
                      final key? when key.page == _page => [
                        for (final (:line, :box) in lines)
                          if (line.ids.first == key.id) box,
                        for (final picture in pictures)
                          if (picture.id == key.id) picture.box,
                      ].firstOrNull,
                      _ => null,
                    },
                    scale: _scale,
                  ),
                ),
              ),
            ),
            Positioned.fill(
              child: FittedBox(
                fit: BoxFit.fill,
                child: SizedBox.fromSize(
                  size: _session.pageSizes[_page],
                  child: _targetsFor(lines, pictures),
                ),
              ),
            ),
            if (editing != null) ...[
              Positioned(
                left: editing.textBox.left * _scale,
                top: editing.textBox.bottom * _scale,
                width: editing.textBox.width * _scale + _LineField.caretRoom(_scale),
                height: 2,
                child: const IgnorePointer(child: ColoredBox(color: _blue)),
              ),
              Positioned(
                key: ValueKey('edit ${editing.line.ids.first}'),
                left: editing.textBox.left * _scale,
                top: editing.textBox.top * _scale,
                width: editing.textBox.width * _scale + _LineField.caretRoom(_scale),
                height: editing.textBox.height * _scale,
                child: Semantics(
                  sortKey: OrdinalSortKey(editing.line.box.top),
                  child: _LineField(
                    session: _session,
                    line: editing,
                    scale: _scale,
                    isVisible: isReady(editing) || !editing.isUnchanged,
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Rect _scaled(Rect rect) =>
      Rect.fromLTRB(rect.left * _scale, rect.top * _scale, rect.right * _scale, rect.bottom * _scale);
}

class _EditPainter extends CustomPainter {
  _EditPainter({
    required this.lines,
    required this.covers,
    required this.words,
    required this.pictures,
    required this.selected,
    required this.scale,
  });
  final List<EditedLine> lines;

  /// Lines on the page that no patch hides yet.
  final List<PageLine> covers;

  /// What can be tapped.
  final List<({PageLine line, Rect box})> words;
  final List<PictureOnPage> pictures;
  final Rect? selected;
  final double scale;

  @override
  void paint(Canvas canvas, Size size) {
    canvas
      ..save()
      ..clipRect(Offset.zero & size)
      ..scale(scale);
    for (final line in covers) {
      canvas.drawRect(
        line.area.inflate(1),
        Paint()..color = _isLight(line) ? const Color(0xFF555555) : Colors.white,
      );
    }
    for (final line in lines) {
      canvas
        ..save()
        ..translate(line.area.left, line.area.top);
      line.paint(canvas);
      canvas.restore();
    }
    // A tint, because there is no room for a frame between the lines of a text. Where two of them meet, it is one.
    final onLight = Path(), onDark = Path();
    for (final (:line, :box) in words) {
      (_isLight(line) ? onDark : onLight).addRect(
        Rect.fromLTRB(box.left - 2 / scale, box.top, box.right + 2 / scale, box.bottom),
      );
    }
    canvas
      ..drawPath(onLight, Paint()..color = _blue.withValues(alpha: 0.12))
      ..drawPath(onDark, Paint()..color = Colors.white.withValues(alpha: 0.2));
    final pen = Paint()
      ..color = _blue.withValues(alpha: 0.6)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1 / scale;
    for (final picture in pictures) {
      final frame = picture.box.inflate(2 / scale);
      canvas.save();
      for (final (line: _, :box) in words) {
        // Words can stand on the edge of a picture.
        if (box.overlaps(frame) && frame.intersect(box) != box) {
          canvas.clipRect(box, clipOp: ui.ClipOp.difference);
        }
      }
      final dashes = Path();
      _addDashes(dashes, frame);
      canvas
        ..drawPath(dashes, pen)
        ..restore();
    }
    if (selected case final box?) {
      canvas.drawRect(
        box.inflate(2 / scale),
        pen
          ..color = _blue
          ..strokeWidth = 2 / scale,
      );
    }
    canvas.restore();
  }

  /// Light letters stand on something dark, and would not show on white.
  static bool _isLight(PageLine line) => Color(line.color).computeLuminance() > 0.7;

  void _addDashes(Path path, Rect box) {
    final dash = 4 / scale, step = 7 / scale;
    for (var x = box.left; x < box.right; x += step) {
      final end = min(x + dash, box.right);
      path
        ..moveTo(x, box.top)
        ..lineTo(end, box.top)
        ..moveTo(x, box.bottom)
        ..lineTo(end, box.bottom);
    }
    for (var y = box.top; y < box.bottom; y += step) {
      final end = min(y + dash, box.bottom);
      path
        ..moveTo(box.left, y)
        ..lineTo(box.left, end)
        ..moveTo(box.right, y)
        ..lineTo(box.right, end);
    }
  }

  @override
  bool shouldRepaint(_EditPainter old) =>
      !listEquals(old.lines, lines) ||
      !listEquals(old.covers, covers) ||
      !listEquals(old.words, words) ||
      !listEquals(old.pictures, pictures) ||
      old.selected != selected ||
      old.scale != scale;
}

/// Typing in the line itself, where it stands on the page and looking just as it will when drawn.
class _LineField extends StatefulWidget {
  const _LineField({required this.session, required this.line, required this.scale, required this.isVisible});
  final EditSession session;
  final EditedLine line;
  final double scale;

  /// False while the old words are still in sight, and the same.
  final bool isVisible;

  static const _cursorWidth = 2.0;

  /// What a text field keeps free after its text, in pixels: the cursor and one point. A little more, so that the text
  /// always fits on one line.
  static double caretRoom(double scale) => _cursorWidth + 1.1 * scale;

  @override
  State<_LineField> createState() => _LineFieldState();
}

class _LineFieldState extends State<_LineField> {
  late final _controller = _LooksController(
    TextEditingValue(
      text: widget.line.text,
      selection: TextSelection.collapsed(offset: widget.session.cursor),
    ),
    line: () => widget.session.editing ?? widget.line,
    isVisible: () => widget.isVisible,
  )..addListener(_follow);
  final _focus = FocusNode(debugLabel: 'Line');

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
  void dispose() {
    _controller.dispose();
    _focus.dispose();
    super.dispose();
  }

  /// Also signs that nobody sees, such as a bell.
  static final _breaks = RegExp('[\u0000-\u001f\u007f-\u009f\u2028\u2029]+');

  static TextEditingValue _inOneLine(TextEditingValue value) {
    if (!value.text.contains(_breaks)) return value;
    final before = value.text.substring(0, max(0, value.selection.extentOffset));
    return TextEditingValue(
      text: value.text.replaceAll(_breaks, ' '),
      selection: TextSelection.collapsed(offset: before.replaceAll(_breaks, ' ').length),
    );
  }

  void _follow() {
    if (widget.session.editing == null) return;
    final cursor = _controller.selection.extentOffset;
    widget.session.type(_controller.text, max(cursor, 0));
  }

  @override
  Widget build(BuildContext context) {
    final line = widget.line;
    return Theme(
      // Pages are white whatever theme the app is in.
      data: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: _blue),
        visualDensity: VisualDensity.standard,
        textSelectionTheme: const TextSelectionThemeData(
          cursorColor: appRed,
          selectionColor: Color(0x401B5FAA),
          selectionHandleColor: appRed,
        ),
      ),
      child: MediaQuery.withNoTextScaling(
        child: DecoratedBox(
          decoration: const BoxDecoration(color: Color(0x181B5FAA)),
          child: MergeSemantics(
            child: Semantics(
              label: context.words.textOnPage,
              // Laid out in points and enlarged, so letters sit just where they will be drawn.
              child: FittedBox(
                fit: BoxFit.fill,
                alignment: Alignment.topLeft,
                child: SizedBox(
                  width: line.textBox.width + _LineField.caretRoom(widget.scale) / widget.scale,
                  height: line.textBox.height,
                  child: TextField(
                    controller: _controller,
                    focusNode: _focus,
                    selectAllOnFocus: false,
                    // A field for one line would join the words of lines that are pasted. This one never gets a second line.
                    maxLines: null,
                    keyboardType: TextInputType.text,
                    textInputAction: TextInputAction.done,
                    style: widget.isVisible ? line.style : line.style.copyWith(color: Colors.transparent),
                    strutStyle: StrutStyle.disabled,
                    textDirection: line.direction,
                    textAlign: TextAlign.start,
                    cursorWidth: _LineField._cursorWidth / widget.scale,
                    cursorHeight: line.textBox.height,
                    // The bar has buttons for the line, and a tap elsewhere on the page ends typing.
                    onTapOutside: (_) {},
                    inputFormatters: [
                      // Lines that are pasted become one, with room between their words.
                      TextInputFormatter.withFunction((_, next) => _inOneLine(next)),
                      TextInputFormatter.withFunction((old, next) {
                        if (widget.session.hasRoomFor(next.text, cursor: next.selection.extentOffset)) {
                          return next;
                        }
                        widget.session.refuse();
                        return old;
                      }),
                    ],
                    decoration: const InputDecoration.collapsed(hintText: null),
                    onEditingComplete: widget.session.finishEditing,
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

/// Shows each letter in its own look.
class _LooksController extends TextEditingController {
  _LooksController(super.value, {required this.line, required this.isVisible}) : super.fromValue();
  final EditedLine Function() line;
  final bool Function() isVisible;

  @override
  TextSpan buildTextSpan({required BuildContext context, TextStyle? style, required bool withComposing}) {
    final now = line();
    return EditedLine.spanOf(
      text,
      style ?? now.style,
      now.text == text ? now.runs : const [],
      underlined: withComposing && value.isComposingRangeValid ? value.composing : TextRange.empty,
      isVisible: isVisible(),
    );
  }
}

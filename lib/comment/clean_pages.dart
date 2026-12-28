import 'dart:async';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import 'file_comments.dart';

/// The pages without the comments that were taken out. The viewer still draws those, because they are in the file.
class CleanPages extends ChangeNotifier {
  CleanPages(this._file);
  final PdfFile _file;

  /// Null while nothing was taken out.
  PdfDocument? get document => _document;
  PdfDocument? _document;

  /// The parts to show of it, by page.
  Map<int, Rect> areas = const {};

  Set<String> _wanted = const {};
  Set<String> _shown = const {};
  bool _isWorking = false;
  bool _isClosed = false;

  /// Takes out the comments with the ids in [removed], which are among [comments].
  Future<void> show(Set<String> removed, List<PdfComment> comments) async {
    if (setEquals(removed, _wanted)) return;
    _wanted = removed;
    if (_isWorking) return;
    _isWorking = true;
    while (!_isClosed && !setEquals(_shown, _wanted)) {
      final next = _wanted;
      final document = next.isEmpty ? null : await _open(next);
      if (_isClosed) {
        await document?.dispose();
        return;
      }
      final last = _document;
      _document = document;
      _shown = next;
      areas = {};
      for (final comment in comments) {
        if (!next.contains(comment.id)) continue;
        for (final gone in [comment, ...answersTo(comment, comments)]) {
          final area = gone.rect.inflate(4);
          areas[gone.page] = areas[gone.page]?.expandToInclude(area) ?? area;
        }
      }
      notifyListeners();
      // The patches of the last one go away with the next frame.
      WidgetsBinding.instance.addPostFrameCallback((_) => last?.dispose());
    }
    _isWorking = false;
  }

  /// Null when it does not work. The comment is then in sight until the tool is done.
  Future<PdfDocument?> _open(Set<String> removed) async {
    try {
      final bytes = await pdfEditor.changeComments(_file, removed: removed);
      return await PdfDocument.openData(
        bytes,
        sourceName: '${_file.name}#${identityHashCode(bytes)}',
        passwordProvider: createSimplePasswordProvider(_file.password),
        maxSizeToCacheOnMemory: largestCopy,
      );
    } on Object {
      return null;
    }
  }

  @override
  void dispose() {
    _isClosed = true;
    final last = _document;
    WidgetsBinding.instance.addPostFrameCallback((_) => last?.dispose());
    super.dispose();
  }
}

/// Covers the part of a page where comments were taken out with that part of the clean page.
class CleanPatch extends StatefulWidget {
  const CleanPatch({super.key, required this.cleanPages, required this.page, required this.scale});
  final CleanPages cleanPages;
  final int page;

  /// Screen pixels in one point.
  final double scale;

  @override
  State<CleanPatch> createState() => _CleanPatchState();
}

class _CleanPatchState extends State<CleanPatch> {
  ui.Image? _image;

  /// The part of the page in [_image].
  Rect _area = Rect.zero;

  /// Pixels in one point of [_image].
  double _sharpness = 0;
  PdfDocument? _drawn;

  @override
  void initState() {
    super.initState();
    widget.cleanPages.addListener(_draw);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _draw();
  }

  @override
  void didUpdateWidget(CleanPatch old) {
    super.didUpdateWidget(old);
    if (old.scale != widget.scale) _draw();
  }

  @override
  void dispose() {
    widget.cleanPages.removeListener(_draw);
    _image?.dispose();
    super.dispose();
  }

  Future<void> _draw() async {
    final document = widget.cleanPages.document;
    var area = widget.cleanPages.areas[widget.page];
    if (document == null || area == null) {
      if (_image == null) return;
      setState(() {
        _image?.dispose();
        _image = _drawn = null;
      });
      return;
    }
    // Twice as sharp as needed, so that not every bit of zooming draws it again.
    final needed = widget.scale * MediaQuery.devicePixelRatioOf(context);
    if (_drawn == document && _sharpness >= needed.clamp(0, _sharpest(area))) return;
    _drawn = document;
    final sharpness = _sharpness = (needed * 2).clamp(1, _sharpest(area));
    final page = document.pages[widget.page];
    // Whole pixels, so that the patch lies exactly over what it covers.
    area = area.intersect(Offset.zero & page.size);
    final x = (area.left * sharpness).floor(), y = (area.top * sharpness).floor();
    final width = (area.width * sharpness).ceil(), height = (area.height * sharpness).ceil();
    final drawn = await page.render(
      x: x,
      y: y,
      width: width,
      height: height,
      fullWidth: page.width * sharpness,
      fullHeight: page.height * sharpness,
      backgroundColor: 0xFFFFFFFF,
    );
    if (drawn == null) return;
    final image = await drawn.createImage();
    drawn.dispose();
    if (!mounted || _drawn != document || _sharpness != sharpness) return image.dispose();
    setState(() {
      _image?.dispose();
      _image = image;
      _area = Rect.fromLTWH(x / sharpness, y / sharpness, width / sharpness, height / sharpness);
    });
  }

  /// Keeps the picture small enough for any device.
  static double _sharpest(Rect area) => 4000 / area.longestSide;

  @override
  Widget build(BuildContext context) => _image == null
      ? const SizedBox.shrink()
      : Positioned.fromRect(
          rect: Rect.fromPoints(_area.topLeft * widget.scale, _area.bottomRight * widget.scale),
          child: IgnorePointer(
            child: RawImage(image: _image, fit: BoxFit.fill),
          ),
        );
}

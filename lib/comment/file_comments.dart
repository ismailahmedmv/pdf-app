import 'dart:math';

import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../workspace/working_file.dart';

final _read = Expando<Future<List<PdfComment>>>();

/// The comments in [file] as it is now. They are read again only after a change.
///
/// Throws a [PdfEditException] when they cannot be read.
Future<List<PdfComment>> commentsOf(WorkingFile file) {
  final now = file.file;
  return _read[now.bytes] ??= pdfEditor.readComments(now).onError<PdfEditException>((error, _) {
    _read[now.bytes] = null;
    throw error;
  });
}

extension CommentPlace on PdfComment {
  /// The box around what is drawn for it, on its page. [rect] can be larger.
  Rect get bounds {
    if (lines.isNotEmpty) return lines.reduce((all, line) => all.expandToInclude(line));
    final points = strokes.expand((stroke) => stroke);
    if (points.isEmpty) return rect;
    var (left, top, right, bottom) = (points.first.dx, points.first.dy, points.first.dx, points.first.dy);
    for (final Offset(:dx, :dy) in points) {
      left = min(left, dx);
      top = min(top, dy);
      right = max(right, dx);
      bottom = max(bottom, dy);
    }
    return Rect.fromLTRB(left, top, right, bottom).inflate(strokeWidth / 2);
  }

  /// How far [point] is from what is drawn for it. Nothing when it is on it.
  double distanceTo(Offset point) {
    if (lines.isNotEmpty) return lines.map((line) => _toBox(line, point)).reduce(min);
    if (strokes.isEmpty) return _toBox(rect, point);
    return strokes.map((stroke) => distanceToStroke(stroke, point, strokeWidth)).reduce(min);
  }

  /// With another look or text, as a new comment with [id].
  PdfComment copyAs(String id, {int? color, List<List<Offset>>? strokes}) => PdfComment(
    id: id,
    page: page,
    kind: kind,
    rect: rect,
    lines: lines,
    strokes: strokes ?? this.strokes,
    color: color ?? this.color,
    strokeWidth: strokeWidth,
    text: text,
  );

  PdfComment withText(String text) => PdfComment(
    id: id,
    page: page,
    kind: kind,
    rect: rect,
    lines: lines,
    strokes: strokes,
    color: color,
    strokeWidth: strokeWidth,
    text: text,
    author: author,
    changedAt: changedAt,
    answerTo: answerTo,
    canChangeText: canChangeText,
    canRemove: canRemove,
  );
}

double _toBox(Rect box, Offset point) => Offset(
  max(0, max(box.left - point.dx, point.dx - box.right)),
  max(0, max(box.top - point.dy, point.dy - box.bottom)),
).distance;

double distanceToStroke(List<Offset> stroke, Offset point, double width) {
  var nearest = (stroke.first - point).distance;
  for (var i = 1; i < stroke.length; i++) {
    final from = stroke[i - 1], step = stroke[i] - from;
    if (step == Offset.zero) continue;
    final along = ((point - from).dx * step.dx + (point - from).dy * step.dy) / step.distanceSquared;
    nearest = min(nearest, (from + step * along.clamp(0, 1) - point).distance);
  }
  return max(0, nearest - width / 2);
}

/// The comment at [point] on [page], or the nearest one within [reach] points. Of several, the one on top.
///
/// The lines of drawings can have a [lineReach] of their own.
PdfComment? commentAt(
  List<PdfComment> comments,
  int page,
  Offset point, {
  double reach = 0,
  double? lineReach,
}) {
  PdfComment? found;
  var shortest = double.infinity;
  for (final comment in comments) {
    // Answers are read with the comment that they belong to.
    if (comment.page != page || comment.answerTo.isNotEmpty) continue;
    final isDrawing = comment.kind == CommentKind.drawing;
    final limit = isDrawing ? lineReach ?? reach : reach;
    var distance = comment.distanceTo(point);
    if (distance > limit) continue;
    // Nobody hits a thin line exactly, so close to it is as good as on it.
    if (isDrawing) distance = max(0, distance - limit / 3);
    if (distance > shortest) continue;
    found = comment;
    shortest = distance;
  }
  return found;
}

/// Scrolls until [area] of [page], counted from 0, is in view. Keeps the zoom.
void showOnPage(PdfViewerController viewer, int page, Rect area) {
  if (!viewer.isReady || page >= viewer.layout.pageLayouts.length) return;
  final place = viewer.layout.pageLayouts[page];
  final scale = place.width / viewer.document.pages[page].width;
  final view = viewer.visibleRect.deflate(24 / viewer.currentZoom);
  double middle(double start, double end, double viewStart, double viewEnd) {
    final size = viewEnd - viewStart;
    if (start >= viewStart && end <= viewEnd) return (viewStart + viewEnd) / 2;
    return end - start > size ? start + size / 2 : (start + end) / 2;
  }

  final centre = Offset(
    middle(place.left + area.left * scale, place.left + area.right * scale, view.left, view.right),
    middle(place.top + area.top * scale, place.top + area.bottom * scale, view.top, view.bottom),
  );
  if ((centre - view.center).distance * viewer.currentZoom < 1) return;
  viewer.goTo(viewer.makeMatrixInSafeRange(viewer.calcMatrixFor(centre)));
}

/// All answers to [comment], and the answers to those.
List<PdfComment> answersTo(PdfComment comment, List<PdfComment> comments) {
  final ids = {comment.id};
  int size;
  do {
    size = ids.length;
    ids.addAll([
      for (final other in comments)
        if (ids.contains(other.answerTo)) other.id,
    ]);
  } while (ids.length > size);
  return [
    for (final other in comments)
      if (other.id != comment.id && ids.contains(other.id)) other,
  ];
}

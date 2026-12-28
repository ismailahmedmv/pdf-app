import 'package:flutter/gestures.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/comment/comment_session.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

/// Four pages: English, a drawing without text, Dhivehi with Arabic, and French.
const languages = '../read_aloud/languages.pdf';

/// Uses the pages of the open file the way a hand does.
extension CommentTester on AppTester {
  PdfViewerController get viewer => tester.widget<PdfViewer>(find.byType(PdfViewer).last).controller!;

  /// The work of the open Comment tool.
  CommentSession get session => controller.work! as CommentSession;
  List<CommentKind> get kinds => [for (final comment in session.comments) comment.kind];

  /// On the screen, from a place in points on [page], counted from 0.
  Offset onScreen(int page, Offset point) {
    final place = viewer.layout.pageLayouts[page];
    return viewer.documentToGlobal(
      place.topLeft + point * (place.width / viewer.document.pages[page].width),
    )!;
  }

  /// How many pixels of the screen are one point of the first page.
  double get scale => (onScreen(0, const Offset(1, 0)) - onScreen(0, Offset.zero)).dx;

  /// The box around [text] on [page], in points.
  Future<Rect> boxOf(String text, {int page = 0}) async {
    final shown = viewer.document.pages[page];
    final words = (await tester.runAsync(shown.loadStructuredText))!;
    final start = words.fullText.indexOf(text);
    expect(start, isNot(-1), reason: '$text is not on page $page');
    return PdfPageTextRange(
      pageText: words,
      start: start,
      end: start + text.length,
    ).bounds.toRect(page: shown);
  }

  /// Holds a finger on [from] and moves it to [to], or drags with the mouse.
  Future<void> mark(String from, String to, {int page = 0, bool withMouse = false}) async {
    final (start, end) = (await boxOf(from, page: page), await boxOf(to, page: page));
    final gesture = await tester.startGesture(
      onScreen(page, withMouse ? start.centerLeft + const Offset(1, 0) : start.center),
      kind: withMouse ? PointerDeviceKind.mouse : PointerDeviceKind.touch,
    );
    if (!withMouse) await tester.pump(const Duration(milliseconds: 400));
    final target = onScreen(page, withMouse ? end.centerRight - const Offset(1, 0) : end.center);
    await gesture.moveTo((onScreen(page, start.center) + target) / 2);
    await gesture.moveTo(target);
    await tester.pump();
    await gesture.up();
    await settle(3);
  }

  /// Draws through [points] of [page] with one finger.
  Future<void> draw(List<Offset> points, {int page = 0}) async {
    final gesture = await tester.startGesture(onScreen(page, points.first));
    for (final point in points.skip(1)) {
      await gesture.moveTo(onScreen(page, point));
      await tester.pump(const Duration(milliseconds: 16));
    }
    await gesture.up();
    await settle(3);
  }

  /// Moves two fingers from [from] to [to], which are places on the screen.
  Future<void> pinch((Offset, Offset) from, (Offset, Offset) to) async {
    final (first, second) = (await tester.startGesture(from.$1), await tester.startGesture(from.$2));
    for (var i = 1; i <= 10; i++) {
      await first.moveTo(Offset.lerp(from.$1, to.$1, i / 10)!);
      await second.moveTo(Offset.lerp(from.$2, to.$2, i / 10)!);
      await tester.pump(const Duration(milliseconds: 16));
    }
    await first.up();
    await second.up();
    await settle(5);
  }

  /// Puts the work of the open tool into the file.
  Future<void> finish() async {
    controller.finishTool().ignore();
    await settle();
  }

  Future<void> tapPage(Offset point, {int page = 0}) async {
    await tester.tapAt(onScreen(page, point));
    // Longer than a double tap takes.
    await settle(5);
  }

  /// The comments in the file as it is now.
  Future<List<PdfComment>> comments([PdfFile? file]) async =>
      (await tester.runAsync(() => pdfEditor.readComments(file ?? controller.file.file)))!;
}

import 'dart:async';
import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

/// Looks at the app frame by frame, with a keyboard that comes and goes as on a phone.
class Frames {
  Frames(this.app, {this.keyboard = 300});
  final AppTester app;

  /// How high it is.
  final double keyboard;
  WidgetTester get tester => app.tester;

  double _height = 0;

  /// The person has put it away with the button of the system.
  bool isKeyboardAway = false;

  PdfViewerController get viewer => tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
  double get top => viewer.visibleRect.top;
  Rect get pages => tester.getRect(find.byType(PdfViewer));

  /// Lets [count] frames pass, and [look]s after each.
  Future<void> pass(int count, [void Function()? look]) async {
    for (var i = 0; i < count; i++) {
      // PDFium answers meanwhile.
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 2)));
      final wanted = tester.testTextInput.isVisible && !isKeyboardAway ? keyboard : 0.0;
      _height += (wanted - _height).clamp(-keyboard / 17, keyboard / 17);
      tester.view.viewInsets = FakeViewPadding(bottom: _height);
      await tester.pump(const Duration(milliseconds: 16));
      look?.call();
    }
  }

  /// A finger moves the pages up, by [step] pixels in each frame. Down when it is negative.
  Future<void> drag(double distance, {double step = 6, void Function()? look}) async {
    final from = min(150, pages.height * 0.4) * distance.sign;
    final finger = await tester.startGesture(pages.center + Offset(0, from));
    // The first part only tells a drag from a tap.
    for (var gone = -20.0; gone < distance.abs(); gone += step) {
      await finger.moveBy(Offset(0, -step * distance.sign));
      await pass(1, look);
    }
    // It rests, so that the pages do not go on.
    await pass(12, look);
    await finger.up();
    await pass(30, look);
  }

  /// Two fingers go apart by [distance] pixels, one below the other. Together when it is negative.
  Future<void> pinch(double distance) async {
    final middle = pages.center, apart = Offset(0, distance > 0 ? 30 : 30 - distance / 2);
    final one = await tester.startGesture(middle - apart);
    final two = await tester.startGesture(middle + apart);
    for (var i = 0; i < 12; i++) {
      await one.moveBy(Offset(0, -distance / 24));
      await two.moveBy(Offset(0, distance / 24));
      await pass(1);
    }
    await one.up();
    await two.up();
    await pass(40);
  }

  /// How many pixels of [area] are dark.
  Future<int> ink(Rect area) async {
    final boundary = tester.renderObject<RenderRepaintBoundary>(find.byKey(const ValueKey('screen')));
    return (await tester.runAsync(() async {
      final image = await boundary.toImage();
      final pixels = (await image.toByteData(format: ui.ImageByteFormat.rawRgba))!;
      final width = image.width;
      image.dispose();
      var count = 0;
      for (var y = area.top.ceil(); y < area.bottom.floor(); y++) {
        for (var x = area.left.ceil(); x < area.right.floor(); x++) {
          if (pixels.getUint8((y * width + x) * 4) < 128) count++;
        }
      }
      return count;
    }))!;
  }
}

/// The real editor, which can be slow to draw the page without a line.
class SlowEditor implements PdfEditor {
  SlowEditor._(this._real);

  /// Used by the whole app until the test ends.
  static SlowEditor install() {
    final real = pdfEditor, slow = SlowEditor._(real);
    pdfEditor = slow;
    addTearDown(() => pdfEditor = real);
    return slow;
  }

  final PdfEditor _real;

  /// Holds up [drawWithout] until it completes, and [readFields] until the other one does.
  Completer<void>? waits, waitsForFields;

  @override
  dynamic noSuchMethod(Invocation invocation) => throw UnimplementedError('${invocation.memberName}');

  @override
  Future<PdfFacts> inspect(PdfFile file) => _real.inspect(file);

  @override
  Future<List<PdfField>> readFields(PdfFile file) async {
    await waitsForFields?.future;
    return _real.readFields(file);
  }

  @override
  Future<List<PdfComment>> readComments(PdfFile file) => _real.readComments(file);

  @override
  Future<PageItems> readPageItems(PdfFile file, int page) => _real.readPageItems(file, page);

  @override
  Future<RgbaPicture> drawWithout(
    PdfFile file,
    int page,
    Set<int> ids, {
    required Rect area,
    required double scale,
  }) async {
    await waits?.future;
    return _real.drawWithout(file, page, ids, area: area, scale: scale);
  }
}

/// A PDF with A4 pages, one for each letter of [pages]: `t` for lines of text, `s` for a scan and `e` for an empty one.
PdfFile a4Pages(String pages, {int lines = 36}) {
  String text(int page) => [
    'BT /F1 20 Tf 60 770 Td (Page $page heading) Tj ET',
    for (var i = 0; i < lines; i++)
      'BT /F1 11 Tf 60 ${735 - i * 19} Td (Line ${i + 1} of page $page goes on for a while) Tj ET',
  ].join('\n');
  final contents = [
    for (var page = 1; page <= pages.length; page++)
      switch (pages[page - 1]) {
        't' => text(page),
        's' => 'q 595 0 0 842 0 0 cm BI /W 2 /H 1 /BPC 8 /CS /G ID \xdd\xee EI Q',
        _ => ' ',
      },
  ];
  final first = pages.length + 4;
  final objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Count ${pages.length}/Kids[${[for (var i = 0; i < pages.length; i++) '${i + 4} 0 R'].join(' ')}]>>',
    '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>',
    for (var i = 0; i < pages.length; i++)
      '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ${first + i} 0 R>>',
    for (final content in contents) '<</Length ${content.length}>>\nstream\n$content\nendstream',
  ];
  final file = StringBuffer('%PDF-1.7\n');
  final places = <int>[];
  for (final (i, object) in objects.indexed) {
    places.add(file.length);
    file.write('${i + 1} 0 obj\n$object\nendobj\n');
  }
  final table = file.length;
  file.write('xref\n0 ${objects.length + 1}\n0000000000 65535 f \n');
  for (final place in places) {
    file.write('${'$place'.padLeft(10, '0')} 00000 n \n');
  }
  file.write('trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return PdfFile(name: 'pages.pdf', bytes: Uint8List.fromList(latin1.encode(file.toString())));
}

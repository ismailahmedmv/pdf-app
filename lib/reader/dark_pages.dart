import 'dart:async';
import 'dart:math';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';

const darkPaper = Color(0xFF1A1A1A);
const _ink = Color(0xFFE6E6E6);

/// Dark grey paper and light grey ink, because pure black and white are tiring at night. Colours in between are
/// lifted, so that blue links stay readable. Pictures keep their own colours.
final darkPageColors = PdfDarkModeSettings(
  toneCurve: PdfDarkModeToneCurve((light) => 0.9 - 0.8 * light * light),
);

/// The app's dark theme, with selected text that is clear on dark pages.
ThemeData darkReaderTheme() {
  final theme = buildTheme(Brightness.dark);
  return theme.copyWith(
    textSelectionTheme: TextSelectionThemeData(selectionColor: theme.colorScheme.primary.withAlpha(90)),
  );
}

/// Turns the colours round on pages that [darkPageColors] leaves light, because they are one big picture. Without
/// this, a scan would light up the room.
class LightPages extends ChangeNotifier {
  /// By page number, once it is known.
  final _isLight = <int, bool>{};
  final _asked = <int>{};
  bool _isDisposed = false;

  @override
  void dispose() {
    _isDisposed = true;
    super.dispose();
  }

  /// Paints over a page that was drawn with [darkPageColors] in [rect].
  void paint(Canvas canvas, Rect rect, PdfPage page) {
    final isLight = _isLight[page.pageNumber];
    if (isLight == null) {
      // Dark until it is known, so that a scan does not flash.
      canvas.drawRect(rect, Paint()..color = darkPaper);
      if (_asked.add(page.pageNumber)) unawaited(_find(page));
    } else if (isLight) {
      canvas.drawRect(
        rect,
        Paint()
          ..color = _ink
          ..blendMode = BlendMode.difference,
      );
      // The page covers the pixels at its edge only in part, which would leave a light line there.
      canvas.drawRect(
        rect,
        Paint()
          ..color = darkPaper
          ..style = PaintingStyle.stroke,
      );
    }
  }

  Future<void> _find(PdfPage page) async {
    var isLight = false;
    try {
      isLight = await _averageLight(page) > 0.5;
    } on Object {
      // Then the page stays as it is.
    }
    if (_isDisposed) return;
    _isLight[page.pageNumber] = isLight;
    notifyListeners();
  }

  /// From 0 for black to 1 for white, measured on a very small picture of the page.
  static Future<double> _averageLight(PdfPage page) async {
    final scale = 48 / max(page.width, page.height);
    final picture = await darkPageColors.toneCurve!.run(
      () => page.render(
        fullWidth: max(1, page.width * scale),
        fullHeight: max(1, page.height * scale),
        flags: darkPageColors.renderFlags,
      ),
    );
    if (picture == null) return 0;
    final pixels = picture.pixels;
    var sum = 0;
    for (var i = 0; i < pixels.length; i += 4) {
      sum += pixels[i] + pixels[i + 1] + pixels[i + 2];
    }
    picture.dispose();
    return sum / (pixels.length / 4 * 3 * 255);
  }
}

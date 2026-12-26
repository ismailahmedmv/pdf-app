import 'package:material_ui/material_ui.dart';

/// Screens at least this wide put tools at the side instead of the bottom.
const wideLayoutWidth = 720.0;

bool isWideLayout(BuildContext context) => MediaQuery.sizeOf(context).width >= wideLayoutWidth;

/// Bundled so that Dhivehi and Arabic look right on every system, without
/// fetching a font from the internet.
const scriptFonts = ['Noto Sans Thaana', 'Noto Sans Arabic'];

ThemeData buildTheme(Brightness brightness) {
  final colors = ColorScheme.fromSeed(seedColor: const Color(0xFF0B6E69), brightness: brightness);
  return ThemeData(
    colorScheme: colors,
    fontFamilyFallback: scriptFonts,
    appBarTheme: AppBarTheme(backgroundColor: colors.surface, scrolledUnderElevation: 1),
    snackBarTheme: const SnackBarThemeData(behavior: SnackBarBehavior.floating),
  );
}

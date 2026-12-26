import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

/// Screens at least this wide put tools at the side instead of the bottom.
const wideLayoutWidth = 720.0;

bool isWideLayout(BuildContext context) => MediaQuery.sizeOf(context).width >= wideLayoutWidth;

/// The three layouts of the app.
enum ScreenKind {
  /// Bars at the top and the bottom. Also for a narrow window on a computer.
  phone,

  /// Like a phone, with panels at the sides.
  tablet,

  /// Open files as tabs, and an open tool in a panel at the left.
  computer;

  static ScreenKind of(BuildContext context) => switch (isWideLayout(context)) {
    false => phone,
    true => _isComputer ? computer : tablet,
  };

  static bool get _isComputer => switch (defaultTargetPlatform) {
    TargetPlatform.windows || TargetPlatform.macOS || TargetPlatform.linux => true,
    TargetPlatform.android || TargetPlatform.iOS || TargetPlatform.fuchsia => false,
  };
}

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
    // A question on a wide window is easier to read when its lines are short.
    dialogTheme: const DialogThemeData(constraints: BoxConstraints(minWidth: 280, maxWidth: 560)),
    // Desktop systems shrink buttons by default, but many of their screens are touch screens.
    visualDensity: VisualDensity.standard,
    materialTapTargetSize: MaterialTapTargetSize.padded,
  );
}

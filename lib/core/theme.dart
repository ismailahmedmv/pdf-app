import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

/// Screens at least this wide put tools at the side instead of the bottom.
const wideLayoutWidth = 720.0;

bool isWideLayout(BuildContext context) => MediaQuery.sizeOf(context).width >= wideLayoutWidth;

/// Whether bars at the top and the bottom would leave too little between them, as on a phone on its side.
///
/// The keyboard makes no difference, because a layout that changes with it would close it again.
bool isLowScreen(BuildContext context) => MediaQuery.sizeOf(context).height < 500;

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
    true => hasWindows ? computer : tablet,
  };

  /// Whether this is a computer, however narrow the window of the app is.
  static bool get hasWindows => switch (defaultTargetPlatform) {
    TargetPlatform.windows || TargetPlatform.macOS || TargetPlatform.linux => true,
    TargetPlatform.android || TargetPlatform.iOS || TargetPlatform.fuchsia => false,
  };
}

/// Bundled so that Dhivehi and Arabic look right on every system, without
/// fetching a font from the internet.
const scriptFonts = ['Noto Sans Thaana', 'Noto Sans Arabic'];

ThemeData buildTheme(Brightness brightness) {
  // For Dhivehi, whose signs above and below the letters need room. It has longer words, too.
  final tall = Typography.tall2021.apply(heightFactor: 1.2);
  final colors = ColorScheme.fromSeed(seedColor: const Color(0xFF0B6E69), brightness: brightness);
  return ThemeData(
    colorScheme: colors,
    fontFamilyFallback: scriptFonts,
    typography: Typography.material2021(
      platform: defaultTargetPlatform,
      colorScheme: colors,
      tall: tall.copyWith(headlineSmall: tall.headlineSmall?.copyWith(fontSize: 20)),
    ),
    appBarTheme: AppBarTheme(backgroundColor: colors.surface, scrolledUnderElevation: 1),
    snackBarTheme: const SnackBarThemeData(behavior: SnackBarBehavior.floating),
    // A question on a wide window is easier to read when its lines are short.
    dialogTheme: const DialogThemeData(constraints: BoxConstraints(minWidth: 280, maxWidth: 560)),
    // Desktop systems shrink buttons by default, but many of their screens are touch screens.
    visualDensity: VisualDensity.standard,
    materialTapTargetSize: MaterialTapTargetSize.padded,
  );
}

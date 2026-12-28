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

/// The red of the icon.
const appRed = Color(0xFFB3122A);

/// The red of the app on greys without a tint. Made from the red alone, every surface would be pink.
///
/// What is wrong is amber, with a sign, see `ProblemText`: a red one would look like any button.
ColorScheme _colors(Brightness brightness) {
  final greys = ColorScheme.fromSeed(
    seedColor: appRed,
    brightness: brightness,
    dynamicSchemeVariant: DynamicSchemeVariant.neutral,
  );
  return switch (brightness) {
    Brightness.light => greys.copyWith(
      primary: appRed,
      onPrimary: Colors.white,
      primaryContainer: const Color(0xFFFFDAD9),
      onPrimaryContainer: const Color(0xFF7A0A1C),
      secondaryContainer: const Color(0xFFFBE0E0),
      onSecondaryContainer: const Color(0xFF7A0A1C),
      surface: const Color(0xFFFCFCFD),
      surfaceContainerLowest: Colors.white,
      surfaceContainerLow: const Color(0xFFF7F7F8),
      surfaceContainer: const Color(0xFFF2F2F4),
      surfaceContainerHigh: const Color(0xFFEEEEF0),
      surfaceContainerHighest: const Color(0xFFE8E8EB),
      onSurface: const Color(0xFF1B1B1D),
      onSurfaceVariant: const Color(0xFF4A4A4F),
      inverseSurface: const Color(0xFF303033),
      onInverseSurface: const Color(0xFFF2F2F4),
      outline: const Color(0xFF7A7A80),
      outlineVariant: const Color(0xFFCBCBD0),
      error: const Color(0xFF8A4B00),
      onError: Colors.white,
      errorContainer: const Color(0xFFFFE8C7),
      onErrorContainer: const Color(0xFF5C3200),
    ),
    Brightness.dark => greys.copyWith(
      primary: const Color(0xFFFF8F8A),
      onPrimary: const Color(0xFF560010),
      primaryContainer: const Color(0xFF7A1422),
      onPrimaryContainer: const Color(0xFFFFDAD9),
      secondaryContainer: const Color(0xFF54262B),
      onSecondaryContainer: const Color(0xFFFFDAD9),
      surface: const Color(0xFF121213),
      surfaceContainerLowest: const Color(0xFF0C0C0D),
      surfaceContainerLow: const Color(0xFF1A1A1C),
      surfaceContainer: const Color(0xFF1E1E20),
      surfaceContainerHigh: const Color(0xFF29292B),
      surfaceContainerHighest: const Color(0xFF343437),
      onSurface: const Color(0xFFE6E6E8),
      onSurfaceVariant: const Color(0xFFC6C6CB),
      inverseSurface: const Color(0xFFE6E6E8),
      onInverseSurface: const Color(0xFF303033),
      outline: const Color(0xFF909096),
      outlineVariant: const Color(0xFF45454A),
      error: const Color(0xFFFFB95C),
      onError: const Color(0xFF462A00),
      errorContainer: const Color(0xFF5A3A08),
      onErrorContainer: const Color(0xFFFFE0B5),
    ),
  };
}

ThemeData buildTheme(Brightness brightness) {
  // For Dhivehi, whose signs above and below the letters need room. It has longer words, too.
  final tall = Typography.tall2021.apply(heightFactor: 1.2);
  final colors = _colors(brightness);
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

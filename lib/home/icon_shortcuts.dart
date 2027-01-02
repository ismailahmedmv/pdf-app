import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../tools/document_tools.dart';
import '../words/words.dart';

/// What the person can start by holding the icon of the app on Android, or with a click of the right button on it in
/// Windows and Linux. Android has a picture for each, under the same name.
enum IconShortcut {
  scan,
  open,
  sign;

  String label(Words words) => switch (this) {
    scan => scanTool.label(words),
    open => words.openPdf,
    sign => signTool.label(words),
  };

  /// A computer has no scanner.
  bool get isOnComputers => this != scan;

  /// The one that has started the app on a computer. Each window there is an app of its own, and gets it in the arguments
  /// of `main`, such as `--shortcut=open`.
  static IconShortcut? among(List<String> arguments) {
    const start = '--shortcut=';
    final name = arguments.where((argument) => argument.startsWith(start)).firstOrNull;
    final shortcut = name == null ? null : values.asNameMap()[name.substring(start.length)];
    return shortcut != null && shortcut.isOnComputers ? shortcut : null;
  }
}

/// Our own code on the system side: `IconShortcuts.kt` and `jump_list.cpp`. Linux has the names in a file of its own, for
/// all languages: `linux/packaging`.
@visibleForTesting
const iconShortcutsChannel = MethodChannel('icon_shortcuts');

bool get _isAndroid => !kIsWeb && defaultTargetPlatform == TargetPlatform.android;
bool get _isWindows => !kIsWeb && defaultTargetPlatform == TargetPlatform.windows;

/// Puts the shortcuts on the icon, in the language of [words]. In a list, because a map loses its order on the way.
Future<void> nameIconShortcuts(Words words) async {
  if (!_isAndroid && !_isWindows) return;
  await iconShortcutsChannel.invokeMethod<void>('name', [
    for (final shortcut in IconShortcut.values)
      if (_isAndroid || shortcut.isOnComputers) [shortcut.name, shortcut.label(words)],
  ]);
}

/// Calls [start] with the shortcut that has started the app, if one did, and whenever the person uses one later.
Future<void> listenForIconShortcuts(ValueChanged<IconShortcut> start) async {
  if (!_isAndroid) return;
  Future<void> take() async {
    final name = await iconShortcutsChannel.invokeMethod<String>('chosen');
    if (IconShortcut.values.asNameMap()[name] case final shortcut?) start(shortcut);
  }

  iconShortcutsChannel.setMethodCallHandler((call) async {
    if (call.method == 'chosen') await take();
  });
  await take();
}

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../tools/document_tools.dart';
import '../words/words.dart';

/// What the person can start by holding the icon of the app on Android. The system side has a picture for each, under the
/// same name.
enum IconShortcut {
  scan,
  open,
  sign;

  String label(Words words) => switch (this) {
    scan => scanTool.label(words),
    open => words.openPdf,
    sign => signTool.label(words),
  };
}

/// Our own code on the system side: `IconShortcuts.kt`.
@visibleForTesting
const iconShortcutsChannel = MethodChannel('icon_shortcuts');

bool get _hasShortcuts => !kIsWeb && defaultTargetPlatform == TargetPlatform.android;

/// Puts the shortcuts on the icon, in the language of [words]. In a list, because a map loses its order on the way.
Future<void> nameIconShortcuts(Words words) async {
  if (!_hasShortcuts) return;
  await iconShortcutsChannel.invokeMethod<void>('name', [
    for (final shortcut in IconShortcut.values) [shortcut.name, shortcut.label(words)],
  ]);
}

/// Calls [start] with the shortcut that has started the app, if one did, and whenever the person uses one later.
Future<void> listenForIconShortcuts(ValueChanged<IconShortcut> start) async {
  if (!_hasShortcuts) return;
  Future<void> take() async {
    final name = await iconShortcutsChannel.invokeMethod<String>('chosen');
    if (IconShortcut.values.asNameMap()[name] case final shortcut?) start(shortcut);
  }

  iconShortcutsChannel.setMethodCallHandler((call) async {
    if (call.method == 'chosen') await take();
  });
  await take();
}

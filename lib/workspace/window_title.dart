import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/theme.dart';
import 'workspace.dart';

/// Shows the name of the file in sight at the top of a computer's window, or on the tab of a browser.
class WindowTitle extends StatefulWidget {
  const WindowTitle({super.key, required this.tab, required this.child});

  /// Null for the home screen.
  final WorkspaceTab? tab;
  final Widget child;

  @override
  State<WindowTitle> createState() => _WindowTitleState();
}

class _WindowTitleState extends State<WindowTitle> {
  /// The runner of each system changes its window.
  static const _window = OptionalMethodChannel('app_window');
  (String, bool)? _shown;

  void _show(String title, {required bool isEdited}) {
    if (!ScreenKind.hasWindows || _shown == (title, isEdited)) return;
    _shown = (title, isEdited);
    unawaited(_window.invokeMethod<void>('setTitle', {'title': title, 'isEdited': isEdited}));
  }

  @override
  Widget build(BuildContext context) {
    final tab = widget.tab;
    return ListenableBuilder(
      listenable: Listenable.merge([tab?.news]),
      builder: (context, child) {
        final isEdited = tab?.hasUnsavedWork?.call() ?? false;
        final title = windowTitle(tab?.file.file.name, isEdited: isEdited);
        if (kIsWeb) return Title(title: title, color: Theme.of(context).primaryColor, child: child!);
        _show(title, isEdited: isEdited);
        return child!;
      },
      child: widget.child,
    );
  }
}

/// `lease.pdf - Candor PDF`, with a `*` before it when there are changes that are not saved. A Mac shows the name alone and
/// has a mark of its own.
@visibleForTesting
String windowTitle(String? fileName, {required bool isEdited}) {
  if (fileName == null) return appName;
  final name = _shorten(fileName.replaceAll(_unseen, ''));
  if (!kIsWeb && defaultTargetPlatform == TargetPlatform.macOS) return name;
  return '${isEdited ? '*' : ''}$_leftToRight$name - $appName';
}

/// Could break the line, or turn the direction of all that follows.
final _unseen = RegExp('[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]');

/// Without it, some systems turn the whole line around for a name that starts in Dhivehi or Arabic.
const _leftToRight = '\u200e';

/// Leaves out the middle of a very long name, because its end often tells it from another one.
String _shorten(String name) {
  const start = 50, end = 30;
  final letters = name.characters;
  if (letters.length <= start + end) return name;
  return '${letters.take(start)}…${letters.takeLast(end)}';
}

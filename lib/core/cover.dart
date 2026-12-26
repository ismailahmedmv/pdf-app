import 'dart:async';

import 'package:material_ui/material_ui.dart';

import 'copy_buttons.dart';

/// Covers the screen while [work] runs, so that nothing else can be started.
Future<T> showCover<T>(BuildContext context, String label, Future<T> Function() work) async {
  final navigator = Navigator.of(context);
  final cover = DialogRoute<void>(
    context: context,
    barrierColor: Colors.transparent,
    barrierDismissible: false,
    builder: (context) => PopScope(canPop: false, child: WorkingCover(label: label)),
  );
  unawaited(navigator.push(cover));
  try {
    return await work();
  } finally {
    if (cover.isActive) navigator.removeRoute(cover);
  }
}

import 'dart:async';

import 'package:flutter/foundation.dart';

import 'file_service.dart';

/// Calls [tell] with the name of each file that the person wanted to save when Android had stopped the app behind the
/// window for it, now and whenever one comes later. The name is empty when nobody knows it.
///
/// Nothing was written, and the system side has deleted the empty file.
Future<void> listenForLostSaves(ValueChanged<String> tell) async {
  if (kIsWeb || defaultTargetPlatform != TargetPlatform.android) return;
  Future<void> take() async {
    final names = await savedNameChannel.invokeListMethod<String>('lost');
    for (final name in names ?? const <String>[]) {
      tell(cleanName(name));
    }
  }

  savedNameChannel.setMethodCallHandler((call) async {
    if (call.method == 'lost') await take();
  });
  await take();
}

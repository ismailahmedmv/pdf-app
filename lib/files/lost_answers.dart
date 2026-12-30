import 'dart:async';

import 'package:android_file_picker/android_file_picker.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';

import 'file_service.dart';

// Android may stop the app while a window of the system is in front of it. What the person does there then comes to an
// app that has just started and waits for nothing.

/// The files that the person has chosen meanwhile, as `IncomingFiles` gets them from the system side. Tells them once.
Future<List<Map<String, Object?>>> takeLostChoice() async {
  final platform = FilePickerPlatform.instance;
  if (platform is! FilePickerAndroid) return const [];
  const unreadable = {'name': '', 'problem': 'unreadable'};
  final LostFilePickerResult? lost;
  try {
    lost = await platform.retrieveLostData();
  } on Object {
    return const [unreadable]; // There was a choice, but the package cannot say which.
  }
  if (lost == null) return const [];
  if (lost.exception != null) return const [unreadable];
  final files = lost.files;
  return [
    for (final (index, file) in files.indexed)
      {
        'name': file.name,
        // A copy in the cache of the app.
        'path': file.path,
        'temporary': true,
        'more': index < files.length - 1,
      },
  ];
}

/// Calls [tell] with the name of each file that the person wanted to save meanwhile, now and whenever one comes later.
/// It is empty when nobody knows it. Nothing was written, and the system side has deleted the empty file.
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

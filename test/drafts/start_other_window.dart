import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;

/// Locks the file at [path] as another window of the app does, or tries to: `other_window.dart` says how that went. It is
/// a program of its own, because one program can lock a file twice.
Future<(Process, String)> startOtherWindow(String path) async {
  final dart = p.join(Platform.environment['FLUTTER_ROOT'] ?? '', 'bin', 'cache', 'dart-sdk', 'bin', 'dart');
  final window = await Process.start(dart, ['test/drafts/other_window.dart', path]);
  addTearDown(window.kill);
  return (window, await window.stdout.transform(utf8.decoder).transform(const LineSplitter()).first);
}

import 'dart:io';

import 'package:flutter/foundation.dart';

/// How many times its size a file takes in memory while it is changed, on top of what an open file takes.
const _timesForChange = 5, _timesForArranging = 6;

/// Whether the system may stop the app while it changes a file of [size] bytes, or [arranges] its pages, because too
/// little memory is free. Android stops apps before all of it is used, so a third has to be left.
bool mayLackMemory(int size, {bool arranges = false}) {
  final free = freeMemory();
  return free != null && size * (arranges ? _timesForArranging : _timesForChange) * 3 > free * 2;
}

/// Whether [size] bytes are free, or nobody knows. For what cannot work otherwise.
bool hasFreeMemory(int size) => switch (freeMemory()) {
  null => true,
  final free => size <= free,
};

/// In bytes. Null on Windows and the Mac, which go on with the disk instead of stopping the app, and in a browser, which
/// does not tell.
@visibleForTesting
int? Function() freeMemory = _freeMemory;

int? _freeMemory() {
  if (kIsWeb || !Platform.isAndroid && !Platform.isLinux) return null;
  try {
    final facts = File('/proc/meminfo').readAsStringSync();
    final kilobytes = RegExp(r'^MemAvailable: +(\d+) kB$', multiLine: true).firstMatch(facts)?[1];
    return kilobytes == null ? null : int.parse(kilobytes) * 1024;
  } on FileSystemException {
    return null;
  }
}

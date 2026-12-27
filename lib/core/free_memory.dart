import 'dart:io';

import 'package:flutter/foundation.dart';

/// How many times its size a file takes in memory while it is changed, on top of what an open file takes.
const _timesForChange = 5;

/// Whether the system may stop the app while it changes a file of [size] bytes, because too little memory is free.
bool mayLackMemory(int size) {
  final free = freeMemory();
  return free != null && size * _timesForChange > free;
}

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

import 'dart:io';

import 'package:flutter/foundation.dart';

/// How many times its size a file takes in memory while it is changed, on top of what an open file takes. Measured with
/// files of 100 and 200 MB. A file with a password or limits is there once more without them, and once more to check it.
const _timesForChange = 5, _timesForArranging = 6, _timesForEditing = 6, _moreForLock = 2;

/// Whether the system may stop the app while it changes a file of [size] bytes, because too little memory is free. It takes
/// more when the change [arranges] its pages or [edits] what is on them, and when the file [isLocked]. Android stops apps
/// before all of it is used, so a third has to be left.
bool mayLackMemory(int size, {bool arranges = false, bool edits = false, bool isLocked = false}) {
  final free = freeMemory();
  final times = arranges
      ? _timesForArranging
      : edits
      ? _timesForEditing
      : _timesForChange;
  return free != null && size * (times + (isLocked ? _moreForLock : 0)) * 3 > free * 2;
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

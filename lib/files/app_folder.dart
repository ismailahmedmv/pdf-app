import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path_provider/path_provider.dart';

/// The app's own private folder, for everything that it keeps: settings, recent files, unfinished work and the
/// signature.
///
/// On Windows it is the one that stays on the computer. An office may copy the other one to its server.
Future<Directory> appFolder() => defaultTargetPlatform == TargetPlatform.windows
    ? getApplicationCacheDirectory()
    : getApplicationSupportDirectory();

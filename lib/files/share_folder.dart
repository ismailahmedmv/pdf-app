import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';

import '../core/pdf_file.dart';
import 'folder_size.dart';

/// Copies for the share sheet, which cannot take a file from memory.
///
/// Whoever gets a file may read it a little later, so a copy stays for an hour. [tidy] removes the older ones. Nobody
/// else would: they are private files, and some systems never empty the folder for passing files.
///
/// On Android it does the same with what packages leave in the app's private cache.
class ShareFolder {
  ShareFolder({this._temporary = getTemporaryDirectory});
  final Future<Directory> Function() _temporary;

  static const _stay = Duration(hours: 1);

  /// On Windows, the folders of other apps are beside it.
  static const _ownName = 'pdf_app_shared';

  /// `share_plus` makes a copy of our copy.
  static const _copiesAgain = 'share_plus';

  /// The others are of `file_picker`, when the app was stopped while a file was chosen or saved.
  static const _namesOnAndroid = [_copiesAgain, 'file_picker', 'file_picker_save'];
  static bool get _isAndroid => defaultTargetPlatform == TargetPlatform.android;

  /// Where [add] has put something.
  final _added = <Directory>[];

  Future<List<Directory>> _folders() async {
    final temporary = await _temporary();
    return [
      for (final name in [_ownName, if (_isAndroid) ..._namesOnAndroid])
        Directory(p.join(temporary.path, name)),
    ];
  }

  /// Where the copy of [file] is.
  Future<String> add(PdfFile file) async {
    final folder = Directory(p.join((await _temporary()).path, _ownName));
    await folder.create(recursive: true);
    // Each in a folder of its own, so that it keeps its name.
    final own = await folder.createTemp();
    _added.add(own);
    final copy = File(p.join(own.path, p.basename(file.name)));
    await copy.writeAsBytes(file.bytes);
    return copy.path;
  }

  /// Deletes what [add] has put here, because nobody gets it. When the system [wasAsked], `share_plus` may have made its
  /// own copies too.
  Future<void> takeBack({required bool wasAsked}) async {
    final again = Directory(p.join((await _temporary()).path, _copiesAgain));
    for (final folder in [..._added, if (wasAsked && _isAndroid) again]) {
      try {
        if (await folder.exists()) await folder.delete(recursive: true);
      } on FileSystemException {
        // [tidy] may do it later.
      }
    }
  }

  Future<void> tidy() async {
    if (kIsWeb) return;
    final oldest = DateTime.now().subtract(_stay);
    try {
      for (final folder in await _folders()) {
        if (!await folder.exists()) continue;
        await for (final copy in folder.list()) {
          if ((await copy.stat()).modified.isBefore(oldest)) await copy.delete(recursive: true);
        }
      }
    } on Object {
      // The next time may work.
    }
  }

  /// How much room all copies take.
  Future<int> size() async {
    if (kIsWeb) return 0;
    var size = 0;
    for (final folder in await _folders()) {
      size += (await filesIn(folder)).size;
    }
    return size;
  }

  /// Deletes also what another app may still read.
  Future<void> clear() async {
    if (kIsWeb) return;
    for (final folder in await _folders()) {
      if (await folder.exists()) await folder.delete(recursive: true);
    }
  }
}

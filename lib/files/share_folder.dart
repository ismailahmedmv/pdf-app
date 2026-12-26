import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';

import '../core/pdf_file.dart';

/// Copies for the share sheet, which cannot take a file from memory.
///
/// Whoever gets a file may read it a little later, so a copy stays for an hour. [tidy] removes the older ones. Nobody
/// else would: they are private files, and some systems never empty the folder for passing files.
class ShareFolder {
  ShareFolder({this._temporary = getTemporaryDirectory});
  final Future<Directory> Function() _temporary;

  static const _stay = Duration(hours: 1);

  /// The second one is where the Android side of `share_plus` keeps a copy of its own.
  static const _names = ['shared_files', 'share_plus'];

  /// Where the copy of [file] is.
  Future<String> add(PdfFile file) async {
    final folder = Directory(p.join((await _temporary()).path, _names.first));
    await folder.create(recursive: true);
    // Each in a folder of its own, so that it keeps its name.
    final own = await folder.createTemp();
    final copy = File(p.join(own.path, p.basename(file.name)));
    await copy.writeAsBytes(file.bytes);
    return copy.path;
  }

  Future<void> tidy() async {
    if (kIsWeb) return;
    final oldest = DateTime.now().subtract(_stay);
    try {
      final temporary = await _temporary();
      for (final name in _names) {
        final folder = Directory(p.join(temporary.path, name));
        if (!await folder.exists()) continue;
        await for (final copy in folder.list()) {
          if ((await copy.stat()).modified.isBefore(oldest)) await copy.delete(recursive: true);
        }
      }
    } on Object {
      // The next time may work.
    }
  }
}

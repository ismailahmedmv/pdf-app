import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';

import 'app_storage.dart';

AppStorage createAppStorage() => FolderStorage(getApplicationSupportDirectory);

class FolderStorage implements AppStorage {
  FolderStorage(this._folder);
  final Future<Directory> Function() _folder;

  Future<File> _file(String name) async => File(p.join((await _folder()).path, name));

  @override
  Future<String?> read(String name) async {
    final file = await _file(name);
    if (!await file.exists()) return null;
    // Whoever asked finds out that a damaged text makes no sense. An error here means that it could not be read.
    return utf8.decode(await file.readAsBytes(), allowMalformed: true);
  }

  @override
  Future<void> write(String name, String text) async {
    final file = await _file(name);
    await file.parent.create(recursive: true);
    // Written next to the old one first, so that there is always a whole one.
    final next = File('${file.path}.new');
    await next.writeAsString(text, flush: true);
    await next.rename(file.path);
  }
}

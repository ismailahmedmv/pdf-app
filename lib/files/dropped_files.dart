import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;

import 'dropped_files_native.dart' if (dart.library.js_interop) 'dropped_files_web.dart' as platform;

/// A file from outside that is not read yet. All of its functions fail when it cannot be read.
class OfferedFile {
  const OfferedFile({required this.name, required this.isFolder, required this.size, required this.read});

  factory OfferedFile.onDisk(String path) {
    final file = File(path);
    return OfferedFile(
      name: p.basename(path),
      isFolder: () => FileSystemEntity.isDirectory(path),
      size: file.length,
      read: ([length]) async {
        if (length == null) return file.readAsBytes();
        final open = await file.open();
        try {
          return await open.read(length);
        } finally {
          await open.close();
        }
      },
    );
  }

  final String name;
  final Future<bool> Function() isFolder;
  final Future<int> Function() size;

  /// The first [length] bytes, or all of them.
  final Future<Uint8List> Function([int? length]) read;
}

/// Lets a person drop files on the page of a browser, which would otherwise show them in the place of the app. An app
/// gets such files from its window, see `IncomingFiles`. Returns what stops it.
void Function() listenForDrops({
  required void Function(bool isDragging) onDragging,
  required void Function(List<OfferedFile> files) onDrop,
}) => platform.listenForDrops(onDragging: onDragging, onDrop: onDrop);

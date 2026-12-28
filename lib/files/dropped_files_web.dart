import 'dart:js_interop';

import 'package:web/web.dart' as web;

import 'dropped_files.dart';

void Function() listenForDrops({
  required void Function(bool isDragging) onDragging,
  required void Function(List<OfferedFile> files) onDrop,
}) {
  // Text that is dragged within the page has none.
  bool hasFiles(web.DragEvent event) =>
      event.dataTransfer?.types.toDart.any((type) => type.toDart == 'Files') ?? false;
  final listeners = {
    'dragover': (web.DragEvent event) {
      if (!hasFiles(event)) return;
      // Says that they can be dropped. Without it, the browser opens them itself.
      event.preventDefault();
      event.dataTransfer!.dropEffect = 'copy';
      onDragging(true);
    }.toJS,
    'dragleave': (web.DragEvent event) {
      // It also comes when the mouse goes from one part of the page to another.
      if (event.relatedTarget == null) onDragging(false);
    }.toJS,
    'drop': (web.DragEvent event) {
      if (!hasFiles(event)) return;
      event.preventDefault();
      onDragging(false);
      onDrop(_filesIn(event.dataTransfer!));
    }.toJS,
  };
  // Before any part of the page gets them.
  final early = web.AddEventListenerOptions(capture: true);
  listeners.forEach((type, listener) => web.window.addEventListener(type, listener, early));
  return () => listeners.forEach((type, listener) => web.window.removeEventListener(type, listener, early));
}

/// The browser forgets what was dropped when the event is over, but not the files.
List<OfferedFile> _filesIn(web.DataTransfer data) => [
  for (var i = 0; i < data.items.length; i++)
    if (data.items[i].getAsFile() case final file?) _offer(file, data.items[i].webkitGetAsEntry()),
];

OfferedFile _offer(web.File file, web.FileSystemEntry? entry) {
  final isFolder = entry?.isDirectory ?? false;
  return OfferedFile(
    name: file.name,
    isFolder: () async => isFolder,
    size: () async => file.size,
    read: ([length]) async {
      final part = length == null ? file : file.slice(0, length);
      return (await part.arrayBuffer().toDart).toDart.asUint8List();
    },
  );
}

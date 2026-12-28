import 'dropped_files.dart';

void Function() listenForDrops({
  required void Function(bool isDragging) onDragging,
  required void Function(List<OfferedFile> files) onDrop,
}) => () {};

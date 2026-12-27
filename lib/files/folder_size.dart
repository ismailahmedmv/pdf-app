import 'dart:io';

/// How many files there are, and how much room they take in bytes.
typedef FilesOnDisk = ({int count, int size});

/// The files in [folder] and in the folders inside it. Only those whose name has this [ending], when there is one.
Future<FilesOnDisk> filesIn(Directory folder, {String ending = ''}) async {
  var count = 0, size = 0;
  if (await folder.exists()) {
    await for (final entry in folder.list(recursive: true, followLinks: false)) {
      if (entry is! File || !entry.path.endsWith(ending)) continue;
      try {
        size += await entry.length();
        count++;
      } on FileSystemException {
        // It was deleted meanwhile.
      }
    }
  }
  return (count: count, size: size);
}

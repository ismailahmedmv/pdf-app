import 'dart:math';
import 'dart:ui' as ui;

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../files/app_storage.dart';
import '../files/recent_files.dart';

typedef FilePreview = ({ui.Image picture, int pageCount});

/// Pictures of the first page of recent files. Each is made when a list first shows the file, and kept in memory only.
class FilePreviews {
  FilePreviews(this._recentFiles);
  final RecentFiles _recentFiles;
  final _previews = <String, Future<FilePreview?>>{};

  /// One at a time, so that a file that the person opens does not have to wait for all of them.
  final _queue = ChangeQueue();

  static const _width = 160.0;
  static const _tallest = 1.5 * _width;

  /// Null for a file that needs a password or cannot be read.
  Future<FilePreview?> of(RecentFile file) => _previews[file.id] ??= _queue.add(() => _make(file));

  Future<FilePreview?> _make(RecentFile file) async {
    try {
      final path = await _recentFiles.pathOf(file);
      if (path == null) return null;
      final document = await PdfDocument.openFile(path, passwordProvider: () => null);
      try {
        final page = document.pages.first;
        final height = _width * page.height / page.width;
        final pixels = await page.render(
          fullWidth: _width,
          fullHeight: height,
          height: min(height, _tallest).ceil(),
          backgroundColor: 0xFFFFFFFF,
        );
        if (pixels == null) return null;
        final picture = await pixels.createImage();
        pixels.dispose();
        return (picture: picture, pageCount: document.pages.length);
      } finally {
        await document.dispose();
      }
    } on Object {
      return null;
    }
  }
}

/// The first page of a file, or a sheet of paper when it cannot be shown.
class FilePicture extends StatelessWidget {
  const FilePicture({super.key, required this.file, required this.previews, this.width = 34});
  final RecentFile file;
  final FilePreviews previews;
  final double width;

  @override
  Widget build(BuildContext context) => ExcludeSemantics(
    child: Container(
      width: width,
      height: width * 1.36,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(2),
        boxShadow: const [BoxShadow(color: Colors.black38, blurRadius: 3, offset: Offset(0, 1))],
      ),
      child: FutureBuilder(
        future: previews.of(file),
        builder: (context, made) => switch (made.data) {
          final preview? => RawImage(
            image: preview.picture,
            fit: BoxFit.cover,
            alignment: Alignment.topCenter,
          ),
          null => Icon(Icons.description_outlined, size: width * 0.6, color: Colors.black38),
        },
      ),
    ),
  );
}

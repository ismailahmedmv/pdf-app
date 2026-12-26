import 'package:flutter/foundation.dart';

import '../core/pdf_file.dart';
import 'page_order.dart';

/// What an open tool has done and not yet put into the file. The bars around the tool work with this.
abstract interface class ToolWork implements Listenable {
  bool get canUndo;
  bool get canRedo;
  void undo();
  void redo();

  bool get hasChanges;

  /// What the tool does to a file, in one or two words, for the name of the copy: 'signed'.
  String get change;

  /// Makes the file with the changes in it. Called only when there are some.
  ///
  /// Null when that did not work, or the person has to do something first. The tool has then said so.
  Future<PdfFile?> finish();
}

/// The work of a tool that can move, add and delete pages.
abstract interface class PageWork implements ToolWork {
  /// Where the pages of the file that [finish] makes come from. Null while they are all where they were.
  PageOrder? get order;
}

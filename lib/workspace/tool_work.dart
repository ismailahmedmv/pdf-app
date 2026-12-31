import 'package:flutter/foundation.dart';

import '../core/pdf_file.dart';
import 'page_order.dart';

/// What an open tool has done, to keep on disk in case the system stops the app. [content] can be written as JSON, and
/// [files] are those that it needs besides the open one.
typedef ToolDraft = ({Map<String, Object?> content, List<PdfFile> files});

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

  /// Null when there is nothing to keep.
  ToolDraft? get draft;

  /// Goes on with a [draft] of the same tool on the same file. Called once, before the person has done anything.
  /// Leaves out what it cannot read. When it throws after that, the person is told that something is missing.
  Future<void> goOnWith(ToolDraft draft);
}

/// The work of a tool that can move, add and delete pages.
abstract interface class PageWork implements ToolWork {
  /// Where the pages of the file that [finish] makes come from. Null while they are all where they were.
  PageOrder? get order;
}

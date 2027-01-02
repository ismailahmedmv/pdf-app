import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/pdf_file.dart';
import '../engine/pdf_editor.dart';
import '../reader/dark_pages.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'pages_handle.dart';
import 'tool_work.dart';
import 'working_file.dart';

/// What the bars, panels and tools around an open file can ask for. All of it tells the person when it did not work.
///
/// One thing happens at a time. What is asked for meanwhile, such as by a second quick tap, does nothing.
abstract class FileController {
  static FileController of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<FileScope>()!.controller;

  WorkingFile get file;

  /// Null while reading.
  DocumentTool? get tool;

  /// The tool in the quick bar that is in use. The open tool says so with [showQuickTool].
  QuickTool? get quickTool;
  void showQuickTool(QuickTool? quickTool);

  /// Opens a tool, after putting the work of the open one into the file.
  Future<void> open(DocumentTool tool, {QuickTool? start});
  Future<void> openFileTool(FileTool tool);

  /// A tool that can change the file tells the bars about its work for as long as it is open.
  void attach(ToolWork work);
  void detach(ToolWork work);
  ToolWork? get work;

  /// Puts the work of the open tool into the file and closes the tool. False when the tool stays open, because the
  /// person has to do something first.
  Future<bool> finishTool();

  /// Closes the open tool without its work. Asks first when there is any.
  Future<void> dropTool();

  /// Makes [changed] the state of the file. [change] is one or two words for the name of the copy, such as 'smaller'.
  Future<bool> keep(PdfFile changed, String change);

  /// Undoes [keep] while [changed] is still the state of the file.
  Future<bool> takeBack(PdfFile changed);

  bool get canUndo;
  bool get canRedo;

  /// One step back in the open tool or, while reading, in the file.
  void undo();
  void redo();

  /// Whether the open panel makes the copy itself, from what was typed in it. Saving or sharing the file around it
  /// would leave that out without a word, so that is off.
  bool get savesInPanel;

  /// Asks where to save, and goes on with the copy as the open file. Saves [copy], or else the open file with the
  /// work of the open tool.
  Future<bool> saveCopy([PdfFile? copy]);

  /// The words on a button that saves the open file. A new file has no original, so saving it makes no copy.
  String saveLabel(Words words);

  /// Asks where to save [made], a file of its own that a tool has made. The open file and tool stay open.
  Future<bool> saveNewFile(PdfFile made);

  /// Shares [copy], or else the open file with the work of the open tool. [button] is where the share sheet points to.
  Future<void> share(BuildContext button, [PdfFile? copy]);
  Future<void> print();

  /// Tells the person that the author does not allow something, with [problem], and lets the owner lift the limits with
  /// their password. [news] then says what is possible. False when the limits are still there.
  ///
  /// No tool may have work, because the file is opened again.
  Future<bool> liftLimits({String? problem, String? news});

  /// Whether the file can have a star, which keeps it in the list of recent files.
  bool get canHaveStar;
  bool get isStarred;

  /// False when that did not work.
  Future<bool> toggleStar();

  /// Whether the panel with all tools is open. A phone has a sheet for them.
  bool get showsAllTools;
  void toggleAllTools();

  /// False once the file is no longer on the screen.
  bool get mounted;

  /// The list beside the pages on a wide screen.
  SideList? get sideList;
  void showSideList(SideList? list);

  /// Goes back to reading, with the field to search in.
  Future<void> search();

  /// The pages that are shown for reading. Null while a tool shows its own.
  ReaderActions? reader;

  /// The pages in sight, of the reader or of a tool. Null when there are none to scroll and zoom.
  PagesHandle? get pages;

  /// Set by the open tool when it has pages of its own.
  PagesHandle? toolPages;

  /// Set while the next reader should start with a search.
  bool startsWithSearch = false;

  /// Asked before the file is closed with the system's way back, the newest first. One that returns true has used it.
  List<bool Function()> get backHandlers;

  /// Closes the file. Asks first when it has changes that are not saved.
  Future<bool> closeFile();
}

/// What the bars can ask of the pages while reading.
abstract interface class ReaderActions {
  /// Where the pages are in the app. Use it to open something from a bar, because the bars can go away meanwhile.
  BuildContext get context;

  PagesHandle get pages;
  void search();
  void fit();
  void showOnePage(bool onePage);
  bool get isReadingAloud;
  void toggleReadAloud();

  /// Goes to [comment] and opens it.
  void showComment(PdfComment comment);

  /// Lets the keys scroll the pages.
  void takeFocus();

  /// Whether words on the pages are selected.
  ValueListenable<bool> get hasSelection;
  void copySelection();
  void selectAll();

  /// For small pictures of the pages. Null while the pages are not dark.
  LightPages? get lightPages;
}

/// What the panel beside the pages can show.
enum SideList {
  comments(Icons.forum_outlined),
  bookmarks(Icons.bookmark_outline),
  contents(Icons.format_list_bulleted),
  pages(Icons.grid_view);

  const SideList(this.icon);
  final IconData icon;

  String label(Words words) => switch (this) {
    comments => words.comments,
    bookmarks => words.bookmarks,
    contents => words.contents,
    pages => words.pages,
  };
}

/// Gives the widgets below it a [FileController]. They are built again when [state] changes.
class FileScope extends InheritedWidget {
  const FileScope({super.key, required this.controller, required this.state, required super.child});
  final FileController controller;

  /// Anything that is different when the controller has news.
  final Object state;

  @override
  bool updateShouldNotify(FileScope old) => old.state != state;
}

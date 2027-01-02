import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';

import '../core/pdf_file.dart';
import '../drafts/draft.dart';
import '../drafts/draft_store.dart';
import '../files/incoming_files.dart';
import '../files/recent_files.dart';
import '../tools/document_tools.dart';
import 'file_controller.dart';
import 'last_files.dart';
import 'working_file.dart';

/// An open file with its view. The key lets the view keep its state wherever it is put.
class WorkspaceTab {
  WorkspaceTab(this.file, {this.firstTool, this.draft, this.startedApp = false});
  final WorkingFile file;

  /// See [Arrival.startedApp].
  final bool startedApp;

  /// What the person goes on with. The view brings back the tool that was open.
  Draft? draft;

  /// Opened as soon as the file is in sight.
  DocumentTool? firstTool;

  /// Asks about unsaved changes, for whoever wants to close the file. Set by the view, like the others below.
  Future<bool> Function()? mayClose;

  /// Whether closing would ask. For a browser, which has a question of its own.
  bool Function()? hasUnsavedWork;

  /// The name that the file got when it was saved because of that question.
  String? savedAs;

  /// Opens a tool on a file that is in view already.
  Future<void> Function(DocumentTool tool)? openTool;

  /// The system's way back. False when there is nothing left to go back from.
  bool Function()? goBack;

  /// What can be done with the file, for the menu of a Mac.
  FileController? controller;

  /// Another number whenever the view has changed, for what is around it.
  final news = ValueNotifier(0);
}

/// All open files, and which one is in sight. A phone and a tablet have one at a time, a computer shows them as tabs.
class Workspace extends ChangeNotifier {
  Workspace({required this.recentFiles, DraftStore? drafts}) : drafts = drafts ?? DraftStore();
  final RecentFiles recentFiles;

  /// Keeps the work on the open files, and has what was left when the app was stopped.
  final DraftStore drafts;

  /// Called with the name of a file that was saved and closed in one go.
  ValueChanged<String>? onSavedAndClosed;

  /// What was open when a computer last had the app open.
  late final lastFiles = LastFiles(this);

  final _tabs = <WorkspaceTab>[];
  List<WorkspaceTab> get tabs => List.unmodifiable(_tabs);

  WorkspaceTab? _active;

  /// Null for the home screen.
  WorkspaceTab? get active => _active;

  /// The files that are being opened. A double click asks for the same one twice.
  final _opening = <(String, int)>{};

  /// Opens [file], and [tool] on it. Asks for a password when it needs one. Shows a file that is open already.
  /// See [WorkingFile.open] for [isNew], and [Arrival.startedApp].
  ///
  /// With [closesOthers] it takes the place of the open files, unless the person wants to stay with those.
  Future<void> open(
    BuildContext context,
    PdfFile file, {
    DocumentTool? tool,
    bool isNew = false,
    bool closesOthers = false,
    bool startedApp = false,
  }) async {
    if (await _tabOf(file) case final known?) {
      show(known);
      if (tool != null) await known.openTool?.call(tool);
      return;
    }
    final asked = (file.name, file.bytes.length);
    if (!_opening.add(asked)) return;
    try {
      final others = closesOthers ? tabs : const <WorkspaceTab>[];
      if (!await mayClose(others) || !context.mounted) return;
      final opened = await WorkingFile.open(context, file, isNew: isNew, folder: drafts.newFolder());
      if (opened == null) return;
      if (!context.mounted) return opened.dispose();
      // Only files that can be opened go in the list.
      unawaited(remember(file, isLimited: opened.isLimited));
      _tabs.add(_active = WorkspaceTab(opened, firstTool: tool, startedApp: startedApp));
      others.forEach(_remove);
      notifyListeners();
    } finally {
      _opening.remove(asked);
    }
  }

  Future<WorkspaceTab?> _tabOf(PdfFile file) async {
    for (final tab in tabs) {
      if (await tab.file.isFrom(file)) return tab;
    }
    return null;
  }

  /// Opens the file of [work] as it was when the app was stopped. It stays on the list when the person turns back.
  /// Throws a [DraftException] when that does not work.
  Future<void> goOn(BuildContext context, UnfinishedWork work) async {
    final (:draft, :folder) = await drafts.take(work);
    ({WorkingFile file, Draft draft})? opened;
    try {
      if (context.mounted) opened = await WorkingFile.goOn(context, draft, folder);
    } on Object {
      throw DraftException((words) => words.workNotOpened);
    } finally {
      if (opened == null) await drafts.giveBack(folder);
    }
    if (opened == null) return;
    _tabs.add(_active = WorkspaceTab(opened.file, draft: opened.draft));
    notifyListeners();
  }

  /// Deletes unfinished work.
  Future<void> throwAway(UnfinishedWork work) async {
    await drafts.throwAway(work);
    if (work.name case final name? when work.isNew ?? false) await _forget((name: name, content: work.made));
  }

  /// Closes [tab], whose work cannot be brought back, and leaves that work on the list.
  void giveBack(WorkspaceTab tab) {
    _remove(tab, keepsDraft: true);
    notifyListeners();
  }

  /// Before the app ends, when the person has agreed to that.
  Future<void> discardDrafts() => Future.wait([
    for (final tab in _tabs)
      if (tab.file.folder case final folder?) drafts.discard(folder),
  ]);

  /// Reading matters more than the shortcut, for example when storage is full. See [RecentFiles.add].
  Future<void> remember(PdfFile file, {bool? isLimited, String? older}) async {
    try {
      await recentFiles.add(file, isLimited: isLimited, older: older);
    } on Object {
      // See above.
    }
  }

  /// Browsers keep no files, and very large ones are not kept either.
  bool canHaveStar(WorkingFile file) => !kIsWeb && file.listedSize <= recentFiles.maxFileSize;

  /// False when too many files have a star already.
  Future<bool> setStarred(WorkingFile file, bool isStarred) async {
    var listed = recentFiles.findMarked(file.mark);
    if (listed == null) {
      // Newer files may have pushed it out of the list.
      final added = await file.readListed();
      await recentFiles.add(added, isLimited: file.isLimited);
      listed = recentFiles.find(added)!;
      if (file.isNew) file.made = listed.content;
    }
    return recentFiles.setStarred(listed, isStarred);
  }

  /// Takes a new file out of the list, because the person has thrown it away. One with a star stays, and so does another
  /// file with the same name.
  Future<void> _forget(FileMark file) async {
    try {
      final listed = recentFiles.findMarked(file);
      if (listed != null && !listed.isStarred) await recentFiles.remove(listed);
    } on Object {
      // It can still be removed from the list by hand.
    }
  }

  /// Opens the files of last time, and shows the one that was in sight. False when one of them is no longer there.
  Future<bool> openLast(BuildContext context) async {
    final files = lastFiles.offered;
    final inSight = lastFiles.inSight;
    WorkspaceTab? shown;
    var areAllThere = true;
    for (final listed in files) {
      final file = await recentFiles.open(listed);
      if (!context.mounted) return true;
      if (file == null) {
        areAllThere = false;
        continue;
      }
      await open(context, file);
      if (!context.mounted) return true;
      if (listed == inSight) shown = await _tabOf(file);
    }
    if (shown != null && _tabs.contains(shown)) show(shown);
    return areAllThere;
  }

  /// Shows the file in [tab], or the home screen.
  void show(WorkspaceTab? tab) {
    _active = tab;
    notifyListeners();
  }

  /// Shows the file beside the one in sight. The home screen is before the first one, as in the tabs.
  void showNext({bool back = false}) {
    final places = [null, ..._tabs];
    show(places[(places.indexOf(_active) + (back ? -1 : 1)) % places.length]);
  }

  /// Asks about the changes in each of [tabs]. False when the person wants to keep one of them open.
  Future<bool> mayClose(List<WorkspaceTab> tabs) async {
    for (final tab in tabs) {
      if (!(await tab.mayClose?.call() ?? true)) return false;
    }
    return true;
  }

  bool get hasUnsavedWork => _tabs.any((tab) => tab.hasUnsavedWork?.call() ?? false);

  /// Closes a file. Asks first when it has changes that are not saved.
  Future<bool> close(WorkspaceTab tab) async {
    if (!_tabs.contains(tab) || !await mayClose([tab])) return false;
    _remove(tab);
    notifyListeners();
    // The view of the file could have said so itself, but it is gone.
    if (tab.savedAs case final name?) onSavedAndClosed?.call(name);
    return true;
  }

  void _remove(WorkspaceTab tab, {bool keepsDraft = false}) {
    final index = _tabs.indexOf(tab);
    if (index < 0) return;
    _tabs.removeAt(index);
    if (_active == tab) _active = _tabs.isEmpty ? null : _tabs[index == 0 ? 0 : index - 1];
    if (tab.file.folder case final folder?) {
      unawaited(keepsDraft ? drafts.giveBack(folder) : drafts.discard(folder));
    }
    if (tab.file.isNew && !keepsDraft) unawaited(_forget(tab.file.mark));
    // After its view is gone.
    WidgetsBinding.instance
      ..addPostFrameCallback((_) => tab.file.dispose())
      ..ensureVisualUpdate();
  }

  @override
  void dispose() {
    lastFiles.dispose();
    for (final tab in _tabs) {
      tab.file.dispose();
    }
    super.dispose();
  }
}

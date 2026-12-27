import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';

import '../core/pdf_file.dart';
import '../files/recent_files.dart';
import '../tools/document_tools.dart';
import 'file_controller.dart';
import 'working_file.dart';

/// An open file with its view. The key lets the view keep its state wherever it is put.
class WorkspaceTab {
  WorkspaceTab(this.file, {this.firstTool});
  final WorkingFile file;

  /// Opened as soon as the file is in sight.
  DocumentTool? firstTool;

  /// Asks about unsaved changes, for whoever wants to close the file. Set by the view, like the others below.
  Future<bool> Function()? mayClose;

  /// Whether closing would ask. For a browser, which has a question of its own.
  bool Function()? hasUnsavedWork;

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
  Workspace({required this.recentFiles});
  final RecentFiles recentFiles;

  final _tabs = <WorkspaceTab>[];
  List<WorkspaceTab> get tabs => List.unmodifiable(_tabs);

  WorkspaceTab? _active;

  /// Null for the home screen.
  WorkspaceTab? get active => _active;

  /// The files that are being opened. A double click asks for the same one twice.
  final _opening = <(String, int)>{};

  /// Opens [file], and [tool] on it. Asks for a password when it needs one. Shows a file that is open already.
  /// See [WorkingFile.open] for [isNew].
  ///
  /// With [closesOthers] it takes the place of the open files, unless the person wants to stay with those.
  Future<void> open(
    BuildContext context,
    PdfFile file, {
    DocumentTool? tool,
    bool isNew = false,
    bool closesOthers = false,
  }) async {
    if (_tabs.where((tab) => tab.file.isFrom(file)).firstOrNull case final known?) {
      show(known);
      if (tool != null) await known.openTool?.call(tool);
      return;
    }
    final asked = (file.name, file.bytes.length);
    if (!_opening.add(asked)) return;
    try {
      final others = closesOthers ? tabs : const <WorkspaceTab>[];
      if (!await mayClose(others) || !context.mounted) return;
      final opened = await WorkingFile.open(context, file, isNew: isNew);
      if (opened == null) return;
      if (!context.mounted) return opened.dispose();
      // Only files that can be opened go in the list.
      unawaited(remember(file));
      _tabs.add(_active = WorkspaceTab(opened, firstTool: tool));
      others.forEach(_remove);
      notifyListeners();
    } finally {
      _opening.remove(asked);
    }
  }

  /// Reading matters more than the shortcut, for example when storage is full.
  Future<void> remember(PdfFile file) async {
    try {
      await recentFiles.add(file);
    } on Object {
      // See above.
    }
  }

  /// Browsers keep no files, and very large ones are not kept either.
  bool canHaveStar(PdfFile file) => !kIsWeb && file.bytes.length <= recentFiles.maxFileSize;

  /// False when too many files have a star already.
  Future<bool> setStarred(PdfFile file, bool isStarred) async {
    // Newer files may have pushed it out of the list.
    if (recentFiles.find(file) == null) await recentFiles.add(file);
    return recentFiles.setStarred(recentFiles.find(file)!, isStarred);
  }

  /// Takes a new file out of the list, because the person has thrown it away. One with a star stays.
  Future<void> _forget(PdfFile file) async {
    try {
      final listed = recentFiles.files.where((recent) => recent.name == file.name && !recent.isStarred);
      await Future.wait(listed.map(recentFiles.remove));
    } on Object {
      // It can still be removed from the list by hand.
    }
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
    return true;
  }

  void _remove(WorkspaceTab tab) {
    final index = _tabs.indexOf(tab);
    if (index < 0) return;
    _tabs.removeAt(index);
    if (_active == tab) _active = _tabs.isEmpty ? null : _tabs[index == 0 ? 0 : index - 1];
    if (tab.file.isNew) unawaited(_forget(tab.file.file));
    // After its view is gone.
    WidgetsBinding.instance
      ..addPostFrameCallback((_) => tab.file.dispose())
      ..ensureVisualUpdate();
  }

  @override
  void dispose() {
    for (final tab in _tabs) {
      tab.file.dispose();
    }
    super.dispose();
  }
}

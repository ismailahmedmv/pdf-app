import 'dart:async';

import 'package:flutter/widgets.dart';

import '../core/pdf_file.dart';
import '../files/recent_files.dart';
import '../tools/document_tools.dart';
import 'working_file.dart';

/// An open file with its view. The key lets the view keep its state wherever it is put.
class WorkspaceTab {
  WorkspaceTab(this.file, {this.firstTool});
  final WorkingFile file;

  /// Opened as soon as the file is in sight.
  DocumentTool? firstTool;

  /// Asks about unsaved changes, for whoever wants to close the file. Set by the view.
  Future<bool> Function()? mayClose;

  /// The system's way back. False when there is nothing left to go back from.
  bool Function()? goBack;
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

  /// Opens [file], and [tool] on it. Asks for a password when it needs one.
  /// See [WorkingFile.open] for [isNew].
  Future<void> open(BuildContext context, PdfFile file, {DocumentTool? tool, bool isNew = false}) async {
    final opened = await WorkingFile.open(context, file, isNew: isNew);
    if (opened == null) return;
    // Only files that can be opened go in the list.
    await remember(file);
    _active = WorkspaceTab(opened, firstTool: tool);
    _tabs.add(_active!);
    notifyListeners();
  }

  /// Reading matters more than the shortcut, for example when storage is full.
  Future<void> remember(PdfFile file) async {
    try {
      await recentFiles.add(file);
    } on Object {
      // See above.
    }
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

  /// Closes a file. Asks first when it has changes that are not saved.
  Future<bool> close(WorkspaceTab tab) async {
    if (!_tabs.contains(tab) || !(await tab.mayClose?.call() ?? true)) return false;
    final index = _tabs.indexOf(tab);
    if (index < 0) return true;
    _tabs.removeAt(index);
    if (_active == tab) _active = _tabs.isEmpty ? null : _tabs[index == 0 ? 0 : index - 1];
    notifyListeners();
    if (tab.file.isNew) unawaited(_forget(tab.file.file));
    // After its view is gone.
    WidgetsBinding.instance.addPostFrameCallback((_) => tab.file.dispose());
    return true;
  }

  @override
  void dispose() {
    for (final tab in _tabs) {
      tab.file.dispose();
    }
    super.dispose();
  }
}

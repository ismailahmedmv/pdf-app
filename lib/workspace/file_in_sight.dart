import 'package:flutter/widgets.dart';

import 'workspace.dart';

/// Remembers which file is in sight, for when a phone stops the app while the person uses another one. They come back
/// and expect that file. The system keeps this only for that case: whoever closes the app starts on the home screen.
///
/// Just the [RecentFile.id] is kept, so the list of recent files must have the file. A file with unsaved work is on the
/// home screen as unfinished work instead.
class FileInSight extends StatefulWidget {
  const FileInSight({super.key, required this.workspace, required this.onReturn, required this.child});
  final Workspace workspace;

  /// Called with what was remembered, after the first frame. Ends when the file is open, or will not be.
  final Future<void> Function(String id) onReturn;
  final Widget child;

  @override
  State<FileInSight> createState() => _FileInSightState();
}

class _FileInSightState extends State<FileInSight> with RestorationMixin {
  final _id = RestorableStringN(null);
  WorkspaceTab? _tab;

  /// The file may wait for its password, and the system can stop the app again while the person looks for that.
  bool _isReturning = false;

  @override
  String get restorationId => 'file in sight';

  @override
  void initState() {
    super.initState();
    widget.workspace.addListener(_update);
    widget.workspace.recentFiles.addListener(_update);
  }

  @override
  void restoreState(RestorationBucket? oldBucket, bool initialRestore) {
    registerForRestoration(_id, 'id');
    final id = _id.value;
    if (!initialRestore || id == null) return;
    _isReturning = true;
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      if (!mounted) return;
      await widget.onReturn(id);
      _isReturning = false;
      if (mounted) _update();
    });
  }

  @override
  void dispose() {
    _tab?.news.removeListener(_update);
    widget.workspace.removeListener(_update);
    widget.workspace.recentFiles.removeListener(_update);
    _id.dispose();
    super.dispose();
  }

  void _update() {
    final Workspace(active: tab, :recentFiles) = widget.workspace;
    if (tab != _tab) {
      _tab?.news.removeListener(_update);
      _tab = tab?..news.addListener(_update);
    }
    if (tab == null && _isReturning) return;
    final isKeptAsWork = tab == null || tab.file.isNew || (tab.hasUnsavedWork?.call() ?? false);
    _id.value = isKeptAsWork ? null : recentFiles.findMarked(tab.file.mark)?.id;
  }

  @override
  Widget build(BuildContext context) => widget.child;
}

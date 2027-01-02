import 'package:flutter/foundation.dart';

import '../files/recent_files.dart';
import 'workspace.dart';

/// Remembers which files are open on a computer, and has those of last time when the app starts again. A phone has one
/// file at a time, see `FileInSight`.
///
/// Just the [RecentFile.id] of each is kept, so the list of recent files must have the file. One with unsaved work is
/// unfinished work instead. Every window is an app of its own, and only the first one keeps and offers files.
class LastFiles extends ChangeNotifier {
  LastFiles(this._workspace);
  final Workspace _workspace;

  OpenFiles _last = OpenFiles.none;

  /// Like [_last], with those that the person has opened since.
  OpenFiles _lastAtStart = OpenFiles.none;

  /// Whether the person has opened a file here, instead of starting the app with one.
  bool _hasOpened = false;

  /// What this window of the app has written. Null until one of its files is in the list, so that the ones of last time
  /// are offered again when the person has opened nothing.
  OpenFiles? _written;
  bool _hasStarted = false;
  bool _isDisposed = false;

  /// The tabs whose changes this listens to.
  final _heard = <WorkspaceTab>{};

  RecentFiles get _recentFiles => _workspace.recentFiles;

  /// The files that were open last time, without those that the person has opened since.
  List<RecentFile> get offered => _offered;
  List<RecentFile> _offered = const [];

  /// The one of [offered] that was in sight, or else the first.
  RecentFile? get inSight =>
      offered.where((file) => file.id == _last.inSight).firstOrNull ?? offered.firstOrNull;

  /// From now on, writes down which files are open.
  Future<void> start() async {
    if (_hasStarted) return;
    _hasStarted = true;
    try {
      _last = _lastAtStart = await _recentFiles.lastOpen();
    } finally {
      if (!_isDisposed) {
        _workspace.addListener(_update);
        _recentFiles.addListener(_update);
        _update();
      }
    }
  }

  /// The person does not want those of last time.
  Future<void> forget() async {
    _last = OpenFiles.none;
    _offer();
    await _write(_toKeep());
  }

  void _offer() {
    // Closing one later must not bring the offer back.
    final open = _openNow(withUnsaved: true).ids.toSet();
    _last = OpenFiles([..._last.ids.where((id) => !open.contains(id))], inSight: _last.inSight);
    final offered = [for (final id in _last.ids) ..._recentFiles.files.where((file) => file.id == id)];
    // The whole home screen listens, and this comes with every change in a file.
    if (listEquals(offered, _offered)) return;
    _offered = offered;
    notifyListeners();
  }

  /// Before the app ends. The person may have thrown the changes in a file away, and then it is open like any other.
  Future<void> noteEnd() async {
    if (_written != null) await _write(_toKeep(withUnsaved: true));
  }

  /// The window of the app that was there first may be gone, and then this one counts. See [RecentFiles.keepOpen].
  Future<void> writeAgain() async {
    if (_written case final written?) await _recentFiles.keepOpen(written);
  }

  void _update() {
    final tabs = _workspace.tabs.toSet();
    for (final gone in _heard.difference(tabs)) {
      gone.news.removeListener(_update);
    }
    for (final added in tabs.difference(_heard)) {
      added.news.addListener(_update);
    }
    _heard
      ..clear()
      ..addAll(tabs);
    if (tabs.any((tab) => !tab.startedApp)) _hasOpened = true;
    _offer();
    final open = _toKeep();
    if (open != _written && (_written != null || open.ids.isNotEmpty)) {
      _write(open).ignore();
    }
  }

  Future<void> _write(OpenFiles open) {
    _written = open;
    return _recentFiles.keepOpen(open);
  }

  /// What to offer the next time. Who only looks at a file with a double click has not answered, so that the files of last
  /// time stay, without the new one.
  OpenFiles _toKeep({bool withUnsaved = false}) {
    final open = _openNow(withUnsaved: withUnsaved);
    // Nobody knows yet which of them are in the list, while that is not read.
    final areWaiting = _recentFiles.isLoaded ? _offered.isNotEmpty : _last.ids.isNotEmpty;
    if (_hasOpened || !areWaiting) return open;
    final ids = {..._last.ids, ...open.ids};
    return OpenFiles([..._lastAtStart.ids.where(ids.contains)], inSight: _lastAtStart.inSight);
  }

  OpenFiles _openNow({bool withUnsaved = false}) {
    String? idOf(WorkspaceTab? tab) {
      if (tab == null || tab.file.isNew) return null;
      if (!withUnsaved && (tab.hasUnsavedWork?.call() ?? false)) return null;
      return _recentFiles.findMarked(tab.file.mark)?.id;
    }

    return OpenFiles([for (final tab in _workspace.tabs) ?idOf(tab)], inSight: idOf(_workspace.active));
  }

  @override
  void dispose() {
    _isDisposed = true;
    _workspace.removeListener(_update);
    _recentFiles.removeListener(_update);
    for (final tab in _heard) {
      tab.news.removeListener(_update);
    }
    super.dispose();
  }
}

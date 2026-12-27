import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;

import '../core/pdf_file.dart';
import '../files/app_folder.dart';
import '../files/app_storage.dart';
import '../words/words.dart';
import 'draft.dart';
import 'draft_folder.dart';

/// Work that was left when the app was stopped, as the home screen shows it.
class UnfinishedWork {
  const UnfinishedWork({required this.id, this.name, this.at, this.isNew = false, this.made});

  /// The name of its folder.
  final String id;

  /// Null when the work cannot be read.
  final String? name;
  final DateTime? at;

  /// Whether the app has made the file, and the person has not saved it anywhere.
  final bool isNew;

  /// See `WorkingFile.made`.
  final String? made;
}

/// Unfinished work could not be taken up again.
class DraftException implements Exception {
  const DraftException(this.message);

  /// Fit to show to the person.
  final Wording message;

  @override
  String toString() => message(englishWords);
}

/// The unfinished work of all open files, in the app's own private folder. It is still there after the app was stopped.
///
/// Browsers have no such folder, so nothing is kept there.
class DraftStore extends ChangeNotifier {
  DraftStore({this._directory});
  Directory? _directory;

  /// What nobody works on any more, the newest first.
  List<UnfinishedWork> get unfinished => _unfinished;
  List<UnfinishedWork> _unfinished = const [];

  /// The folders that this window of the app works with. It must not open their locks a second time, because some
  /// systems then let go of them.
  final _own = <String>{};
  final _queue = ChangeQueue();

  /// Another window of the app may be about to fill an empty folder.
  static const _youngest = Duration(minutes: 1);

  Future<String> _path() async {
    _directory ??= Directory(p.join((await appFolder()).path, 'drafts'));
    return _directory!.path;
  }

  /// For a file that is being opened. Null in a browser.
  DraftFolder? newFolder() {
    if (kIsWeb) return null;
    final id = '${DateTime.now().microsecondsSinceEpoch}-$pid';
    return DraftFolder(() {
      _own.add(id);
      return _path();
    }, id);
  }

  /// Deletes what was kept of a file, which is saved, or which the person has closed or thrown away.
  Future<void> discard(DraftFolder folder) async {
    await folder.delete();
    _own.remove(folder.id);
  }

  /// Leaves the work in [folder] for later.
  Future<void> giveBack(DraftFolder folder) async {
    await folder.unlock();
    _own.remove(folder.id);
    await load();
  }

  /// Looks for work that was left behind, and deletes what is of no use.
  Future<void> load() async {
    if (!kIsWeb) await _queue.add(_load);
  }

  Future<void> _load() async {
    final directory = Directory(await _path());
    final found = <UnfinishedWork>[];
    if (await directory.exists()) {
      await for (final entry in directory.list()) {
        if (entry is! Directory || _own.contains(p.basename(entry.path))) continue;
        try {
          if (await _look(entry) case final work?) found.add(work);
        } on FileSystemException {
          // Another window of the app may just have deleted it.
        }
      }
    }
    found.sort((a, b) => (b.at ?? DateTime(0)).compareTo(a.at ?? DateTime(0)));
    _show(found);
  }

  /// Null when there is nothing in the folder at [entry], or another window of the app works with it.
  Future<UnfinishedWork?> _look(Directory entry) async {
    final id = p.basename(entry.path);
    final folder = DraftFolder(_path, id);
    if (!await folder.lock(waits: false)) return null;
    try {
      if (!await folder.hasIndex()) {
        final age = DateTime.now().difference((await entry.stat()).modified);
        if (age > _youngest) await folder.delete();
        return null;
      }
      try {
        final (:at, :draft) = await _read(folder, entry.path);
        final file = draft.file;
        return UnfinishedWork(
          id: id,
          name: file.now.name,
          at: at,
          isNew: file.saved == null,
          made: file.made,
        );
      } on Object {
        return UnfinishedWork(id: id);
      }
    } finally {
      await folder.unlock();
    }
  }

  /// Throws when something is missing.
  Future<({DateTime at, Draft draft})> _read(DraftFolder folder, String path) async {
    final index = await folder.readIndex();
    final draft = Draft.fromJson(index.draft, path);
    for (final contents in draft.contents) {
      await contents.check();
    }
    await folder.takeOver(draft.contents);
    return (at: index.at, draft: draft);
  }

  void _show(List<UnfinishedWork> unfinished) {
    _unfinished = unfinished;
    notifyListeners();
  }

  /// Runs [action] with the folder of [work], which nobody else can use meanwhile. [work] is then no longer in the
  /// list. Throws a [DraftException] when another window of the app was faster.
  Future<T> _with<T>(UnfinishedWork work, Future<T> Function(DraftFolder folder, String path) action) =>
      _queue.add(() async {
        final path = p.join(await _path(), work.id);
        final folder = DraftFolder(_path, work.id);
        if (!await Directory(path).exists() || !await folder.lock()) {
          _show([..._unfinished.where((other) => other.id != work.id)]);
          throw DraftException((words) => words.workIsElsewhere);
        }
        final result = await action(folder, path);
        _show([..._unfinished.where((other) => other.id != work.id)]);
        return result;
      });

  /// Takes [work] out of the list, to go on with it in this window. Whoever does not, has to give the folder back.
  Future<({Draft draft, DraftFolder folder})> take(UnfinishedWork work) => _with(work, (folder, path) async {
    try {
      final (at: _, :draft) = await _read(folder, path);
      _own.add(work.id);
      return (draft: draft, folder: folder);
    } on Object {
      await folder.unlock();
      throw DraftException((words) => words.workNotRead);
    }
  });

  Future<void> throwAway(UnfinishedWork work) => _with(work, (folder, _) => folder.delete());

  /// Keeps [made], a new file that nobody waits for, as unfinished work. [tool] is the name of the one to go on with.
  Future<void> add(PdfFile made, {required String tool}) async {
    final folder = newFolder();
    if (folder == null) return;
    final contents = Contents(made.bytes);
    final draft = Draft((
      now: (name: made.name, contents: contents),
      changes: const {},
      saved: null,
      made: null,
      savedPages: 0,
      order: null,
      page: 1,
      notes: null,
    ), tool: tool);
    await folder.put(contents);
    await folder.writeIndex(jsonEncode(draft), draft.contents, isWanted: () => true);
    await giveBack(folder);
  }
}

import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;

import '../core/pdf_file.dart';
import '../files/app_folder.dart';
import '../files/app_storage.dart';
import '../files/folder_size.dart';
import '../words/words.dart';
import 'draft.dart';
import 'draft_folder.dart';
import 'draft_stay.dart';

/// Work that was left when the app was stopped, as the home screen shows it.
class UnfinishedWork {
  const UnfinishedWork({required this.id, this.name, this.at, this.isNew = false, this.made, this.lastDay});

  /// The name of its folder.
  final String id;

  /// Null when the work cannot be read.
  final String? name;
  final DateTime? at;

  /// Whether the app has made the file, and the person has not saved it anywhere. Null when nobody knows. Then, and when
  /// it is true, the work never goes by itself.
  final bool? isNew;

  /// See `WorkingFile.made`.
  final String? made;

  /// See [DraftStay.lastDay].
  final int? lastDay;

  /// In how many days the work goes. Null while there is no need to speak of it, and 0 or less when it goes the next time
  /// that the app starts.
  int? get daysLeft => lastDay == null ? null : lastDay! - dayOf(draftClock());

  /// The same work, which goes no longer.
  UnfinishedWork get kept => UnfinishedWork(id: id, name: name, at: at, isNew: isNew, made: made);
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

  /// Whether the first look for it has ended, also when that failed.
  bool get isLoaded => _isLoaded;
  bool _isLoaded = false;

  /// The folders that this window of the app works with. It must not open their locks a second time, because some
  /// systems then let go of them.
  final _own = <String>{};
  final _queue = ChangeQueue();

  /// Another window of the app may be about to fill an empty folder.
  static const _youngest = Duration(minutes: 1);

  /// The day of the last look at everything.
  int? _day;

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

  /// At the start of the app: [load], and deletes the work that nobody has touched for too long, unless it is nowhere
  /// else. That never happens later on, when the person may just be looking at it. See [DraftStay].
  Future<void> start() async {
    try {
      if (!kIsWeb) await _queue.add(() => _load(deletesOld: true));
    } finally {
      _isLoaded = true;
    }
  }

  /// Looks for work that was left behind, and deletes what is of no use.
  Future<void> load() async {
    if (!kIsWeb) await _queue.add(_load);
  }

  /// [load] on another day than the last one, because the app may be open for weeks.
  Future<void> loadOnNewDay() async {
    if (_day != null && _day != dayOf(draftClock())) await load();
  }

  Future<void> _load({bool deletesOld = false}) async {
    _day = dayOf(draftClock());
    final directory = Directory(await _path());
    final found = <UnfinishedWork>[];
    if (await directory.exists()) {
      await for (final entry in directory.list()) {
        if (entry is! Directory || _own.contains(p.basename(entry.path))) continue;
        try {
          if (await _look(entry, deletesOld: deletesOld) case final work?) found.add(work);
        } on FileSystemException {
          // Another window of the app may just have deleted it.
        }
      }
    }
    found.sort((a, b) => (b.at ?? DateTime(0)).compareTo(a.at ?? DateTime(0)));
    _show(found);
  }

  /// Null when there is nothing in the folder at [entry], or another window of the app works with it.
  Future<UnfinishedWork?> _look(Directory entry, {required bool deletesOld}) async {
    final id = p.basename(entry.path);
    final folder = DraftFolder(_path, id);
    if (!await folder.lock(waits: false)) return null;
    try {
      if (!await folder.hasIndex()) {
        // It is in the future when the clock was wrong.
        final age = DateTime.now().difference((await entry.stat()).modified).abs();
        if (age > _youngest) await folder.delete();
        return null;
      }
      DateTime? at;
      FileState? file;
      bool? isNew;
      try {
        final index = await folder.readIndex();
        final draft = Draft.fromJson(index.draft, entry.path);
        isNew = draft.file.saved == null;
        await _check(folder, draft);
        at = index.at;
        file = draft.file;
      } on Object {
        // The person sees that, and it stays as long as other work.
      }
      int? lastDay;
      if (isNew == false) {
        final notes = await folder.readNotes();
        final stay = DraftStay(changed: at ?? await folder.indexTime(), notes: notes, now: draftClock());
        if (deletesOld && stay.isOver && await folder.delete()) return null;
        if (stay.kept != notes) await _tryToNote(folder, stay.kept);
        lastDay = stay.lastDay;
      }
      return UnfinishedWork(
        id: id,
        name: file?.now.name,
        at: at,
        isNew: isNew,
        made: file?.made,
        lastDay: lastDay,
      );
    } finally {
      await folder.unlock();
    }
  }

  /// The person has seen when [work] goes. Only from then on its last days count.
  Future<void> noteSeen(UnfinishedWork work) => _queue.add(() async {
    final folder = DraftFolder(_path, work.id);
    try {
      // Another window of the app may have it.
      if (_own.contains(work.id) || !await folder.hasIndex() || !await folder.lock()) return;
      final notes = await folder.readNotes();
      final stay = DraftStay(changed: await _changedAt(folder), notes: notes, now: draftClock());
      if (stay.seen != notes) await _tryToNote(folder, stay.seen);
    } on FileSystemException {
      // Then it stays longer.
    } finally {
      await folder.unlock();
    }
  });

  /// Asks the disk, because another window of the app may have gone on with the work.
  static Future<DateTime> _changedAt(DraftFolder folder) async {
    try {
      return (await folder.readIndex()).at;
    } on Object {
      return folder.indexTime();
    }
  }

  /// Without the notes work stays longer, so the person need not know.
  static Future<void> _tryToNote(DraftFolder folder, StayNotes notes) async {
    try {
      await folder.writeNotes(notes);
    } on Object {
      // See above.
    }
  }

  /// Makes [folder] that of [draft]. Throws when something is missing.
  static Future<void> _check(DraftFolder folder, Draft draft) async {
    for (final contents in draft.contents) {
      await contents.check();
    }
    await folder.takeOver(draft.contents);
  }

  void _show(List<UnfinishedWork> unfinished) {
    _unfinished = unfinished;
    notifyListeners();
  }

  /// Runs [action] with the folder of [work], which nobody else can use meanwhile. Then [left] is in the place of [work]
  /// in the list, or nothing. Throws a [DraftException] when another window of the app was faster.
  Future<T> _with<T>(
    UnfinishedWork work,
    Future<T> Function(DraftFolder folder, String path) action, {
    UnfinishedWork? left,
  }) => _queue.add(() async {
    void showOnly(UnfinishedWork? left) => _show([
      for (final other in _unfinished)
        if (other.id != work.id) other else ?left,
    ]);
    final path = p.join(await _path(), work.id);
    final folder = DraftFolder(_path, work.id);
    if (!await Directory(path).exists() || !await folder.lock()) {
      showOnly(null);
      throw DraftException((words) => words.workIsElsewhere);
    }
    final result = await action(folder, path);
    showOnly(left);
    return result;
  });

  /// The person wants [work] to stay, so its days start again. Throws a [DraftException] when that cannot be noted.
  Future<void> keep(UnfinishedWork work) => _with(work, left: work.kept, (folder, _) async {
    try {
      await folder.writeNotes(StayNotes(since: draftClock()));
    } on Object {
      throw DraftException((words) => words.keepDidNotWork);
    } finally {
      await folder.unlock();
    }
  });

  /// Takes [work] out of the list, to go on with it in this window. Whoever does not, has to give the folder back.
  Future<({Draft draft, DraftFolder folder})> take(UnfinishedWork work) => _with(work, (folder, path) async {
    try {
      final draft = Draft.fromJson((await folder.readIndex()).draft, path);
      await _check(folder, draft);
      await _tryToNote(folder, StayNotes(since: draftClock()));
      _own.add(work.id);
      return (draft: draft, folder: folder);
    } on Object {
      await folder.unlock();
      throw DraftException((words) => words.workNotRead);
    }
  });

  /// Throws a [DraftException] when it is still there.
  Future<void> throwAway(UnfinishedWork work) => _with(work, (folder, _) async {
    if (!await folder.delete()) throw DraftException((words) => words.workNotDeleted);
  });

  /// How much room the work takes on disk: what is [unfinished], and what is open in this window or another one, with
  /// the older versions for undo.
  Future<({int left, int open})> sizes() async {
    if (kIsWeb) return (left: 0, open: 0);
    return _queue.add(() async {
      final directory = Directory(await _path());
      final known = {for (final work in _unfinished) work.id};
      var left = 0, open = 0;
      if (await directory.exists()) {
        await for (final entry in directory.list()) {
          if (entry is! Directory) continue;
          final (count: _, :size) = await filesIn(entry);
          known.contains(p.basename(entry.path)) ? left += size : open += size;
        }
      }
      return (left: left, open: open);
    });
  }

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

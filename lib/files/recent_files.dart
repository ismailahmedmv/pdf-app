import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;

import '../core/pdf_file.dart';
import 'app_folder.dart';
import 'app_storage.dart';
import 'app_storage_native.dart';
import 'content_key.dart';
import 'folder_size.dart';
import 'reading_memory.dart';

class RecentFile {
  const RecentFile({
    required this.id,
    required this.name,
    required this.size,
    required this.openedAt,
    this.isStarred = false,
    this.isLimited = false,
    this.content,
  });

  RecentFile.fromJson(Map<String, Object?> json)
    : id = json['id']! as String,
      name = json['name']! as String,
      size = json['size']! as int,
      openedAt = DateTime.fromMillisecondsSinceEpoch(json['openedAt']! as int),
      isStarred = json['starred'] == true,
      isLimited = json['limited'] == true,
      content = json['content'] as String?;

  final String id;
  final String name;
  final int size;
  final DateTime openedAt;

  /// Newer files do not push a starred one out of the list.
  final bool isStarred;

  /// Whether its author allows only some uses to people without the owner password. False when nobody has looked yet.
  final bool isLimited;

  /// What `contentKey` gives for this file. Null in older lists, until the file is opened again or starred.
  final String? content;

  RecentFile copyWith({bool? isStarred, String? content}) => RecentFile(
    id: id,
    name: name,
    size: size,
    openedAt: openedAt,
    isStarred: isStarred ?? this.isStarred,
    isLimited: isLimited,
    content: content ?? this.content,
  );

  Map<String, Object?> toJson() => {
    'id': id,
    'name': name,
    'size': size,
    'openedAt': openedAt.millisecondsSinceEpoch,
    if (isStarred) 'starred': true,
    if (isLimited) 'limited': true,
    'content': ?content,
  };
}

/// What to tell a file by. The [content] is what `contentKey` gives, or null when it is not known yet.
typedef FileMark = ({String name, String? content});

/// Files that are open together, each by its [RecentFile.id].
@immutable
class OpenFiles {
  const OpenFiles(this.ids, {this.inSight});

  OpenFiles.fromJson(Map<String, Object?> json)
    : ids = [for (final id in json['open']! as List<Object?>) id! as String],
      inSight = json['inSight'] as String?;

  static const none = OpenFiles([]);
  final List<String> ids;

  /// Null when that is the home screen, or a file that is not among them.
  final String? inSight;

  Map<String, Object?> toJson() => {'open': ids, 'inSight': ?inSight};

  @override
  bool operator ==(Object other) =>
      other is OpenFiles && listEquals(other.ids, ids) && other.inSight == inSight;
  @override
  int get hashCode => Object.hash(Object.hashAll(ids), inSight);
}

/// The files whose name has every word of [search], in any order.
List<RecentFile> findByName(List<RecentFile> files, String search) {
  final words = search.toLowerCase().split(RegExp(r'\s+'));
  return [
    for (final file in files)
      if (words.every(file.name.toLowerCase().contains)) file,
  ];
}

/// The last few PDFs, kept as private copies inside the app's own folder.
///
/// Copies are used because phones and sandboxed Macs do not let an app reopen a
/// file by its path later. Passwords are never stored. Browsers have no such
/// folder, so the list stays empty there.
class RecentFiles extends ChangeNotifier {
  RecentFiles({
    this.maxFiles = 10,
    this.maxStarred = 40,
    this.maxOfOneName = 3,
    this.maxFileSize = 100 * 1024 * 1024,
    this.memory,
    this._directory,
  });

  /// Without the starred ones.
  final int maxFiles;
  final int maxStarred;

  /// Of those without a star. Nobody can tell another file from a newer version of the same one, and one file that is
  /// made again and again must not push out all others.
  final int maxOfOneName;

  /// Larger files are not copied, to save the person's storage.
  final int maxFileSize;

  /// Forgets the page and the bookmarks of a file that the person removes from the list.
  /// They stay for a file that newer ones push out.
  final ReadingMemory? memory;
  Directory? _directory;

  List<RecentFile> _files = const [];
  List<RecentFile> get files => _files;

  /// Whether [load] has ended, so that no [files] means that there are none.
  bool get isLoaded => _isLoaded;
  bool _isLoaded = false;

  final _queue = ChangeQueue();
  late final _storage = FolderStorage(_dir);

  static const _index = 'index.json';
  static const _open = 'open.json';

  /// Held by the window of the app that [lastOpen] is about. The system lets go of it when that window is gone.
  RandomAccessFile? _openLock;

  /// Lets go of that lock, after all that was asked for is written. Windows deletes no file that is open.
  Future<void> close() => _queue.add(() async => _openLock?.close());

  @override
  void dispose() {
    close().ignore();
    super.dispose();
  }

  Future<bool> _isFirstWindow() async {
    if (_openLock != null) return true;
    final file = await File(p.join((await _dir()).path, 'open.lock')).open(mode: FileMode.append);
    try {
      _openLock = await file.lock();
      return true;
    } on FileSystemException {
      await file.close();
      return false;
    }
  }

  Future<void> _deleteOpen() async {
    final open = File(p.join((await _dir()).path, _open));
    if (await open.exists()) await open.delete();
  }

  Future<Directory> _dir() async =>
      _directory ??= await Directory(p.join((await appFolder()).path, 'recent')).create(recursive: true);

  Future<File> _copyOf(String id) async => File(p.join((await _dir()).path, '$id.pdf'));

  /// Starts from the stored list, because another window of the app may have changed it.
  Future<void> _change(Future<void> Function() action) async {
    if (kIsWeb) return;
    await _queue.add(() async {
      _files = await _read() ?? _files;
      await action();
    });
  }

  /// Null when there is no list, or a damaged one. That only costs the shortcuts.
  Future<List<RecentFile>?> _read() async {
    final text = await _storage.read(_index);
    if (text == null) return null;
    final List<Object?> items;
    try {
      items = jsonDecode(text) as List<Object?>;
    } on Object {
      return null;
    }
    final files = <RecentFile>[];
    for (final item in items) {
      try {
        files.add(RecentFile.fromJson(item! as Map<String, Object?>));
      } on Object {
        // One damaged entry must not cost the others.
      }
    }
    return files;
  }

  /// Whether the person wants the list. Asks what is stored, because another window of the app may have changed it.
  Future<bool> keepsFiles() async => memory == null || (await memory!.settings()).keepsFiles;

  /// Starts the list, or empties it and keeps nothing from now on: no copies, pages or bookmarks.
  Future<void> keepFiles(bool keeps) async {
    try {
      await memory!.changeSettings((old) => old.copyWith(keepsFiles: keeps));
    } on Object {
      // So that the switch shows what will be true next time.
      await memory!.settings();
      rethrow;
    }
    if (!keeps) await clear();
  }

  Future<void> load() async {
    try {
      await _change(() async {
        // The app was stopped before it had emptied the list.
        if (_files.isNotEmpty && !await keepsFiles()) {
          await _keep(const [], isWished: true);
          await memory?.forgetAll();
        }
        await _deleteUnlisted();
      });
    } finally {
      _isLoaded = true;
      notifyListeners();
    }
  }

  /// Without [isLimited], what the list knows about that stays. See [RecentFile.isLimited]. [older] is what `contentKey`
  /// gives for the version of [file] whose place and star it takes.
  Future<void> add(PdfFile file, {bool? isLimited, String? older}) => _change(() async {
    if (file.bytes.length > maxFileSize || !await keepsFiles()) return;
    final content = await contentKey(file.bytes);
    final files = [
      for (final listed in _files)
        // An older list does not say what is in its files. One whose copy is gone can only be this one again.
        listed.content == null && listed.name == file.name && listed.size == file.bytes.length
            ? listed.copyWith(content: await _contentOf(listed) ?? content)
            : listed,
    ];
    bool isSame(RecentFile listed) => listed.name == file.name && listed.content == content;
    bool goes(RecentFile listed) => isSame(listed) || older != null && listed.content == older;
    final known = files.where(isSame).toList();
    final now = DateTime.now();
    final entry = RecentFile(
      id: known.firstOrNull?.id ?? now.microsecondsSinceEpoch.toString(),
      name: file.name,
      size: file.bytes.length,
      openedAt: now,
      isStarred: files.any((listed) => listed.isStarred && goes(listed)),
      isLimited: isLimited ?? known.any((listed) => listed.isLimited),
      content: content,
    );
    final copy = await _copyOf(entry.id);
    if (known.isEmpty || !await copy.exists()) await copy.writeAsBytes(file.bytes, flush: true);
    var room = maxFiles, roomOfName = maxOfOneName;
    bool hasRoom(RecentFile listed) =>
        listed.isStarred || (listed.name != file.name || roomOfName-- > 0) && room-- > 0;
    await _keep([
      for (final listed in [entry, ...files.where((listed) => !goes(listed))])
        if (hasRoom(listed)) listed,
    ]);
  });

  /// The entry of [file]. Null when it is not in the list, and until `contentKey` was worked out for these bytes.
  RecentFile? find(PdfFile file) => findMarked((name: file.name, content: knownContentKey(file.bytes)));

  /// Like [find], for a file that is not in memory.
  RecentFile? findMarked(FileMark file) => file.content == null
      ? null
      : _files.where((listed) => listed.name == file.name && listed.content == file.content).firstOrNull;

  /// Null when the copy is no longer there; it is then removed from the list.
  Future<PdfFile?> open(RecentFile recent) async {
    final copy = await _copyOf(recent.id);
    if (!await copy.exists()) {
      await _change(() => _keep(_without(recent)));
      return null;
    }
    final Uint8List bytes = await copy.readAsBytes();
    return PdfFile(name: recent.name, bytes: bytes);
  }

  /// The file whose [RecentFile.id] is [id]. Null when the list no longer has it.
  Future<PdfFile?> openById(String id) async {
    await _change(() async {});
    final recent = _files.where((file) => file.id == id).firstOrNull;
    return recent == null ? null : open(recent);
  }

  /// Where the copy is. Null when it is no longer there.
  Future<String?> pathOf(RecentFile recent) async {
    final copy = await _copyOf(recent.id);
    return await copy.exists() ? copy.path : null;
  }

  /// The page where the person stopped reading, counted from 1.
  Future<int> lastPage(RecentFile recent) async {
    final content = recent.content;
    return content == null || memory == null ? 1 : (await memory!.notesOf(content)).page;
  }

  /// False when [maxStarred] files have a star already.
  Future<bool> setStarred(RecentFile recent, bool isStarred) async {
    var hasRoom = true;
    await _change(() async {
      hasRoom = !isStarred || _files.where((f) => f.isStarred && f.id != recent.id).length < maxStarred;
      if (!hasRoom) return;
      final content = await _contentOf(recent);
      await _keep([
        for (final file in _files)
          file.id == recent.id ? file.copyWith(isStarred: isStarred, content: content) : file,
      ]);
    });
    return hasRoom;
  }

  /// How many bookmarks go with the file when it is removed.
  Future<int> bookmarkCount(RecentFile recent) async {
    final content = recent.content;
    if (content == null || memory == null) return 0;
    if (_without(recent).any((f) => f.content == content)) return 0;
    return (await memory!.notesOf(content)).bookmarks.length;
  }

  /// Also forgets what [memory] has about the file, unless it is still in the list under another name.
  Future<void> remove(RecentFile recent) => _change(() async {
    final content = await _contentOf(recent);
    await _keep(_without(recent), isWished: true);
    if (content != null && !_files.any((f) => f.content == content)) await memory?.forget(content);
  });

  /// Which files were open when a computer last had the app open. None when nobody can read that, and while another window
  /// of the app has them open.
  Future<OpenFiles> lastOpen() => _queue.add(() async {
    if (kIsWeb) return OpenFiles.none;
    try {
      if (!await _isFirstWindow()) return OpenFiles.none;
      if (!await keepsFiles()) {
        await _deleteOpen();
        return OpenFiles.none;
      }
      final text = await _storage.read(_open);
      return text == null ? OpenFiles.none : OpenFiles.fromJson(jsonDecode(text) as Map<String, Object?>);
    } on Object {
      return OpenFiles.none;
    }
  });

  /// For [lastOpen], those of [files] that are in the list. Of several windows of the app, the first one counts.
  Future<void> keepOpen(OpenFiles files) => _queue.add(() async {
    if (kIsWeb || !await _isFirstWindow()) return;
    // The stored list, because another window may have emptied it.
    final listed = await keepsFiles()
        ? {for (final file in await _read() ?? _files) file.id}
        : const <String>{};
    final ids = [...files.ids.where(listed.contains)];
    if (ids.isEmpty) return _deleteOpen();
    final inSight = listed.contains(files.inSight) ? files.inSight : null;
    await _storage.write(_open, jsonEncode(OpenFiles(ids, inSight: inSight)));
  });

  /// Empties the list and [memory], if wished with the exception of starred files.
  Future<void> clear({bool keepStarred = false}) => _change(() async {
    await _keep([
      if (keepStarred)
        for (final file in _files)
          if (file.isStarred) file,
    ], isWished: true);
    await _deleteUnlisted();
    // Its numbers say when each file was opened first.
    await _deleteOpen();
    await memory?.forgetAll(except: {for (final file in _files) ?file.content});
  });

  /// The copies, with the room they take.
  Future<FilesOnDisk> onDisk() async => kIsWeb ? (count: 0, size: 0) : filesIn(await _dir(), ending: '.pdf');

  List<RecentFile> _without(RecentFile recent) => [..._files.where((f) => f.id != recent.id)];

  Future<String?> _contentOf(RecentFile recent) async {
    if (recent.content != null) return recent.content;
    final copy = await _copyOf(recent.id);
    return await copy.exists() ? contentKey(await copy.readAsBytes()) : null;
  }

  /// Makes [files] the list, and then deletes the copies of those that are no longer in it.
  ///
  /// With [isWished] the person wants those copies to go. Then they go first when a full disk has no room for the list.
  Future<void> _keep(List<RecentFile> files, {bool isWished = false}) async {
    final kept = {for (final file in files) file.id};
    final dropped = _files.where((file) => !kept.contains(file.id)).toList();
    Future<void> deleteCopies() async {
      for (final file in dropped) {
        final copy = await _copyOf(file.id);
        if (await copy.exists()) await copy.delete();
      }
    }

    final list = jsonEncode(files);
    try {
      await _storage.write(_index, list);
    } on Object {
      if (!isWished) rethrow;
      await deleteCopies();
      await _storage.write(_index, list);
    }
    _files = files;
    notifyListeners();
    await deleteCopies();
  }

  /// Removes copies that the list does not know, which nobody could otherwise
  /// remove. They are left when the app is stopped at a bad moment.
  Future<void> _deleteUnlisted() async {
    final listed = {for (final file in _files) '${file.id}.pdf'};
    await for (final entry in (await _dir()).list()) {
      final name = p.basename(entry.path);
      if (entry is File && name.endsWith('.pdf') && !listed.contains(name)) await entry.delete();
    }
  }
}

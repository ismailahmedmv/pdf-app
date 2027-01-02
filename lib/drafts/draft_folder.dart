import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;

import '../files/app_storage.dart';
import '../files/app_storage_native.dart';
import '../files/content_key.dart';
import 'draft_stay.dart';

/// What is in a PDF, or in another file of a tool: in memory, in a file of the app, or in both.
class Contents {
  Contents(Uint8List this._bytes, {this.ending = 'pdf'}) : size = _bytes.length;
  Contents.inFile(File this._file, this.size) : ending = '';

  final int size;

  /// Of the name that a new file gets.
  final String ending;
  Uint8List? _bytes;
  File? _file;
  String? _key;

  /// Whoever still has the bytes, such as a tool, gets the same ones again.
  WeakReference<Uint8List>? _released;

  /// Null while they are only in a file.
  Uint8List? get bytes => _bytes;
  bool get isInMemory => _bytes != null;

  /// Null when they are not in a file.
  String? get fileName => _file == null ? null : p.basename(_file!.path);

  /// See [knownContentKey].
  String? get key => _key ?? (_bytes == null ? null : knownContentKey(_bytes!));

  /// So that [key] is known. [bytes] are what [read] has given.
  Future<void> workOutKey(Uint8List bytes) async => _key = await contentKey(bytes);

  /// Throws when they are only in a file, and that is gone or not whole.
  Future<Uint8List> read() async {
    if (_bytes ?? _released?.target case final bytes?) return bytes;
    await check();
    return _file!.readAsBytes();
  }

  /// Throws when they are no longer whole.
  Future<void> check() async {
    final file = _file;
    if (file != null && await file.length() != size) throw FileSystemException('Not whole', file.path);
  }

  /// Keeps [bytes], which [read] has given, in memory.
  void hold(Uint8List bytes) => _bytes = bytes;

  /// Frees the memory, when they are in a file.
  void release() {
    final bytes = _bytes;
    if (bytes == null || _file == null) return;
    _key = key;
    _released = WeakReference(bytes);
    _bytes = null;
  }
}

/// A private folder of the app for one open file, with its older versions and the work that is not saved.
///
/// It is made when something is put into it. The system takes its lock away when the app ends, in whatever way. So
/// another window of the app, or the next start, can tell whether somebody works with it.
class DraftFolder {
  /// [_parent] is where all these folders are, and [id] is the name of this one.
  DraftFolder(this._parent, this.id);
  final Future<String> Function() _parent;
  final String id;

  static const _indexName = 'draft.json';
  static const _lockName = 'lock';
  static const _notesName = 'stay.json';
  static const _pieceSize = 1024 * 1024;

  Future<Directory>? _made;
  RandomAccessFile? _lock;

  /// Nothing can be put here any more.
  bool get isClosed => _isClosed;
  bool _isClosed = false;
  int _count = 0;

  /// What was put here, and what of it the index speaks of.
  final _contents = <Contents>{};
  Set<Contents> _indexed = const {};
  String? _draft;

  /// Writing a PDF can take long. The small index does not wait for it.
  final _files = ChangeQueue(), _index = ChangeQueue();
  late final _storage = FolderStorage(_folder);

  Future<String> _path() async => p.join(await _parent(), id);

  Future<Directory> _folder() async {
    try {
      return await (_made ??= _make());
    } on Object {
      _made = null;
      rethrow;
    }
  }

  Future<Directory> _make() async {
    final folder = await Directory(await _path()).create(recursive: true);
    if (!await lock()) throw FileSystemException('In use', folder.path);
    return folder;
  }

  /// False when another window of the app works with this folder. Asks again for a moment when it [waits], because
  /// another window that has just started looks into every folder.
  Future<bool> lock({bool waits = true}) async {
    if (_lock != null) return true;
    final file = await File(p.join(await _path(), _lockName)).open(mode: FileMode.append);
    for (var tries = waits ? 5 : 1; ; tries--) {
      try {
        _lock = await file.lock();
        return true;
      } on FileSystemException {
        if (tries == 1) {
          await file.close();
          return false;
        }
      }
      await Future<void>.delayed(const Duration(milliseconds: 100));
    }
  }

  /// Leaves the folder to others.
  Future<void> unlock() async {
    _isClosed = true;
    await _files.add(() async {});
    await _index.add(() async {});
    await _lock?.close();
    _lock = null;
    _made = null;
  }

  /// Puts [contents] into a file, unless they are in one. That is whole or not there at all.
  Future<void> put(Contents contents) => _files.add(() async {
    if (contents._file != null) return;
    _checkOpen();
    final bytes = contents._bytes!;
    final name = '${DateTime.now().microsecondsSinceEpoch}-${_count++}.${contents.ending}';
    final file = File(p.join((await _folder()).path, name));
    final next = File('${file.path}.new');
    try {
      final target = await next.open(mode: FileMode.write);
      try {
        // Dart copies what it hands to the system, so a large file goes in pieces.
        for (var start = 0; start < bytes.length; start += _pieceSize) {
          _checkOpen();
          final end = min(start + _pieceSize, bytes.length);
          await target.writeFrom(Uint8List.sublistView(bytes, start, end));
        }
        await target.flush();
      } finally {
        await target.close();
      }
      await next.rename(file.path);
    } on Object {
      await _delete(next);
      rethrow;
    }
    contents._file = file;
    _contents.add(contents);
  });

  /// Whoever closes the file does not wait until a large one is written.
  void _checkOpen() {
    if (_isClosed) throw StateError('The file is closed');
  }

  /// Deletes what was put here, except for what the index speaks of and [used], which is asked for when it is time to.
  Future<void> keepOnly(Set<Contents> Function() used) async {
    // One that is being written may speak of more.
    await _index.add(() async {});
    await _files.add(() async {
      for (final old in _contents.difference({..._indexed, ...used()})) {
        _contents.remove(old);
        final file = old._file!;
        old._file = null;
        await _delete(file);
      }
    });
  }

  Future<bool> hasIndex() async => File(p.join(await _path(), _indexName)).exists();

  /// When the index was written, whether it can be read or not.
  Future<DateTime> indexTime() async => (await File(p.join(await _path(), _indexName)).stat()).modified;

  Future<({DateTime at, Map<String, Object?> draft})> readIndex() async {
    final index = jsonDecode((await _storage.read(_indexName))!) as Map<String, Object?>;
    return (
      at: DateTime.fromMillisecondsSinceEpoch(index['at']! as int),
      draft: index['draft']! as Map<String, Object?>,
    );
  }

  /// Makes [draft], which is JSON, the one that is found here at the next start. All its [contents] have to be in files.
  /// Does nothing when it is no longer [isWanted], or there already.
  Future<void> writeIndex(String draft, Set<Contents> contents, {required bool Function() isWanted}) =>
      _index.add(() async {
        if (_isClosed || !isWanted() || draft == _draft) return;
        await _storage.write(_indexName, '{"at":${draftClock().millisecondsSinceEpoch},"draft":$draft}');
        _draft = draft;
        _indexed = contents;
      });

  Future<void> deleteIndex() => _index.add(() async {
    if (_lock == null) return;
    await _delete(File(p.join(await _path(), _indexName)));
    _draft = null;
    _indexed = const {};
  });

  /// Folders from before there were notes have none. Damaged ones say nothing either.
  Future<StayNotes> readNotes() async {
    try {
      return StayNotes.fromJson(jsonDecode((await _storage.read(_notesName))!) as Map<String, Object?>);
    } on Object {
      return const StayNotes();
    }
  }

  Future<void> writeNotes(StayNotes notes) => _storage.write(_notesName, jsonEncode(notes));

  /// Takes over a folder that was left behind: [contents] are what its index speaks of, and the rest goes.
  Future<void> takeOver(Set<Contents> contents) async {
    _indexed = contents;
    _contents.addAll(contents);
    final names = {_indexName, _lockName, _notesName, for (final known in contents) known.fileName};
    await for (final entry in (await _folder()).list()) {
      if (entry is File && !names.contains(p.basename(entry.path))) await _delete(entry);
    }
  }

  /// Deletes everything, the index first. Without it the rest is of no use, and the next start deletes what is left. False
  /// when the system does not let go of the index, so that the work is still there.
  Future<bool> delete() async {
    if (_isClosed) return true;
    _isClosed = true;
    await deleteIndex();
    await _files.add(() async {});
    if (_lock == null) return true;
    final isDeleted = !await hasIndex();
    await unlock();
    if (!isDeleted) return false;
    try {
      await Directory(await _path()).delete(recursive: true);
    } on FileSystemException {
      // The next start tries again.
    }
    return true;
  }

  static Future<void> _delete(File file) async {
    try {
      if (await file.exists()) await file.delete();
    } on FileSystemException {
      // The next start tries again.
    }
  }
}

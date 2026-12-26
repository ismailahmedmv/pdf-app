import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';

import '../core/pdf_file.dart';

class RecentFile {
  const RecentFile({required this.id, required this.name, required this.size, required this.openedAt});

  RecentFile.fromJson(Map<String, Object?> json)
    : id = json['id']! as String,
      name = json['name']! as String,
      size = json['size']! as int,
      openedAt = DateTime.fromMillisecondsSinceEpoch(json['openedAt']! as int);

  final String id;
  final String name;
  final int size;
  final DateTime openedAt;

  Map<String, Object?> toJson() => {
    'id': id,
    'name': name,
    'size': size,
    'openedAt': openedAt.millisecondsSinceEpoch,
  };
}

/// The last few PDFs, kept as private copies inside the app's own folder.
///
/// Copies are used because phones and sandboxed Macs do not let an app reopen a
/// file by its path later. Passwords are never stored. Browsers have no such
/// folder, so the list stays empty there.
class RecentFiles extends ChangeNotifier {
  RecentFiles({this.maxFiles = 10, this.maxFileSize = 100 * 1024 * 1024, this._directory});

  final int maxFiles;

  /// Larger files are not copied, to save the person's storage.
  final int maxFileSize;
  Directory? _directory;

  List<RecentFile> _files = const [];
  List<RecentFile> get files => _files;

  Future<void> _queue = Future.value();

  Future<Directory> _dir() async =>
      _directory ??= await Directory(p.join((await getApplicationSupportDirectory()).path, 'recent'))
          .create(recursive: true);

  Future<File> _index() async => File(p.join((await _dir()).path, 'index.json'));
  Future<File> _copyOf(String id) async => File(p.join((await _dir()).path, '$id.pdf'));

  /// Runs changes one at a time so two quick opens cannot damage the list.
  Future<void> _change(Future<void> Function() action) {
    if (kIsWeb) return Future.value();
    final result = _queue.then((_) => action());
    _queue = result.catchError((Object _) {});
    return result;
  }

  Future<void> load() => _change(() async {
    final index = await _index();
    try {
      if (!await index.exists()) return;
      final json = jsonDecode(await index.readAsString()) as List<Object?>;
      _files = [for (final item in json) RecentFile.fromJson(item! as Map<String, Object?>)];
    } on Object {
      _files = const []; // A damaged list only costs the shortcuts.
    } finally {
      await _deleteUnlisted();
    }
    notifyListeners();
  });

  Future<void> add(PdfFile file) => _change(() async {
    if (file.bytes.length > maxFileSize) return;
    final same = _files.where((f) => f.name == file.name).toList();
    for (final old in same) {
      await _deleteCopy(old.id);
    }
    final now = DateTime.now();
    final id = now.microsecondsSinceEpoch.toString();
    await (await _copyOf(id)).writeAsBytes(file.bytes, flush: true);
    final entry = RecentFile(id: id, name: file.name, size: file.bytes.length, openedAt: now);
    final all = [entry, ..._files.where((f) => !same.contains(f))];
    for (final dropped in all.skip(maxFiles)) {
      await _deleteCopy(dropped.id);
    }
    await _save(all.take(maxFiles).toList());
  });

  /// Null when the copy is no longer there; it is then removed from the list.
  Future<PdfFile?> open(RecentFile recent) async {
    final copy = await _copyOf(recent.id);
    if (!await copy.exists()) {
      await remove(recent);
      return null;
    }
    final Uint8List bytes = await copy.readAsBytes();
    return PdfFile(name: recent.name, bytes: bytes);
  }

  Future<void> remove(RecentFile recent) => _change(() async {
    await _deleteCopy(recent.id);
    await _save([..._files.where((f) => f.id != recent.id)]);
  });

  Future<void> clear() => _change(() async {
    await _save(const []);
    await _deleteUnlisted();
  });

  /// Removes copies that the list does not know, which nobody could otherwise
  /// remove. They are left when the app is stopped at a bad moment.
  Future<void> _deleteUnlisted() async {
    final listed = {for (final file in _files) '${file.id}.pdf'};
    await for (final entry in (await _dir()).list()) {
      final name = p.basename(entry.path);
      if (entry is File && name.endsWith('.pdf') && !listed.contains(name)) await entry.delete();
    }
  }

  Future<void> _deleteCopy(String id) async {
    final copy = await _copyOf(id);
    if (await copy.exists()) await copy.delete();
  }

  Future<void> _save(List<RecentFile> files) async {
    // Written next to the old list first, so that there is always a whole one.
    final index = await _index();
    final next = File('${index.path}.new');
    await next.writeAsString(jsonEncode(files), flush: true);
    await next.rename(index.path);
    _files = files;
    notifyListeners();
  }
}

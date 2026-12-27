import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;

import '../files/app_folder.dart';
import 'signature_art.dart';

/// Keeps one signature in the app's own private folder, only when asked to.
class SignatureStore {
  const SignatureStore({this.folder = appFolder});

  final Future<Directory> Function() folder;

  /// Browsers have no private folder, so nothing is kept there.
  bool get isAvailable => !kIsWeb;

  Future<File> _file() async => File(p.join((await folder()).path, 'signature.json'));

  /// Null when there is none, or when it cannot be read.
  Future<SignatureArt?> load() async {
    if (!isAvailable) return null;
    try {
      final file = await _file();
      if (!await file.exists()) return null;
      return await SignatureArt.fromJson(jsonDecode(await file.readAsString()) as Map<String, dynamic>);
    } on Object {
      return null;
    }
  }

  /// How much room it takes, whether it can be read or not. 0 when there is none.
  Future<int> size() async {
    if (!isAvailable) return 0;
    final file = await _file();
    return await file.exists() ? file.length() : 0;
  }

  Future<void> save(SignatureArt art) async {
    if (!isAvailable) return;
    final file = await _file();
    await file.parent.create(recursive: true);
    await file.writeAsString(jsonEncode(art.toJson()), flush: true);
  }

  Future<void> delete() async {
    if (!isAvailable) return;
    final file = await _file();
    if (await file.exists()) await file.delete();
  }
}

/// Used by the signature screen. Tests may replace it.
SignatureStore signatureStore = const SignatureStore();

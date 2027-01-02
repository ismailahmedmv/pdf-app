import 'dart:convert';

import 'package:flutter/foundation.dart';

import '../files/app_storage.dart';

/// What the person wants to fill in again in the next form, such as the name and the address, as plain texts.
///
/// A text comes in only when the person asks for it. All of them stay in the app's own private folder.
class DetailsStore {
  DetailsStore({AppStorage? storage}) : _storage = storage ?? createAppStorage();
  final AppStorage _storage;
  final _queue = ChangeQueue();

  static const _name = 'details.json';
  static const mostTexts = 20, longestText = 500;

  /// Browsers have no private folder, so nothing is kept there.
  bool get isAvailable => !kIsWeb;

  /// As last read or changed, the newest first.
  ValueListenable<List<String>> get texts => _texts;
  final _texts = ValueNotifier<List<String>>(const []);

  Future<List<String>> load() => _queue.add(() async => _texts.value = await _read());

  /// Whether [text] can be kept and is not there yet.
  bool takes(String text) {
    final clean = text.trim();
    return isAvailable && clean.isNotEmpty && clean.length <= longestText && !_texts.value.contains(clean);
  }

  /// Takes the place of the oldest one when there are [mostTexts].
  Future<void> add(String text) => _change((texts) => {text.trim(), ...texts}.take(mostTexts));

  Future<void> remove(String text) => _change((texts) => texts.where((other) => other != text));

  Future<void> clear() => _change((_) => const []);

  /// How much room they take, whether they can be read or not. 0 when there are none.
  Future<int> size() => _queue.add(() async {
    if (!isAvailable) return 0;
    final text = await _storage.read(_name);
    return text == null || text == _none ? 0 : utf8.encode(text).length;
  });

  static const _none = '[]';

  /// Starts from what is stored, because another window of the app may have changed it.
  Future<void> _change(Iterable<String> Function(List<String> texts) change) => _queue.add(() async {
    if (!isAvailable) return;
    final texts = [...change(await _read())];
    await _storage.write(_name, jsonEncode(texts));
    _texts.value = texts;
  });

  Future<List<String>> _read() async {
    if (!isAvailable) return const [];
    final text = await _storage.read(_name);
    try {
      return text == null ? const [] : (jsonDecode(text) as List).cast<String>().toList();
    } on Object {
      // Damaged. [size] still says that there is something, so that it can be deleted.
      return const [];
    }
  }
}

/// Used by the whole app. Tests may replace it.
DetailsStore detailsStore = DetailsStore();

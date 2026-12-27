import 'package:web/web.dart' as web;

import 'app_storage.dart';

AppStorage createAppStorage() => const _BrowserStorage();

class _BrowserStorage implements AppStorage {
  const _BrowserStorage();

  /// Other pages on the same site share this storage.
  static const _prefix = 'pdf_app.';

  @override
  Future<String?> read(String name) async => web.window.localStorage.getItem('$_prefix$name');

  @override
  Future<void> write(String name, String text) async =>
      web.window.localStorage.setItem('$_prefix$name', text);
}

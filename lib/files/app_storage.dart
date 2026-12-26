import 'app_storage_native.dart' if (dart.library.js_interop) 'app_storage_web.dart' as platform;

/// Keeps small texts in the app's own private place, never beside the person's files.
abstract interface class AppStorage {
  /// Null when there is none.
  Future<String?> read(String name);
  Future<void> write(String name, String text);
}

/// The app's private folder, or the browser's storage for this site.
AppStorage createAppStorage() => platform.createAppStorage();

/// Runs changes one at a time, so that two quick ones cannot undo each other.
class ChangeQueue {
  Future<void> _last = Future.value();

  Future<T> add<T>(Future<T> Function() change) {
    final result = _last.then((_) => change());
    _last = result.then((_) {}, onError: (Object _) {});
    return result;
  }
}

import 'speaker_stub.dart'
    if (dart.library.io) 'speaker_native.dart'
    if (dart.library.js_interop) 'speaker_web.dart'
    as platform;

/// The voices of the device. Only those that work without the internet, because others send the
/// text of the document to a server.
abstract interface class Speaker {
  /// The languages there are voices for, as tags such as `en-GB`.
  Future<List<String>> languages();

  /// Speaks [text], and completes with true at its end or false when [stop] came first.
  /// [language] is one of [languages]. A [speed] of 1 is normal.
  Future<bool> speak(String text, {required String language, required double speed});

  Future<void> stop();
}

/// Whether this system has voices that the app can use.
bool get canReadAloud => platform.canReadAloud;

/// Makes the speaker for one [Speaker] user. Tests may replace it.
Speaker Function() createSpeaker = platform.createSpeaker;

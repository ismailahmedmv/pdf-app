import 'dart:async';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';

import 'package:web/web.dart' as web;

import 'speaker.dart';

bool get canReadAloud => globalContext.has('speechSynthesis');

Speaker createSpeaker() => _BrowserSpeaker();

/// Uses the browser directly, because the `flutter_tts` package does not tell which voices send the
/// text to a server.
class _BrowserSpeaker implements Speaker {
  web.SpeechSynthesis get _synthesis => web.window.speechSynthesis;

  final _voices = <String, web.SpeechSynthesisVoice>{};
  Completer<bool>? _speech;

  /// Kept here, because some browsers forget to report the end of a sentence that nothing refers to.
  web.SpeechSynthesisUtterance? _utterance;

  @override
  Future<List<String>> languages() async {
    var voices = _synthesis.getVoices().toDart;
    // Browsers load the list in the background after the first question.
    for (var i = 0; voices.isEmpty && i < 10; i++) {
      await Future<void>.delayed(const Duration(milliseconds: 100));
      voices = _synthesis.getVoices().toDart;
    }
    _voices.clear();
    for (final voice in voices) {
      if (!voice.localService) continue;
      if (voice.default_ || !_voices.containsKey(voice.lang)) _voices[voice.lang] = voice;
    }
    return _voices.keys.toList();
  }

  @override
  Future<bool> speak(String text, {required String language, required double speed}) async {
    await stop();
    final speech = _speech = Completer<bool>();
    final utterance = _utterance = web.SpeechSynthesisUtterance(text)
      ..voice = _voices[language]
      ..lang = language
      ..rate = speed;
    void end(void Function() how) {
      if (_utterance == utterance) _utterance = null;
      if (!speech.isCompleted) how();
    }

    utterance
      ..onend = ((web.Event _) => end(() => speech.complete(true))).toJS
      ..onerror = ((web.SpeechSynthesisErrorEvent event) => end(
        () => speech.completeError(StateError(event.error)),
      )).toJS;
    _synthesis.speak(utterance);
    return speech.future;
  }

  @override
  Future<void> stop() async {
    final speech = _speech;
    _speech = null;
    if (speech != null && !speech.isCompleted) speech.complete(false);
    _synthesis.cancel();
  }
}

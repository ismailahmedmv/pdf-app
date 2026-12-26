import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter_tts/flutter_tts.dart';

import 'speaker.dart';

/// The package for voices has no Linux version.
bool get canReadAloud => defaultTargetPlatform != TargetPlatform.linux;

Speaker createSpeaker() => _SystemSpeaker();

/// Uses the `flutter_tts` package for one sentence at a time. Its own pause and resume differ from
/// system to system, so a pause here is a stop, and the sentence starts again.
class _SystemSpeaker implements Speaker {
  _SystemSpeaker() {
    _tts.setCompletionHandler(() => _end((speech) => speech.complete(true)));
    _tts.setErrorHandler((message) => _end((speech) => speech.completeError(StateError('$message'))));
  }

  final _tts = FlutterTts();

  /// By language tag, on systems where a voice is chosen by name.
  final _voiceNames = <String, String>{};
  Completer<bool>? _speech;
  String? _language;

  /// Changes with every order, so that an older one that is still being prepared gives up.
  /// Shared, because the package has one voice for the whole app.
  static int _order = 0;

  static bool get _isApple =>
      defaultTargetPlatform == TargetPlatform.iOS || defaultTargetPlatform == TargetPlatform.macOS;

  void _end(void Function(Completer<bool> speech) how) {
    final speech = _speech;
    _speech = null;
    if (speech != null) how(speech);
  }

  @override
  Future<List<String>> languages() async {
    if (_isApple) {
      // Otherwise the silent switch of an iPhone also silences reading.
      if (defaultTargetPlatform == TargetPlatform.iOS) {
        await _tts.setIosAudioCategory(
          IosTextToSpeechAudioCategory.playback,
          [],
          IosTextToSpeechAudioMode.spokenAudio,
        );
      }
      return (await _tts.getLanguages as List<Object?>).cast<String>().toList();
    }
    var usual = '';
    if (defaultTargetPlatform == TargetPlatform.android) {
      final voice = await _tts.getDefaultVoice as Map<Object?, Object?>;
      usual = voice['name'] as String? ?? '';
    }
    _voiceNames.clear();
    for (final voice in await _tts.getVoices as List<Object?>? ?? const []) {
      final details = (voice! as Map<Object?, Object?>).cast<String, String>();
      final name = details['name']!;
      final language = details['locale']!;
      final isInstalled = !(details['features'] ?? '').split('\t').contains('notInstalled');
      if (details['network_required'] == '1' || !isInstalled) continue;
      // Android has many voices for a language. The plain one is called `en-US-language`.
      final chosen = _voiceNames[language];
      if (chosen == null || name == usual || chosen != usual && name.endsWith('-language')) {
        _voiceNames[language] = name;
      }
    }
    return _voiceNames.keys.toList();
  }

  @override
  Future<bool> speak(String text, {required String language, required double speed}) async {
    final order = ++_order;
    _end((speech) => speech.complete(false));
    await _tts.stop();
    if (order != _order) return false;
    if (language != _language) {
      final name = _voiceNames[language];
      // On Apple systems this picks the voice that the person chose for the language.
      final isFound =
          await (name == null
              ? _tts.setLanguage(language)
              : _tts.setVoice({'name': name, 'locale': language})) ==
          1;
      if (!isFound) throw StateError('The voice is gone');
      _language = language;
    }
    await _tts.setSpeechRate(_rate(speed));
    if (order != _order) return false;
    final isAccepted = await _tts.speak(text, focus: true) == 1;
    if (order != _order) return false;
    if (!isAccepted) throw StateError('The voice did not start');
    // Not earlier: until here, the end of the sentence before could still be reported.
    return (_speech = Completer<bool>()).future;
  }

  /// The package calls normal speed 0.5 on every system, but goes on from there in different ways.
  static double _rate(double speed) => switch (defaultTargetPlatform) {
    TargetPlatform.windows => speed - 0.5,
    TargetPlatform.android => speed / 2,
    // Apple's scale is not a multiple of the speed: 1 is far more than twice as fast as 0.5.
    _ => speed < 1 ? speed / 2 : 0.5 + (speed - 1) * 0.2,
  };

  @override
  Future<void> stop() async {
    final order = ++_order;
    _end((speech) => speech.complete(false));
    await _tts.stop();
    if (defaultTargetPlatform != TargetPlatform.windows) return;
    // Windows prepares a sentence for a moment, and then starts it even if it was stopped meanwhile.
    await Future<void>.delayed(const Duration(milliseconds: 400));
    if (order == _order) await _tts.stop();
  }
}

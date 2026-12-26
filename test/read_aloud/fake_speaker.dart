import 'dart:async';

import 'package:pdf_app/read_aloud/speaker.dart';

/// Speaks nothing, and waits until the test says that a sentence is over.
class FakeSpeaker implements Speaker {
  FakeSpeaker([this.tags = const ['en-US']]);

  List<String> tags;
  final spoken = <({String text, String language, double speed})>[];
  int stops = 0;
  bool fails = false;
  Completer<bool>? _speech;

  bool get isSpeaking => _speech != null;

  @override
  Future<List<String>> languages() async => tags;

  @override
  Future<bool> speak(String text, {required String language, required double speed}) {
    _finish(false);
    if (fails) throw StateError('failed');
    spoken.add((text: text, language: language, speed: speed));
    return (_speech = Completer<bool>()).future;
  }

  @override
  Future<void> stop() async {
    stops++;
    _finish(false);
  }

  /// The sentence is over. Gives the next one time to start.
  Future<void> finishSentence() async {
    _finish(true);
    await settle();
  }

  void _finish(bool isDone) {
    final speech = _speech;
    _speech = null;
    speech?.complete(isDone);
  }

  static Future<void> settle() => Future<void>.delayed(Duration.zero);
}

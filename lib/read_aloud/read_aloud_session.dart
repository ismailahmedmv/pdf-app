import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:pdfrx/pdfrx.dart' show PdfPageRawText, PdfRect;

import 'reading_text.dart';
import 'speaker.dart';
import 'text_language.dart';

enum ReadAloudState { preparing, reading, paused, finished }

typedef _Page = ({int number, PdfPageRawText text, List<Sentence> sentences});
typedef _Place = ({_Page page, int index});

/// Reads a document sentence by sentence, and knows where it is. Has no screen code.
///
/// It also reads files whose author does not allow copying. PDF keeps reading aloud apart from
/// copying, so that people who cannot see the page are never shut out, and no text leaves the app.
class ReadAloudSession extends ChangeNotifier {
  ReadAloudSession({
    required this.pageCount,
    required this._loadText,
    required this._speaker,
    this.deviceLanguages = const [],
    this._speed = 1,
  });

  final int pageCount;
  final Future<PdfPageRawText?> Function(int page) _loadText;
  final Speaker _speaker;

  /// Such as `en-GB`, the one the person likes best first.
  final List<String> deviceLanguages;

  ReadAloudState _state = ReadAloudState.preparing;
  double _speed;
  int _startPage = 1;
  _Place? _place;
  String? _notice;
  List<String> _voices = const [];
  Future<_Page>? _loaded;
  int _loadedNumber = 0;

  /// Changes whenever the person asks for something, so that what was going on before gives up.
  int _turn = 0;

  ReadAloudState get state => _state;
  double get speed => _speed;

  /// Page number, counting from 1.
  int get page => _place?.page.number ?? _startPage;

  /// The sentence that is read, or will be after a pause.
  Sentence? get sentence => _place?.page.sentences[_place!.index];

  /// The boxes around [sentence], one for each line of it.
  List<PdfRect> get lines => _place == null ? const [] : linesOf(_place!.page.text, sentence!);

  /// What could not be read and why, fit to show.
  String? get notice => _notice;

  /// Reads from the top of [page] on. Pauses at once with a [notice] if nothing there can be read.
  Future<void> start(int page) async {
    final turn = ++_turn;
    _startPage = page;
    _place = null;
    _notice = null;
    _change(ReadAloudState.preparing);
    try {
      _voices = await _speaker.languages();
    } on Object {
      _voices = const [];
    }
    if (turn != _turn) return;
    if (_voices.isEmpty) {
      _notice =
          'This device has no voice that works without the internet. '
          'Look for text-to-speech in its settings.';
      return _change(ReadAloudState.paused);
    }
    final first = await _load(page);
    if (turn != _turn) return;
    final index = first.sentences.indexWhere(_hasVoice);
    _notice = _whatIsMissing(first);
    if (index < 0) return _change(ReadAloudState.paused);
    _place = (page: first, index: index);
    unawaited(_read(turn));
  }

  /// Goes on after a pause, or with the next page when nothing could be read on this one.
  Future<void> play() async {
    if (_state == ReadAloudState.reading) return;
    if (_voices.isEmpty || _place == null && _notice == null) return start(_startPage);
    final turn = ++_turn;
    if (_place case final place?) {
      _notice = _whatIsMissing(place.page);
    } else if (!await _move(1, turn)) {
      return;
    }
    unawaited(_read(turn));
  }

  Future<void> pause() async {
    if (_state != ReadAloudState.reading && _state != ReadAloudState.preparing) return;
    _turn++;
    _change(ReadAloudState.paused);
    await _silence();
  }

  Future<void> next() => _step(1);
  Future<void> previous() => _step(-1);

  Future<void> _step(int by) async {
    final wasReading = _state == ReadAloudState.reading;
    final turn = ++_turn;
    if (wasReading) unawaited(_silence());
    final hasMoved = await _move(by, turn);
    if (turn != _turn) return;
    if (wasReading && _place != null && (hasMoved || by < 0)) {
      unawaited(_read(turn));
    } else if (hasMoved) {
      _change(ReadAloudState.paused);
    }
  }

  /// The sentence that is being read starts again at the new speed.
  void setSpeed(double speed) {
    _speed = speed;
    if (_state == ReadAloudState.reading) unawaited(_read(++_turn));
    notifyListeners();
  }

  @override
  void dispose() {
    _turn++;
    unawaited(_silence());
    super.dispose();
  }

  Future<void> _silence() async {
    try {
      await _speaker.stop();
    } on Object {
      // Then there was no voice that could speak.
    }
  }

  void _change(ReadAloudState state) {
    _state = state;
    notifyListeners();
  }

  Future<void> _read(int turn) async {
    _change(ReadAloudState.reading);
    try {
      while (true) {
        final Sentence(:text, :language) = sentence!;
        final isDone = await _speaker.speak(text, language: _voiceFor(language)!, speed: _speed);
        if (turn != _turn) return;
        if (!isDone) return _change(ReadAloudState.paused);
        if (!await _move(1, turn)) return;
        _change(ReadAloudState.reading);
      }
    } on Object {
      if (turn != _turn) return;
      _notice = 'The voice stopped. Press play to try again.';
      _change(ReadAloudState.paused);
    }
  }

  /// Moves to the nearest sentence with a voice, [by] steps of 1 or -1, over as many pages as needed.
  /// Returns false when there is none, or [turn] is over.
  Future<bool> _move(int by, int turn) async {
    var number = page;
    int? index = _place == null ? null : _place!.index + by;
    if (index == null) number += by;
    String? skipped;
    while (number >= 1 && number <= pageCount) {
      // At once on the same page, so that quick presses all count.
      final page = number == _place?.page.number ? _place!.page : await _load(number);
      if (turn != _turn) return false;
      final sentences = page.sentences;
      for (var i = index ?? (by > 0 ? 0 : sentences.length - 1); i >= 0 && i < sentences.length; i += by) {
        if (!_hasVoice(sentences[i])) continue;
        if (index == null) _notice = skipped ?? _whatIsMissing(page);
        _place = (page: page, index: i);
        return true;
      }
      if (index == null) skipped = _whatIsMissing(page);
      number += by;
      index = null;
    }
    _notice = skipped;
    if (by > 0) _change(ReadAloudState.finished);
    return false;
  }

  Future<_Page> _load(int number) {
    if (_loadedNumber == number) return _loaded!;
    _loadedNumber = number;
    return _loaded = _prepare(number);
  }

  Future<_Page> _prepare(int number) async {
    PdfPageRawText? text;
    try {
      text = await _loadText(number);
    } on Object {
      // Not readable, which is the same as no text for whoever listens.
    }
    text ??= PdfPageRawText('', const []);
    return (number: number, text: text, sentences: sentencesOf(text, deviceLanguages: deviceLanguages));
  }

  String? _voiceFor(String language) => voiceFor(language, _voices, deviceLanguages: deviceLanguages);
  bool _hasVoice(Sentence sentence) => _voiceFor(sentence.language) != null;

  String? _whatIsMissing(_Page page) {
    if (page.sentences.isEmpty) {
      return 'There is no text on page ${page.number}. It may be a scan or a picture.';
    }
    for (final sentence in page.sentences) {
      if (!_hasVoice(sentence)) return 'This device has no voice for ${languageNames[sentence.language]}.';
    }
    return null;
  }
}

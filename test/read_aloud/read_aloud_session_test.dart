import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/read_aloud/read_aloud_session.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdfrx/pdfrx.dart';

import 'fake_speaker.dart';

void main() {
  late FakeSpeaker speaker;
  setUp(() => speaker = FakeSpeaker());

  ReadAloudSession session(List<String?> pages) {
    final session = ReadAloudSession(
      pageCount: pages.length,
      loadText: (page) async {
        final text = pages[page - 1];
        if (text == 'broken') throw StateError('broken');
        return text == null ? null : PdfPageRawText(text, const []);
      },
      speaker: speaker,
    );
    addTearDown(session.dispose);
    return session;
  }

  Future<void> settle() => FakeSpeaker.settle();
  String? noticeOf(ReadAloudSession session) => session.notice?.call(englishWords);
  List<String> spoken() => [for (final speech in speaker.spoken) speech.text];

  test('reads from the page in view to the end, over all pages', () async {
    final reading = session(['Not this.', 'One. Two.', 'Three.']);
    reading.start(2);
    await settle();
    expect((reading.state, reading.page, reading.sentence!.text), (ReadAloudState.reading, 2, 'One.'));
    await speaker.finishSentence();
    await speaker.finishSentence();
    expect((reading.page, reading.sentence!.text), (3, 'Three.'));
    await speaker.finishSentence();
    expect(reading.state, ReadAloudState.finished);
    expect(spoken(), ['One.', 'Two.', 'Three.']);
    expect(noticeOf(reading), isNull);
  });

  test('a pause is silent at once, and the sentence starts again after it', () async {
    final reading = session(['One. Two.']);
    reading.start(1);
    await settle();
    await reading.pause();
    expect(speaker.isSpeaking, isFalse);
    expect((reading.state, reading.sentence!.text), (ReadAloudState.paused, 'One.'));
    reading.play();
    await settle();
    expect(spoken(), ['One.', 'One.']);
    await speaker.finishSentence();
    expect(spoken().last, 'Two.');
  });

  test('a pause before the first sentence loses nothing', () async {
    final reading = session(['One.', 'Two.']);
    reading.start(1);
    await reading.pause();
    await settle();
    expect((reading.state, speaker.spoken.length), (ReadAloudState.paused, 0));
    reading.play();
    await settle();
    expect(spoken(), ['One.']);
  });

  test('back and forward go over the edges of pages', () async {
    final reading = session(['One. Two.', 'Three.']);
    reading.start(1);
    await settle();
    reading.next();
    reading.next();
    await settle();
    expect(spoken().last, 'Three.');
    reading.previous();
    await settle();
    expect((reading.page, spoken().last), (1, 'Two.'));
    reading.previous();
    await settle();
    reading.previous();
    await settle();
    expect(spoken().last, 'One.', reason: 'the first sentence starts again');
    expect(reading.state, ReadAloudState.reading);
  });

  test('while paused, back and forward move without speaking', () async {
    final reading = session(['One. Two. Three.']);
    reading.start(1);
    await settle();
    await reading.pause();
    await reading.next();
    expect(
      (reading.state, reading.sentence!.text, speaker.spoken.length),
      (ReadAloudState.paused, 'Two.', 1),
    );
    reading.play();
    await settle();
    expect(spoken().last, 'Two.');
  });

  test('forward from the last sentence ends, and back from there goes on', () async {
    final reading = session(['One. Two.']);
    reading.start(1);
    await settle();
    await reading.next();
    await settle();
    await reading.next();
    expect((reading.state, speaker.isSpeaking), (ReadAloudState.finished, false));
    await reading.previous();
    expect((reading.state, reading.sentence!.text), (ReadAloudState.paused, 'One.'));
  });

  test('a new speed takes effect in the same sentence', () async {
    final reading = session(['One. Two.']);
    reading.start(1);
    await settle();
    reading.setSpeed(1.5);
    await settle();
    expect(speaker.spoken.map((speech) => (speech.text, speech.speed)), [('One.', 1.0), ('One.', 1.5)]);
    await reading.pause();
    reading.setSpeed(2);
    expect(speaker.isSpeaking, isFalse);
  });

  test('says so when the page in view has no text, and goes on when asked', () async {
    for (final empty in ['', null, 'broken']) {
      speaker = FakeSpeaker();
      final reading = session([empty, empty, 'Text.']);
      await reading.start(1);
      expect(reading.state, ReadAloudState.paused);
      expect(noticeOf(reading), 'There is no text on page 1. It may be a scan or a picture.');
      expect(speaker.spoken, isEmpty);
      reading.play();
      await settle();
      expect((reading.page, spoken().single), (3, 'Text.'));
    }
  });

  test('skips pages without text on the way and says so', () async {
    final reading = session(['One.', '', 'Two.', 'Three.']);
    reading.start(1);
    await settle();
    await speaker.finishSentence();
    expect((reading.page, spoken().last), (3, 'Two.'));
    expect(noticeOf(reading), contains('no text on page 2'));
    await speaker.finishSentence();
    expect((reading.page, noticeOf(reading)), (4, null));
  });

  test('a document that is only a scan ends quietly', () async {
    final reading = session(['', '', '']);
    await reading.start(1);
    await reading.play();
    expect((reading.state, speaker.spoken.length), (ReadAloudState.finished, 0));
    expect(noticeOf(reading), contains('no text on page 3'));
  });

  test('says which language has no voice, and reads the rest', () async {
    final only = session(['މިއީ ދިވެހި ބަހެކެވެ.']);
    await only.start(1);
    expect((only.state, noticeOf(only)), (ReadAloudState.paused, 'This device has no voice for Dhivehi.'));

    final mixed = session(['މިއީ ދިވެހި ބަހެކެވެ. This is in English.', 'More.']);
    mixed.start(1);
    await settle();
    expect(spoken(), ['This is in English.']);
    expect(noticeOf(mixed), contains('Dhivehi'));
    await speaker.finishSentence();
    expect(noticeOf(mixed), isNull);
  });

  test('each sentence gets the voice of its language', () async {
    speaker.tags = ['ar-SA', 'en-GB', 'en-US'];
    final reading = session(['هذه جملة. This is in English.']);
    reading.start(1);
    await settle();
    await speaker.finishSentence();
    expect(speaker.spoken.map((speech) => speech.language), ['ar-SA', 'en-US']);
  });

  test('looks for voices again after there were none', () async {
    speaker.tags = [];
    final reading = session(['One.']);
    await reading.start(1);
    expect(reading.state, ReadAloudState.paused);
    expect(noticeOf(reading), contains('no voice that works without the internet'));
    speaker.tags = ['en-US'];
    reading.play();
    await settle();
    expect((reading.state, noticeOf(reading)), (ReadAloudState.reading, null));
  });

  test('a voice that fails pauses with a message', () async {
    final reading = session(['One.']);
    speaker.fails = true;
    await reading.start(1);
    expect(
      (reading.state, noticeOf(reading)),
      (ReadAloudState.paused, 'The voice stopped. Press play to try again.'),
    );
    speaker.fails = false;
    reading.play();
    await settle();
    expect((reading.state, noticeOf(reading)), (ReadAloudState.reading, null));
  });

  test('stops speaking when it is disposed, also while a page loads', () async {
    final reading = ReadAloudSession(
      pageCount: 1,
      loadText: (page) async => PdfPageRawText('One. Two.', const []),
      speaker: speaker,
    );
    reading.start(1);
    await settle();
    reading.dispose();
    await settle();
    expect((speaker.isSpeaking, speaker.spoken.length), (false, 1));

    final early = ReadAloudSession(
      pageCount: 1,
      loadText: (page) async => PdfPageRawText('One.', const []),
      speaker: speaker,
    );
    early.start(1);
    early.dispose();
    await settle();
    expect(speaker.spoken, hasLength(1));
  });
}

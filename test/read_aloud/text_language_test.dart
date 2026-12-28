import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/read_aloud/text_language.dart';
import 'package:pdf_app/words/words.dart';

void main() {
  String guess(String text, [List<String> device = const []]) =>
      PageLanguages(text, deviceLanguages: device).of(text);

  test('tells languages apart by their letters', () {
    expect(guess('މިއީ ދިވެހި'), 'dv');
    expect(guess('هذه جملة'), 'ar');
    expect(guess('این پنجره است'), 'fa');
    expect(guess('یہ کتاب ہے'), 'ur');
    expect(guess('שלום'), 'he');
    expect(guess('Это книга'), 'ru');
    expect(guess('Це книга', ['uk-UA']), 'uk');
    expect(guess('यह किताब है'), 'hi');
    expect(guess('यह किताब है', ['en-IN', 'mr-IN']), 'mr');
    expect(guess('これは本です'), 'ja');
    expect(guess('这是一本书'), 'zh');
    expect(guess('이것은 책입니다'), 'ko');
    expect(guess('ஒரு புத்தகம்'), 'ta');
    expect(guess('මේ පොතක්'), 'si');
  });

  test('tells languages with the same letters apart by frequent words', () {
    expect(guess('The cat is on the roof and it is happy with the view of the town'), 'en');
    expect(guess('Le chat est sur le toit et les enfants sont dans la maison'), 'fr');
    expect(guess('Die Katze ist auf dem Dach und der Hund ist nicht im Haus'), 'de');
    expect(guess('El gato está en el tejado y los niños están en la casa con una pelota'), 'es');
    expect(guess('O gato não está em casa e os meninos foram para uma festa'), 'pt');
    expect(guess('Il gatto non è in casa e gli amici sono con una palla nel giardino'), 'it');
    expect(guess('De kat zit op het dak en de hond is niet in een huis'), 'nl');
    expect(guess('Kucing itu tidak di rumah dan anak yang kecil bermain dengan bola'), 'id');
    expect(guess('Bu bir kitap ve çok güzel, ama o daha iyi bir kalem için'), 'tr');
  });

  test('asks the device when the words do not tell', () {
    expect(guess('Total 45'), 'en');
    expect(guess('Total 45', ['dv-MV', 'fr-FR']), 'fr');
    expect(guess('2024'), 'en');
  });

  test('sentences on one page can differ', () {
    const english = 'The rest of the page is in English and it is for all of the readers.';
    const french = 'Le chat est dans la maison et les enfants sont pour une fête.';
    final page = PageLanguages('$english $french ދިވެހި 2024');
    expect(page.of(english), 'en');
    expect(page.of(french), 'fr');
    expect(page.of('ދިވެހި'), 'dv');
  });

  test('every language that can be guessed has a name', () {
    for (final text in [
      'Ελλάδα',
      'বই',
      'ਕਿਤਾਬ',
      'પુસ્તક',
      'పుస్తకం',
      'ಪುಸ್ತಕ',
      'പുസ്തകം',
      'หนังสือ',
      'ﺍﻟ',
      '한',
    ]) {
      final code = guess(text);
      expect(englishWords.languageName(code), isNot(code), reason: text);
      expect(lookupWords(const Locale('dv')).languageName(code), isNot(contains(code)), reason: text);
    }
  });

  test('picks the voice that fits the person best', () {
    const tags = ['en-AU', 'en_GB', 'en-US', 'fr-CA', 'fr-FR', 'de-AT'];
    expect(voiceFor('en', tags, deviceLanguages: ['en-GB']), 'en_GB');
    expect(voiceFor('en', tags, deviceLanguages: ['dv-MV']), 'en-US');
    expect(voiceFor('fr', tags), 'fr-FR');
    expect(voiceFor('de', tags), 'de-AT');
    expect(voiceFor('dv', tags), isNull);
    expect(voiceFor('fi', ['fil-PH']), isNull);
  });
}

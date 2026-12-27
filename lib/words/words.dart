import 'package:flutter/widgets.dart';

import 'generated/words_base.dart';
import 'generated/words_base_en.dart';

export 'generated/words_base.dart' show Words, lookupWords;
export 'problem_words.dart';

/// The texts of the app. People can correct them in `words_en.arb` and `words_dv.arb`.
extension WordsOfContext on BuildContext {
  /// English where the app is not around, as in a test that shows one widget.
  Words get words => Words.of(this) ?? englishWords;
}

final Words englishWords = WordsEn();

/// For the few texts that are made outside a widget. The app keeps this up to date.
Words currentWords = englishWords;

/// A text that is not chosen yet, because it may be shown in another language later.
typedef Wording = String Function(Words words);

/// The choices in the settings.
enum AppLanguage {
  device,
  english,
  dhivehi;

  /// Null to follow the device.
  Locale? get locale => switch (this) {
    device => null,
    english => const Locale('en'),
    dhivehi => const Locale('dv'),
  };

  /// A language is written in its own letters, so that everybody finds theirs.
  String label(Words words) => switch (this) {
    device => words.languageOfDevice,
    english => 'English',
    dhivehi => 'ދިވެހި',
  };
}

extension Directions on Words {
  bool get isRightToLeft => localeName == 'dv';

  /// Keeps the name of a file, a size or page numbers in one piece, where the words around them go the other way.
  /// Without it, `2024 lease.pdf` would become `lease.pdf 2024` in Dhivehi.
  String apart(String text) => isRightToLeft || _rightToLeft.hasMatch(text) ? '\u2068$text\u2069' : text;
}

/// Hebrew, Arabic and Thaana letters.
final _rightToLeft = RegExp('[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]');

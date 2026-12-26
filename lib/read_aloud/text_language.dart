/// The languages this app can recognise, with their names in English.
const languageNames = {
  'ar': 'Arabic',
  'bn': 'Bengali',
  'de': 'German',
  'dv': 'Dhivehi',
  'el': 'Greek',
  'en': 'English',
  'es': 'Spanish',
  'fa': 'Persian',
  'fr': 'French',
  'gu': 'Gujarati',
  'he': 'Hebrew',
  'hi': 'Hindi',
  'id': 'Indonesian',
  'it': 'Italian',
  'ja': 'Japanese',
  'kn': 'Kannada',
  'ko': 'Korean',
  'ml': 'Malayalam',
  'mr': 'Marathi',
  'ne': 'Nepali',
  'nl': 'Dutch',
  'pa': 'Punjabi',
  'pt': 'Portuguese',
  'ru': 'Russian',
  'si': 'Sinhala',
  'ta': 'Tamil',
  'te': 'Telugu',
  'th': 'Thai',
  'tr': 'Turkish',
  'uk': 'Ukrainian',
  'ur': 'Urdu',
  'zh': 'Chinese',
};

const _latin = 'latin';

/// Ranges of letters and the language that uses them most.
const _scripts = [
  (0x0041, 0x024f, _latin),
  (0x0370, 0x03ff, 'el'),
  (0x0400, 0x052f, 'ru'),
  (0x0590, 0x05ff, 'he'),
  (0x0600, 0x077f, 'ar'),
  (0x0780, 0x07bf, 'dv'),
  (0x0900, 0x097f, 'hi'),
  (0x0980, 0x09ff, 'bn'),
  (0x0a00, 0x0a7f, 'pa'),
  (0x0a80, 0x0aff, 'gu'),
  (0x0b80, 0x0bff, 'ta'),
  (0x0c00, 0x0c7f, 'te'),
  (0x0c80, 0x0cff, 'kn'),
  (0x0d00, 0x0d7f, 'ml'),
  (0x0d80, 0x0dff, 'si'),
  (0x0e00, 0x0e7f, 'th'),
  (0x1100, 0x11ff, 'ko'),
  (0x3040, 0x30ff, 'ja'),
  (0x3400, 0x9fff, 'zh'),
  (0xac00, 0xd7af, 'ko'),
  (0xfb50, 0xfdff, 'ar'),
  (0xfe70, 0xfeff, 'ar'),
];

/// Short words that are frequent in one language and rare in the others.
const _frequentWords = {
  'de': {'der', 'die', 'und', 'das', 'ist', 'nicht', 'ein', 'zu', 'mit', 'den', 'von', 'auf', 'eine', 'sich'},
  'en': {'the', 'and', 'of', 'to', 'is', 'that', 'it', 'for', 'was', 'with', 'are', 'be', 'this', 'have'},
  'es': {'el', 'los', 'las', 'que', 'una', 'por', 'con', 'del', 'para', 'es', 'en', 'más', 'como', 'su'},
  'fr': {'le', 'les', 'des', 'et', 'est', 'une', 'dans', 'que', 'pour', 'pas', 'sur', 'du', 'au', 'qui'},
  'id': {'yang', 'dan', 'di', 'untuk', 'dengan', 'ini', 'dari', 'itu', 'tidak', 'pada', 'adalah', 'akan'},
  'it': {'il', 'che', 'di', 'per', 'una', 'sono', 'con', 'gli', 'della', 'non', 'del', 'alla', 'nel', 'è'},
  'nl': {'het', 'een', 'van', 'en', 'niet', 'dat', 'zijn', 'op', 'voor', 'met', 'te', 'aan', 'ook', 'bij'},
  'pt': {'não', 'uma', 'os', 'para', 'com', 'do', 'da', 'em', 'que', 'por', 'mais', 'como', 'dos', 'ao'},
  'tr': {'ve', 'bir', 'bu', 'için', 'ile', 'da', 'de', 'olarak', 'daha', 'çok', 'olan', 'gibi', 'ne', 'var'},
};

final _words = RegExp(r'\p{L}+', unicode: true);
final _kana = RegExp('[\u3040-\u30ff]');
final _urduLetters = RegExp('[ٹڈڑںے]');
final _persianLetters = RegExp('[پچژگ]');

/// Guesses the language of the sentences of one page, from its letters and frequent short words.
class PageLanguages {
  /// [deviceLanguages], such as `en-GB`, decide when the text itself does not.
  PageLanguages(this._page, {List<String> deviceLanguages = const []})
    : _device = [for (final tag in deviceLanguages) languageCode(tag)];

  final String _page;
  final List<String> _device;

  late final String _pageScript = _scriptOf(_page) ?? _latin;
  late final String _latinLanguage =
      _byWords(_page, least: 2) ?? _device.where(_frequentWords.containsKey).firstOrNull ?? 'en';

  /// The language code of [sentence], which is part of the page.
  String of(String sentence) => switch (_scriptOf(sentence) ?? _pageScript) {
    _latin => _byWords(sentence, least: 4) ?? _latinLanguage,
    'ar' when _urduLetters.hasMatch(_page) => 'ur',
    'ar' when _persianLetters.hasMatch(_page) => 'fa',
    'zh' when _kana.hasMatch(_page) => 'ja',
    'ru' when _device.contains('uk') => 'uk',
    'hi' => _device.where(const {'mr', 'ne'}.contains).firstOrNull ?? 'hi',
    final language => language,
  };

  static String? _scriptOf(String text) {
    final counts = <String, int>{};
    for (final unit in text.codeUnits) {
      for (final (first, last, language) in _scripts) {
        if (unit < first) break;
        if (unit <= last) {
          counts[language] = (counts[language] ?? 0) + 1;
          break;
        }
      }
    }
    return _most(counts)?.key;
  }

  /// Null when fewer than [least] words point to a language, or two languages are close.
  static String? _byWords(String text, {required int least}) {
    final counts = <String, int>{};
    for (final match in _words.allMatches(text.toLowerCase())) {
      for (final MapEntry(key: language, value: words) in _frequentWords.entries) {
        if (words.contains(match[0])) counts[language] = (counts[language] ?? 0) + 1;
      }
    }
    final best = _most(counts);
    if (best == null || best.value < least) return null;
    final second = _most(counts..remove(best.key))?.value ?? 0;
    return best.value >= second * 1.5 ? best.key : null;
  }

  static MapEntry<String, int>? _most(Map<String, int> counts) =>
      counts.entries.fold(null, (best, entry) => best == null || entry.value > best.value ? entry : best);
}

/// `en` for `en-GB` and `en_GB`.
String languageCode(String tag) => tag.toLowerCase().split(RegExp('[-_]')).first;

/// Of the [tags] of voices, the best one for [language], or null when there is none.
String? voiceFor(String language, List<String> tags, {List<String> deviceLanguages = const []}) {
  String plain(String tag) => tag.toLowerCase().replaceAll('_', '-');
  final fitting = [
    for (final tag in tags)
      if (languageCode(tag) == language) tag,
  ];
  for (final wish in [...deviceLanguages, '$language-$language', 'en-US', 'pt-BR', 'zh-CN']) {
    for (final tag in fitting) {
      if (plain(tag) == plain(wish)) return tag;
    }
  }
  return fitting.firstOrNull;
}

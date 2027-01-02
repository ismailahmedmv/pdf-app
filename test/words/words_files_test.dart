import 'dart:convert';
import 'dart:io';

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/app_info.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/words/words.dart';

Map<String, Object?> _read(String language) =>
    jsonDecode(File('lib/words/words_$language.arb').readAsStringSync()) as Map<String, Object?>;

Iterable<String> _keys(Map<String, Object?> file) => file.keys.where((key) => !key.startsWith('@'));

/// What a translation has to keep: `{name}`, and the forms of `{count, plural, =1{…} other{…}}`, with what is in each.
Set<String> _fixed(String text, [String form = '']) {
  final found = <String>{};
  for (var i = text.indexOf('{'); i >= 0; i = text.indexOf('{', i)) {
    final end = _closing(text, i);
    final inside = text.substring(i + 1, end);
    i = end + 1;
    final choice = RegExp(r'^(\w+), (plural|select), ').firstMatch(inside);
    if (choice == null) {
      found.add('$form{$inside}');
      continue;
    }
    for (var at = choice.end; at < inside.length;) {
      final open = inside.indexOf('{', at);
      final close = _closing(inside, open);
      final name = '$form${choice[1]} ${choice[2]} ${inside.substring(at, open).trim()}: ';
      found
        ..add(name)
        ..addAll(_fixed(inside.substring(open + 1, close), name));
      at = close + 1;
    }
  }
  return found;
}

/// Where the bracket at [open] is closed.
int _closing(String text, int open) {
  var depth = 0;
  for (var i = open; i < text.length; i++) {
    if (text[i] == '{') depth++;
    if (text[i] == '}' && --depth == 0) return i;
  }
  throw FormatException('A bracket is not closed', text, open);
}

void main() {
  final english = _read('en');
  final dhivehi = _read('dv');

  test('every text exists in both languages, in the same order', () {
    expect(_keys(dhivehi), _keys(english));
    for (final key in _keys(english)) {
      expect(english[key].toString().trim(), isNotEmpty, reason: key);
      expect(dhivehi[key].toString().trim(), isNotEmpty, reason: key);
    }
  });

  // The last one would win, without a word from the tools.
  test('no text is there twice', () {
    for (final language in ['en', 'dv']) {
      final keys = [
        for (final match in RegExp(
          r'^  "([^"@]+)":',
          multiLine: true,
        ).allMatches(File('lib/words/words_$language.arb').readAsStringSync()))
          match[1]!,
      ];
      expect(keys.length, _keys(_read(language)).length, reason: language);
      expect(keys.toSet().length, keys.length, reason: language);
    }
  });

  test('a translation keeps the names in brackets and the forms for numbers', () {
    for (final key in _keys(english)) {
      expect(_fixed(dhivehi[key]! as String), _fixed(english[key]! as String), reason: key);
    }
  });

  test('the Dhivehi file has the English that was translated beside each text', () {
    for (final key in _keys(english)) {
      final beside = dhivehi['@$key']! as Map<String, Object?>;
      // When this fails, the English was changed: correct the Dhivehi, and then what is beside it.
      expect(beside['source_text'], english[key], reason: key);
      expect(beside['description'], (english['@$key'] as Map?)?['description'], reason: key);
    }
  });

  test('Dhivehi is written in its own letters, English in Latin ones', () {
    final thaana = RegExp('[\u0780-\u07bf]');
    // Only signs and numbers.
    const withoutLetters = {'listGap', 'dateShort', 'dateLong', 'dayAndTime', 'ofPages'};
    for (final key in _keys(english)) {
      expect(english[key], isNot(contains(thaana)), reason: key);
      if (!withoutLetters.contains(key)) expect(dhivehi[key], contains(thaana), reason: key);
    }
  });

  test('numbers choose their form in both languages', () {
    final words = lookupWords(const Locale('dv'));
    expect(words.isRightToLeft, isTrue);
    expect(englishWords.isRightToLeft, isFalse);
    expect(
      [
        for (final count in [0, 1, 2, 21]) englishWords.pageCount(count),
      ],
      ['0 pages', '1 page', '2 pages', '21 pages'],
    );
    expect(words.pageCount(1), contains('1'));
    expect(words.pageCount(21), contains('21'));
    expect(words.savePictures(1), isNot(words.savePictures(2)));
    expect(words.monthName('12'), 'ޑިސެންބަރު');
    expect(words.monthName('1'), 'ޖަނަވަރީ');
  });

  test('every problem with a PDF has a sentence in both languages', () {
    final thaana = RegExp('[\u0780-\u07bf]');
    for (final reason in PdfEditReason.values) {
      final problem = PdfEditException(reason, page: 7, field: 'Name', limit: 12);
      final sentence = englishWords.problem(problem);
      final translated = lookupWords(const Locale('dv')).problem(problem);
      expect(sentence, matches(RegExp(r'^[A-Z].*\.$')), reason: reason.name);
      expect(translated, contains(thaana), reason: reason.name);
      for (final detail in ['7', '\u2068Name\u2069', '12']) {
        final inEnglish = sentence.contains(detail.replaceAll(RegExp('[\u2068\u2069]'), ''));
        expect(translated.contains(detail), inEnglish, reason: '${reason.name}: $detail');
      }
    }
  });

  test('a Latin name stays in one piece among Dhivehi words, and the other way round', () {
    final words = lookupWords(const Locale('dv'));
    expect(words.apart('2024 lease.pdf'), '\u20682024 lease.pdf\u2069');
    expect(englishWords.apart('2024 lease.pdf'), '2024 lease.pdf');
    expect(englishWords.apart('ކުލި 2024.pdf'), '\u2068ކުލި 2024.pdf\u2069');
  });

  test('no English text is left in the code', () {
    // Names of files, fonts and parts of a system, and those that are the same in every language.
    const others = {
      ...{
        'Combined.pdf',
        'Document.pdf',
        'Picture',
        'Pictures',
        'Scan',
        r'$_name page $number.${_type.extension}',
      },
      ...{'Noto Sans Thaana', 'Noto Sans Arabic', 'Dancing Script', 'Files', 'English'},
      ...{'Arial', 'Helvetica', 'Liberation Sans', 'Roboto', 'Times New Roman', 'Times', 'Noto Serif'},
      ...{'Liberation Serif', 'DejaVu Serif', 'Courier New', 'Courier', 'Noto Sans Mono', 'Liberation Mono'},
      'DejaVu Sans Mono',
      // The app's name is the same in every language.
      appName,
      // For the texts to choose from.
      ...{'Dhivehi', 'Arabic'},
      // On the keys of a keyboard.
      ...{'Enter', 'Tab', 'Delete', 'Shift', 'Ctrl', 'Option', 'F1'},
    };
    final comment = RegExp(r'^\s*//');
    final unseen = RegExp(r'debugLabel|Exception\(|Error\(|Exception: ');
    final literal = RegExp(r'''(['"])((?:\\.|(?!\1).)*)\1''');
    // Such as 'Close', 'Close the file' and '$count files'.
    final english = RegExp(r'^(?:[A-Z][a-z]|\$(?:\w+|\{[^}]*\}) [a-z]{2})');
    final text = RegExp(r'\bText\($');
    final found = [
      for (final file in Directory('lib').listSync(recursive: true).whereType<File>())
        // The engine speaks to the app, not to people.
        if (!RegExp(r'[/\\](?:engine|generated)[/\\]').hasMatch(file.path) && file.path.endsWith('.dart'))
          for (final (index, line) in file.readAsLinesSync().indexed)
            if (!comment.hasMatch(line) && !unseen.hasMatch(line))
              for (final match in literal.allMatches(line))
                if (match[2] case final words? when !others.contains(words))
                  if (english.hasMatch(words) ||
                      text.hasMatch(line.substring(0, match.start)) && words.startsWith(RegExp('[A-Za-z]')))
                    '${file.path}:${index + 1}: $words',
    ];
    // Move it to words_en.arb and words_dv.arb. If nobody ever sees it, add it to the others above.
    expect(found, isEmpty);
  });
}

import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../files/open_with.dart';
import '../files/reading_memory.dart';
import '../words/words.dart';

/// Puts the app into [language], and says so when that cannot be kept for the next time.
Future<void> changeLanguage(BuildContext context, AppLanguage language) async {
  var isKept = true;
  try {
    await readingMemory.changeSettings((old) => old.copyWith(language: language));
  } on Object {
    isKept = false;
  }
  // By then the words are in the new language.
  await WidgetsBinding.instance.endOfFrame;
  unawaited(OpenWith.repair());
  if (!isKept && context.mounted) showMessage(context, context.words.settingNotKept);
}

/// Takes the place of the home screen until the person has chosen a language. It says everything in both, because few
/// devices are in Dhivehi and nobody knows yet who reads this. There are no tabs, whose names would be in one of them.
class LanguageQuestion extends StatelessWidget {
  const LanguageQuestion({super.key, required this.onChoose});
  final ValueChanged<AppLanguage> onChoose;

  @override
  Widget build(BuildContext context) {
    const languages = [AppLanguage.dhivehi, AppLanguage.english];
    return Scaffold(
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(28),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 400),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                spacing: 16,
                children: [
                  Align(
                    alignment: AlignmentDirectional.centerStart,
                    child: Icon(Icons.translate, size: 44, color: Theme.of(context).colorScheme.primary),
                  ),
                  for (final language in languages.reversed)
                    _In(
                      language,
                      (words) => Semantics(
                        header: true,
                        child: Text(words.chooseLanguage, style: Theme.of(context).textTheme.headlineSmall),
                      ),
                    ),
                  for (final language in languages)
                    _In(
                      language,
                      (words) => FilledButton.tonal(
                        onPressed: () => onChoose(language),
                        style: FilledButton.styleFrom(
                          minimumSize: const Size.fromHeight(68),
                          textStyle: Theme.of(context).textTheme.titleLarge,
                        ),
                        child: Text(language.label(words)),
                      ),
                    ),
                  for (final language in languages.reversed)
                    _In(language, (words) => Text(words.languageLater)),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// A part in one [language], whatever the app is in: its words, its direction, and what a screen reader is told. Not
/// with a second [Localizations], which would tell the device that the whole app is in that language.
class _In extends StatelessWidget {
  const _In(this.language, this.builder);
  final AppLanguage language;
  final Widget Function(Words words) builder;

  @override
  Widget build(BuildContext context) {
    final direction = language == AppLanguage.dhivehi ? TextDirection.rtl : TextDirection.ltr;
    return Semantics(
      container: true,
      localeForSubtree: language.locale,
      child: Directionality(textDirection: direction, child: builder(lookupWords(language.locale!))),
    );
  }
}

import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../core/theme.dart';
import '../words/name_text.dart';
import '../words/words.dart';
import 'details_store.dart';
import 'sign_session.dart';

/// Fills in the name, the address and the like that the person wanted to use again, and remembers what is typed for the
/// next form. For the field or the text that is being typed in. Takes no room in a browser, which keeps nothing.
class DetailsButton extends StatelessWidget {
  const DetailsButton({super.key, required this.session});
  final SignSession session;

  Future<void> _remember(BuildContext context, String text) async {
    try {
      await detailsStore.add(text);
      if (context.mounted) showMessage(context, context.words.detailKept(context.words.apart(_short(text))));
    } on Object {
      if (context.mounted) showMessage(context, context.words.detailNotKept);
    }
  }

  void _use(BuildContext context, String text) {
    if (!session.typeInstead(text)) showMessage(context, context.words.detailTooLong);
  }

  static String _short(String text) {
    final line = text.trim().replaceAll(RegExp(r'\s+'), ' ');
    return line.characters.length <= 40 ? line : '${line.characters.take(39)}…';
  }

  @override
  Widget build(BuildContext context) {
    if (!detailsStore.isAvailable) return const SizedBox.shrink();
    return PopupMenuButton<VoidCallback>(
      tooltip: context.words.yourDetails,
      icon: const Icon(Icons.badge_outlined),
      // On a phone the keyboard stays. With real keys, they have to reach the menu.
      requestFocus: ScreenKind.hasWindows,
      constraints: const BoxConstraints(minWidth: 200, maxWidth: 320),
      onSelected: (action) => action(),
      itemBuilder: (menu) {
        final words = context.words;
        final typed = session.typedText ?? '';
        final texts = detailsStore.texts.value;
        return [
          for (final text in texts)
            PopupMenuItem(value: () => _use(context, text), child: NameText(text, maxLines: 2)),
          if (texts.isNotEmpty && detailsStore.takes(typed)) const PopupMenuDivider(),
          if (detailsStore.takes(typed))
            PopupMenuItem(
              value: () => _remember(context, typed),
              child: Row(
                spacing: 12,
                children: [
                  const Icon(Icons.add),
                  Expanded(child: Text(words.rememberDetail(words.apart(_short(typed))))),
                ],
              ),
            )
          else if (texts.isEmpty)
            PopupMenuItem(enabled: false, child: Text(words.detailsHint)),
        ];
      },
    );
  }
}

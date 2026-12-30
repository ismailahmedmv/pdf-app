import 'package:material_ui/material_ui.dart';

import '../words/name_text.dart';
import '../words/words.dart';
import '../workspace/last_files.dart';

/// The files that were open when a computer last had the app open, on the home screen. Takes no room when there are none.
class LastFilesCard extends StatelessWidget {
  const LastFilesCard({
    super.key,
    required this.lastFiles,
    required this.onOpen,
    required this.onClose,
    this.margin = const EdgeInsets.fromLTRB(16, 8, 16, 8),
  });
  final LastFiles lastFiles;
  final VoidCallback onOpen;

  /// For whoever does not want them.
  final VoidCallback onClose;
  final EdgeInsets margin;

  static const _mostNames = 5;

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: lastFiles,
    builder: (context, _) {
      final files = lastFiles.offered;
      if (files.isEmpty) return const SizedBox.shrink();
      final words = context.words;
      final theme = Theme.of(context);
      final named = files.length > _mostNames ? _mostNames - 1 : files.length;
      return Card.filled(
        margin: margin,
        color: theme.colorScheme.surfaceContainerHigh,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Semantics(
                header: true,
                child: Text(words.lastFilesTitle(files.length), style: theme.textTheme.titleMedium),
              ),
              const SizedBox(height: 4),
              for (final file in files.take(named)) NameText(file.name, maxLines: 2),
              if (files.length > named) Text(words.lastFilesMore(files.length - named)),
              const SizedBox(height: 4),
              OverflowBar(
                alignment: MainAxisAlignment.end,
                overflowAlignment: OverflowBarAlignment.end,
                overflowDirection: VerticalDirection.up,
                spacing: 8,
                children: [
                  TextButton(onPressed: onClose, child: Text(words.notNow)),
                  FilledButton(onPressed: onOpen, child: Text(words.openLastFiles(files.length))),
                ],
              ),
            ],
          ),
        ),
      );
    },
  );
}

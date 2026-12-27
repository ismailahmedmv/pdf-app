import 'package:material_ui/material_ui.dart';

import '../words/words.dart';

/// Something to know about the open file, in a strip below its pages. A screen reader reads it out.
class ReaderNote extends StatelessWidget {
  const ReaderNote(this.text, {super.key, this.actions = const [], required this.onClose});
  final String text;

  /// Buttons for what can be done about it.
  final List<Widget> actions;
  final VoidCallback onClose;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Material(
      color: colors.primaryContainer,
      child: SafeArea(
        top: false,
        bottom: false,
        child: ConstrainedBox(
          // The pages need the rest of a low window.
          constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.4),
          child: SingleChildScrollView(
            padding: const EdgeInsetsDirectional.fromSTEB(16, 4, 4, 4),
            child: Row(
              children: [
                Expanded(
                  child: Wrap(
                    alignment: WrapAlignment.spaceBetween,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    spacing: 12,
                    children: [
                      Semantics(
                        liveRegion: true,
                        child: Text(
                          text,
                          style: theme.textTheme.bodyLarge?.copyWith(color: colors.onPrimaryContainer),
                        ),
                      ),
                      if (actions.isNotEmpty) Wrap(spacing: 8, children: actions),
                    ],
                  ),
                ),
                IconButton(
                  tooltip: context.words.closeNote,
                  color: colors.onPrimaryContainer,
                  icon: const Icon(Icons.close),
                  onPressed: onClose,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

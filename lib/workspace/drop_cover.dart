import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../words/words.dart';

/// Shows that files can be dropped, over everything else, for as long as they are held over the window.
class DropCover extends StatelessWidget {
  const DropCover({super.key, required this.isDragging, required this.child});
  final ValueListenable<bool> isDragging;
  final Widget child;

  @override
  Widget build(BuildContext context) => Stack(
    fit: StackFit.passthrough,
    children: [
      child,
      Positioned.fill(
        child: IgnorePointer(
          child: ValueListenableBuilder(
            valueListenable: isDragging,
            builder: (context, isDragging, _) => AnimatedSwitcher(
              duration: const Duration(milliseconds: 120),
              child: isDragging ? const _Invitation() : const SizedBox.shrink(),
            ),
          ),
        ),
      ),
    ],
  );
}

class _Invitation extends StatelessWidget {
  const _Invitation();

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Material(
      color: colors.scrim.withValues(alpha: 0.55),
      child: SafeArea(
        minimum: const EdgeInsets.all(16),
        child: Container(
          alignment: Alignment.center,
          decoration: BoxDecoration(
            // Light on the dark cover, in both themes.
            border: Border.all(
              color: colors.brightness == Brightness.dark ? colors.primary : colors.primaryContainer,
              width: 4,
            ),
            borderRadius: BorderRadius.circular(24),
          ),
          child: SingleChildScrollView(
            child: Container(
              margin: const EdgeInsets.all(16),
              padding: const EdgeInsets.all(24),
              constraints: const BoxConstraints(maxWidth: 420),
              decoration: BoxDecoration(
                color: colors.primaryContainer,
                borderRadius: BorderRadius.circular(20),
              ),
              child: Semantics(
                liveRegion: true,
                container: true,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  spacing: 8,
                  children: [
                    Icon(Icons.file_download_outlined, size: 48, color: colors.onPrimaryContainer),
                    Text(
                      context.words.dropHere,
                      textAlign: TextAlign.center,
                      style: theme.textTheme.titleLarge?.copyWith(color: colors.onPrimaryContainer),
                    ),
                    Text(
                      context.words.dropPictures,
                      textAlign: TextAlign.center,
                      style: theme.textTheme.bodyMedium?.copyWith(color: colors.onPrimaryContainer),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

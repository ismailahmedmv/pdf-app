import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../workspace/working_file.dart';

/// The first page and the name of the file, at the top of a tool that hides the pages.
class FileSummary extends StatelessWidget {
  const FileSummary({super.key, required this.file, required this.detail});
  final WorkingFile file;
  final String detail;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Material(
      color: theme.colorScheme.surfaceContainerHigh,
      borderRadius: BorderRadius.circular(12),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Row(
          spacing: 16,
          children: [
            ExcludeSemantics(
              child: SizedBox(
                width: 52,
                height: 70,
                child: PdfPageView(document: file.document, pageNumber: 1),
              ),
            ),
            Expanded(
              child: MergeSemantics(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      file.file.name,
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                      style: theme.textTheme.titleMedium,
                    ),
                    Text(detail, style: theme.textTheme.bodyMedium),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// `1 page` or `12 pages`.
String countOf(int number, String thing) => number == 1 ? '1 $thing' : '$number ${thing}s';

/// Something to know, in a box of its own.
class InfoNote extends StatelessWidget {
  const InfoNote(this.text, {super.key, this.icon = Icons.info_outline, this.isNews = false});
  final String text;
  final IconData icon;

  /// Whether it is an answer to what the person did, which a screen reader then reads out.
  final bool isNews;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Semantics(
      container: true,
      liveRegion: isNews,
      child: Material(
        color: isNews ? colors.tertiaryContainer : colors.surfaceContainerHigh,
        textStyle: Theme.of(context).textTheme.bodyMedium
            ?.copyWith(color: isNews ? colors.onTertiaryContainer : colors.onSurface),
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            spacing: 12,
            children: [
              Icon(icon, size: 20, color: isNews ? colors.onTertiaryContainer : colors.primary),
              Expanded(child: Text(text)),
            ],
          ),
        ),
      ),
    );
  }
}

/// A few ways to go on, one below the other, of which one is chosen.
class OptionCards<T extends Object> extends StatelessWidget {
  const OptionCards({super.key, required this.options, required this.chosen, required this.onChoose});
  final List<({T value, String title, String description})> options;
  final T chosen;
  final ValueChanged<T> onChoose;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return RadioGroup<T>(
      groupValue: chosen,
      onChanged: (value) {
        if (value != null) onChoose(value);
      },
      child: Column(
        spacing: 12,
        children: [
          for (final option in options)
            RadioListTile<T>(
              value: option.value,
              // Without a colour of its own, the chosen one would be the hardest to read.
              title: Text(option.title, style: TextStyle(color: colors.onSurface)),
              subtitle: Text(option.description, style: TextStyle(color: colors.onSurface)),
              selected: option.value == chosen,
              selectedTileColor: colors.secondaryContainer,
              contentPadding: const EdgeInsets.symmetric(horizontal: 4),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
                side: option.value == chosen
                    ? BorderSide(color: colors.primary, width: 2)
                    : BorderSide(color: colors.outlineVariant),
              ),
            ),
        ],
      ),
    );
  }
}

/// A few choices side by side. They go below each other when the letters are too large for that.
class ChoiceButtons<T extends Object> extends StatelessWidget {
  const ChoiceButtons({super.key, required this.choices, required this.chosen, required this.onChoose});

  /// The short label takes the place of the other one where there is little room.
  final List<({T value, String label, String shortLabel})> choices;
  final T chosen;
  final ValueChanged<T> onChoose;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final painter = TextPainter(
        textDirection: Directionality.of(context),
        textScaler: MediaQuery.textScalerOf(context),
      );
      // The style has 12 points at each side, and there are lines between them.
      bool fits(Iterable<String> labels) => labels.every((label) {
        painter
          ..text = TextSpan(text: label, style: Theme.of(context).textTheme.labelLarge)
          ..layout();
        return painter.width + 26 <= constraints.maxWidth / choices.length;
      });
      final fitsLong = fits(choices.map((choice) => choice.label));
      final fitsShort = fits(choices.map((choice) => choice.shortLabel));
      painter.dispose();
      final isBeside = fitsLong || fitsShort;
      return SegmentedButton<T>(
        segments: [
          for (final choice in choices)
            ButtonSegment(
              value: choice.value,
              label: Text(
                fitsLong || !isBeside ? choice.label : choice.shortLabel,
                semanticsLabel: choice.label,
              ),
            ),
        ],
        selected: {chosen},
        onSelectionChanged: (values) => onChoose(values.single),
        showSelectedIcon: false,
        direction: isBeside ? Axis.horizontal : Axis.vertical,
        // Would ask for all of the height when they are below each other.
        expandedInsets: isBeside ? EdgeInsets.zero : null,
        style: const ButtonStyle(
          padding: WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: 12, vertical: 8)),
        ),
      );
    },
  );
}

/// The small title of a group of choices.
class PanelHeading extends StatelessWidget {
  const PanelHeading(this.text, {super.key});
  final String text;

  @override
  Widget build(BuildContext context) =>
      Semantics(header: true, child: Text(text, style: Theme.of(context).textTheme.titleSmall));
}

/// What is going on, for as long as it takes. [done] goes from 0 to 1, and is null when nobody knows.
class PanelProgress extends StatelessWidget {
  const PanelProgress(this.label, {super.key, this.done});
  final String label;
  final double? done;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(vertical: 16),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 16,
      children: [
        Semantics(liveRegion: true, child: Text(label)),
        LinearProgressIndicator(value: done, semanticsLabel: 'Progress'),
      ],
    ),
  );
}

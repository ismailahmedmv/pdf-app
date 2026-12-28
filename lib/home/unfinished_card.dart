import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../drafts/draft_store.dart';
import '../words/name_text.dart';
import '../words/words.dart';
import 'file_list.dart';
import 'when_seen.dart';

/// The work that was left when the app was stopped, on the home screen. Takes no room when there is none.
class UnfinishedCard extends StatelessWidget {
  const UnfinishedCard({
    super.key,
    required this.drafts,
    required this.onGoOn,
    required this.onKeep,
    required this.onThrowAway,
    this.margin = const EdgeInsets.fromLTRB(16, 8, 16, 8),
  });
  final DraftStore drafts;
  final ValueChanged<UnfinishedWork> onGoOn;

  /// For work that goes soon.
  final ValueChanged<UnfinishedWork> onKeep;
  final ValueChanged<UnfinishedWork> onThrowAway;
  final EdgeInsets margin;

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: drafts,
    builder: (context, _) {
      if (drafts.unfinished.isEmpty) return const SizedBox.shrink();
      final theme = Theme.of(context);
      final colors = theme.colorScheme;
      return Card.filled(
        margin: margin,
        color: colors.secondaryContainer,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: DefaultTextStyle.merge(
            style: TextStyle(color: colors.onSecondaryContainer),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Semantics(
                  header: true,
                  child: Text(
                    context.words.unfinishedWork,
                    style: theme.textTheme.titleMedium?.copyWith(color: colors.onSecondaryContainer),
                  ),
                ),
                for (final (index, work) in drafts.unfinished.indexed) ...[
                  if (index > 0) Divider(color: colors.outline),
                  _buildWork(context, work),
                ],
              ],
            ),
          ),
        ),
      );
    },
  );

  Widget _buildWork(BuildContext context, UnfinishedWork work) {
    final words = context.words;
    final name = switch (work.name) {
      null => null,
      final name => words.apart(name),
    };
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const SizedBox(height: 4),
        NameText(
          work.name ?? words.unreadableWork,
          style: const TextStyle(fontWeight: FontWeight.w500),
          maxLines: 3,
        ),
        Text(work.at == null ? words.unreadableWorkText : _timeText(context, work.at!)),
        if (work.daysLeft case final days?)
          WhenSeen(
            key: ValueKey(work.id),
            about: days,
            onSeen: () => unawaited(drafts.noteSeen(work)),
            child: _buildEnd(context, days),
          ),
        OverflowBar(
          alignment: MainAxisAlignment.end,
          overflowAlignment: OverflowBarAlignment.end,
          // Going on comes first where the buttons are above each other.
          overflowDirection: VerticalDirection.up,
          spacing: 8,
          children: [
            TextButton(
              onPressed: () => onThrowAway(work),
              child: Text(
                words.throwAway,
                semanticsLabel: name == null ? words.throwAwayUnreadable : words.throwAwayName(name),
              ),
            ),
            if (work.daysLeft != null)
              TextButton(
                onPressed: () => onKeep(work),
                child: Text(
                  words.keepIt,
                  semanticsLabel: name == null ? words.keepUnreadable : words.keepName(name),
                ),
              ),
            if (name != null)
              FilledButton(
                onPressed: () => onGoOn(work),
                child: Text(words.goOnWithIt, semanticsLabel: words.goOnWithName(name)),
              ),
          ],
        ),
      ],
    );
  }

  /// When the work goes.
  Widget _buildEnd(BuildContext context, int days) {
    final words = context.words;
    return Padding(
      padding: const EdgeInsets.only(top: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 8,
        children: [
          Icon(Icons.schedule, size: 20, color: Theme.of(context).colorScheme.onSecondaryContainer),
          Expanded(
            child: Text(
              days > 0 ? words.workGoesInDays(days) : words.workGoesNextTime,
              style: const TextStyle(fontWeight: FontWeight.w500),
            ),
          ),
        ],
      ),
    );
  }

  /// Such as 'Today, 14:05'.
  static String _timeText(BuildContext context, DateTime time) {
    final clock = MaterialLocalizations.of(context).formatTimeOfDay(
      TimeOfDay.fromDateTime(time),
      alwaysUse24HourFormat: MediaQuery.alwaysUse24HourFormatOf(context),
    );
    return context.words.dayAndTime(openedText(context, time), context.words.apart(clock));
  }
}

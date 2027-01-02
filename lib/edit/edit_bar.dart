import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../tools/panel_parts.dart';
import '../words/words.dart';
import '../workspace/page_gestures.dart';
import '../workspace/side_panel.dart';
import 'edit_session.dart';
import 'edited_line.dart';

/// Why nothing on the page in view can be edited, if so.
enum EditNotice {
  scan,
  notEditable,
  nothing;

  /// Null also while the page is being read.
  static EditNotice? of(EditSession session, int page) {
    if (session.isUnreadable(page)) return notEditable;
    final items = session.itemsOn(page);
    if (items == null) return null;
    if (session.isScan(page)) return scan;
    if (!items.canEdit) return notEditable;
    return session.isEmpty(page) ? nothing : null;
  }

  /// With what the person can do instead.
  String inFull(Words words) => [
    switch (this) {
      scan => words.editScan,
      notEditable => words.editNotPossible,
      nothing => words.editNothing,
    },
    words.editAddInstead,
  ].join(' ');
}

/// The bar at the bottom of a phone and a tablet.
class EditBar extends StatefulWidget {
  const EditBar({
    super.key,
    required this.session,
    required this.page,
    required this.onDelete,
    required this.onAddText,
  });
  final EditSession session;

  /// The page in view, counted from 0.
  final int page;
  final VoidCallback onDelete;
  final VoidCallback onAddText;

  @override
  State<EditBar> createState() => _EditBarState();
}

class _EditBarState extends State<EditBar> {
  /// Whether the buttons for the size have taken the place of the others, where there is no room for all.
  bool _showsSize = false;

  List<Widget> _buttons(Words words, EditedLine editing) {
    final styles = _styleButtons(words, widget.session, editing);
    if (MediaQuery.sizeOf(context).width >= 520) {
      return [...styles, _SizeButtons(session: widget.session, line: editing)];
    }
    final chip = ChoiceChip(
      label: Text(
        '${editing.shownSize.round()}',
        semanticsLabel: words.textSizeOf(editing.shownSize.round()),
      ),
      showCheckmark: false,
      selected: _showsSize,
      onSelected: (isOn) => setState(() => _showsSize = isOn),
    );
    return _showsSize
        ? [_SizeButtons(session: widget.session, line: editing, number: chip)]
        : [...styles, chip];
  }

  @override
  Widget build(BuildContext context) {
    final EditBar(:session, :page, :onDelete, :onAddText) = widget;
    final words = context.words;
    final editing = session.editing;
    if (editing == null) _showsSize = false;
    final news = switch (editing) {
      final line? => _newsFor(context, session, line),
      _ => null,
    };
    // Above the buttons it would take the last room of the pages.
    final isBeside = _roomFor(context) < 220;
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (editing != null) ...[
              if (news != null && !isBeside)
                Padding(padding: const EdgeInsets.fromLTRB(16, 8, 16, 0), child: _News(news)),
              Row(
                children: [
                  Expanded(
                    child: LayoutBuilder(
                      builder: (context, room) => SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        padding: const EdgeInsets.all(8),
                        child: Row(
                          spacing: 8,
                          children: [
                            if (news != null && isBeside && !_showsSize)
                              _NewsToFit(news, width: max(0, room.maxWidth - 56)),
                            ..._buttons(words, editing),
                            // Who has just chosen the size needs its buttons first.
                            if (news != null && isBeside && _showsSize)
                              _NewsToFit(news, width: max(0, room.maxWidth - 56)),
                          ],
                        ),
                      ),
                    ),
                  ),
                  IconButton(
                    tooltip: words.editDeleteLine,
                    icon: const Icon(Icons.delete_outline),
                    onPressed: onDelete,
                  ),
                  IconButton(
                    tooltip: words.finishTyping,
                    icon: Icon(Icons.check, color: Theme.of(context).colorScheme.primary),
                    onPressed: session.finishEditing,
                  ),
                ],
              ),
            ] else if (session.selected case final selected?) ...[
              if (session.lineOf(selected) != null)
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                  child: _News(words.editOnlyDelete),
                ),
              Padding(
                padding: const EdgeInsets.all(8),
                child: Wrap(
                  alignment: WrapAlignment.center,
                  spacing: 16,
                  children: [
                    TextButton.icon(
                      onPressed: onDelete,
                      icon: const Icon(Icons.delete_outline),
                      label: Text(session.isScanSelected ? words.editDeleteWholePicture : words.delete),
                    ),
                    if (session.isScanSelected)
                      OutlinedButton(onPressed: onAddText, child: Text(words.addText)),
                  ],
                ),
              ),
            ] else
              _PageRow(session: session, page: page, onAddText: onAddText),
          ],
        ),
      ),
    );
  }
}

/// What the bar says about the page in view. It is always as high as the highest of the four. Otherwise the pages would
/// have less room on one page than on the next, which could bring the other one into view and the bar to and fro.
class _PageRow extends StatelessWidget {
  const _PageRow({required this.session, required this.page, required this.onAddText});
  final EditSession session;
  final int page;
  final VoidCallback onAddText;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final notice = EditNotice.of(session, page), hint = _hintFor(words, session, page);
    Widget only({required bool when, required Widget child}) => Visibility(
      visible: when,
      maintainState: true,
      maintainAnimation: true,
      maintainSize: true,
      child: child,
    );
    Widget text(String text) => Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      child: Text(
        text,
        textAlign: TextAlign.center,
        style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant),
      ),
    );
    return Stack(
      alignment: Alignment.center,
      children: [
        for (final other in [words.editReading, words.editMissed, words.editHint])
          only(when: notice == null && other == hint, child: text(other)),
        // What it belongs to is in [EditNoticeBox], just above.
        only(when: notice != null, child: _AddText(onAddText)),
      ],
    );
  }
}

/// Why nothing can be edited on the page in view, or what else [_noteFor] has to say, over the pages of a phone and a
/// tablet. It looks like a part of the bar below, and is not in it because the pages would change their size then.
class EditNoticeBox extends StatelessWidget {
  const EditNoticeBox({super.key, required this.session, required this.page, required this.viewHeight});
  final EditSession session;
  final int page;
  final double viewHeight;

  /// Of [viewHeight]. Large letters on a small phone would cover the whole page.
  static const _most = 0.4;

  /// How high it can get, so that the pages can be moved up by as much and their end can be seen.
  static double highestOn(BuildContext context) {
    final Size(:width, :height) = MediaQuery.sizeOf(context);
    final words = context.words;
    final painter = TextPainter(
      textDirection: Directionality.of(context),
      textScaler: MediaQuery.textScalerOf(context),
    );
    var highest = 0.0;
    for (final text in [
      for (final notice in EditNotice.values) notice.inFull(words),
      words.editLeavesWords,
    ]) {
      painter
        ..text = TextSpan(text: text, style: Theme.of(context).textTheme.bodyMedium)
        ..layout(maxWidth: max(0, width - 88));
      highest = max(highest, painter.height);
    }
    painter.dispose();
    // With the room around the words, below and above.
    return min(highest + 40, height * _most);
  }

  @override
  Widget build(BuildContext context) {
    final note = _noteFor(context.words, session, page);
    if (note == null) return const SizedBox.shrink();
    return Semantics(
      container: true,
      // After the page that it is about.
      sortKey: OrdinalSortKey(page + 1.7),
      // The pages can be moved from here too, because that is where a thumb is. A tap must not reach a line behind it.
      child: PassThrough(
        child: QuickTap(
          onTap: (_) {},
          child: Material(
            color: Theme.of(context).colorScheme.surfaceContainer,
            child: ConstrainedBox(
              constraints: BoxConstraints(maxHeight: viewHeight * _most),
              child: PanelScroll(padding: const EdgeInsets.fromLTRB(16, 12, 16, 4), child: InfoNote(note)),
            ),
          ),
        ),
      ),
    );
  }
}

class _AddText extends StatelessWidget {
  const _AddText(this.onAddText);
  final VoidCallback onAddText;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(horizontal: 16),
    child: Align(
      alignment: AlignmentDirectional.centerEnd,
      heightFactor: 1,
      child: OutlinedButton(onPressed: onAddText, child: Text(context.words.addText)),
    ),
  );
}

/// The panel at the left of a computer.
class EditPanel extends StatelessWidget {
  const EditPanel({
    super.key,
    required this.session,
    required this.page,
    required this.onDelete,
    required this.onAddText,
  });
  final EditSession session;
  final int page;
  final VoidCallback onDelete;
  final VoidCallback onAddText;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final editing = session.editing;
    final note = _noteFor(words, session, page);
    final addText = Align(
      alignment: AlignmentDirectional.centerEnd,
      child: OutlinedButton(onPressed: onAddText, child: Text(words.addText)),
    );
    final delete = OutlinedButton.icon(
      onPressed: onDelete,
      icon: const Icon(Icons.delete_outline),
      label: Text(
        editing != null
            ? words.editDeleteLine
            : session.isScanSelected
            ? words.editDeleteWholePicture
            : words.delete,
      ),
    );
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          if (editing != null) ...[
            Wrap(
              spacing: 8,
              runSpacing: 8,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                ..._styleButtons(words, session, editing),
                _SizeButtons(session: session, line: editing),
              ],
            ),
            if (_newsFor(context, session, editing) case final news?) _News(news),
            delete,
            FilledButton.icon(
              onPressed: session.finishEditing,
              icon: const Icon(Icons.check),
              label: Text(words.finishTyping),
            ),
          ] else if (session.selected case final selected?) ...[
            if (session.lineOf(selected) != null) _News(words.editOnlyDelete),
            if (note != null) InfoNote(note),
            delete,
            if (session.isScanSelected) addText,
          ] else ...[
            if (note != null) InfoNote(note),
            if (EditNotice.of(session, page) == null) Text(_hintFor(words, session, page)) else addText,
          ],
        ],
      ),
    );
  }
}

/// How many points the keyboard leaves of the screen, for letters of the usual size. Twice as large ones need twice as
/// many.
double _roomFor(BuildContext context) =>
    (MediaQuery.sizeOf(context).height - MediaQuery.viewInsetsOf(context).bottom) /
    MediaQuery.textScalerOf(context).scale(1);

/// Something to know about the line being typed in.
String? _newsFor(BuildContext context, EditSession session, EditedLine line) {
  final words = context.words;
  if (session.isTooLong) return words.editTooLong;
  // Letters that are a little wider than those of the file do not matter before anything is typed.
  if (line.isFull && !line.isUnchanged) {
    return session.hasReachedColumn ? words.editColumnReached : words.editLineFull;
  }
  if (session.runsIntoColumn && !line.isUnchanged) return words.editIntoColumn;
  if (line.line.text.isEmpty && line.text.isEmpty) return words.editUnknownLetters;
  // It is long, and on a small phone the line itself matters more. [_noteFor] says it after the typing.
  return line.line.leavesWords && _roomFor(context) >= 360 ? words.editLeavesWords : null;
}

/// Something to know about what is selected, or about the page in view while nothing is in use.
String? _noteFor(Words words, EditSession session, int page) {
  if (session.editing != null) return null;
  final leavesWords = session.selectionLeavesWords || session.hasLeftWords(page);
  final notice = session.isScanSelected
      ? EditNotice.scan
      : session.selected == null
      ? EditNotice.of(session, page)
      : null;
  final all = [?notice?.inFull(words), if (leavesWords) words.editLeavesWords];
  return all.isEmpty ? null : all.join(' ');
}

String _hintFor(Words words, EditSession session, int page) => session.isReading(page)
    ? words.editReading
    : session.hasMissed(page)
    ? words.editMissed
    : words.editHint;

/// Read out when it appears.
class _News extends StatelessWidget {
  const _News(this.text, {this.scaler});
  final String text;
  final TextScaler? scaler;

  @override
  Widget build(BuildContext context) => Semantics(
    liveRegion: true,
    child: Text(
      text,
      textAlign: TextAlign.center,
      textScaler: scaler,
      style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant),
    ),
  );
}

/// As high as the buttons beside it and not wider than [width], in several lines. Large letters get smaller for that, because
/// one that is cut says nothing. The next button still shows a little, so that people push the row to get to it.
class _NewsToFit extends StatelessWidget {
  const _NewsToFit(this.text, {required this.width});
  final String text;
  final double width;

  @override
  Widget build(BuildContext context) {
    const height = 48.0, smallest = 10.0;
    // Narrower than a button, such as beside another app, it would be a column of single letters.
    if (width < height) return const SizedBox.shrink();
    final style = DefaultTextStyle.of(context).style, size = style.fontSize ?? 14;
    final painter = TextPainter(
      text: TextSpan(text: text, style: style),
      textDirection: Directionality.of(context),
    );
    var scaled = MediaQuery.textScalerOf(context).scale(size);
    for (; scaled > smallest; scaled = max(smallest, scaled - 1)) {
      painter
        ..textScaler = TextScaler.linear(scaled / size)
        ..layout(maxWidth: width);
      if (painter.height <= height && painter.width <= width) break;
    }
    painter.dispose();
    return ConstrainedBox(
      constraints: BoxConstraints(maxWidth: width),
      child: _News(text, scaler: TextScaler.linear(scaled / size)),
    );
  }
}

List<Widget> _styleButtons(Words words, EditSession session, EditedLine line) => [
  for (final (family, name) in [
    (LetterFamily.plain, words.editPlain),
    // A browser gives the app no fonts of the device.
    if (!kIsWeb) (LetterFamily.serif, words.editSerif),
    if (!kIsWeb && line.line.family == LetterFamily.fixed) (LetterFamily.fixed, words.editFixed),
  ])
    ChoiceChip(
      label: Text(name),
      showCheckmark: false,
      selected: line.family == family,
      onSelected: (_) => session.setFamily(family),
    ),
  FilterChip(
    label: Text(words.editBold),
    showCheckmark: false,
    selected: line.isAllBold,
    onSelected: (isBold) => session.setBold(isBold: isBold),
  ),
];

class _SizeButtons extends StatelessWidget {
  const _SizeButtons({required this.session, required this.line, this.number});
  final EditSession session;
  final EditedLine line;

  /// Between the buttons, instead of just the number.
  final Widget? number;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        IconButton(
          tooltip: words.smallerText,
          onPressed: line.shownSize.round() > EditedLine.smallestSize
              ? () => session.setSize(line.shownSize.round() - 1)
              : null,
          icon: const Icon(Icons.text_decrease),
        ),
        number ??
            Semantics(
              label: words.textSizeOf(line.shownSize.round()),
              excludeSemantics: true,
              child: Text('${line.shownSize.round()}'),
            ),
        IconButton(
          tooltip: words.largerText,
          // A full line has no room for larger letters.
          onPressed: line.isFull || line.size.round() >= EditedLine.largestSize
              ? null
              // Counted from the number that is shown, which is a round one.
              : () => session.setSize(line.size.round() + 1),
          icon: const Icon(Icons.text_increase),
        ),
      ],
    );
  }
}

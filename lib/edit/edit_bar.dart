import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../tools/panel_parts.dart';
import '../words/words.dart';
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
    if (items.isScan) return scan;
    if (!items.canEdit) return notEditable;
    return items.lines.isEmpty && items.pictures.isEmpty ? nothing : null;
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
  const EditBar({super.key, required this.session, required this.page, required this.onAddText});
  final EditSession session;

  /// The page in view, counted from 0.
  final int page;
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
    final EditBar(:session, :page, :onAddText) = widget;
    final words = context.words;
    final editing = session.editing;
    if (editing == null) _showsSize = false;
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (editing != null) ...[
              if (_newsFor(context, session, editing) case final news?)
                Padding(padding: const EdgeInsets.fromLTRB(16, 8, 16, 0), child: _News(news)),
              Row(
                children: [
                  Expanded(
                    child: SingleChildScrollView(
                      scrollDirection: Axis.horizontal,
                      padding: const EdgeInsets.all(8),
                      child: Row(spacing: 8, children: _buttons(words, editing)),
                    ),
                  ),
                  IconButton(
                    tooltip: words.editDeleteLine,
                    icon: const Icon(Icons.delete_outline),
                    onPressed: session.delete,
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
                      onPressed: session.delete,
                      icon: const Icon(Icons.delete_outline),
                      label: Text(words.delete),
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

  @override
  Widget build(BuildContext context) {
    final note = _noteFor(context.words, session, page);
    if (note == null) return const SizedBox.shrink();
    return Semantics(
      container: true,
      // After the page that it is about.
      sortKey: OrdinalSortKey(page + 1.7),
      child: Material(
        color: Theme.of(context).colorScheme.surfaceContainer,
        child: ConstrainedBox(
          // Large letters on a small phone would cover the whole page.
          constraints: BoxConstraints(maxHeight: viewHeight * 0.4),
          child: PanelScroll(padding: const EdgeInsets.fromLTRB(16, 12, 16, 4), child: InfoNote(note)),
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
  const EditPanel({super.key, required this.session, required this.page, required this.onAddText});
  final EditSession session;
  final int page;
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
      onPressed: session.delete,
      icon: const Icon(Icons.delete_outline),
      label: Text(editing == null ? words.delete : words.editDeleteLine),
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

/// Something to know about the line being typed in.
String? _newsFor(BuildContext context, EditSession session, EditedLine line) {
  final words = context.words;
  if (session.isTooLong) return words.editTooLong;
  // Letters that are a little wider than those of the file do not matter before anything is typed.
  if (line.isFull && !line.isUnchanged) return words.editLineFull;
  if (line.line.text.isEmpty && line.text.isEmpty) return words.editUnknownLetters;
  // It is long, and on a small phone the line itself matters more. [_noteFor] says it after the typing.
  final room = MediaQuery.sizeOf(context).height - MediaQuery.viewInsetsOf(context).bottom;
  final hasRoom = room >= 360 * MediaQuery.textScalerOf(context).scale(1);
  return line.line.leavesWords && hasRoom ? words.editLeavesWords : null;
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
  const _News(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Semantics(
    liveRegion: true,
    child: Text(
      text,
      textAlign: TextAlign.center,
      style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant),
    ),
  );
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
    selected: line.isBold,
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

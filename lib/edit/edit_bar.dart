import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../tools/panel_parts.dart';
import '../words/words.dart';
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

  String text(Words words) => switch (this) {
    scan => words.editScan,
    notEditable => words.editNotPossible,
    nothing => words.editNothing,
  };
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
    final notice = EditNotice.of(session, page);
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (editing != null) ...[
              if (_newsFor(words, editing) case final news?)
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
              Center(
                child: Padding(
                  padding: const EdgeInsets.all(8),
                  child: TextButton.icon(
                    onPressed: session.delete,
                    icon: const Icon(Icons.delete_outline),
                    label: Text(words.delete),
                  ),
                ),
              ),
            ] else if (notice != null)
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
                child: _NoticeText(notice: notice, onAddText: onAddText),
              )
            else
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                child: Text(
                  _hintFor(words, session, page),
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant),
                ),
              ),
          ],
        ),
      ),
    );
  }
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
    final notice = EditNotice.of(session, page);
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
            if (_newsFor(words, editing) case final news?) _News(news),
            delete,
            FilledButton.icon(
              onPressed: session.finishEditing,
              icon: const Icon(Icons.check),
              label: Text(words.finishTyping),
            ),
          ] else if (session.selected case final selected?) ...[
            if (session.lineOf(selected) != null) _News(words.editOnlyDelete),
            delete,
          ] else if (notice != null)
            _NoticeText(notice: notice, onAddText: onAddText)
          else ...[
            Text(session.isReading(page) ? words.editReading : words.editHint),
            InfoNote(words.editNote),
          ],
        ],
      ),
    );
  }
}

/// After the first change, what becomes of it is more useful to know than how to start.
String _hintFor(Words words, EditSession session, int page) {
  if (session.isReading(page)) return words.editReading;
  return session.hasTypedLines ? words.editNote : words.editHint;
}

/// Something to know about the line being typed in.
String? _newsFor(Words words, EditedLine line) {
  if (line.isFull) return words.editLineFull;
  return line.line.text.isEmpty && line.text.isEmpty ? words.editUnknownLetters : null;
}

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

class _NoticeText extends StatelessWidget {
  const _NoticeText({required this.notice, required this.onAddText});
  final EditNotice notice;
  final VoidCallback onAddText;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      InfoNote([notice.text(context.words), context.words.editAddInstead].join(' ')),
      Align(
        alignment: AlignmentDirectional.centerEnd,
        child: Padding(
          padding: const EdgeInsets.only(top: 8),
          child: OutlinedButton(onPressed: onAddText, child: Text(context.words.addText)),
        ),
      ),
    ],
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
          onPressed: line.shownSize > EditedLine.smallestSize
              ? () => session.setSize((line.shownSize - 1).ceilToDouble())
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
          onPressed: line.isFull || line.size >= EditedLine.largestSize
              ? null
              : () => session.setSize((line.size + 1).floorToDouble()),
          icon: const Icon(Icons.text_increase),
        ),
      ],
    );
  }
}

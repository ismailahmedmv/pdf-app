import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'comment_card.dart';
import 'comment_look.dart';
import 'comment_session.dart';
import 'file_comments.dart';

/// The name of a way of working, which is not always that of the comment it makes.
String modeLabel(Words words, CommentKind kind) => switch (kind) {
  CommentKind.highlight => words.quickHighlight,
  CommentKind.underline => words.underline,
  CommentKind.strikeThrough => words.strikeOut,
  CommentKind.drawing => words.quickDraw,
  CommentKind.note => words.note,
  CommentKind.other => words.toolComment,
};

/// The choices of the Comment tool at the bottom of a phone or a tablet.
class CommentBar extends StatelessWidget {
  const CommentBar({super.key, required this.session});
  final CommentSession session;

  @override
  Widget build(BuildContext context) => Material(
    color: Theme.of(context).colorScheme.surfaceContainer,
    child: SafeArea(
      top: false,
      child: LayoutBuilder(
        builder: (context, constraints) => ConstrainedBox(
          // The bar of the tool stays in sight above it.
          constraints: BoxConstraints(
            maxHeight: constraints.maxHeight - kToolbarHeight - MediaQuery.paddingOf(context).top,
          ),
          child: ListenableBuilder(
            listenable: session,
            builder: (context, _) =>
                ScreenKind.of(context) == ScreenKind.phone ? _buildPhone(context) : _buildTablet(context),
          ),
        ),
      ),
    ),
  );

  Widget _buildPhone(BuildContext context) {
    if (session.writing != null || session.open != null) return CommentWords(session: session);
    final kind = session.kind;
    if (kind == CommentKind.note && session.chosen == null) {
      return Padding(
        padding: const EdgeInsets.all(20),
        child: Text(
          session.comments.any((comment) => comment.kind == CommentKind.note)
              ? context.words.noteHintMore
              : context.words.noteHintFirst,
          textAlign: TextAlign.center,
          style: Theme.of(context).textTheme.bodyLarge,
        ),
      );
    }
    return SingleChildScrollView(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 4),
            child: Row(
              children: [
                Expanded(child: _Colors(session: session)),
                if (kind != CommentKind.drawing || session.chosen != null)
                  ..._chosenButtons(context.words, session),
              ],
            ),
          ),
          if (kind != CommentKind.note) const Divider(height: 1),
          if (kind != CommentKind.note)
            Padding(
              padding: const EdgeInsets.fromLTRB(4, 6, 4, 8),
              child: Wrap(
                alignment: WrapAlignment.center,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: kind == CommentKind.drawing
                    ? [
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 4),
                          child: Text(context.words.line, style: Theme.of(context).textTheme.labelLarge),
                        ),
                        ..._lines(context.words, session),
                        _RubOut(session: session, hasLabel: true),
                      ]
                    : [
                        for (final mark in const [
                          CommentKind.highlight,
                          CommentKind.underline,
                          CommentKind.strikeThrough,
                        ])
                          _ModeButton(session: session, kind: mark),
                      ],
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildTablet(BuildContext context) {
    if (session.writing != null) {
      // The words are written here when a panel at the right would be too low for them.
      if (isLowScreen(context)) return CommentWords(session: session, hasTitle: false);
      if (MediaQuery.viewInsetsOf(context).bottom > 0) return const SizedBox(width: double.infinity);
    }
    return _buildModes(context);
  }

  Widget _buildModes(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
    child: Center(
      heightFactor: 1,
      child: Wrap(
        alignment: WrapAlignment.center,
        crossAxisAlignment: WrapCrossAlignment.center,
        spacing: 16,
        runSpacing: 4,
        children: [
          Wrap(
            alignment: WrapAlignment.center,
            children: [
              for (final kind in const [
                CommentKind.note,
                CommentKind.highlight,
                CommentKind.underline,
                CommentKind.strikeThrough,
                CommentKind.drawing,
              ])
                _ModeButton(session: session, kind: kind),
            ],
          ),
          if (session.kind == CommentKind.note && session.chosen == null)
            Text(context.words.noteHint)
          else
            Wrap(
              alignment: WrapAlignment.center,
              children: [
                _Colors(session: session),
                if (session.kind == CommentKind.drawing && session.chosen == null) ...[
                  ..._lines(context.words, session),
                  _RubOut(session: session),
                ] else if (session.writing == null && session.open == null)
                  ..._chosenButtons(context.words, session),
              ],
            ),
        ],
      ),
    ),
  );
}

/// The same choices in the panel at the left on a computer.
class CommentPanel extends StatelessWidget {
  const CommentPanel({super.key, required this.session});
  final CommentSession session;

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: session,
    builder: (context, _) {
      final words = context.words;
      final theme = Theme.of(context);
      final chosen = session.chosen;
      final isDrawing = session.kind == CommentKind.drawing && chosen == null;
      Widget title(String text) => Padding(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 4),
        child: Text(text, style: theme.textTheme.titleSmall),
      );
      Widget wide(Widget button) => Padding(padding: const EdgeInsets.fromLTRB(16, 8, 16, 0), child: button);
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          for (final kind in const [
            CommentKind.highlight,
            CommentKind.underline,
            CommentKind.strikeThrough,
            CommentKind.drawing,
            CommentKind.note,
          ])
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 8),
              child: ListTile(
                minTileHeight: 48,
                contentPadding: const EdgeInsets.symmetric(horizontal: 12),
                shape: const StadiumBorder(),
                selected: session.kind == kind,
                selectedColor: theme.colorScheme.onSecondaryContainer,
                selectedTileColor: theme.colorScheme.secondaryContainer,
                leading: Icon(kind.icon),
                title: Text(modeLabel(context.words, kind)),
                onTap: () => session.kind = kind,
              ),
            ),
          const Divider(indent: 16, endIndent: 16),
          if (session.writing != null || session.open != null)
            CommentWords(session: session)
          else if (session.kind == CommentKind.note && chosen == null)
            Padding(padding: const EdgeInsets.fromLTRB(16, 8, 16, 0), child: Text(words.noteHintMouse))
          else ...[
            if (session.canChooseColor) ...[
              title(words.colour),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 8),
                child: _Colors(session: session),
              ),
            ],
            if (isDrawing) ...[
              title(words.line),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 8),
                child: Wrap(children: _lines(context.words, session)),
              ),
              wide(_RubOut(session: session, hasLabel: true, isWide: true)),
            ],
            if (chosen != null && chosen.canChangeText)
              wide(
                OutlinedButton.icon(
                  onPressed: () => session.startWriting(chosen),
                  icon: const Icon(Icons.edit_note),
                  label: Text(chosen.text.isEmpty ? words.addNote : words.changeNote),
                ),
              ),
            if (chosen != null && chosen.canRemove)
              wide(
                OutlinedButton.icon(
                  onPressed: () => session.delete(chosen),
                  icon: const Icon(Icons.delete_outline),
                  label: Text(words.deleteComment(chosen.kind.name)),
                ),
              ),
          ],
          const SizedBox(height: 16),
        ],
      );
    },
  );
}

/// The text of the chosen comment, to read or to write.
class CommentWords extends StatelessWidget {
  const CommentWords({super.key, required this.session, this.hasTitle = true});
  final CommentSession session;
  final bool hasTitle;

  @override
  Widget build(BuildContext context) {
    if (session.writing case final writing?) {
      return CommentWriter(
        key: ObjectKey(writing),
        comment: writing,
        text: session.written,
        onChanged: session.write,
        onCancel: session.cancelWriting,
        onDone: () => session.choose(null),
        hasTitle: hasTitle,
      );
    }
    final comment = session.open;
    if (comment == null) return const SizedBox.shrink();
    return CommentCard(
      comment: comment,
      comments: session.comments,
      onEdit: () => session.startWriting(comment),
      onDelete: () => session.delete(comment),
      onClose: hasTitle ? session.close : null,
    );
  }
}

/// What can be done with the comment that was tapped.
List<Widget> _chosenButtons(Words words, CommentSession session) {
  final chosen = session.chosen;
  final hasAnswers = chosen != null && answersTo(chosen, session.comments).isNotEmpty;
  return [
    if (chosen != null && (chosen.canChangeText || chosen.text.isNotEmpty || hasAnswers))
      IconButton(
        tooltip: chosen.text.isEmpty && !hasAnswers ? words.addNote : words.readNote,
        icon: const Icon(Icons.edit_note),
        onPressed: () => chosen.text.isEmpty && !hasAnswers
            ? session.startWriting(chosen)
            : session.choose(chosen, opens: true),
      ),
    IconButton(
      tooltip: words.deleteComment((chosen?.kind ?? session.kind).name),
      icon: const Icon(Icons.delete_outline),
      onPressed: chosen != null && chosen.canRemove ? () => session.delete(chosen) : null,
    ),
  ];
}

ButtonStyle? _selected(BuildContext context, bool isSelected) => isSelected
    ? IconButton.styleFrom(
        backgroundColor: Theme.of(context).colorScheme.secondaryContainer,
        foregroundColor: Theme.of(context).colorScheme.onSecondaryContainer,
      )
    : null;

class _ModeButton extends StatelessWidget {
  const _ModeButton({required this.session, required this.kind});
  final CommentSession session;
  final CommentKind kind;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final isSelected = session.kind == kind;
    return MergeSemantics(
      child: Semantics(
        selected: isSelected,
        child: TextButton.icon(
          style: TextButton.styleFrom(
            minimumSize: const Size(48, 48),
            padding: const EdgeInsets.symmetric(horizontal: 14),
            backgroundColor: isSelected ? colors.secondaryContainer : null,
            foregroundColor: isSelected ? colors.onSecondaryContainer : colors.onSurface,
          ),
          onPressed: () => session.kind = kind,
          icon: Icon(kind.icon, size: 22),
          label: Text(modeLabel(context.words, kind)),
        ),
      ),
    );
  }
}

class _Colors extends StatelessWidget {
  const _Colors({required this.session});
  final CommentSession session;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    if (!session.canChooseColor) return const SizedBox.shrink();
    return Wrap(
      children: [
        for (final color in session.shownKind.colors)
          IconButton(
            tooltip: context.words.colourName(nameOfColor(color)),
            isSelected: session.color == color,
            onPressed: () => session.color = color,
            icon: Container(
              width: 34,
              height: 34,
              padding: const EdgeInsets.all(4),
              decoration: ShapeDecoration(
                shape: CircleBorder(
                  side: session.color == color
                      ? BorderSide(color: colors.primary, width: 2)
                      : BorderSide.none,
                ),
              ),
              child: DecoratedBox(
                decoration: ShapeDecoration(
                  color: Color(color),
                  shape: CircleBorder(side: BorderSide(color: colors.outline)),
                ),
              ),
            ),
          ),
      ],
    );
  }
}

List<Widget> _lines(Words words, CommentSession session) => [
  for (final (label, width) in [(words.lineThin, 1.5), (words.lineMedium, 3.0), (words.lineThick, 6.0)])
    Builder(
      builder: (context) {
        final isSelected = !session.isRubbing && session.lineWidth == width;
        return IconButton(
          tooltip: label,
          isSelected: isSelected,
          style: _selected(context, isSelected),
          onPressed: () => session.lineWidth = width,
          icon: Builder(
            builder: (context) => Container(
              width: 26,
              height: width * 4 / 3,
              decoration: ShapeDecoration(color: IconTheme.of(context).color, shape: const StadiumBorder()),
            ),
          ),
        );
      },
    ),
];

class _RubOut extends StatelessWidget {
  const _RubOut({required this.session, this.hasLabel = false, this.isWide = false});
  final CommentSession session;
  final bool hasLabel;
  final bool isWide;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final isSelected = session.isRubbing;
    void toggle() => session.isRubbing = !isSelected;
    if (!hasLabel) {
      return IconButton(
        tooltip: context.words.rubOut,
        isSelected: isSelected,
        style: _selected(context, isSelected),
        onPressed: toggle,
        icon: const _Eraser(),
      );
    }
    final background = isSelected ? colors.secondaryContainer : null;
    return MergeSemantics(
      child: Semantics(
        selected: isSelected,
        child: isWide
            ? OutlinedButton.icon(
                style: OutlinedButton.styleFrom(backgroundColor: background),
                onPressed: toggle,
                icon: const _Eraser(),
                label: Text(context.words.rubOut),
              )
            : TextButton.icon(
                style: TextButton.styleFrom(
                  minimumSize: const Size(48, 48),
                  padding: const EdgeInsets.symmetric(horizontal: 14),
                  backgroundColor: background,
                  foregroundColor: isSelected ? colors.onSecondaryContainer : colors.onSurface,
                ),
                onPressed: toggle,
                icon: const _Eraser(),
                label: Text(context.words.rubOut),
              ),
      ),
    );
  }
}

/// The icon font has no eraser.
class _Eraser extends StatelessWidget {
  const _Eraser();

  @override
  Widget build(BuildContext context) {
    final theme = IconTheme.of(context);
    return CustomPaint(size: Size.square(theme.size ?? 24), painter: _EraserPainter(theme.color!));
  }
}

class _EraserPainter extends CustomPainter {
  const _EraserPainter(this.color);
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final pen = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.8
      ..strokeCap = StrokeCap.round;
    canvas
      ..scale(size.width / 24, size.height / 24)
      ..drawLine(const Offset(12, 20), const Offset(21, 20), pen)
      ..translate(11, 11.5)
      ..rotate(-0.75)
      ..drawRRect(
        RRect.fromRectAndRadius(const Rect.fromLTRB(-9, -4.5, 9, 4.5), const Radius.circular(1.8)),
        pen,
      )
      ..drawLine(const Offset(-2.5, -4.5), const Offset(-2.5, 4.5), pen);
  }

  @override
  bool shouldRepaint(_EraserPainter old) => old.color != color;
}

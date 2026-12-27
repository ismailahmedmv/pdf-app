import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../sign/date_text.dart';
import '../sign/text_direction.dart';
import 'comment_look.dart';
import 'file_comments.dart';

String titleOf(PdfComment comment) => '${comment.kind.label}, page ${comment.page + 1}';

/// Who wrote [comment], and when.
String? _writerOf(PdfComment comment) {
  if (comment.author.isEmpty) return null;
  final date = comment.changedAt;
  if (date == null) return comment.author;
  return '${comment.author}, ${dateText(date, WidgetsBinding.instance.platformDispatcher.locale)}';
}

/// What a comment and the answers to it say, with buttons to change or delete it.
class CommentCard extends StatelessWidget {
  const CommentCard({
    super.key,
    required this.comment,
    required this.comments,
    required this.onEdit,
    required this.onDelete,
    this.onClose,
    this.canChange = true,
  });
  final PdfComment comment;

  /// All comments, to find the answers.
  final List<PdfComment> comments;
  final VoidCallback onEdit;
  final VoidCallback onDelete;

  /// Null leaves out the title, where what is around the card has one already.
  final VoidCallback? onClose;

  /// Whether the author of the file allows it.
  final bool canChange;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final canEdit = canChange && comment.canChangeText;
    final canDelete = canChange && comment.canRemove;
    return _CardFrame(
      title: onClose == null ? null : titleOf(comment),
      onClose: onClose,
      buttons: [
        if (canDelete)
          OutlinedButton.icon(
            onPressed: onDelete,
            icon: const Icon(Icons.delete_outline),
            label: const Text('Delete'),
          ),
        if (canEdit)
          FilledButton.icon(
            onPressed: onEdit,
            icon: const Icon(Icons.edit_outlined),
            label: Text(comment.text.isEmpty ? 'Add a note' : 'Edit'),
          ),
      ],
      children: [
        ..._buildText(theme, comment),
        for (final answer in answersTo(comment, comments)) ...[
          const Divider(),
          Text('Answer', style: theme.textTheme.labelLarge),
          ..._buildText(theme, answer),
        ],
        if (!canEdit && !canDelete)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(
              canChange ? 'This comment is locked.' : 'The author of this file does not allow changes.',
              style: theme.textTheme.bodySmall,
            ),
          ),
      ],
    );
  }

  List<Widget> _buildText(ThemeData theme, PdfComment comment) => [
    if (_writerOf(comment) case final writer?)
      Text(writer, style: theme.textTheme.bodySmall?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
    comment.text.isEmpty
        ? Text(
            comment.kind.isMark ? 'It has no note.' : 'It says nothing.',
            style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
          )
        : SelectableText(
            comment.text,
            textDirection: directionOf(comment.text),
            style: theme.textTheme.bodyLarge,
          ),
  ];
}

/// Where the text of a comment is written.
class CommentWriter extends StatefulWidget {
  const CommentWriter({
    super.key,
    required this.comment,
    required this.text,
    required this.onChanged,
    required this.onCancel,
    required this.onDone,
    this.hasTitle = true,
  });

  /// A new note has no id.
  final PdfComment comment;

  /// What was written before.
  final String text;
  final ValueChanged<String> onChanged;
  final VoidCallback onCancel;
  final VoidCallback onDone;

  /// Off where what is around it has one already.
  final bool hasTitle;

  static String titleFor(PdfComment comment) =>
      comment.id.isEmpty ? 'New note on page ${comment.page + 1}' : titleOf(comment);

  @override
  State<CommentWriter> createState() => _CommentWriterState();
}

class _CommentWriterState extends State<CommentWriter> {
  late final _controller = TextEditingController(text: widget.text);

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isNew = widget.comment.id.isEmpty;
    // Marks and drawings may have words, but a note without any would say nothing.
    final canKeep = _controller.text.trim().isNotEmpty || widget.comment.kind != CommentKind.note;
    return _CardFrame(
      title: widget.hasTitle ? CommentWriter.titleFor(widget.comment) : null,
      buttons: [
        TextButton(onPressed: widget.onCancel, child: const Text('Cancel')),
        FilledButton(
          onPressed: canKeep ? widget.onDone : null,
          child: Text(isNew ? 'Add note' : 'Change note'),
        ),
      ],
      children: [
        // Closer than the shortcuts of the file, so that undo works on the words while they are written.
        DefaultTextEditingShortcuts(
          child: TextField(
            controller: _controller,
            autofocus: true,
            minLines: 3,
            maxLines: 5,
            keyboardType: TextInputType.multiline,
            textCapitalization: TextCapitalization.sentences,
            textDirection: directionOf(_controller.text),
            decoration: const InputDecoration(
              labelText: 'Your note',
              alignLabelWithHint: true,
              border: OutlineInputBorder(),
            ),
            onChanged: (text) {
              setState(() {});
              widget.onChanged(text);
            },
          ),
        ),
      ],
    );
  }
}

/// A title, something that scrolls when there is not enough room, and buttons that stay in sight.
class _CardFrame extends StatelessWidget {
  const _CardFrame({required this.title, required this.children, required this.buttons, this.onClose});
  final String? title;
  final VoidCallback? onClose;
  final List<Widget> children;
  final List<Widget> buttons;

  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      if (title case final title?)
        Padding(
          padding: EdgeInsetsDirectional.only(start: 16, end: 4, top: onClose == null ? 12 : 0),
          child: Row(
            children: [
              Expanded(
                child: Semantics(
                  header: true,
                  child: Text(title, style: Theme.of(context).textTheme.titleMedium),
                ),
              ),
              if (onClose != null)
                IconButton(tooltip: 'Close', icon: const Icon(Icons.close), onPressed: onClose),
            ],
          ),
        ),
      Flexible(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, spacing: 4, children: children),
        ),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 12),
        child: OverflowBar(
          alignment: MainAxisAlignment.end,
          overflowAlignment: OverflowBarAlignment.end,
          spacing: 8,
          overflowSpacing: 8,
          children: buttons,
        ),
      ),
    ],
  );
}

import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../sign/text_direction.dart';
import '../workspace/working_file.dart';
import 'comment_card.dart';
import 'comment_look.dart';
import 'file_comments.dart';
import 'page_words.dart';

/// The comments in the open file.
class CommentList extends StatefulWidget {
  const CommentList({super.key, required this.file, required this.onOpen});
  final WorkingFile file;
  final ValueChanged<PdfComment> onOpen;

  @override
  State<CommentList> createState() => _CommentListState();
}

class _CommentListState extends State<CommentList> {
  @override
  Widget build(BuildContext context) => FutureBuilder(
    // The same one until the file changes.
    future: commentsOf(widget.file),
    builder: (context, found) {
      if (found.hasError) return const _Message('The comments in this file could not be read.');
      if (found.data case final comments?) {
        return CommentRows(file: widget.file, comments: comments, onOpen: widget.onOpen);
      }
      return const Center(child: CircularProgressIndicator(semanticsLabel: 'Looking for comments'));
    },
  );
}

/// A row for each of [comments], in the order of the pages.
class CommentRows extends StatefulWidget {
  const CommentRows({
    super.key,
    required this.file,
    required this.comments,
    required this.onOpen,
    this.chosen,
  });
  final WorkingFile file;
  final List<PdfComment> comments;
  final ValueChanged<PdfComment> onOpen;
  final PdfComment? chosen;

  @override
  State<CommentRows> createState() => _CommentRowsState();
}

class _CommentRowsState extends State<CommentRows> {
  /// The text of the pages with marks on them, by page.
  final _words = <int, Future<PageWords>>{};

  Future<PageWords> _wordsOn(int page) => _words[page] ??= PageWords.load(widget.file.document.pages[page]);

  @override
  Widget build(BuildContext context) {
    final comments = widget.comments;
    final rows = [
      for (final comment in comments)
        if (comment.answerTo.isEmpty) comment,
    ]..sort((a, b) => a.page != b.page ? a.page - b.page : a.bounds.top.compareTo(b.bounds.top));
    if (rows.isEmpty) {
      return const _Message(
        'There are no comments in this file. Choose Comment, Highlight or Draw to add one.',
      );
    }
    final isPhone = ScreenKind.of(context) == ScreenKind.phone;
    final count = rows.length == 1 ? '1 comment' : '${rows.length} comments';
    return ListView.builder(
      padding: const EdgeInsets.only(bottom: 12),
      itemCount: rows.length + 2,
      itemBuilder: (context, index) {
        if (index == 0) {
          return Padding(
            padding: EdgeInsets.fromLTRB(isPhone ? 24 : 16, 4, 16, 8),
            child: Text(isPhone ? '$count. Tap one to go to it.' : count),
          );
        }
        if (index > rows.length) return isPhone ? const SizedBox.shrink() : const _SavedNote();
        return _buildRow(context, rows[index - 1]);
      },
    );
  }

  Widget _buildRow(BuildContext context, PdfComment comment) {
    final theme = Theme.of(context);
    final answers = answersTo(comment, widget.comments).length;
    return ListTile(
      contentPadding: EdgeInsets.symmetric(horizontal: ScreenKind.of(context) == ScreenKind.phone ? 24 : 16),
      minTileHeight: 56,
      selected: comment.id == widget.chosen?.id,
      selectedTileColor: theme.colorScheme.secondaryContainer,
      selectedColor: theme.colorScheme.onSecondaryContainer,
      leading: Icon(comment.kind.icon, color: iconColor(comment.color, theme.brightness)),
      title: Text(titleOf(comment)),
      subtitle: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _buildText(comment),
          if (answers > 0)
            Text(answers == 1 ? '1 answer' : '$answers answers', style: theme.textTheme.labelMedium),
        ],
      ),
      onTap: () => widget.onOpen(comment),
    );
  }

  Widget _buildText(PdfComment comment) {
    Widget text(String text) =>
        Text(text, textDirection: directionOf(text), maxLines: 3, overflow: TextOverflow.ellipsis);
    if (comment.text.isNotEmpty) return text(comment.text);
    if (comment.kind == CommentKind.drawing) return text('${nameOfColor(comment.color)} line');
    if (!comment.kind.isMark) return text(comment.author);
    return FutureBuilder(
      future: _wordsOn(comment.page),
      builder: (context, words) => text(words.data?.textIn(comment.lines) ?? ''),
    );
  }
}

class _SavedNote extends StatelessWidget {
  const _SavedNote();

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 8, 12, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: colors.surfaceContainerHigh, borderRadius: BorderRadius.circular(12)),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [
          Icon(Icons.info_outline, size: 20, color: colors.primary),
          const Expanded(child: Text('Choose one to go to it. Comments are saved in your copy.')),
        ],
      ),
    );
  }
}

class _Message extends StatelessWidget {
  const _Message(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Center(
    child: SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Text(text, textAlign: TextAlign.center),
    ),
  );
}

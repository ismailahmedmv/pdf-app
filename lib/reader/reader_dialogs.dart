import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'bookmark_list.dart';

const printingNotAllowed = 'The author of this file does not allow printing.';
const copyingNotAllowed = 'The author of this file does not allow copying.';

/// Asks for a page number. Pops with the number, or null.
class GoToPageDialog extends StatefulWidget {
  const GoToPageDialog({super.key, required this.pageCount, this.title = 'Go to page', this.action = 'Go'});
  final int pageCount;

  /// For another use of the number.
  final String title;
  final String action;

  @override
  State<GoToPageDialog> createState() => _GoToPageDialogState();
}

class _GoToPageDialogState extends State<GoToPageDialog> {
  final _controller = TextEditingController();
  String? _error;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _submit() {
    final page = int.tryParse(_controller.text);
    if (page != null && page >= 1 && page <= widget.pageCount) {
      Navigator.pop(context, page);
    } else {
      setState(() => _error = 'Enter a number from 1 to ${widget.pageCount}.');
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text(widget.title),
    content: TextField(
      controller: _controller,
      autofocus: true,
      keyboardType: TextInputType.number,
      inputFormatters: [FilteringTextInputFormatter.digitsOnly],
      onEditingComplete: _submit,
      decoration: InputDecoration(
        labelText: 'Page, 1 to ${widget.pageCount}',
        errorText: _error,
        errorMaxLines: 3,
        border: const OutlineInputBorder(),
      ),
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(onPressed: _submit, child: Text(widget.action)),
    ],
  );
}

/// Asks for the name of a bookmark. Pops with the name, which may be empty, with [remove], or with null.
class BookmarkDialog extends StatefulWidget {
  const BookmarkDialog({super.key, required this.page, this.name});
  final int page;

  /// Null when there is no bookmark on this page yet.
  final String? name;

  static const remove = Object();

  @override
  State<BookmarkDialog> createState() => _BookmarkDialogState();
}

class _BookmarkDialogState extends State<BookmarkDialog> {
  late final _controller = TextEditingController(text: widget.name);

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _submit() => Navigator.pop(context, _controller.text.trim());

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text('Bookmark on page ${widget.page}'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        TextField(
          controller: _controller,
          autofocus: true,
          textCapitalization: TextCapitalization.sentences,
          inputFormatters: [LengthLimitingTextInputFormatter(100)],
          onEditingComplete: _submit,
          decoration: const InputDecoration(labelText: 'Name, if you like', border: OutlineInputBorder()),
        ),
        const SizedBox(height: 16),
        const Text(bookmarksNote),
      ],
    ),
    actions: [
      if (widget.name != null)
        TextButton(
          onPressed: () => Navigator.pop(context, BookmarkDialog.remove),
          child: const Text('Remove'),
        ),
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(onPressed: _submit, child: Text(widget.name == null ? 'Add' : 'Save')),
    ],
  );
}

/// Shows where a link leads. Pops with true once it has been copied.
class LinkDialog extends StatelessWidget {
  const LinkDialog({super.key, required this.url});
  final Uri url;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: const Text('This link leaves the file'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SelectableText('$url'),
        const SizedBox(height: 16),
        const Text('This app works offline and does not open links. Copy it to use in another app.'),
      ],
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(
        onPressed: () async {
          await Clipboard.setData(ClipboardData(text: '$url'));
          if (context.mounted) Navigator.pop(context, true);
        },
        child: const Text('Copy link'),
      ),
    ],
  );
}

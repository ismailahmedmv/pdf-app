import '../core/close_page.dart';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/open_link.dart';
import '../core/problem_text.dart';
import '../core/question_buttons.dart';
import '../words/words.dart';
import 'bookmark_list.dart';

/// Asks for a page number. Pops with the number, or null.
class GoToPageDialog extends StatefulWidget {
  const GoToPageDialog({super.key, required this.pageCount, this.title, this.action});
  final int pageCount;

  /// For another use of the number.
  final String? title;
  final String? action;

  @override
  State<GoToPageDialog> createState() => _GoToPageDialogState();
}

class _GoToPageDialogState extends State<GoToPageDialog> {
  final _controller = TextEditingController();
  bool _isWrong = false;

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
      setState(() => _isWrong = true);
    }
  }

  String? get _problem => _isWrong ? context.words.pageRangeWrong(widget.pageCount) : null;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text(widget.title ?? context.words.goToPage),
    content: FieldWithProblem(
      problem: _problem,
      child: TextField(
        controller: _controller,
        autofocus: true,
        keyboardType: TextInputType.number,
        inputFormatters: [FilteringTextInputFormatter.digitsOnly],
        onEditingComplete: _submit,
        decoration: InputDecoration(
          labelText: context.words.pageRange(widget.pageCount),
          error: ProblemText.orNull(_problem),
          border: const OutlineInputBorder(),
        ),
      ),
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: Text(context.words.cancel)),
      FilledButton(onPressed: _submit, child: Text(widget.action ?? context.words.go)),
    ],
  );
}

/// Asks for the name of a bookmark. Pops with the name, which may be empty, with [remove], or with null.
class BookmarkDialog extends StatefulWidget {
  const BookmarkDialog({super.key, required this.page, this.name, required this.isKept});
  final int page;

  /// Null when there is no bookmark on this page yet.
  final String? name;

  /// Whether it is still there when the file is opened again.
  final bool isKept;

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
    title: Text(context.words.bookmarkOnPage(widget.page)),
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
          decoration: InputDecoration(
            labelText: context.words.bookmarkName,
            border: const OutlineInputBorder(),
          ),
        ),
        const SizedBox(height: 16),
        Text(bookmarksNote(context.words, areKept: widget.isKept)),
      ],
    ),
    actions: [
      if (widget.name != null)
        DeleteButton(
          context.words.remove,
          isMain: false,
          onPressed: () => Navigator.pop(context, BookmarkDialog.remove),
        ),
      PlainButton(context.words.cancel, onPressed: () => Navigator.pop(context)),
      FilledButton(
        onPressed: _submit,
        child: Text(widget.name == null ? context.words.add : context.words.save),
      ),
    ],
  );
}

/// What a person wants to do with a link.
enum LinkChoice { open, copied }

/// Shows where a link leads, because anybody can put any address behind any words. Pops with what the person has chosen.
class LinkDialog extends StatelessWidget {
  const LinkDialog({super.key, required this.link});
  final Uri link;

  /// An address can have millions of letters, and laying them out would stop the app for minutes.
  static const _most = 2000, _mostOfSite = 300;

  /// Of the site above the address. With large letters the end of a longer one is out of sight on a small phone.
  static const _mostInSight = 40;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final isMail = link.isScheme('mailto');
    final canOpen = canOpenLink(link);
    final isWhole = '$link'.length <= _most;
    Future<void> copy() async {
      await copyLink(link);
      if (context.mounted) closePage(context, LinkChoice.copied);
    }

    return AlertDialog(
      scrollable: true,
      title: Text(canOpen ? words.openLinkTitle : words.linkTitle),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 16,
        children: [
          // The site comes first and alone. A long address can start like another site and hide its own far below.
          if (canOpen && !isMail)
            Text(
              siteInSight(link, most: _mostInSight),
              textDirection: TextDirection.ltr,
              style: Theme.of(context).textTheme.titleMedium!.copyWith(fontWeight: FontWeight.bold),
            ),
          SelectableText(
            isWhole ? '$link' : linkInSight(link, most: _most, mostOfSite: _mostOfSite),
            textDirection: TextDirection.ltr,
          ),
          if (!isWhole) Text(words.linkGoesOn),
          Text(
            !canOpen
                ? words.linkText
                : isMail
                ? words.openMailText
                : words.openLinkText,
          ),
        ],
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: Text(words.cancel)),
        if (canOpen) ...[
          TextButton(onPressed: copy, child: Text(isMail ? words.copyAddress : words.copyLink)),
          FilledButton(onPressed: () => Navigator.pop(context, LinkChoice.open), child: Text(words.open)),
        ] else
          FilledButton(onPressed: copy, child: Text(words.copyLink)),
      ],
    );
  }
}

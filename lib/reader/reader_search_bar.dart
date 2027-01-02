import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';
import '../words/words.dart';

/// The field to search in, with the way from match to match.
class ReaderSearchBar extends StatefulWidget {
  const ReaderSearchBar({
    super.key,
    required this.searcher,
    required this.focusNode,
    required this.currentPage,
    required this.onList,
    required this.isListed,
    required this.onClose,
  });

  final PdfTextSearchSession searcher;
  final FocusNode focusNode;
  final ValueListenable<int> currentPage;

  /// Shows the matches as a list. A wide screen also takes it away again, when it [isListed].
  final VoidCallback onList;
  final bool isListed;
  final VoidCallback onClose;

  @override
  State<ReaderSearchBar> createState() => _ReaderSearchBarState();
}

class _ReaderSearchBarState extends State<ReaderSearchBar> {
  final _text = TextEditingController();
  RegExp? _pattern;

  PdfTextSearchSession get _searcher => widget.searcher;

  /// True between typing and the start of the search.
  bool get _isWaiting => _pattern != null && (_searcher.pattern as RegExp?)?.pattern != _pattern?.pattern;

  @override
  void initState() {
    super.initState();
    widget.focusNode.addListener(_selectAllOnFocus);
  }

  @override
  void dispose() {
    widget.focusNode.removeListener(_selectAllOnFocus);
    _text.dispose();
    super.dispose();
  }

  void _selectAllOnFocus() {
    if (widget.focusNode.hasFocus) {
      _text.selection = TextSelection(baseOffset: 0, extentOffset: _text.text.length);
    }
  }

  void _onChanged(String text) {
    final words = text.trim().split(RegExp(r'\s+')).where((word) => word.isNotEmpty);
    // Any white space between words, so a phrase is found across a line break.
    final source = words.map(RegExp.escape).join(r'\s+');
    setState(() {
      if (source.isEmpty) {
        _pattern = null;
        _searcher.resetTextSearch();
      } else if (source != _pattern?.pattern) {
        _pattern = RegExp(source, caseSensitive: false, unicode: true);
        _start();
      }
    });
  }

  void _start({bool now = false}) =>
      _searcher.startTextSearch(_pattern!, searchImmediately: now, startPageNumber: widget.currentPage.value);

  void _next() {
    if (_isWaiting) {
      _start(now: true);
    } else if (_searcher.currentIndex == _searcher.matches.length - 1 && !_searcher.isSearching) {
      _searcher.goToMatchOfIndex(0);
    } else {
      _searcher.goToNextMatch();
    }
  }

  void _previous() {
    if (_searcher.currentIndex == 0 && !_searcher.isSearching) {
      _searcher.goToMatchOfIndex(_searcher.matches.length - 1);
    } else {
      _searcher.goToPrevMatch();
    }
  }

  String _status(Words words) {
    if (_pattern == null) return '';
    final count = _searcher.matches.length;
    if (_isWaiting) return words.searching;
    if (count == 0) {
      if (_searcher.isSearching) return words.searching;
      return _searcher.searchError == null ? words.noMatches : words.searchFailed;
    }
    final index = _searcher.currentIndex;
    return index == null ? words.matchesFound(count) : words.matchOf(index + 1, count);
  }

  @override
  Widget build(BuildContext context) => Material(
    color: Theme.of(context).colorScheme.surfaceContainer,
    child: SafeArea(
      bottom: false,
      child: ListenableBuilder(
        listenable: _searcher,
        builder: (context, _) => Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            isWideLayout(context) ? _buildWide(context) : LayoutBuilder(builder: _buildNarrow),
            SizedBox(
              height: 2,
              child: _isWaiting || _searcher.isSearching
                  ? LinearProgressIndicator(value: _isWaiting ? null : _searcher.searchProgress)
                  : null,
            ),
          ],
        ),
      ),
    ),
  );

  /// Below the bar of the file, at the side of its search button.
  Widget _buildWide(BuildContext context) {
    final scale = MediaQuery.textScalerOf(context).scale(1);
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.end,
        children: [
          Flexible(
            child: ConstrainedBox(
              constraints: BoxConstraints(maxWidth: 320 * scale),
              child: _buildField(
                InputDecoration(
                  isDense: true,
                  filled: true,
                  fillColor: Theme.of(context).colorScheme.surface,
                  prefixIcon: const Icon(Icons.search),
                  border: const OutlineInputBorder(borderRadius: BorderRadius.all(Radius.circular(28))),
                ),
              ),
            ),
          ),
          const SizedBox(width: 12),
          _buildStatus(),
          ..._buildSteps(),
          IconButton(
            tooltip: context.words.closeSearch,
            icon: const Icon(Icons.close),
            onPressed: widget.onClose,
          ),
        ],
      ),
    );
  }

  /// In the place of the bar of the file. Small screens and large letters need a second row.
  Widget _buildNarrow(BuildContext context, BoxConstraints constraints) {
    final close = IconButton(
      tooltip: context.words.closeSearch,
      icon: const Icon(Icons.arrow_back),
      onPressed: widget.onClose,
    );
    final field = Expanded(child: _buildField(const InputDecoration(border: InputBorder.none)));
    // Beside the five buttons and the number of matches.
    final forText = constraints.maxWidth - 6 * kMinInteractiveDimension;
    final isOneRow = forText >= 150 * MediaQuery.textScalerOf(context).scale(1);
    return Column(
      children: [
        ConstrainedBox(
          constraints: const BoxConstraints(minHeight: kToolbarHeight),
          child: Row(
            children: [
              close,
              field,
              if (isOneRow && _pattern != null) ...[_buildStatus(), ..._buildSteps()],
            ],
          ),
        ),
        if (!isOneRow && _pattern != null)
          Padding(
            padding: const EdgeInsetsDirectional.only(start: 16),
            child: Row(
              children: [
                Expanded(
                  child: Align(
                    alignment: AlignmentDirectional.centerStart,
                    heightFactor: 1,
                    // Numbers on two lines would read like two numbers. Words may take the room they need.
                    child: _searcher.matches.isEmpty || _isWaiting
                        ? _buildStatus()
                        : FittedBox(fit: BoxFit.scaleDown, child: _buildStatus()),
                  ),
                ),
                ..._buildSteps(),
              ],
            ),
          ),
      ],
    );
  }

  Widget _buildField(InputDecoration decoration) => CallbackShortcuts(
    bindings: {const SingleActivator(LogicalKeyboardKey.enter, shift: true): _previous},
    child: TextField(
      controller: _text,
      focusNode: widget.focusNode,
      textAlignVertical: TextAlignVertical.center,
      textInputAction: TextInputAction.search,
      onChanged: _onChanged,
      // Replacing the default keeps the keyboard focus here, ready for the next match.
      onEditingComplete: () {
        final isPhone =
            defaultTargetPlatform == TargetPlatform.android || defaultTargetPlatform == TargetPlatform.iOS;
        if (_pattern != null) _next();
        if (isPhone) widget.focusNode.unfocus();
      },
      decoration: decoration.copyWith(
        hintText: context.words.searchFile,
        suffixIcon: _text.text.isEmpty
            ? null
            : IconButton(
                tooltip: context.words.clear,
                icon: const Icon(Icons.backspace_outlined),
                onPressed: () {
                  _text.clear();
                  _onChanged('');
                  widget.focusNode.requestFocus();
                },
              ),
      ),
    ),
  );

  Widget _buildStatus() => Semantics(container: true, liveRegion: true, child: Text(_status(context.words)));

  List<Widget> _buildSteps() {
    final canStep = _searcher.matches.isNotEmpty && !_isWaiting;
    return [
      IconButton(
        tooltip: context.words.previousMatch,
        icon: const Icon(Icons.keyboard_arrow_up),
        onPressed: canStep ? _previous : null,
      ),
      IconButton(
        tooltip: context.words.nextMatch,
        icon: const Icon(Icons.keyboard_arrow_down),
        onPressed: canStep ? _next : null,
      ),
      IconButton(
        tooltip: context.words.searchResults,
        isSelected: widget.isListed,
        // The contents, which can be right above or below it, have the plain list.
        icon: const Icon(Icons.manage_search),
        onPressed: canStep || widget.isListed ? widget.onList : null,
      ),
    ];
  }
}

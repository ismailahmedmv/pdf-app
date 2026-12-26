import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/theme.dart';

/// Takes the place of the app bar while searching.
class ReaderSearchBar extends StatefulWidget {
  const ReaderSearchBar({
    super.key,
    required this.searcher,
    required this.focusNode,
    required this.currentPage,
    required this.onClose,
  });

  final PdfTextSearchSession searcher;
  final FocusNode focusNode;
  final ValueListenable<int> currentPage;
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

  String get _status {
    if (_pattern == null) return '';
    final count = _searcher.matches.length;
    if (_isWaiting) return 'Searching';
    if (count == 0) {
      if (_searcher.isSearching) return 'Searching';
      return _searcher.searchError == null ? 'No matches' : 'Search did not work';
    }
    final index = _searcher.currentIndex;
    return index == null ? '$count found' : '${index + 1} of $count';
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final field = Expanded(
      child: CallbackShortcuts(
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
                defaultTargetPlatform == TargetPlatform.android ||
                defaultTargetPlatform == TargetPlatform.iOS;
            if (_pattern != null) _next();
            if (isPhone) widget.focusNode.unfocus();
          },
          decoration: InputDecoration(
            hintText: 'Search this file',
            border: InputBorder.none,
            suffixIcon: _text.text.isEmpty
                ? null
                : IconButton(
                    tooltip: 'Clear',
                    icon: const Icon(Icons.backspace_outlined),
                    onPressed: () {
                      _text.clear();
                      _onChanged('');
                      widget.focusNode.requestFocus();
                    },
                  ),
          ),
        ),
      ),
    );
    return Material(
      color: colors.surfaceContainer,
      child: SafeArea(
        bottom: false,
        child: ListenableBuilder(
          listenable: _searcher,
          builder: (context, _) {
            final canStep = _searcher.matches.isNotEmpty && !_isWaiting;
            final close = IconButton(
              tooltip: 'Close search',
              icon: const Icon(Icons.arrow_back),
              onPressed: widget.onClose,
            );
            final status = Semantics(liveRegion: true, child: Text(_status));
            final steps = [
              IconButton(
                tooltip: 'Previous match',
                icon: const Icon(Icons.keyboard_arrow_up),
                onPressed: canStep ? _previous : null,
              ),
              IconButton(
                tooltip: 'Next match',
                icon: const Icon(Icons.keyboard_arrow_down),
                onPressed: canStep ? _next : null,
              ),
            ];
            return Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                ConstrainedBox(
                  constraints: const BoxConstraints(minHeight: kToolbarHeight),
                  child: isWideLayout(context)
                      ? Row(
                          children: [
                            close,
                            field,
                            status,
                            const SizedBox(width: 8),
                            ...steps,
                            const SizedBox(width: 8),
                          ],
                        )
                      : Row(children: [close, field]),
                ),
                if (!isWideLayout(context) && _pattern != null)
                  Padding(
                    padding: const EdgeInsets.only(left: 16),
                    child: Row(
                      children: [
                        Expanded(child: status),
                        ...steps,
                      ],
                    ),
                  ),
                SizedBox(
                  height: 2,
                  child: _isWaiting || _searcher.isSearching
                      ? LinearProgressIndicator(value: _isWaiting ? null : _searcher.searchProgress)
                      : null,
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}

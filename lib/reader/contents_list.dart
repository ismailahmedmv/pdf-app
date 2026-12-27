import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../words/words.dart';

/// The file's own contents list, with entries that open and close.
class ContentsList extends StatefulWidget {
  const ContentsList({super.key, required this.outline, required this.currentPage, required this.onOpen});
  final Future<List<PdfOutlineNode>> outline;

  /// The part with this page in it stands out.
  final ValueListenable<int> currentPage;
  final ValueChanged<PdfDest> onOpen;

  @override
  State<ContentsList> createState() => _ContentsListState();
}

class _ContentsListState extends State<ContentsList> {
  /// By identity, because two entries may have the same title and page.
  final _expanded = Set<PdfOutlineNode>.identity();

  Iterable<({PdfOutlineNode node, int depth})> _visible(List<PdfOutlineNode> nodes, [int depth = 0]) sync* {
    for (final node in nodes) {
      yield (node: node, depth: depth);
      if (_expanded.contains(node)) yield* _visible(node.children, depth + 1);
    }
  }

  void _toggle(PdfOutlineNode node) => setState(() {
    if (!_expanded.remove(node)) _expanded.add(node);
  });

  @override
  Widget build(BuildContext context) => FutureBuilder(
    future: widget.outline,
    builder: (context, snapshot) {
      if (snapshot.hasError) return _Note(context.words.contentsFailed);
      final nodes = snapshot.data;
      if (nodes == null) {
        return Center(child: CircularProgressIndicator(semanticsLabel: context.words.contentsLoading));
      }
      if (nodes.isEmpty) return _Note(context.words.contentsNone);
      final rows = _visible(nodes).toList();
      return ValueListenableBuilder(
        valueListenable: widget.currentPage,
        builder: (context, page, _) {
          final here = _rowOf(page, rows);
          return ListView.builder(
            padding: const EdgeInsets.only(bottom: 16),
            itemCount: rows.length,
            itemBuilder: (context, index) =>
                _buildRow(rows[index].node, rows[index].depth, isHere: index == here),
          );
        },
      );
    },
  );

  /// The first row of those that start last before the end of [page]. Null before all of them.
  static int? _rowOf(int page, List<({PdfOutlineNode node, int depth})> rows) {
    int? best;
    var start = 0;
    for (final (index, row) in rows.indexed) {
      final here = row.node.dest?.pageNumber ?? 0;
      if (here <= page && here > start) {
        best = index;
        start = here;
      }
    }
    return best;
  }

  Widget _buildRow(PdfOutlineNode node, int depth, {required bool isHere}) {
    final words = context.words;
    final colors = Theme.of(context).colorScheme;
    final dest = node.dest;
    final isExpanded = _expanded.contains(node);
    final title = node.title.trim();
    return ListTile(
      minTileHeight: 48,
      contentPadding: EdgeInsetsDirectional.only(start: 16 + 16.0 * min(depth, 5), end: 4),
      selected: isHere,
      selectedColor: colors.onSecondaryContainer,
      selectedTileColor: colors.secondaryContainer,
      title: Text(
        title.isEmpty ? words.untitled : words.apart(title),
        maxLines: 3,
        overflow: TextOverflow.ellipsis,
        style: isHere ? const TextStyle(fontWeight: FontWeight.w600) : null,
      ),
      onTap: dest != null
          ? () => widget.onOpen(dest)
          : node.children.isNotEmpty
          ? () => _toggle(node)
          : null,
      trailing: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (dest != null) Text('${dest.pageNumber}', semanticsLabel: words.pageNumber(dest.pageNumber)),
          if (node.children.isEmpty)
            const SizedBox(width: 12)
          else
            IconButton(
              tooltip: isExpanded ? words.hideParts : words.showParts,
              icon: Icon(isExpanded ? Icons.expand_less : Icons.expand_more),
              onPressed: () => _toggle(node),
            ),
        ],
      ),
    );
  }
}

class _Note extends StatelessWidget {
  const _Note(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Align(
    alignment: Alignment.topCenter,
    child: Padding(
      padding: const EdgeInsets.all(24),
      child: Text(text, textAlign: TextAlign.center),
    ),
  );
}

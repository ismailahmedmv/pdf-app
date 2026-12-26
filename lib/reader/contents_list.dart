import 'dart:math';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

/// The file's own contents list, with entries that open and close.
class ContentsList extends StatefulWidget {
  const ContentsList({super.key, required this.outline, required this.onOpen});
  final Future<List<PdfOutlineNode>> outline;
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
      if (snapshot.hasError) return const _Note('The contents list could not be read.');
      final nodes = snapshot.data;
      if (nodes == null) {
        return const Center(child: CircularProgressIndicator(semanticsLabel: 'Loading the contents list'));
      }
      if (nodes.isEmpty) return const _Note('This file has no contents list.');
      final rows = _visible(nodes).toList();
      return ListView.builder(
        padding: const EdgeInsets.only(bottom: 16),
        itemCount: rows.length,
        itemBuilder: (context, index) => _buildRow(rows[index].node, rows[index].depth),
      );
    },
  );

  Widget _buildRow(PdfOutlineNode node, int depth) {
    final dest = node.dest;
    final isExpanded = _expanded.contains(node);
    final title = node.title.trim();
    return ListTile(
      minTileHeight: 48,
      contentPadding: EdgeInsets.only(left: 16 + 16.0 * min(depth, 5), right: 4),
      title: Text(title.isEmpty ? 'Untitled' : title, maxLines: 3, overflow: TextOverflow.ellipsis),
      onTap: dest != null
          ? () => widget.onOpen(dest)
          : node.children.isNotEmpty
          ? () => _toggle(node)
          : null,
      trailing: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (dest != null) Text('${dest.pageNumber}', semanticsLabel: 'Page ${dest.pageNumber}'),
          if (node.children.isEmpty)
            const SizedBox(width: 12)
          else
            IconButton(
              tooltip: isExpanded ? 'Hide parts' : 'Show parts',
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

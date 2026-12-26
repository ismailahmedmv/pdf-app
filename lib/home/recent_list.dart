import 'package:material_ui/material_ui.dart';

import '../files/recent_files.dart';

/// The recent files, with a field to find one by its name when there are many.
class RecentList extends StatefulWidget {
  const RecentList({
    super.key,
    required this.files,
    required this.onOpen,
    required this.onStar,
    required this.onRemove,
    required this.onClear,
  });

  final List<RecentFile> files;
  final ValueChanged<RecentFile> onOpen;

  /// Puts a star on the file, or takes it off.
  final ValueChanged<RecentFile> onStar;
  final ValueChanged<RecentFile> onRemove;
  final VoidCallback onClear;

  /// More files than this can be searched.
  static const handful = 5;

  @override
  State<RecentList> createState() => _RecentListState();
}

class _RecentListState extends State<RecentList> {
  final _search = TextEditingController();
  bool _onlyStarred = false;

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final files = widget.files;
    if (files.isEmpty) return const SizedBox.shrink();
    final hasStarred = files.any((file) => file.isStarred);
    final onlyStarred = _onlyStarred && hasStarred;
    // Stays while it is in use, also when the list gets shorter.
    final canSearch = files.length > RecentList.handful || _search.text.isNotEmpty;
    final shown = findByName([
      for (final file in files)
        if (file.isStarred || !onlyStarred) file,
    ], _search.text);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          children: [
            Expanded(
              child: Semantics(
                header: true,
                child: Text('Recent', style: Theme.of(context).textTheme.titleMedium),
              ),
            ),
            TextButton(onPressed: widget.onClear, child: const Text('Clear')),
          ],
        ),
        if (canSearch)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: TextField(
              controller: _search,
              onChanged: (_) => setState(() {}),
              textInputAction: TextInputAction.search,
              decoration: InputDecoration(
                labelText: 'Find a recent file',
                prefixIcon: const Icon(Icons.search),
                border: const OutlineInputBorder(),
                suffixIcon: _search.text.isEmpty
                    ? null
                    : IconButton(
                        tooltip: 'Clear the search',
                        icon: const Icon(Icons.backspace_outlined),
                        onPressed: () => setState(_search.clear),
                      ),
              ),
            ),
          ),
        if (hasStarred)
          Align(
            alignment: AlignmentDirectional.centerStart,
            child: FilterChip(
              label: const Text('Only starred'),
              selected: onlyStarred,
              materialTapTargetSize: MaterialTapTargetSize.padded,
              onSelected: (value) => setState(() => _onlyStarred = value),
            ),
          ),
        if (shown.isEmpty)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 16),
            child: Semantics(liveRegion: true, child: const Text('No recent file has this in its name.')),
          ),
        for (final file in shown) _buildFile(context, file),
      ],
    );
  }

  Widget _buildFile(BuildContext context, RecentFile file) => ListTile(
    key: ValueKey(file.id),
    contentPadding: EdgeInsets.zero,
    horizontalTitleGap: 8,
    leading: IconButton(
      tooltip: file.isStarred ? 'Take the star off ${file.name}' : 'Star ${file.name}',
      isSelected: file.isStarred,
      icon: const Icon(Icons.star_border),
      selectedIcon: const Icon(Icons.star),
      onPressed: () => widget.onStar(file),
    ),
    title: Text(file.name, maxLines: 2, overflow: TextOverflow.ellipsis),
    subtitle: Text(
      '${MaterialLocalizations.of(context).formatMediumDate(file.openedAt)}, ${formatSize(file.size)}',
    ),
    trailing: IconButton(
      tooltip: 'Remove ${file.name} from recent',
      icon: const Icon(Icons.close),
      onPressed: () => widget.onRemove(file),
    ),
    onTap: () => widget.onOpen(file),
  );
}

String formatSize(int bytes) {
  if (bytes < 1024) return '$bytes B';
  if (bytes < 1024 * 1024) return '${(bytes / 1024).round()} KB';
  return '${(bytes / (1024 * 1024)).toStringAsFixed(1)} MB';
}

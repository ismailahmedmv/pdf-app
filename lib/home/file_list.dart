import 'package:material_ui/material_ui.dart';

import '../files/recent_files.dart';
import '../words/name_text.dart';
import '../words/words.dart';
import 'file_previews.dart';

/// Recent files, in one or two columns, or as a table where there is room for it.
class SliverFiles extends StatelessWidget {
  const SliverFiles({
    super.key,
    required this.files,
    required this.previews,
    required this.onOpen,
    this.onStar,
    this.onMore,
    this.isTable = false,
  });

  final List<RecentFile> files;
  final FilePreviews previews;
  final ValueChanged<RecentFile> onOpen;

  /// Puts a star on the file, or takes it off. Null for a list to choose from, which has no buttons.
  final ValueChanged<RecentFile>? onStar;

  /// Shows what can be done with the file, beside the [button].
  final void Function(BuildContext button, RecentFile file)? onMore;
  final bool isTable;

  static const _roomForTable = 560.0;
  static const _roomForTwoColumns = 700.0;

  @override
  Widget build(BuildContext context) => SliverLayoutBuilder(
    builder: (context, constraints) {
      final scaler = MediaQuery.textScalerOf(context);
      final width = constraints.crossAxisExtent;
      if (isTable && width >= _roomForTable * scaler.scale(1)) {
        return SliverList.builder(
          itemCount: files.length + 1,
          itemBuilder: (context, index) =>
              index == 0 ? _buildTableHead(context) : _buildTableRow(context, files[index - 1]),
        );
      }
      if (isTable || width < _roomForTwoColumns * scaler.scale(1)) {
        return SliverList.builder(
          itemCount: files.length,
          itemBuilder: (context, index) => _buildTile(context, files[index]),
        );
      }
      return SliverList.builder(
        itemCount: (files.length / 2).ceil(),
        itemBuilder: (context, row) => Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final index in [2 * row, 2 * row + 1])
              Expanded(
                child: index < files.length ? _buildTile(context, files[index]) : const SizedBox.shrink(),
              ),
          ],
        ),
      );
    },
  );

  Widget _buildTile(BuildContext context, RecentFile file) => ListTile(
    key: ValueKey(file.id),
    contentPadding: EdgeInsetsDirectional.only(start: 16, end: onMore == null ? 16 : 4),
    horizontalTitleGap: 14,
    leading: FilePicture(file: file, previews: previews),
    title: _buildName(context, file, maxLines: 2),
    subtitle: Text(
      [
        openedText(context, file.openedAt),
        context.words.apart(formatSize(file.size)),
      ].join(context.words.listGap),
    ),
    trailing: onMore == null
        ? null
        : Row(mainAxisSize: MainAxisSize.min, children: _buildButtons(context, file)),
    onTap: () => onOpen(file),
  );

  /// A limited file has a lock, which only says so. It tells more when the file is open.
  Widget _buildName(BuildContext context, RecentFile file, {int maxLines = 1}) {
    final name = NameText(file.name, maxLines: maxLines);
    if (!file.isLimited) return name;
    return Row(
      spacing: 6,
      children: [
        Flexible(child: name),
        Icon(
          Icons.lock_outline,
          size: 16,
          color: Theme.of(context).colorScheme.onSurfaceVariant,
          semanticLabel: context.words.limitedFile,
        ),
      ],
    );
  }

  List<Widget> _buildButtons(BuildContext context, RecentFile file) => [
    IconButton(
      tooltip: file.isStarred
          ? context.words.unstarFile(context.words.apart(file.name))
          : context.words.starFile(context.words.apart(file.name)),
      isSelected: file.isStarred,
      color: file.isStarred ? Theme.of(context).colorScheme.primary : null,
      icon: const Icon(Icons.star_border),
      selectedIcon: const Icon(Icons.star),
      onPressed: () => onStar?.call(file),
    ),
    Builder(
      builder: (context) => IconButton(
        tooltip: context.words.moreFor(context.words.apart(file.name)),
        icon: const Icon(Icons.more_vert),
        onPressed: () => onMore?.call(context, file),
      ),
    ),
  ];

  Widget _buildTableHead(BuildContext context) => DefaultTextStyle.merge(
    style: Theme.of(context).textTheme.labelMedium,
    child: _buildCells(
      context,
      name: Text(context.words.nameColumn),
      opened: Text(context.words.openedColumn),
      size: Text(context.words.sizeColumn),
      buttons: const [SizedBox(width: 96)],
    ),
  );

  Widget _buildTableRow(BuildContext context, RecentFile file) => Material(
    key: ValueKey(file.id),
    type: MaterialType.transparency,
    child: Container(
      decoration: BoxDecoration(
        border: Border(bottom: BorderSide(color: Theme.of(context).colorScheme.outlineVariant)),
      ),
      child: _buildCells(
        context,
        onTap: () => onOpen(file),
        name: Row(
          spacing: 12,
          children: [
            FilePicture(file: file, previews: previews, width: 26),
            Expanded(child: _buildName(context, file)),
          ],
        ),
        opened: Text(openedText(context, file.openedAt)),
        size: Text(context.words.apart(formatSize(file.size))),
        buttons: _buildButtons(context, file),
      ),
    ),
  );

  Widget _buildCells(
    BuildContext context, {
    VoidCallback? onTap,
    required Widget name,
    required Widget opened,
    required Widget size,
    required List<Widget> buttons,
  }) {
    final scaler = MediaQuery.textScalerOf(context);
    final cells = Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Expanded(child: name),
          const SizedBox(width: 12),
          SizedBox(width: 110 * scaler.scale(1), child: opened),
          SizedBox(width: 76 * scaler.scale(1), child: size),
        ],
      ),
    );
    return Row(
      children: [
        Expanded(
          child: onTap == null
              ? cells
              : MergeSemantics(
                  child: Semantics(
                    button: true,
                    child: InkWell(onTap: onTap, child: cells),
                  ),
                ),
        ),
        ...buttons,
      ],
    );
  }
}

/// The field to find a file by its name.
class FileSearchField extends StatelessWidget {
  const FileSearchField({super.key, required this.controller, this.autofocus = false});
  final TextEditingController controller;
  final bool autofocus;

  @override
  Widget build(BuildContext context) => TextField(
    controller: controller,
    autofocus: autofocus,
    textInputAction: TextInputAction.search,
    decoration: InputDecoration(
      hintText: context.words.searchNames,
      filled: true,
      prefixIcon: const Icon(Icons.search),
      border: const OutlineInputBorder(
        borderRadius: BorderRadius.all(Radius.circular(28)),
        borderSide: BorderSide.none,
      ),
      suffixIcon: ListenableBuilder(
        listenable: controller,
        builder: (context, _) => controller.text.isEmpty
            ? const SizedBox.shrink()
            : IconButton(
                tooltip: context.words.clearSearch,
                icon: const Icon(Icons.close),
                onPressed: controller.clear,
              ),
      ),
    ),
  );
}

String openedText(BuildContext context, DateTime time, {DateTime? now}) {
  final texts = MaterialLocalizations.of(context);
  final today = DateUtils.dateOnly(now ?? DateTime.now());
  final day = DateUtils.dateOnly(time);
  if (day == today) return context.words.today;
  if (day == DateUtils.addDaysToDate(today, -1)) return context.words.yesterday;
  return day.year == today.year ? texts.formatShortMonthDay(day) : texts.formatShortDate(day);
}

String formatSize(int bytes) {
  if (bytes < 1024) return '$bytes B';
  if (bytes < 1024 * 1024) return '${(bytes / 1024).round()} KB';
  return '${(bytes / (1024 * 1024)).toStringAsFixed(1)} MB';
}

import 'package:material_ui/material_ui.dart';

import 'workspace.dart';

/// The open files at the top of a computer's window, with the home screen first.
class FileTabs extends StatelessWidget {
  const FileTabs({super.key, required this.workspace, required this.onOpen});
  final Workspace workspace;

  /// Asks for another file.
  final VoidCallback onOpen;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Material(
      color: colors.surfaceContainerHighest,
      child: SizedBox(
        height: MediaQuery.textScalerOf(context).scale(52).clamp(52, 72),
        child: ListView(
          scrollDirection: Axis.horizontal,
          children: [
            _buildTab(
              context,
              isActive: workspace.active == null,
              onPressed: () => workspace.show(null),
              children: const [Icon(Icons.home_outlined, size: 20), SizedBox(width: 8), Text('Home')],
            ),
            for (final tab in workspace.tabs)
              ListenableBuilder(
                key: ObjectKey(tab),
                listenable: tab.file,
                builder: (context, _) => _buildTab(
                  context,
                  isActive: workspace.active == tab,
                  onPressed: () => workspace.show(tab),
                  onClose: () => workspace.close(tab),
                  closeLabel: 'Close ${tab.file.file.name}',
                  children: [
                    ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 220),
                      child: Text(tab.file.file.name, overflow: TextOverflow.ellipsis),
                    ),
                    if (tab.file.isChanged)
                      Padding(
                        padding: const EdgeInsetsDirectional.only(start: 6),
                        child: Icon(Icons.circle, size: 8, color: colors.primary, semanticLabel: 'Not saved'),
                      ),
                  ],
                ),
              ),
            IconButton(tooltip: 'Open a PDF', icon: const Icon(Icons.add), onPressed: onOpen),
          ],
        ),
      ),
    );
  }

  Widget _buildTab(
    BuildContext context, {
    required bool isActive,
    required VoidCallback onPressed,
    required List<Widget> children,
    VoidCallback? onClose,
    String? closeLabel,
  }) => Padding(
    padding: const EdgeInsetsDirectional.only(start: 4, top: 4),
    child: Material(
      color: isActive ? Theme.of(context).colorScheme.surface : Colors.transparent,
      borderRadius: const BorderRadius.vertical(top: Radius.circular(10)),
      clipBehavior: Clip.antiAlias,
      child: Row(
        children: [
          Semantics(
            selected: isActive,
            button: true,
            child: InkWell(
              onTap: onPressed,
              child: Padding(
                padding: EdgeInsetsDirectional.only(start: 14, end: onClose == null ? 14 : 4),
                child: Row(children: children),
              ),
            ),
          ),
          if (onClose != null)
            IconButton(tooltip: closeLabel, iconSize: 18, icon: const Icon(Icons.close), onPressed: onClose),
        ],
      ),
    ),
  );
}

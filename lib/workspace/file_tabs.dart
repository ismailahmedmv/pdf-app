import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../words/name_text.dart';
import '../words/words.dart';
import 'file_limits.dart';
import 'workspace.dart';

/// The open files at the top of a computer's window, with the home screen first.
class FileTabs extends StatefulWidget {
  const FileTabs({super.key, required this.workspace, required this.onOpen});
  final Workspace workspace;

  /// Asks for another file.
  final VoidCallback onOpen;

  @override
  State<FileTabs> createState() => _FileTabsState();
}

class _FileTabsState extends State<FileTabs> {
  WorkspaceTab? _shown;

  /// Scrolls to the open file when it is another one.
  void _showActive() {
    final active = widget.workspace.active;
    if (active == _shown) return;
    _shown = active;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final tab = active == null ? null : GlobalObjectKey(active).currentContext;
      if (tab == null) return;
      Scrollable.ensureVisible(tab, alignmentPolicy: ScrollPositionAlignmentPolicy.keepVisibleAtEnd);
      Scrollable.ensureVisible(tab, alignmentPolicy: ScrollPositionAlignmentPolicy.keepVisibleAtStart);
    });
  }

  void _showLimits(WorkspaceTab tab) {
    // So that the person sees which file it is about.
    widget.workspace.show(tab);
    if (tab.controller case final controller?) unawaited(showLimits(context, controller));
  }

  @override
  Widget build(BuildContext context) {
    _showActive();
    final workspace = widget.workspace;
    final colors = Theme.of(context).colorScheme;
    return Material(
      color: colors.surfaceContainerHighest,
      child: SizedBox(
        width: double.infinity,
        height: (52 * MediaQuery.textScalerOf(context).scale(1)).clamp(52, 72),
        child: SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              _buildTab(
                context,
                isActive: workspace.active == null,
                onPressed: () => workspace.show(null),
                children: [
                  const Icon(Icons.home_outlined, size: 20),
                  const SizedBox(width: 8),
                  Text(context.words.homeTab),
                ],
              ),
              for (final tab in workspace.tabs)
                ListenableBuilder(
                  key: GlobalObjectKey(tab),
                  listenable: tab.file,
                  builder: (context, _) => _buildTab(
                    context,
                    isActive: workspace.active == tab,
                    onPressed: () => workspace.show(tab),
                    onClose: () => workspace.close(tab),
                    button: LimitsButton(file: tab.file, size: 18, onPressed: () => _showLimits(tab)),
                    closeLabel: context.words.closeNamed(context.words.apart(tab.file.file.name)),
                    children: [
                      ConstrainedBox(
                        constraints: const BoxConstraints(maxWidth: 220),
                        child: NameText(tab.file.file.name),
                      ),
                      if (tab.file.isChanged)
                        Padding(
                          padding: const EdgeInsetsDirectional.only(start: 6),
                          child: Icon(
                            Icons.circle,
                            size: 8,
                            color: colors.primary,
                            semanticLabel: context.words.notSaved,
                          ),
                        ),
                    ],
                  ),
                ),
              IconButton(
                tooltip: context.words.openPdf,
                icon: const Icon(Icons.add),
                onPressed: widget.onOpen,
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTab(
    BuildContext context, {
    required bool isActive,
    required VoidCallback onPressed,
    required List<Widget> children,
    Widget? button,
    VoidCallback? onClose,
    String? closeLabel,
  }) => Padding(
    padding: const EdgeInsetsDirectional.only(start: 4, top: 4),
    child: Material(
      color: isActive ? Theme.of(context).colorScheme.surface : Colors.transparent,
      borderRadius: const BorderRadius.vertical(top: Radius.circular(10)),
      clipBehavior: Clip.antiAlias,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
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
          ?button,
          if (onClose != null)
            IconButton(tooltip: closeLabel, iconSize: 18, icon: const Icon(Icons.close), onPressed: onClose),
        ],
      ),
    ),
  );
}

import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import 'document_tools.dart';

/// All tools in their groups.
class ToolList extends StatelessWidget {
  const ToolList({super.key, required this.onChoose, this.needsOwner, this.showsDescriptions = true});
  final ValueChanged<Tool> onChoose;

  /// Whether a tool asks for the owner password of the open file. Null where no file is open.
  final bool Function(Tool tool)? needsOwner;
  final bool showsDescriptions;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final group in ToolGroup.values) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
            child: Semantics(
              header: true,
              child: Text(
                group.label(context.words),
                style: theme.textTheme.labelLarge?.copyWith(color: theme.colorScheme.onSurfaceVariant),
              ),
            ),
          ),
          for (final tool in allTools)
            if (tool.group == group)
              ListTile(
                leading: Icon(tool.icon, color: theme.colorScheme.primary),
                title: Text(tool.label(context.words)),
                subtitle: showsDescriptions ? Text(tool.description(context.words)) : null,
                trailing: needsOwner?.call(tool) ?? false ? const OwnerLock() : null,
                onTap: () => onChoose(tool),
              ),
        ],
        const SizedBox(height: 12),
      ],
    );
  }
}

/// A small sign on something that asks for the owner password.
class OwnerLock extends StatelessWidget {
  const OwnerLock({super.key});

  @override
  Widget build(BuildContext context) =>
      Icon(Icons.lock_outline, size: 18, semanticLabel: context.words.needsOwnerPassword);
}

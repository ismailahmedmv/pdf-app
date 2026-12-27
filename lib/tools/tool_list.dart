import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import 'document_tools.dart';

/// All tools in their groups.
class ToolList extends StatelessWidget {
  const ToolList({super.key, required this.onChoose, this.showsDescriptions = true});
  final ValueChanged<Tool> onChoose;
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
                onTap: () => onChoose(tool),
              ),
        ],
        const SizedBox(height: 12),
      ],
    );
  }
}

import 'package:material_ui/material_ui.dart';

import '../files/file_service.dart';
import 'ink_color.dart';
import 'placed_item.dart';
import 'sign_session.dart';

/// What the tools ask the screen to do.
class SignActions {
  const SignActions({
    required this.chooseTool,
    required this.stepField,
    required this.save,
    required this.share,
  });
  final void Function(SignTool tool) chooseTool;
  final void Function(int step) stepField;
  final VoidCallback save;

  /// Gets the place of the button, which the share sheet points at on iPad.
  final void Function(BuildContext button) share;
}

extension SignToolLook on SignTool {
  String get label => switch (this) {
    SignTool.text => 'Text',
    SignTool.tick => 'Tick',
    SignTool.cross => 'Cross',
    SignTool.date => 'Date',
    SignTool.signature => 'Sign',
  };

  IconData get icon => switch (this) {
    SignTool.text => Icons.text_fields,
    SignTool.tick => Icons.check,
    SignTool.cross => Icons.close,
    SignTool.date => Icons.today_outlined,
    SignTool.signature => Icons.draw_outlined,
  };

  String get tooltip => switch (this) {
    SignTool.text => 'Add text',
    SignTool.tick => 'Add ticks',
    SignTool.cross => 'Add crosses',
    SignTool.date => 'Add the date',
    SignTool.signature => 'Add a signature',
  };

  String get hint => switch (this) {
    SignTool.text => 'Tap the page where the text goes',
    SignTool.tick => 'Tap the page to add ticks',
    SignTool.cross => 'Tap the page to add crosses',
    SignTool.date => 'Tap the page where the date goes',
    SignTool.signature => 'Tap the page where the signature goes',
  };
}

/// The bar at the bottom of a phone screen.
class ToolBar extends StatelessWidget {
  const ToolBar({super.key, required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    // The keyboard leaves little room, so only what helps with typing stays.
    final isTyping = MediaQuery.viewInsetsOf(context).bottom > 0;
    final options = _options();
    return Material(
      color: colors.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ?options,
            if (options != null && !isTyping) const Divider(height: 1),
            if (!isTyping)
              Row(
                children: [
                  for (final tool in SignTool.values)
                    Expanded(
                      child: _ToolButton(
                        tool: tool,
                        isChosen: session.tool == tool,
                        onPressed: () => actions.chooseTool(tool),
                      ),
                    ),
                ],
              ),
          ],
        ),
      ),
    );
  }

  Widget? _options() {
    if (session.activeField != null) return FieldSteps(session: session, actions: actions);
    if (session.selected != null || session.tool != null) {
      return StyleOptions(session: session, isCompact: true);
    }
    return null;
  }
}

class _ToolButton extends StatelessWidget {
  const _ToolButton({required this.tool, required this.isChosen, required this.onPressed});
  final SignTool tool;
  final bool isChosen;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final color = isChosen ? colors.onSecondaryContainer : colors.onSurfaceVariant;
    return Semantics(
      button: true,
      selected: isChosen,
      label: tool.tooltip,
      excludeSemantics: true,
      onTap: onPressed,
      child: Tooltip(
        message: tool.tooltip,
        child: InkWell(
          onTap: onPressed,
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 2),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
                  decoration: ShapeDecoration(
                    shape: const StadiumBorder(),
                    color: isChosen ? colors.secondaryContainer : null,
                  ),
                  child: Icon(tool.icon, color: color),
                ),
                const SizedBox(height: 2),
                FittedBox(
                  fit: BoxFit.scaleDown,
                  child: Text(
                    tool.label,
                    maxLines: 1,
                    style: Theme.of(context).textTheme.labelMedium?.copyWith(color: color),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// The tools at the side of a wide screen.
class ToolPanel extends StatelessWidget {
  const ToolPanel({super.key, required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  static const width = 264.0;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final heading = Theme.of(context).textTheme.titleSmall?.copyWith(color: colors.onSurfaceVariant);
    final showsStyle = session.selected != null || session.tool != null;
    return Material(
      color: colors.surfaceContainerLow,
      child: SafeArea(
        left: false,
        child: SizedBox(
          width: width,
          child: Column(
            children: [
              Expanded(
                child: ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Text('Add to the page', style: heading),
                    const SizedBox(height: 8),
                    for (final tool in SignTool.values)
                      ListTile(
                        contentPadding: const EdgeInsets.symmetric(horizontal: 12),
                        shape: const RoundedRectangleBorder(
                          borderRadius: BorderRadius.all(Radius.circular(12)),
                        ),
                        selected: session.tool == tool,
                        selectedTileColor: colors.secondaryContainer,
                        selectedColor: colors.onSecondaryContainer,
                        leading: Icon(tool.icon),
                        title: Text(tool == SignTool.signature ? 'Signature' : tool.label),
                        onTap: () => actions.chooseTool(tool),
                      ),
                    if (showsStyle) ...[
                      const Divider(height: 32),
                      Text(session.selected == null ? 'Look' : 'Selected item', style: heading),
                      const SizedBox(height: 8),
                      StyleOptions(session: session, isCompact: false),
                    ],
                    if (session.editableFields.isNotEmpty) ...[
                      const Divider(height: 32),
                      Text('Form fields', style: heading),
                      FieldSteps(session: session, actions: actions),
                    ],
                  ],
                ),
              ),
              const Divider(height: 1),
              // Outside the list, so that saving never has to be looked for.
              Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    FilledButton.icon(
                      onPressed: actions.save,
                      icon: const Icon(Icons.download),
                      label: const Text('Save a copy'),
                    ),
                    if (fileService.canShare) ...[
                      const SizedBox(height: 8),
                      Builder(
                        builder: (button) => OutlinedButton.icon(
                          onPressed: () => actions.share(button),
                          icon: const Icon(Icons.share_outlined),
                          label: const Text('Share'),
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Moves through the form fields one by one.
class FieldSteps extends StatelessWidget {
  const FieldSteps({super.key, required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  @override
  Widget build(BuildContext context) {
    final number = session.activeFieldNumber;
    final count = session.editableFields.length;
    return Row(
      children: [
        IconButton(
          tooltip: 'Previous field',
          onPressed: number != null && number > 1 ? () => actions.stepField(-1) : null,
          icon: const Icon(Icons.keyboard_arrow_up),
        ),
        IconButton(
          tooltip: 'Next field',
          onPressed: number == null || number < count ? () => actions.stepField(1) : null,
          icon: const Icon(Icons.keyboard_arrow_down),
        ),
        const SizedBox(width: 4),
        Expanded(
          child: Text(
            number == null ? '$count to fill in' : '$number of $count',
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        ),
        if (number != null)
          TextButton(onPressed: () => session.activateField(null), child: const Text('Done')),
      ],
    );
  }
}

/// Colour, text size, and what can be done with the selected item.
class StyleOptions extends StatelessWidget {
  const StyleOptions({super.key, required this.session, required this.isCompact});
  final SignSession session;

  /// One row for a phone, or sections for the side panel.
  final bool isCompact;

  @override
  Widget build(BuildContext context) {
    final item = session.selected;
    final tool = session.tool;
    final hasSize = item is TextItem || tool == SignTool.text || tool == SignTool.date;
    final hasInk = item != null
        ? item.ink != null
        : tool != SignTool.signature || session.signature?.ink != null;
    final size = [
      IconButton(
        tooltip: 'Smaller text',
        onPressed: session.fontSize > TextItem.minFontSize
            ? () => session.setFontSize(session.fontSize - 1)
            : null,
        icon: const Icon(Icons.text_decrease),
      ),
      Semantics(
        label: 'Text size ${session.fontSize.round()}',
        excludeSemantics: true,
        child: Text('${session.fontSize.round()}'),
      ),
      IconButton(
        tooltip: 'Larger text',
        onPressed: session.fontSize < TextItem.maxFontSize
            ? () => session.setFontSize(session.fontSize + 1)
            : null,
        icon: const Icon(Icons.text_increase),
      ),
    ];
    final actions = [
      if (item is TextItem)
        session.editing != null
            ? IconButton(
                tooltip: 'Finish typing',
                onPressed: session.finishEditing,
                icon: const Icon(Icons.check),
              )
            : IconButton(
                tooltip: 'Edit text',
                onPressed: () => session.startEditing(item.id),
                icon: const Icon(Icons.edit_outlined),
              ),
      if (item != null)
        IconButton(
          tooltip: 'Delete',
          onPressed: session.deleteSelected,
          icon: const Icon(Icons.delete_outline),
        ),
    ];
    if (isCompact) {
      return ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 48),
        child: Row(
          children: [
            const SizedBox(width: 4),
            if (hasInk) _InkMenu(session: session),
            if (hasSize) ...size,
            const Spacer(),
            ...actions,
            if (tool != null)
              IconButton(
                tooltip: 'Done',
                onPressed: () => session.chooseTool(null),
                icon: const Icon(Icons.check),
              ),
            const SizedBox(width: 4),
          ],
        ),
      );
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (hasInk) InkRow(chosen: session.ink, onChosen: session.setInk),
        if (hasSize) Row(children: size),
        if (actions.isNotEmpty) Row(children: actions),
        if (tool != null) TextButton(onPressed: () => session.chooseTool(null), child: const Text('Done')),
      ],
    );
  }
}

class InkDot extends StatelessWidget {
  const InkDot({super.key, required this.ink, this.isChosen = false});
  final InkColor ink;
  final bool isChosen;

  @override
  Widget build(BuildContext context) => Container(
    width: 26,
    height: 26,
    decoration: BoxDecoration(
      color: ink.color,
      shape: BoxShape.circle,
      // A light ring keeps black ink visible in the dark theme.
      border: Border.all(color: Theme.of(context).colorScheme.outline, width: 1.5),
    ),
    child: isChosen ? const Icon(Icons.check, size: 16, color: Colors.white) : null,
  );
}

class InkRow extends StatelessWidget {
  const InkRow({super.key, required this.chosen, required this.onChosen});
  final InkColor chosen;
  final ValueChanged<InkColor> onChosen;

  @override
  Widget build(BuildContext context) => Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      for (final ink in InkColor.values)
        IconButton(
          tooltip: '${ink.label} ink',
          isSelected: ink == chosen,
          onPressed: () => onChosen(ink),
          icon: InkDot(ink: ink, isChosen: ink == chosen),
        ),
    ],
  );
}

class _InkMenu extends StatelessWidget {
  const _InkMenu({required this.session});
  final SignSession session;

  @override
  Widget build(BuildContext context) => PopupMenuButton<InkColor>(
    tooltip: 'Ink colour',
    icon: InkDot(ink: session.ink),
    // Keeps the keyboard up while typing.
    requestFocus: false,
    onSelected: session.setInk,
    itemBuilder: (context) => [
      for (final ink in InkColor.values)
        PopupMenuItem(
          value: ink,
          child: Row(
            children: [
              InkDot(ink: ink, isChosen: ink == session.ink),
              const SizedBox(width: 12),
              Text(ink.label),
            ],
          ),
        ),
    ],
  );
}

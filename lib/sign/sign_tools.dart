import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import 'field_text.dart';
import 'ink_color.dart';
import 'placed_item.dart';
import 'sign_session.dart';

/// What the tools ask the screen to do.
class SignActions {
  const SignActions({
    required this.chooseTool,
    required this.stepField,
    required this.placeText,
    required this.changeSignature,
    required this.moveToPage,
    required this.repeat,
  });
  final void Function(SignTool tool) chooseTool;
  final void Function(int step) stepField;

  /// Moves what is typed in a field onto the page.
  final void Function(PdfField field) placeText;
  final VoidCallback changeSignature;

  /// These ask where to. Null in a file with one page.
  final VoidCallback? moveToPage;
  final VoidCallback? repeat;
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

/// The bar at the bottom of a phone and a tablet.
class SignBar extends StatelessWidget {
  const SignBar({super.key, required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  @override
  Widget build(BuildContext context) {
    // The keyboard leaves little room, so only what helps with typing stays.
    final isTyping = MediaQuery.viewInsetsOf(context).bottom > 0;
    final isPhone = ScreenKind.of(context) == ScreenKind.phone;
    final field = session.activeField;
    final hasStyle = session.selected != null || session.tool != null;
    return Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (field != null) ...[
              if (!isTyping)
                if (scriptForPage(session.textOf(field)) case final script?)
                  Padding(
                    padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
                    child: _ScriptNote(
                      script: script,
                      isInBar: true,
                      onPlace: () => actions.placeText(field),
                    ),
                  ),
              FieldSteps(session: session, actions: actions, isInBar: true, isTyping: isTyping),
            ] else if (hasStyle)
              _StyleRow(session: session, actions: actions),
            if (!isTyping) ...[
              if (field != null || hasStyle) const Divider(height: 1),
              if (isPhone)
                Row(
                  children: [
                    for (final tool in SignTool.values)
                      Expanded(
                        child: _ToolButton(
                          tool: tool,
                          isChosen: session.shownTool == tool,
                          onPressed: () => actions.chooseTool(tool),
                        ),
                      ),
                  ],
                )
              else
                Padding(
                  padding: const EdgeInsets.all(8),
                  child: Wrap(
                    alignment: WrapAlignment.center,
                    spacing: 8,
                    children: [
                      for (final tool in SignTool.values)
                        _WideToolButton(
                          tool: tool,
                          isChosen: session.shownTool == tool,
                          onPressed: () => actions.chooseTool(tool),
                        ),
                    ],
                  ),
                ),
            ],
          ],
        ),
      ),
    );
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

/// With its name beside the picture, where a tablet has the room.
class _WideToolButton extends StatelessWidget {
  const _WideToolButton({required this.tool, required this.isChosen, required this.onPressed});
  final SignTool tool;
  final bool isChosen;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Semantics(
      selected: isChosen,
      child: Tooltip(
        message: tool.tooltip,
        child: TextButton.icon(
          onPressed: onPressed,
          style: TextButton.styleFrom(
            foregroundColor: isChosen ? colors.onSecondaryContainer : colors.onSurface,
            backgroundColor: isChosen ? colors.secondaryContainer : null,
          ),
          icon: Icon(tool.icon),
          label: Text(tool.label),
        ),
      ),
    );
  }
}

/// The tools in the panel of a computer.
class SignPanel extends StatelessWidget {
  const SignPanel({super.key, required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final field = session.activeField;
    final hasStyle = session.selected != null || session.tool != null;
    final script = field == null ? null : scriptForPage(session.textOf(field));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final tool in SignTool.values)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8),
            // Its own surface, or else the colour of the chosen one would stay in sight while the panel scrolls.
            child: Material(
              type: MaterialType.transparency,
              child: ListTile(
                contentPadding: const EdgeInsets.symmetric(horizontal: 16),
                minTileHeight: 48,
                shape: const StadiumBorder(),
                selected: session.shownTool == tool,
                selectedTileColor: colors.secondaryContainer,
                selectedColor: colors.onSecondaryContainer,
                leading: Icon(tool.icon),
                title: Text(tool.label),
                onTap: () => actions.chooseTool(tool),
              ),
            ),
          ),
        if (field != null && script != null) ...[
          const Divider(height: 32, indent: 16, endIndent: 16),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: _ScriptNote(script: script, onPlace: () => actions.placeText(field)),
          ),
        ],
        if (hasStyle) ...[
          const Divider(height: 32, indent: 16, endIndent: 16),
          _StyleSection(session: session, actions: actions),
        ],
        if (session.editableFields.isNotEmpty) ...[
          const Divider(height: 32, indent: 16, endIndent: 16),
          FieldSteps(session: session, actions: actions),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}

String _scriptTitle(String script) =>
    script.isEmpty ? 'This text goes on top of the field' : '$script goes on top of this field';

/// Says that a field cannot show what is typed in it, with a way to put it on the page.
class _ScriptNote extends StatelessWidget {
  const _ScriptNote({required this.script, required this.onPlace, this.isInBar = false});

  /// From [scriptForPage].
  final String script;
  final VoidCallback onPlace;

  /// The pages need most of the room above a bar. The words can then be scrolled.
  final bool isInBar;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final letters = script.isEmpty ? 'these' : script;
    final words = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(_scriptTitle(script), style: theme.textTheme.titleSmall),
        const SizedBox(height: 4),
        Text(
          'This form field cannot show $letters letters, so your words are placed over it. '
          'The field under them stays empty.',
          style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
        ),
      ],
    );
    final button = FilledButton(onPressed: onPlace, child: const Text('Place it'));
    if (!isInBar) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [words, const SizedBox(height: 12), button],
      );
    }
    final short = ConstrainedBox(
      constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.3),
      child: SingleChildScrollView(child: words),
    );
    return ScreenKind.of(context) != ScreenKind.phone
        ? Row(
            children: [
              Expanded(child: short),
              const SizedBox(width: 16),
              button,
            ],
          )
        : Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [short, const SizedBox(height: 8), button],
          );
  }
}

/// Moves through the form fields one by one.
class FieldSteps extends StatelessWidget {
  const FieldSteps({
    super.key,
    required this.session,
    required this.actions,
    this.isInBar = false,
    this.isTyping = false,
  });
  final SignSession session;
  final SignActions actions;
  final bool isInBar;

  /// Whether the keyboard is on the screen, so that this row is all there is room for.
  final bool isTyping;

  @override
  Widget build(BuildContext context) {
    final field = session.activeField;
    final number = session.activeFieldNumber;
    final count = session.editableFields.length;
    final script = field == null || !isTyping ? null : scriptForPage(session.textOf(field));
    return LayoutBuilder(
      builder: (context, constraints) {
        // The button matters more than the words where not both fit.
        final hasRoom = constraints.maxWidth > MediaQuery.textScalerOf(context).scale(220) + 100;
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 4),
          child: Row(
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
              if (script == null)
                Expanded(
                  child: _FieldPlace(
                    label: field == null ? '' : fieldLabel(field),
                    place: number == null ? '$count to fill in' : '$number of $count',
                  ),
                )
              else if (hasRoom)
                Expanded(child: Text(_scriptTitle(script), maxLines: 2, overflow: TextOverflow.ellipsis)),
              if (script != null)
                Flexible(
                  flex: hasRoom ? 0 : 1,
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: FilledButton(
                      onPressed: () => actions.placeText(field!),
                      child: const FittedBox(fit: BoxFit.scaleDown, child: Text('Place it')),
                    ),
                  ),
                )
              else if (isInBar && field?.kind == PdfFieldKind.text)
                IconButton(
                  tooltip: 'Hide the keyboard',
                  onPressed: () => session.activateField(null),
                  icon: const Icon(Icons.keyboard_hide_outlined),
                ),
            ],
          ),
        );
      },
    );
  }
}

/// `Full name, 1 of 6`, where a long name gives way to the numbers.
class _FieldPlace extends StatelessWidget {
  const _FieldPlace({required this.label, required this.place});
  final String label;
  final String place;

  @override
  Widget build(BuildContext context) => MergeSemantics(
    child: LayoutBuilder(
      builder: (context, constraints) => Row(
        children: [
          if (label.isNotEmpty) Flexible(child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis)),
          ConstrainedBox(
            constraints: BoxConstraints(maxWidth: constraints.maxWidth),
            child: Text(label.isEmpty ? place : ', $place', maxLines: 1, overflow: TextOverflow.ellipsis),
          ),
        ],
      ),
    ),
  );
}

/// Whether [setInk] and the size buttons have something to work on.
({bool ink, bool size}) _stylesOf(SignSession session) {
  final item = session.selected;
  final tool = session.tool;
  return (
    ink: item != null ? item.ink != null : tool != SignTool.signature || session.signature?.ink != null,
    size: item is TextItem || tool == SignTool.text || tool == SignTool.date,
  );
}

List<Widget> _sizeButtons(SignSession session) => [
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

/// What can be done with the selected item on other pages.
List<({IconData icon, String label, VoidCallback action})> _pageActions(
  SignSession session,
  SignActions actions,
) => [
  if (session.selected != null && session.editing == null) ...[
    if (actions.moveToPage case final move?)
      (icon: Icons.drive_file_move_outlined, label: 'Move to another page…', action: move),
    if (actions.repeat case final repeat?)
      (icon: Icons.copy_all_outlined, label: 'Repeat on other pages…', action: repeat),
  ],
];

/// What can be done with the selected item, or the way to stop adding more.
///
/// Another tap on a text also edits it, so [canEditText] is off where there is too little room.
List<Widget> _itemButtons(SignSession session, SignActions actions, {bool canEditText = true}) {
  final item = session.selected;
  return [
    if (item is TextItem && session.editing != null)
      IconButton(tooltip: 'Finish typing', onPressed: session.finishEditing, icon: const Icon(Icons.check))
    else if (item is TextItem && canEditText)
      IconButton(
        tooltip: 'Edit text',
        onPressed: () => session.startEditing(item.id),
        icon: const Icon(Icons.edit_outlined),
      ),
    if (item is SignatureItem)
      IconButton(
        tooltip: 'Change the signature',
        onPressed: actions.changeSignature,
        icon: const Icon(Icons.edit_outlined),
      ),
    if (item != null)
      IconButton(tooltip: 'Delete', onPressed: session.deleteSelected, icon: const Icon(Icons.delete_outline))
    else
      IconButton(
        tooltip: 'Stop adding',
        onPressed: () => session.chooseTool(null),
        icon: const Icon(Icons.check),
      ),
  ];
}

/// Colour, text size and more, in the bar of a phone and a tablet.
class _StyleRow extends StatelessWidget {
  const _StyleRow({required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final (:ink, :size) = _stylesOf(session);
      final buttons = _itemButtons(session, actions);
      final number = MediaQuery.textScalerOf(context).scale(28);
      final others = _pageActions(session, actions);
      bool fits({required int colors}) {
        final count = (ink ? colors : 0) + (size ? 2 : 0) + buttons.length + (others.isEmpty ? 0 : 1);
        return 48 * count + (size ? number : 0) + 8 <= constraints.maxWidth;
      }

      final canEditText = fits(colors: 1);
      return Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4),
        child: Row(
          children: [
            if (ink)
              fits(colors: InkColor.values.length)
                  ? InkRow(chosen: session.ink, onChosen: session.setInk)
                  : _InkMenu(session: session),
            const Spacer(),
            if (size) ..._sizeButtons(session),
            ...canEditText ? buttons : _itemButtons(session, actions, canEditText: false),
            if (others.isNotEmpty)
              PopupMenuButton<VoidCallback>(
                tooltip: 'More for this item',
                onSelected: (action) => action(),
                itemBuilder: (context) => [
                  for (final (:icon, :label, :action) in [
                    if (!canEditText)
                      (
                        icon: Icons.edit_outlined,
                        label: 'Edit text',
                        action: () => session.startEditing(session.selected!.id),
                      ),
                    ...others,
                  ])
                    PopupMenuItem(
                      value: action,
                      child: Row(
                        spacing: 12,
                        children: [
                          Icon(icon),
                          Expanded(child: Text(label)),
                        ],
                      ),
                    ),
                ],
              ),
          ],
        ),
      );
    },
  );
}

/// The same in the panel of a computer.
class _StyleSection extends StatelessWidget {
  const _StyleSection({required this.session, required this.actions});
  final SignSession session;
  final SignActions actions;

  @override
  Widget build(BuildContext context) {
    final (:ink, :size) = _stylesOf(session);
    return Padding(
      padding: const EdgeInsetsDirectional.only(start: 16, end: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            alignment: WrapAlignment.spaceBetween,
            children: [
              if (ink) InkRow(chosen: session.ink, onChosen: session.setInk),
              Row(mainAxisSize: MainAxisSize.min, children: _itemButtons(session, actions)),
            ],
          ),
          if (size)
            Row(
              children: [
                const Expanded(child: Text('Text size')),
                ..._sizeButtons(session),
              ],
            ),
          for (final (:icon, :label, :action) in _pageActions(session, actions))
            Padding(
              padding: const EdgeInsetsDirectional.only(top: 8, end: 8),
              child: SizedBox(
                width: double.infinity,
                child: OutlinedButton.icon(onPressed: action, icon: Icon(icon), label: Text(label)),
              ),
            ),
        ],
      ),
    );
  }
}

/// A light ring keeps black ink visible in the dark theme.
class InkDot extends StatelessWidget {
  const InkDot({super.key, required this.ink, this.isChosen = false});
  final InkColor ink;
  final bool isChosen;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(color: isChosen ? colors.primary : Colors.transparent, width: 2.5),
      ),
      child: Container(
        width: 26,
        height: 26,
        decoration: BoxDecoration(
          color: ink.color,
          shape: BoxShape.circle,
          border: Border.all(color: colors.outline),
        ),
      ),
    );
  }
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
          padding: EdgeInsets.zero,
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
    padding: EdgeInsets.zero,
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

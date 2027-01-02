import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../tools/menu_above_keyboard.dart';
import '../words/words.dart';
import 'details_button.dart';
import 'details_store.dart';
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
    required this.toolFocus,
    required this.itemFocus,
  });
  final void Function(SignTool tool) chooseTool;
  final void Function(int step) stepField;

  /// Moves what is typed in a field onto the page.
  final void Function(PdfField field) placeText;
  final VoidCallback changeSignature;

  /// These ask where to. Null in a file with one page.
  final VoidCallback? moveToPage;
  final VoidCallback? repeat;

  /// For the button of each tool, and around the buttons for what is selected. So the keys can go there from the pages.
  final Map<SignTool, FocusNode> toolFocus;
  final FocusNode itemFocus;
}

extension SignToolLook on SignTool {
  String label(Words words) => switch (this) {
    SignTool.text => words.quickText,
    SignTool.tick => words.signTick,
    SignTool.cross => words.signCross,
    SignTool.date => words.signDate,
    SignTool.signature => words.signSignature,
  };

  IconData get icon => switch (this) {
    SignTool.text => Icons.text_fields,
    SignTool.tick => Icons.check,
    SignTool.cross => Icons.close,
    SignTool.date => Icons.today_outlined,
    SignTool.signature => Icons.draw_outlined,
  };

  String tooltip(Words words) => switch (this) {
    SignTool.text => words.addText,
    SignTool.tick => words.addTicks,
    SignTool.cross => words.addCrosses,
    SignTool.date => words.addDate,
    SignTool.signature => words.addSignature,
  };

  String hint(Words words) => switch (this) {
    SignTool.text => words.textHint,
    SignTool.tick => words.ticksHint,
    SignTool.cross => words.crossesHint,
    SignTool.date => words.dateHint,
    SignTool.signature => words.signatureHint,
  };
}

/// Around the button that has the keys. The light colour that a system button gets then does not show on a chosen one.
BorderSide _focusRing(BuildContext context, {required bool hasFocus}) =>
    hasFocus ? BorderSide(color: Theme.of(context).colorScheme.primary, width: 2.5) : BorderSide.none;

WidgetStateProperty<BorderSide> _focusRings(BuildContext context) => WidgetStateProperty.resolveWith(
  (states) => _focusRing(context, hasFocus: states.contains(WidgetState.focused)),
);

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
              _ItemButtons(
                focus: actions.itemFocus,
                child: _StyleRow(session: session, actions: actions),
              ),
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
                          focus: actions.toolFocus[tool]!,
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
                          focus: actions.toolFocus[tool]!,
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

/// Around the buttons for what is selected or placed next. The keys go to the first of them.
class _ItemButtons extends StatelessWidget {
  const _ItemButtons({required this.focus, required this.child});
  final FocusNode focus;
  final Widget child;

  @override
  Widget build(BuildContext context) => Focus(
    focusNode: focus,
    canRequestFocus: false,
    skipTraversal: true,
    includeSemantics: false,
    child: child,
  );
}

class _ToolButton extends StatelessWidget {
  const _ToolButton({
    required this.tool,
    required this.isChosen,
    required this.focus,
    required this.onPressed,
  });
  final SignTool tool;
  final bool isChosen;
  final FocusNode focus;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final color = isChosen ? colors.onSecondaryContainer : colors.onSurfaceVariant;
    return Semantics(
      button: true,
      selected: isChosen,
      label: tool.tooltip(context.words),
      excludeSemantics: true,
      onTap: onPressed,
      child: Tooltip(
        message: tool.tooltip(context.words),
        child: InkWell(
          focusNode: focus,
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
                    tool.label(context.words),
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
  const _WideToolButton({
    required this.tool,
    required this.isChosen,
    required this.focus,
    required this.onPressed,
  });
  final SignTool tool;
  final bool isChosen;
  final FocusNode focus;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Semantics(
      selected: isChosen,
      child: Tooltip(
        message: tool.tooltip(context.words),
        child: TextButton.icon(
          focusNode: focus,
          onPressed: onPressed,
          style: TextButton.styleFrom(
            foregroundColor: isChosen ? colors.onSecondaryContainer : colors.onSurface,
            backgroundColor: isChosen ? colors.secondaryContainer : null,
          ).copyWith(side: _focusRings(context)),
          icon: Icon(tool.icon),
          label: Text(tool.label(context.words)),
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
              child: ListenableBuilder(
                listenable: actions.toolFocus[tool]!,
                builder: (context, child) => DecoratedBox(
                  position: DecorationPosition.foreground,
                  decoration: ShapeDecoration(
                    shape: StadiumBorder(
                      side: _focusRing(context, hasFocus: actions.toolFocus[tool]!.hasFocus),
                    ),
                  ),
                  child: child,
                ),
                child: ListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 16),
                  minTileHeight: 48,
                  shape: const StadiumBorder(),
                  selected: session.shownTool == tool,
                  selectedTileColor: colors.secondaryContainer,
                  selectedColor: colors.onSecondaryContainer,
                  leading: Icon(tool.icon),
                  title: Text(tool.label(context.words)),
                  focusNode: actions.toolFocus[tool],
                  onTap: () => actions.chooseTool(tool),
                ),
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
          _ItemButtons(
            focus: actions.itemFocus,
            child: _StyleSection(session: session, actions: actions),
          ),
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
    final text = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(context.words.overFieldTitle(script), style: theme.textTheme.titleSmall),
        const SizedBox(height: 4),
        Text(
          context.words.overFieldText(script),
          style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
        ),
      ],
    );
    final button = FilledButton(onPressed: onPlace, child: Text(context.words.placeIt));
    if (!isInBar) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [text, const SizedBox(height: 12), button],
      );
    }
    final short = ConstrainedBox(
      constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.3),
      child: SingleChildScrollView(child: text),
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
    final words = context.words;
    final field = session.activeField;
    final number = session.activeFieldNumber;
    final count = session.editableFields.length;
    final script = field == null || !isTyping ? null : scriptForPage(session.textOf(field));
    return LayoutBuilder(
      builder: (context, constraints) {
        // The button matters more than the words where not both fit.
        final hasRoom = constraints.maxWidth > 220 * MediaQuery.textScalerOf(context).scale(1) + 100;
        return Padding(
          padding: const EdgeInsets.symmetric(horizontal: 4),
          child: Row(
            children: [
              IconButton(
                tooltip: words.previousField,
                onPressed: number != null && number > 1 ? () => actions.stepField(-1) : null,
                icon: const Icon(Icons.keyboard_arrow_up),
              ),
              IconButton(
                tooltip: words.nextField,
                onPressed: number == null || number < count ? () => actions.stepField(1) : null,
                icon: const Icon(Icons.keyboard_arrow_down),
              ),
              const SizedBox(width: 4),
              if (script == null)
                Expanded(
                  child: _FieldPlace(
                    label: field == null ? '' : words.apart(fieldLabel(field)),
                    place: number == null ? words.fieldsToFill(count) : words.fieldOf(number, count),
                  ),
                )
              else if (hasRoom)
                Expanded(
                  child: Text(words.overFieldTitle(script), maxLines: 2, overflow: TextOverflow.ellipsis),
                ),
              if (script != null)
                Flexible(
                  flex: hasRoom ? 0 : 1,
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: FilledButton(
                      onPressed: () => actions.placeText(field!),
                      child: FittedBox(fit: BoxFit.scaleDown, child: Text(words.placeIt)),
                    ),
                  ),
                )
              else if (field?.kind == PdfFieldKind.text) ...[
                DetailsButton(session: session),
                // Every system has its own way to hide the keyboard, and the name of the field matters more.
                if (isInBar && (hasRoom || !detailsStore.isAvailable))
                  IconButton(
                    tooltip: words.hideKeyboard,
                    onPressed: () => session.activateField(null),
                    icon: const Icon(Icons.keyboard_hide_outlined),
                  ),
              ],
            ],
          ),
        );
      },
    );
  }
}

/// `Full name, 1 of 6`, where a long name gives way to the numbers. When only a letter or two of it would be left, there
/// are only the numbers.
class _FieldPlace extends StatelessWidget {
  const _FieldPlace({required this.label, required this.place});
  final String label;
  final String place;

  @override
  Widget build(BuildContext context) => MergeSemantics(
    child: LayoutBuilder(
      builder: (context, constraints) {
        final scaler = MediaQuery.textScalerOf(context);
        final ending = '${context.words.listGap}$place';
        final numbers = TextPainter(
          text: TextSpan(text: ending, style: DefaultTextStyle.of(context).style),
          textDirection: Directionality.of(context),
          textScaler: scaler,
        )..layout();
        final hasName = label.isNotEmpty && constraints.maxWidth - numbers.width > 36 * scaler.scale(1);
        numbers.dispose();
        return Row(
          children: [
            if (hasName) Flexible(child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis)),
            ConstrainedBox(
              constraints: BoxConstraints(maxWidth: constraints.maxWidth),
              child: Text(
                hasName ? ending : place,
                semanticsLabel: hasName || label.isEmpty ? null : '$label$ending',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        );
      },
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

List<Widget> _sizeButtons(Words words, SignSession session) => [
  IconButton(
    tooltip: words.smallerText,
    onPressed: session.fontSize > TextItem.minFontSize
        ? () => session.setFontSize(session.fontSize - 1)
        : null,
    icon: const Icon(Icons.text_decrease),
  ),
  Semantics(
    label: words.textSizeOf(session.fontSize.round()),
    excludeSemantics: true,
    child: Text('${session.fontSize.round()}'),
  ),
  IconButton(
    tooltip: words.largerText,
    onPressed: session.fontSize < TextItem.maxFontSize
        ? () => session.setFontSize(session.fontSize + 1)
        : null,
    icon: const Icon(Icons.text_increase),
  ),
];

/// What can be done with the selected item on other pages.
List<({IconData icon, String label, VoidCallback action})> _pageActions(
  Words words,
  SignSession session,
  SignActions actions,
) => [
  if (session.selected != null && session.editing == null) ...[
    if (actions.moveToPage case final move?)
      (icon: Icons.drive_file_move_outlined, label: '${words.moveToPage}…', action: move),
    if (actions.repeat case final repeat?)
      (icon: Icons.copy_all_outlined, label: '${words.repeatOnPages}…', action: repeat),
  ],
];

/// What can be done with the selected item, or the way to stop adding more.
///
/// Another tap on a text also edits it, so [canEditText] is off where there is too little room.
List<Widget> _itemButtons(Words words, SignSession session, SignActions actions, {bool canEditText = true}) {
  final item = session.selected;
  return [
    if (item is TextItem && session.editing != null) ...[
      if (detailsStore.isAvailable && canEditText) DetailsButton(session: session),
      IconButton(
        tooltip: words.finishTyping,
        onPressed: session.finishEditing,
        icon: const Icon(Icons.check),
      ),
    ] else if (item is TextItem && canEditText)
      IconButton(
        tooltip: words.editText,
        onPressed: () => session.startEditing(item.id),
        icon: const Icon(Icons.edit_outlined),
      ),
    if (item is SignatureItem)
      IconButton(
        tooltip: words.changeSignature,
        onPressed: actions.changeSignature,
        icon: const Icon(Icons.edit_outlined),
      ),
    if (item != null)
      IconButton(
        tooltip: words.delete,
        onPressed: session.deleteSelected,
        icon: const Icon(Icons.delete_outline),
      )
    else
      IconButton(
        tooltip: words.stopAdding,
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
      final buttons = _itemButtons(context.words, session, actions);
      final number = 28 * MediaQuery.textScalerOf(context).scale(1);
      final others = _pageActions(context.words, session, actions);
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
            if (size) ..._sizeButtons(context.words, session),
            ...canEditText ? buttons : _itemButtons(context.words, session, actions, canEditText: false),
            if (others.isNotEmpty)
              PopupMenuButton<VoidCallback>(
                tooltip: context.words.itemMore,
                onSelected: (action) => action(),
                itemBuilder: (context) => [
                  for (final (:icon, :label, :action) in [
                    if (!canEditText)
                      (
                        icon: Icons.edit_outlined,
                        label: context.words.editText,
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
              Row(mainAxisSize: MainAxisSize.min, children: _itemButtons(context.words, session, actions)),
            ],
          ),
          if (size)
            Row(
              children: [
                Expanded(child: Text(context.words.textSize)),
                ..._sizeButtons(context.words, session),
              ],
            ),
          for (final (:icon, :label, :action) in _pageActions(context.words, session, actions))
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
          tooltip: context.words.inkNamed(ink.name),
          // Large enough for the ring around the one that has the keys to stay clear of the ring of the chosen one.
          style: const ButtonStyle(
            padding: WidgetStatePropertyAll(EdgeInsets.zero),
            fixedSize: WidgetStatePropertyAll(Size.square(48)),
          ).copyWith(side: _focusRings(context)),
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
  Widget build(BuildContext context) => IconButton(
    tooltip: context.words.inkColour,
    padding: EdgeInsets.zero,
    icon: InkDot(ink: session.ink),
    onPressed: () async {
      // Keeps the keyboard up while typing.
      final ink = await showMenuAboveKeyboard(context, _items(context), takeFocus: false);
      if (ink != null) session.setInk(ink);
    },
  );

  List<PopupMenuEntry<InkColor>> _items(BuildContext context) => [
    for (final ink in InkColor.values)
      PopupMenuItem(
        value: ink,
        child: Row(
          children: [
            InkDot(ink: ink, isChosen: ink == session.ink),
            const SizedBox(width: 12),
            Text(context.words.colourName(ink.name)),
          ],
        ),
      ),
  ];
}

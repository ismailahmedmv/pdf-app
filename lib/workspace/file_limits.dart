import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../engine/pdf_editor.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'file_controller.dart';
import 'working_file.dart';

/// Whether the author of a file with these [facts] lets people use [tool] without the owner password.
bool allowsTool(PdfFacts? facts, Tool tool) => switch (tool) {
  _ when facts == null || tool is FileTool => true,
  _ when tool == commentTool => facts.allowsCommenting,
  _ when tool == signTool => facts.allowsFilling,
  _ when tool == protectTool => facts.allowsNewPassword,
  _ when tool == exportTool => facts.allowsCopying,
  _ when tool == arrangeTool => facts.allowsArranging,
  // Its lines are ordinary text fields, from which anybody can copy.
  _ when tool == editTool => facts.allowsChanging && facts.allowsCopying,
  _ => facts.allowsChanging,
};

/// Why the author does not let people use [tool].
String limitOn(Words words, PdfFacts? facts, Tool tool) =>
    tool == editTool && (facts?.allowsChanging ?? false) ? words.editNeedsCopying : words.changeNotAllowed;

/// Whether [tool] asks for the owner password. Most tools say something else about an old kind of form, and all of them
/// about a file that could not be looked at.
bool needsOwner(PdfFacts? facts, Tool tool) =>
    !allowsTool(facts, tool) && facts!.isKnown && (tool == exportTool || !facts.isDynamicForm);

/// What a file with these [facts] can be used for in this app, and whether that is possible without the owner password.
List<(String use, bool isAllowed)> _uses(Words words, PdfFacts facts) => [
  (words.useRead, true),
  (words.print, facts.allowsPrinting),
  (words.useCopy, facts.allowsCopying),
  // Nobody can change an old kind of form here, with any password.
  if (!facts.isDynamicForm) ...[
    (words.toolComment, facts.allowsCommenting),
    if (facts.allowsOnlyFields) ...[
      (words.quickFill, true),
      (words.addText, false),
      (words.addSignature, false),
    ] else
      (words.toolSign, facts.allowsFilling),
    (words.toolArrange, facts.allowsArranging),
    (words.toolEdit, allowsTool(facts, editTool)),
    (words.useChange, facts.allowsChanging),
    (words.changePassword, facts.allowsNewPassword),
  ],
];

/// A lock beside the name of a file whose author allows only some uses. It is open while the limits are lifted, because
/// they come back. A tap tells more. It takes no room on any other file.
class LimitsButton extends StatelessWidget {
  const LimitsButton({super.key, required this.file, required this.onPressed, this.size});
  final WorkingFile file;
  final VoidCallback onPressed;
  final double? size;

  static bool isFor(WorkingFile file) => file.facts?.limitsReaders ?? false;

  @override
  Widget build(BuildContext context) {
    if (!isFor(file)) return const SizedBox.shrink();
    return IconButton(
      tooltip: limitsTitle(context.words, file),
      color: Theme.of(context).colorScheme.primary,
      iconSize: size,
      icon: Icon(limitsIcon(file)),
      onPressed: onPressed,
    );
  }
}

bool _isLifted(WorkingFile file) => file.facts!.allowsNewPassword;

/// For a file with a [LimitsButton], like [limitsTitle].
IconData limitsIcon(WorkingFile file) => _isLifted(file) ? Icons.lock_open_outlined : Icons.lock_outline;

String limitsTitle(Words words, WorkingFile file) =>
    _isLifted(file) ? words.limitsLifted : words.notAllowedTitle;

/// Tells what the author of the open file allows, and lets the person who has the owner password lift the limits.
Future<void> showLimits(BuildContext context, FileController controller) async {
  final file = controller.file;
  final isLifted = _isLifted(file);
  final news = context.words.limitsLiftedNews;
  Widget title(BuildContext context) {
    final theme = Theme.of(context);
    // Leaves room for what is below it when the letters are large.
    final isLarge = MediaQuery.textScalerOf(context).scale(1) > 1.5;
    return Row(
      spacing: 16,
      children: [
        Icon(limitsIcon(file), color: theme.colorScheme.primary),
        Expanded(
          child: Semantics(
            header: true,
            child: Text(
              limitsTitle(context.words, file),
              style: isLarge ? theme.textTheme.titleMedium : theme.textTheme.titleLarge,
            ),
          ),
        ),
      ],
    );
  }

  final text = isLifted
      ? Builder(builder: (context) => Text(context.words.limitsLiftedText))
      : _Limits(file.facts!);
  List<Widget> buttons(BuildContext context) => [
    if (!isLifted)
      TextButton(onPressed: () => Navigator.pop(context, true), child: Text(context.words.haveOwnerPassword)),
    FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.close)),
  ];
  final hasPassword = ScreenKind.of(context) == ScreenKind.phone
      ? await showModalBottomSheet<bool>(
          context: context,
          isScrollControlled: true,
          useSafeArea: true,
          builder: (context) => SafeArea(
            top: false,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Flexible(
                  child: SingleChildScrollView(
                    padding: const EdgeInsets.fromLTRB(24, 24, 24, 0),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      spacing: 16,
                      children: [title(context), text],
                    ),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: OverflowBar(
                    alignment: MainAxisAlignment.end,
                    overflowAlignment: OverflowBarAlignment.end,
                    spacing: 8,
                    children: buttons(context),
                  ),
                ),
              ],
            ),
          ),
        )
      : await showDialog<bool>(
          context: context,
          builder: (context) =>
              AlertDialog(scrollable: true, title: title(context), content: text, actions: buttons(context)),
        );
  if (hasPassword == null) return;
  // The file is opened again, so the work of an open tool goes into it first.
  if ((controller.work?.hasChanges ?? false) && !await controller.finishTool()) return;
  await controller.liftLimits(news: news);
}

class _Limits extends StatelessWidget {
  const _Limits(this.facts);
  final PdfFacts facts;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final uses = _uses(words, facts);
    Widget list(String heading, {required bool isAllowed}) => Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 10,
      children: [
        Semantics(
          header: true,
          child: Text(heading, style: theme.textTheme.titleSmall?.copyWith(color: colors.onSurfaceVariant)),
        ),
        for (final (use, allowed) in uses)
          if (allowed == isAllowed)
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              spacing: 16,
              children: [
                Icon(
                  isAllowed ? Icons.check : Icons.block,
                  size: 20,
                  applyTextScaling: true,
                  color: isAllowed ? colors.primary : colors.onSurfaceVariant,
                ),
                Expanded(child: Text(use, style: theme.textTheme.bodyLarge)),
              ],
            ),
      ],
    );
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 20,
      children: [
        list(words.limitsYouCan, isAllowed: true),
        list(words.needsOwnerPassword, isAllowed: false),
        Text(
          [
            words.ownerCanLift,
            words.whoHasPassword,
            if (facts.needsPassword) words.notOpeningPassword,
          ].join(' '),
          style: theme.textTheme.bodyMedium?.copyWith(color: colors.onSurfaceVariant),
        ),
      ],
    );
  }
}

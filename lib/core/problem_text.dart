import 'package:material_ui/material_ui.dart';

/// A text field that tells a screen reader its [problem] too. [InputDecoration] does that only for its `errorText`, which
/// has no room for the sign.
class FieldWithProblem extends StatelessWidget {
  const FieldWithProblem({super.key, required this.problem, required this.child});
  final String? problem;
  final Widget child;

  @override
  Widget build(BuildContext context) => Semantics(hint: problem, child: child);
}

/// What is wrong, with a warning sign, because the colour alone does not tell everybody.
class ProblemText extends StatelessWidget {
  const ProblemText(this.text, {super.key});
  final String text;

  /// For [InputDecoration.error].
  static Widget? orNull(String? text) => text == null ? null : ProblemText(text);

  @override
  Widget build(BuildContext context) {
    final color = Theme.of(context).colorScheme.error;
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 6,
      children: [
        Icon(Icons.warning_amber_rounded, size: 18, color: color),
        Expanded(
          child: Text(text, style: TextStyle(color: color)),
        ),
      ],
    );
  }
}

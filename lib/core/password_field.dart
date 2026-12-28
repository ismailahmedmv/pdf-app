import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import 'problem_text.dart';

/// A field for a password, which the person can choose to see.
class PasswordField extends StatelessWidget {
  const PasswordField({
    super.key,
    required this.controller,
    required this.label,
    required this.isHidden,
    this.onHide,
    this.problem,
    this.focusNode,
    this.autofocus = false,
    this.onChanged,
    this.onSubmitted,
  });
  final TextEditingController controller;
  final String label;
  final bool isHidden;

  /// Null for a field that goes along with another one.
  final ValueChanged<bool>? onHide;

  /// What is wrong with the password.
  final String? problem;
  final FocusNode? focusNode;
  final bool autofocus;
  final VoidCallback? onChanged;
  final VoidCallback? onSubmitted;

  @override
  Widget build(BuildContext context) => FieldWithProblem(
    problem: problem,
    child: TextField(
      controller: controller,
      focusNode: focusNode,
      autofocus: autofocus,
      obscureText: isHidden,
      keyboardType: isHidden ? null : TextInputType.visiblePassword,
      // The keyboard should not learn it.
      autocorrect: false,
      enableSuggestions: false,
      enableIMEPersonalizedLearning: false,
      onChanged: (_) => onChanged?.call(),
      onSubmitted: (_) => onSubmitted?.call(),
      decoration: InputDecoration(
        labelText: label,
        error: ProblemText.orNull(problem),
        border: const OutlineInputBorder(),
        suffixIcon: onHide == null
            ? null
            : IconButton(
                tooltip: isHidden ? context.words.showPassword : context.words.hidePassword,
                icon: Icon(isHidden ? Icons.visibility_outlined : Icons.visibility_off_outlined),
                onPressed: () => onHide!(!isHidden),
              ),
      ),
    ),
  );
}

import 'package:material_ui/material_ui.dart';

/// The button of a question that deletes something or throws it away.
///
/// The colour of the app is red too. So in such a question this button has a sign, and it is the only red one: the
/// others are a [PlainButton].
class DeleteButton extends StatelessWidget {
  const DeleteButton(this.label, {super.key, required this.onPressed, this.isMain = true});
  final String label;
  final VoidCallback onPressed;

  /// Whether it is what the person most likely came for. Otherwise the button that keeps everything stands out more.
  final bool isMain;

  @override
  Widget build(BuildContext context) {
    const icon = Icon(Icons.delete_outline);
    final text = Text(label, textAlign: TextAlign.center);
    return isMain
        ? FilledButton.icon(onPressed: onPressed, icon: icon, label: text)
        : TextButton.icon(onPressed: onPressed, icon: icon, label: text);
  }
}

/// Another button next to a [DeleteButton], in the colour of the text.
class PlainButton extends StatelessWidget {
  const PlainButton(this.label, {super.key, required this.onPressed, this.look = PlainLook.text});
  final String label;
  final VoidCallback onPressed;
  final PlainLook look;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final text = Text(label, textAlign: TextAlign.center);
    return switch (look) {
      PlainLook.text => TextButton(
        style: TextButton.styleFrom(foregroundColor: colors.onSurface),
        onPressed: onPressed,
        child: text,
      ),
      PlainLook.outlined => OutlinedButton(
        style: OutlinedButton.styleFrom(foregroundColor: colors.onSurface),
        onPressed: onPressed,
        child: text,
      ),
      PlainLook.filled => FilledButton(
        style: FilledButton.styleFrom(
          backgroundColor: colors.inverseSurface,
          foregroundColor: colors.onInverseSurface,
        ),
        onPressed: onPressed,
        child: text,
      ),
    };
  }
}

/// How much a [PlainButton] stands out.
enum PlainLook { text, outlined, filled }

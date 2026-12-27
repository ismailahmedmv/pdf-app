import 'package:material_ui/material_ui.dart';

/// How a button looks while what it opens is in view. Null, for the usual look, when it is not.
ButtonStyle? styleInUse(BuildContext context, {required bool isInUse}) {
  final colors = Theme.of(context).colorScheme;
  return isInUse
      ? IconButton.styleFrom(
          backgroundColor: colors.secondaryContainer,
          foregroundColor: colors.onSecondaryContainer,
        )
      : null;
}

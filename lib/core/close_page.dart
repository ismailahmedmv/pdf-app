import 'package:flutter/widgets.dart';

/// Closes the page or window of [context] after something it waited for.
///
/// Does nothing when the person has closed it meanwhile. It is still there while it slides out of sight, and
/// `Navigator.pop` would then close the page below it: the home page, with all open files.
void closePage<T>(BuildContext context, [T? result]) {
  if (context.mounted && (ModalRoute.of(context)?.isCurrent ?? false)) Navigator.pop(context, result);
}

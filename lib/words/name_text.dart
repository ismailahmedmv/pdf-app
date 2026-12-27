import 'package:flutter/widgets.dart';

import '../sign/text_direction.dart';
import 'words.dart';

/// The name of a file or a chapter, on its own. Where it is too long, the dots come at the end of the name itself, which
/// is at the other side when the app reads the other way.
class NameText extends StatelessWidget {
  const NameText(this.name, {super.key, this.style, this.maxLines = 1});
  final String name;
  final TextStyle? style;
  final int maxLines;

  @override
  Widget build(BuildContext context) => Text(
    context.words.apart(name),
    style: style,
    maxLines: maxLines,
    overflow: TextOverflow.ellipsis,
    textDirection: directionOf(name),
    textAlign: Directionality.of(context) == TextDirection.rtl ? TextAlign.right : TextAlign.left,
  );
}

import 'package:material_ui/material_ui.dart';

import '../files/file_service.dart';

/// 'Save a copy' and 'Share', side by side. Keep them outside any scrolling list,
/// so that they stay in sight in a small window and above the keyboard.
class CopyButtons extends StatelessWidget {
  const CopyButtons({super.key, required this.onSave, required this.onShare, this.saveLabel = 'Save a copy'});

  /// Null when there is nothing to save yet.
  final VoidCallback? onSave;

  /// Gets the button's place on the screen, which iPads need.
  final void Function(Rect origin)? onShare;
  final String saveLabel;

  @override
  Widget build(BuildContext context) => Wrap(
    spacing: 8,
    runSpacing: 8,
    alignment: WrapAlignment.end,
    children: [
      if (fileService.canShare)
        Builder(
          builder: (context) => OutlinedButton.icon(
            onPressed: onShare == null
                ? null
                : () {
                    final box = context.findRenderObject()! as RenderBox;
                    onShare!(box.localToGlobal(Offset.zero) & box.size);
                  },
            icon: const Icon(Icons.share_outlined),
            label: const Text('Share'),
          ),
        ),
      FilledButton.icon(onPressed: onSave, icon: const Icon(Icons.save_alt), label: Text(saveLabel)),
    ],
  );
}

/// Covers the screen while a copy is made.
class WorkingCover extends StatelessWidget {
  const WorkingCover({super.key, this.label = 'Making your copy…'});
  final String label;

  @override
  Widget build(BuildContext context) => Stack(
    children: [
      const ModalBarrier(dismissible: false, color: Colors.black45),
      Center(
        child: Card(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [const CircularProgressIndicator(), const SizedBox(height: 16), Text(label)],
            ),
          ),
        ),
      ),
    ],
  );
}

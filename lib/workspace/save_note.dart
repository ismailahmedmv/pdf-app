import 'package:material_ui/material_ui.dart';

import '../files/file_service.dart';
import '../reader/reader_note.dart';
import '../words/words.dart';
import 'file_controller.dart';

/// Says that what the last tool has done is not saved yet, and offers to save or share it.
class SaveNote extends StatelessWidget {
  const SaveNote({super.key, required this.controller, required this.onClose, this.isShort = false});
  final FileController controller;
  final VoidCallback onClose;

  /// For a small screen with large letters.
  final bool isShort;

  @override
  Widget build(BuildContext context) {
    final isNew = controller.file.isNew;
    final words = context.words;
    final colors = Theme.of(context).colorScheme;
    return ReaderNote(
      isShort
          ? words.noteNotSaved
          : isNew
          ? words.noteNewNotSaved
          : words.noteChangesNotSaved,
      onClose: onClose,
      actions: [
        if (fileService.canShare)
          Builder(
            builder: (button) => OutlinedButton(
              style: OutlinedButton.styleFrom(
                foregroundColor: colors.onPrimaryContainer,
                side: BorderSide(color: colors.onPrimaryContainer),
              ),
              onPressed: () => controller.share(button),
              child: Text(words.share),
            ),
          ),
        FilledButton(onPressed: controller.saveCopy, child: Text(isNew ? words.saveFile : words.saveCopy)),
      ],
    );
  }
}

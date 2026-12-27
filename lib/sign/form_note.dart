import 'package:material_ui/material_ui.dart';

import '../engine/pdf_editor.dart';
import '../workspace/working_file.dart';
import 'form_fields.dart';

/// Tells the reader that the open file is a form with something left to fill in. Takes no room when it is not.
///
/// Once the person has closed or used it, it does not come back for this file.
class FormNote extends StatelessWidget {
  const FormNote({super.key, required this.file, required this.onFillIn, required this.onClose});
  final WorkingFile file;
  final VoidCallback onFillIn;
  final VoidCallback onClose;

  static final _isDone = Expando<bool>();

  void _finish(VoidCallback next) {
    _isDone[file] = true;
    next();
  }

  static bool _hasRoom(List<PdfField> fields) {
    final open = fields.where((field) => !field.isReadOnly);
    bool isTick(PdfField field) =>
        field.kind == PdfFieldKind.checkBox || field.kind == PdfFieldKind.radioButton;
    final texts = open.where((field) => !isTick(field));
    // Nobody ticks every box, so those only count in a form that has nothing else.
    return texts.isEmpty
        ? open.isNotEmpty && !open.any((field) => field.isChecked)
        : texts.any((field) => field.value.isEmpty);
  }

  @override
  Widget build(BuildContext context) {
    const nothing = SizedBox.shrink();
    final facts = file.facts;
    final canFill = facts != null && facts.allowsFilling && !facts.isDynamicForm;
    if (!canFill || (_isDone[file] ?? false)) return nothing;
    return FutureBuilder(
      future: formFieldsOf(file),
      builder: (context, fields) => _hasRoom(fields.data ?? const []) ? _buildNote(context) : nothing,
    );
  }

  Widget _buildNote(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Material(
      color: colors.primaryContainer,
      child: SafeArea(
        top: false,
        bottom: false,
        child: Padding(
          padding: const EdgeInsetsDirectional.fromSTEB(16, 4, 4, 4),
          child: Row(
            children: [
              Expanded(
                child: Wrap(
                  alignment: WrapAlignment.spaceBetween,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  spacing: 12,
                  children: [
                    Semantics(
                      liveRegion: true,
                      child: Text(
                        'This PDF has fields to fill in.',
                        style: theme.textTheme.bodyLarge?.copyWith(color: colors.onPrimaryContainer),
                      ),
                    ),
                    FilledButton(onPressed: () => _finish(onFillIn), child: const Text('Fill in')),
                  ],
                ),
              ),
              IconButton(
                tooltip: 'Close this note',
                color: colors.onPrimaryContainer,
                icon: const Icon(Icons.close),
                onPressed: () => _finish(onClose),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

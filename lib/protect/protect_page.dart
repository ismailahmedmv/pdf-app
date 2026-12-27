import 'package:material_ui/material_ui.dart';

import '../core/password_field.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../tools/panel_parts.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Makes a copy with another password, or without one.
class ProtectPage extends StatefulWidget {
  const ProtectPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ProtectPage> createState() => _ProtectPageState();
}

class _ProtectPageState extends State<ProtectPage> {
  final _password = TextEditingController();
  final _again = TextEditingController();
  final _againFocus = FocusNode();
  bool _isHidden = true;
  bool _removes = true;
  bool _isBusy = false;

  /// What is wrong with the password, and with typing it again.
  Wording? _problem;
  Wording? _problemAgain;

  PdfFile get _file => widget.file.file;
  bool get _hasPassword => _file.password != null;
  bool get _takesNew => !_hasPassword || !_removes;

  @override
  void dispose() {
    _password.dispose();
    _again.dispose();
    _againFocus.dispose();
    super.dispose();
  }

  void _forgetProblems() {
    if (_problem != null || _problemAgain != null) setState(() => _problem = _problemAgain = null);
  }

  /// Makes the copy and hands it to [use]. Shows what is wrong when that does not work.
  Future<void> _make(Future<void> Function(PdfFile copy) use) async {
    if (_isBusy) return;
    final password = _takesNew ? _password.text : null;
    setState(() {
      _problem = password == '' ? (words) => words.problemPasswordMissing : null;
      _problemAgain = _problem == null && password != null && password != _again.text
          ? (words) => words.passwordsDiffer
          : null;
    });
    if (_problem != null || _problemAgain != null) return;
    setState(() => _isBusy = true);
    try {
      final bytes = await pdfEditor.setPassword(_file, password);
      if (!mounted) return;
      final locked = PdfFile(name: _file.name, bytes: bytes, password: password);
      await use(widget.file.copyOf(locked, password == null ? 'unlocked' : 'locked'));
    } on PdfEditException catch (error) {
      if (mounted) setState(() => _problem = (words) => words.problem(error));
    } finally {
      if (mounted) setState(() => _isBusy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    final words = context.words;
    final state = _hasPassword ? words.isLocked : words.hasNoPassword;
    return PanelTool(
      title: words.password,
      isBusy: _isBusy,
      actions: [
        if (fileService.canShare)
          Builder(
            builder: (button) => OutlinedButton.icon(
              onPressed: _isBusy ? null : () => _make((copy) => controller.share(button, copy)),
              icon: const Icon(Icons.share_outlined),
              label: Text(words.share),
            ),
          ),
        FilledButton.icon(
          onPressed: _isBusy ? null : () => _make(controller.saveCopy),
          icon: Icon(isComputer && _takesNew ? Icons.lock_outline : Icons.save_alt),
          label: Text(isComputer && _takesNew ? words.saveLockedCopy : words.saveCopy),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 16,
        children: [
          isComputer ? Text(state) : FileSummary(file: widget.file, detail: state),
          if (_isBusy) PanelProgress(words.makingCopy),
          if (_hasPassword)
            OptionCards(
              options: [
                (value: true, title: words.removePassword, description: words.removePasswordHint),
                (value: false, title: words.changePassword, description: words.changePasswordHint),
              ],
              chosen: _removes,
              onChoose: (removes) => setState(() {
                _removes = removes;
                _problem = _problemAgain = null;
              }),
            ),
          if (_takesNew) ...[
            PasswordField(
              controller: _password,
              label: words.newPassword,
              isHidden: _isHidden,
              onHide: (isHidden) => setState(() => _isHidden = isHidden),
              problem: _problem?.call(words),
              onChanged: _forgetProblems,
              onSubmitted: _againFocus.requestFocus,
            ),
            PasswordField(
              controller: _again,
              label: words.newPasswordAgain,
              focusNode: _againFocus,
              isHidden: _isHidden,
              problem: _problemAgain?.call(words),
              onChanged: _forgetProblems,
              onSubmitted: () => _make(controller.saveCopy),
            ),
            InfoNote(words.passwordNote, icon: Icons.lock_outline),
          ] else if (_problem case final problem?)
            InfoNote(problem(words), icon: Icons.error_outline, isNews: true),
          if (_hasPassword) InfoNote(words.lockedOriginalStays),
        ],
      ),
    );
  }
}

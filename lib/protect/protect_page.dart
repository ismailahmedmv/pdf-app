import 'package:material_ui/material_ui.dart';

import '../core/password_field.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../tools/panel_parts.dart';
import '../workspace/file_controller.dart';
import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';

/// Makes a copy with another password, or without one.
///
/// Limits that the author has set stay with a new password, as does the password of the owner. Only the owner gets here
/// with such a file.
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
  String? _problem;
  String? _problemAgain;

  PdfFile get _file => widget.file.file;
  bool get _isLimited => widget.file.facts?.limitsReaders ?? false;

  /// Whether there is one to open the file, or only the one of the owner.
  bool get _hasPassword => _file.password != null && (!_isLimited || widget.file.facts!.needsPassword);
  bool get _isLocked => _hasPassword || _isLimited;
  bool get _takesNew => !_isLocked || !_removes;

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
      _problem = password == '' ? 'Type a password first.' : null;
      _problemAgain = _problem == null && password != null && password != _again.text
          ? 'This is not the same password. Type it again.'
          : null;
    });
    if (_problem != null || _problemAgain != null) return;
    setState(() => _isBusy = true);
    try {
      final bytes = await pdfEditor.setPassword(_file, password);
      if (!mounted) return;
      final opensWith = _isLimited && password != null ? _file.password : password;
      final locked = PdfFile(name: _file.name, bytes: bytes, password: opensWith);
      await use(widget.file.copyOf(locked, password == null ? 'unlocked' : 'locked'));
    } on PdfEditException catch (error) {
      if (mounted) setState(() => _problem = error.message);
    } finally {
      if (mounted) setState(() => _isBusy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    final state = switch ((_hasPassword, _isLimited)) {
      (true, false) => 'Locked with a password',
      (true, true) => 'Locked with a password, and limited',
      (false, true) => 'Limited, but opens without a password',
      (false, false) => 'No password yet',
    };
    return PanelTool(
      title: 'Password',
      isBusy: _isBusy,
      actions: [
        if (fileService.canShare)
          Builder(
            builder: (button) => OutlinedButton.icon(
              onPressed: _isBusy ? null : () => _make((copy) => controller.share(button, copy)),
              icon: const Icon(Icons.share_outlined),
              label: const Text('Share'),
            ),
          ),
        FilledButton.icon(
          onPressed: _isBusy ? null : () => _make(controller.saveCopy),
          icon: Icon(isComputer && _takesNew ? Icons.lock_outline : Icons.save_alt),
          label: Text(isComputer && _takesNew ? 'Save a locked copy' : 'Save a copy'),
        ),
      ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 16,
        children: [
          isComputer ? Text(state) : FileSummary(file: widget.file, detail: state),
          if (_isBusy) const PanelProgress('Making your copy…'),
          if (_isLocked)
            OptionCards(
              options: [
                if (_isLimited)
                  (
                    value: true,
                    title: _hasPassword ? 'Remove the password and the limits' : 'Remove the limits',
                    description: 'Anyone who has the copy can open, print, copy and change it',
                  )
                else
                  const (
                    value: true,
                    title: 'Remove the password',
                    description: 'Anyone who has the copy can open it',
                  ),
                (
                  value: false,
                  title: _hasPassword ? 'Change the password' : 'Add a password',
                  description: _isLimited
                      ? 'A new one to open the copy. The limits and the owner password stay as they are'
                      : 'Choose a new one for the copy',
                ),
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
              label: 'New password',
              isHidden: _isHidden,
              onHide: (isHidden) => setState(() => _isHidden = isHidden),
              problem: _problem,
              onChanged: _forgetProblems,
              onSubmitted: _againFocus.requestFocus,
            ),
            PasswordField(
              controller: _again,
              label: 'Type it again',
              focusNode: _againFocus,
              isHidden: _isHidden,
              problem: _problemAgain,
              onChanged: _forgetProblems,
              onSubmitted: () => _make(controller.saveCopy),
            ),
            InfoNote(
              'Write this password down. ${_isLimited ? 'Readers cannot' : 'Nobody can'} open the file without it, '
              'and this app cannot find it for you.',
              icon: Icons.lock_outline,
            ),
          ] else if (_problem case final problem?)
            InfoNote(problem, icon: Icons.error_outline, isNews: true),
          if (_isLocked) const InfoNote('The locked original stays as it is. You get a copy.'),
        ],
      ),
    );
  }
}

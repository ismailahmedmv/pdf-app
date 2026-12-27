import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/open_document.dart';
import '../sign/signature_art.dart';
import '../sign/signature_store.dart';

/// What the app keeps, and what it is.
class SettingsView extends StatefulWidget {
  const SettingsView({super.key, required this.onClear});

  /// Clears the list of recent files, after a question.
  final VoidCallback onClear;

  @override
  State<SettingsView> createState() => _SettingsViewState();
}

class _SettingsViewState extends State<SettingsView> {
  SignatureArt? _signature;

  @override
  void initState() {
    super.initState();
    unawaited(_loadSignature());
  }

  Future<void> _loadSignature() async {
    final signature = await signatureStore.load();
    if (mounted) setState(() => _signature = signature);
  }

  Future<void> _showSignature(SignatureArt signature) async {
    final deletes = await showDialog<bool>(
      context: context,
      builder: (context) => _SignatureDialog(signature: signature),
    );
    if (deletes != true) return;
    try {
      await signatureStore.delete();
      if (mounted) showMessage(context, 'Your signature was deleted from this device.');
    } on Object {
      if (mounted) showMessage(context, 'Your signature could not be deleted. Please try again.');
    }
    await _loadSignature();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final signature = _signature;
    Widget tile(IconData icon, String title, String subtitle, VoidCallback? onTap) => ListTile(
      leading: Icon(icon, color: theme.colorScheme.primary),
      title: Text(title),
      subtitle: Text(subtitle),
      onTap: onTap,
    );
    return ListView(
      padding: const EdgeInsets.symmetric(vertical: 8),
      children: [
        if (signatureStore.isAvailable)
          tile(
            Icons.draw_outlined,
            'Saved signature',
            signature == null
                ? 'None yet. You can keep one when you sign a file.'
                : 'Kept only inside this app',
            signature == null ? null : () => _showSignature(signature),
          ),
        // Browsers keep no list.
        if (!kIsWeb)
          tile(
            Icons.delete_outline,
            'Clear the list of recent files',
            'Asks first. Your own files stay',
            widget.onClear,
          ),
        tile(
          Icons.info_outline,
          'Licences',
          'The free software used to make this app',
          () => showLicensePage(
            context: context,
            applicationName: appName,
            applicationVersion: 'Version $appVersion',
          ),
        ),
        const Divider(height: 32),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            spacing: 8,
            children: [
              Text(appName, style: theme.textTheme.headlineSmall),
              const Text(
                'Your files stay on this device. There are no accounts, no adverts and no tracking.',
              ),
              if (!kIsWeb)
                const Text(
                  'For the list of recent files, the app keeps private copies of them, and the page where you '
                  'stopped. Clearing the list deletes both.',
                ),
              Text('Version $appVersion', style: theme.textTheme.bodySmall),
            ],
          ),
        ),
      ],
    );
  }
}

/// Pops with true to delete the signature.
class _SignatureDialog extends StatelessWidget {
  const _SignatureDialog({required this.signature});
  final SignatureArt signature;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: const Text('Your signature'),
    content: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 12,
      children: [
        // Always on white, like paper.
        Container(
          width: 320,
          height: 112,
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.white,
            border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Semantics(
            image: true,
            label: 'Your signature',
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: CustomPaint(size: signature.size, painter: _SignaturePainter(signature)),
            ),
          ),
        ),
        const Text('Kept only inside this app.'),
      ],
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context, true), child: const Text('Delete from this device')),
      FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Close')),
    ],
  );
}

class _SignaturePainter extends CustomPainter {
  const _SignaturePainter(this.signature);
  final SignatureArt signature;

  @override
  void paint(Canvas canvas, Size size) => signature.paint(canvas, size);

  @override
  bool shouldRepaint(_SignaturePainter old) => old.signature != signature;
}

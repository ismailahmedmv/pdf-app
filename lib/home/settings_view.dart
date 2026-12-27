import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/open_document.dart';
import '../files/reading_memory.dart';
import '../sign/signature_art.dart';
import '../sign/signature_store.dart';
import '../words/words.dart';
import 'home_page.dart';
import 'open_with_tile.dart';
import 'recent_dialogs.dart';

/// What the app keeps, and what it is.
class SettingsView extends StatefulWidget {
  const SettingsView({
    super.key,
    required this.onShow,
    required this.keepsFiles,
    required this.onKeepFiles,
    required this.onClear,
  });

  /// Shows a page behind the settings.
  final ValueChanged<HomeView> onShow;

  /// Whether there is a list of recent files.
  final bool keepsFiles;

  /// Starts the list, or ends it after a question.
  final ValueChanged<bool> onKeepFiles;

  /// Clears the list, after a question. Null when there is none.
  final VoidCallback? onClear;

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
      if (mounted) showMessage(context, context.words.signatureDeleted);
    } on Object {
      if (mounted) showMessage(context, context.words.signatureNotDeleted);
    }
    await _loadSignature();
  }

  Future<void> _chooseLanguage(AppLanguage now) async {
    final language = await showDialog<AppLanguage>(
      context: context,
      builder: (context) => LanguageDialog(chosen: now),
    );
    if (language == null) return;
    try {
      await readingMemory.changeSettings((old) => old.copyWith(language: language));
    } on Object {
      if (mounted) showMessage(context, context.words.settingNotKept);
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final words = context.words;
    final language = readingMemory.current.value.language;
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
        tile(Icons.language, words.language, language.label(words), () => _chooseLanguage(language)),
        const OpenWithTile(),
        tile(
          Icons.inventory_2_outlined,
          words.whatAppKeeps,
          words.whatAppKeepsHint,
          () => widget.onShow(HomeView.kept),
        ),
        tile(
          Icons.lightbulb_outline,
          words.goodToKnow,
          words.goodToKnowHint,
          () => widget.onShow(HomeView.help),
        ),
        if (signatureStore.isAvailable)
          tile(
            Icons.draw_outlined,
            words.savedSignature,
            signature == null ? words.savedSignatureNone : words.savedSignatureKept,
            signature == null ? null : () => _showSignature(signature),
          ),
        // Browsers keep no list.
        if (!kIsWeb) ...[
          SwitchListTile(
            secondary: Icon(Icons.history, color: theme.colorScheme.primary),
            title: Text(words.keepRecent),
            subtitle: Text(widget.keepsFiles ? words.keepRecentOn : words.keepRecentOff),
            value: widget.keepsFiles,
            onChanged: widget.onKeepFiles,
          ),
          if (widget.onClear case final onClear?)
            tile(Icons.delete_outline, words.clearRecent, words.clearRecentHint, onClear),
        ],
        tile(Icons.info_outline, words.licences, words.licencesHint, () => showLicences(context)),
        const Divider(height: 32),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            spacing: 8,
            children: [
              Text(appName, style: theme.textTheme.headlineSmall),
              Text(words.aboutPrivacy),
              if (!kIsWeb && defaultTargetPlatform == TargetPlatform.android) Text(words.aboutScanner),
              if (!kIsWeb && widget.keepsFiles) Text(words.aboutRecent),
              if (!kIsWeb) Text(words.aboutUnfinished),
              Text(words.version(words.apart(appVersion)), style: theme.textTheme.bodySmall),
            ],
          ),
        ),
      ],
    );
  }
}

Future<void> showLicences(BuildContext context) =>
    Navigator.push<void>(context, MaterialPageRoute(builder: _buildLicences));

/// The licences are in English, whatever language the app is in.
Widget _buildLicences(BuildContext context) => Directionality(
  textDirection: TextDirection.ltr,
  child: LicensePage(
    applicationName: appName,
    applicationVersion: context.words.version(context.words.apart(appVersion)),
  ),
);

/// Pops with true to delete the signature.
class _SignatureDialog extends StatelessWidget {
  const _SignatureDialog({required this.signature});
  final SignatureArt signature;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text(context.words.yourSignature),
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
            label: context.words.yourSignature,
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: CustomPaint(size: signature.size, painter: _SignaturePainter(signature)),
            ),
          ),
        ),
        Text(context.words.signatureKeptText),
      ],
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context, true), child: Text(context.words.deleteSignature)),
      FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.close)),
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

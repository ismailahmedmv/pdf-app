import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/contact.dart';
import '../core/open_document.dart';
import '../core/open_link.dart';
import '../files/reading_memory.dart';
import '../words/words.dart';
import 'home_page.dart';
import 'language_question.dart';
import 'open_with_tile.dart';
import 'recent_dialogs.dart';

/// The language, the pages behind the settings, and what the app is.
class SettingsView extends StatefulWidget {
  const SettingsView({super.key, required this.onShow});

  /// Shows a page behind the settings.
  final ValueChanged<HomeView> onShow;

  @override
  State<SettingsView> createState() => _SettingsViewState();
}

class _SettingsViewState extends State<SettingsView> {
  /// To which people can write. Null when this version has none.
  String? _contact;

  @override
  void initState() {
    super.initState();
    loadContactAddress().then((address) {
      if (mounted) setState(() => _contact = address);
    }).ignore();
  }

  /// Copies the address when nothing on the device opens it.
  Future<void> _open(Uri link) async {
    if (await openLink(link)) return;
    await copyLink(link);
    if (mounted) showMessage(context, context.words.linkNotOpened);
  }

  Future<void> _chooseLanguage(AppLanguage now) async {
    final language = await showDialog<AppLanguage>(
      context: context,
      builder: (context) => LanguageDialog(chosen: now),
    );
    if (language != null && mounted) await changeLanguage(context, language);
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final words = context.words;
    final contact = _contact;
    final language = readingMemory.current.value.language ?? AppLanguage.device;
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
        tile(Icons.lightbulb_outline, words.helpTitle, words.helpHint, () => widget.onShow(HomeView.help)),
        tile(Icons.info_outline, words.licences, words.licencesHint, () => showLicences(context)),
        tile(
          Icons.privacy_tip_outlined,
          words.privacyPolicy,
          words.privacyPolicyHint,
          () => _open(privacyPage),
        ),
        tile(
          Icons.mail_outline,
          words.contactUs,
          contact == null ? words.contactPageHint : words.contactMailHint(words.apart(contact)),
          () => _open(contactLink(contact)),
        ),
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

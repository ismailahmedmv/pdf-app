import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';

/// The address behind a link of a PDF as a browser wants it. Many files leave out the first part of `www.example.com`.
Uri fullLink(Uri link) => !link.hasScheme && link.path.startsWith(RegExp('www[.]', caseSensitive: false))
    ? Uri.parse('http://$link')
    : link;

/// Whether the app hands [link] over to a browser or a mail app. Others could make an app do something that nobody sees
/// coming, and so can a mail that asks for more than words, such as for a file to go with it.
bool canOpenLink(Uri link) => switch (link.scheme) {
  'http' || 'https' => link.host.isNotEmpty,
  'mailto' => link.path.isNotEmpty && _onlyWords.hasMatch(link.query),
  _ => false,
};
final _onlyWords = RegExp(r'^((to|cc|bcc|subject|body)=[^&]*(&|$))*$', caseSensitive: false);

/// Opens [link] in the person's own browser or mail app, because this one never uses the internet. False when there is no
/// such app, or [canOpenLink] says no.
Future<bool> openLink(Uri link) async {
  if (!canOpenLink(link)) return false;
  try {
    return await launchLink(link);
  } on Object {
    return false;
  }
}

/// Hands a link to the system. Another one in tests.
@visibleForTesting
Future<bool> Function(Uri link) launchLink = _launch;

Future<bool> _launch(Uri link) => launchUrl(link, mode: LaunchMode.externalApplication);

/// Copies [link], of a mail only its address.
Future<void> copyLink(Uri link) =>
    Clipboard.setData(ClipboardData(text: link.isScheme('mailto') ? link.path : '$link'));

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';

/// The address behind a link of a PDF as a browser wants it. Many files leave out the first part of `www.example.com`.
///
/// With a port behind it, as in `www.example.com:8080`, the name of the site looks like the scheme of an address.
Uri fullLink(Uri link) =>
    '$link'.startsWith(RegExp('www[.]', caseSensitive: false)) ? Uri.tryParse('http://$link') ?? link : link;

/// Whether the app hands [link] over to a browser or a mail app. Others could make an app do something that nobody sees
/// coming, and so can a mail that asks for more than words, such as for a file to go with it.
bool canOpenLink(Uri link) => switch (link.scheme) {
  'http' || 'https' => link.host.isNotEmpty,
  // Some mail apps go on reading after a `#`.
  'mailto' => link.path.isNotEmpty && !link.hasFragment && _onlyWords.hasMatch(link.query),
  _ => false,
};
final _onlyWords = RegExp(r'^((to|cc|bcc|subject|body)=[^&]*(&|$))*$', caseSensitive: false);

/// The most of [link] that fits in [most] letters, of its site no more than [mostOfSite]. As it is, for one line that ends
/// where there is no more room.
///
/// What stands before the real site can look like another one, as in `https://www.bank.example@evil.example` or
/// `https://www.bank.example.evil.example`. So the first part is left out, and a long name of a site keeps its end.
String linkInSight(Uri link, {int most = 300, int mostOfSite = 40}) {
  final text = '${link.userInfo.isEmpty ? link : link.replace(userInfo: '')}';
  final shown = text.replaceFirst(link.host, siteInSight(link, most: mostOfSite));
  // Nobody sees the rest, and an address can have millions of letters.
  return shown.length <= most ? shown : '${shown.substring(0, most - 1)}\u2026';
}

/// The site of [link]. When it has more than [most] letters, only its end, which says whose site it is.
String siteInSight(Uri link, {required int most}) {
  final host = link.host;
  return host.length <= most ? host : '\u2026${host.substring(host.length - most)}';
}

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
    Clipboard.setData(ClipboardData(text: link.isScheme('mailto') ? _mailAddress(link) : '$link'));

String _mailAddress(Uri link) {
  try {
    return Uri.decodeComponent(link.path).trim();
  } on Object {
    return link.path;
  }
}

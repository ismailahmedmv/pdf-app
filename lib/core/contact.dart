import 'package:flutter/services.dart';

import 'app_info.dart';

/// Where people can ask something when the app has no mail address. Anybody can read what is written there.
final issuesPage = Uri.parse('https://github.com/ismailahmedmv/pdf-app/issues');
final privacyPage = Uri.parse('https://github.com/ismailahmedmv/pdf-app/blob/main/PRIVACY.md');

/// This file is empty in the repository, which anybody can read. Whoever signs a version for people can write an address
/// into it, after the tests.
const contactFile = 'assets/contact.txt';

/// The mail address to which people can write, or null when this version has none.
Future<String?> loadContactAddress([AssetBundle? bundle]) async {
  try {
    final text = (await (bundle ?? rootBundle).loadString(contactFile)).trim();
    return _address.hasMatch(text) ? text : null;
  } on Object {
    return null;
  }
}

final _address = RegExp(r'^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$');

/// A mail to [address] that says which version of the app it is about, or the public page when there is no address.
Uri contactLink(String? address) => address == null
    ? issuesPage
    : Uri(scheme: 'mailto', path: address, query: 'subject=${Uri.encodeComponent('$appName $appVersion')}');

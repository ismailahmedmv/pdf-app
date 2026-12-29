import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/app_info.dart';
import 'package:pdf_app/core/contact.dart';
import 'package:pdf_app/core/open_link.dart';

class _Bundle extends CachingAssetBundle {
  _Bundle(this.text);
  final String? text;

  @override
  Future<ByteData> load(String key) async => key == contactFile && text != null
      ? ByteData.sublistView(utf8.encode(text!))
      : throw StateError('There is no $key');
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('the repository, which anybody can read, holds no address', () async {
    expect(File(contactFile).lengthSync(), 0);
    expect(await loadContactAddress(), isNull);
  });

  test('takes one address and nothing else', () async {
    for (final (text, address) in [
      ('someone@example.com', 'someone@example.com'),
      (' some.one+pdf@mail.example.com\n', 'some.one+pdf@mail.example.com'),
      ('', null),
      ('\n', null),
      ('someone', null),
      ('someone@example', null),
      ('a@example.com b@example.com', null),
      ('a@example.com?attach=x', null),
      ('a@example.com\nb@example.com', null),
      (null, null),
    ]) {
      expect(await loadContactAddress(_Bundle(text)), address, reason: '$text');
    }
  });

  test('a mail says which version it is about, and without an address there is the public page', () {
    final mail = contactLink('someone@example.com');
    expect('$mail', 'mailto:someone@example.com?subject=${Uri.encodeComponent('$appName $appVersion')}');
    expect(contactLink(null), issuesPage);
    for (final link in [mail, issuesPage, privacyPage]) {
      expect(canOpenLink(link), isTrue);
    }
  });
}

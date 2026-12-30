import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/open_link.dart';

void main() {
  test('an address without its first part gets one', () {
    expect('${fullLink(Uri.parse('www.example.com/a?b=c#d'))}', 'http://www.example.com/a?b=c#d');
    expect('${fullLink(Uri.parse('WWW.Example.com'))}', startsWith('http://www.example.com'));
    for (final whole in [
      'https://www.example.com',
      'mailto:www.a@example.com',
      'letter.pdf',
      'wwwhat.com',
      '/www.',
      // Nobody can read this one, with or without the first part.
      'www.@@',
    ]) {
      expect('${fullLink(Uri.parse(whole))}', whole);
    }
    expect('${fullLink(Uri.parse('www.example.com:8080/a'))}', 'http://www.example.com:8080/a');
  });

  test('only websites and plain mails are handed over', () {
    for (final link in [
      'https://example.com',
      'http://user@example.com:80/a?b#c',
      'mailto:a@example.com',
      'mailto:a@example.com,b@example.com?subject=Hello%20there&body=Text&cc=c@example.com&bcc=d@example.com',
      'mailto:a@example.com?',
      'MAILTO:a@example.com?Subject=Hello',
    ]) {
      expect(canOpenLink(Uri.parse(link)), isTrue, reason: link);
    }
    for (final link in [
      'https:',
      'https:///path',
      'mailto:',
      'mailto:?subject=Hello',
      'mailto:a@example.com?attach=/home/me/secret.txt',
      'mailto:a@example.com?subject=Hello&attachment=/etc/passwd',
      'mailto:a@example.com?subject=Hello&Attach=x&body=Text',
      'mailto:a@example.com?subject=Hello#&attach=/etc/passwd',
      'tel:3001234',
      'sms:3001234',
      'file:///etc/passwd',
      'content://com.example/1',
      'intent://scan/#Intent;scheme=zxing;end',
      'javascript:alert(1)',
      'market://details?id=example',
      'letter.pdf',
      '',
    ]) {
      expect(canOpenLink(Uri.parse(link)), isFalse, reason: link);
    }
  });

  testWidgets('of a mail only the address is copied, as a person would write it', (tester) async {
    String? copied;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, (call) async {
      if (call.method == 'Clipboard.setData') copied = (call.arguments as Map)['text'] as String;
      return null;
    });
    addTearDown(
      () => tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(SystemChannels.platform, null),
    );
    for (final (link, text) in [
      ('mailto:a@example.com?subject=Hello', 'a@example.com'),
      ('mailto: a@example.com', 'a@example.com'),
      ('https://example.com/a%20b', 'https://example.com/a%20b'),
    ]) {
      await copyLink(Uri.parse(link));
      expect(copied, text);
    }
  });

  group('opening', () {
    final launch = launchLink;
    tearDown(() => launchLink = launch);
    final link = Uri.parse('https://example.com');

    test('says whether another app has it', () async {
      final asked = <Uri>[];
      launchLink = (link) async {
        asked.add(link);
        return asked.length == 1;
      };
      expect([await openLink(link), await openLink(link)], [true, false]);
      expect(await openLink(Uri.parse('tel:3001234')), isFalse);
      expect(asked, [link, link]);
    });

    test('a system that fails is one without such an app', () async {
      launchLink = (_) => throw PlatformException(code: 'ACTIVITY_NOT_FOUND');
      expect(await openLink(link), isFalse);
      launchLink = (_) async => throw MissingPluginException();
      expect(await openLink(link), isFalse);
    });
  });
}

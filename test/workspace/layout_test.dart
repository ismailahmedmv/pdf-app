import 'package:flutter_test/flutter_test.dart';

import '../app_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  testWidgets('a phone shows the pages with the quick bar', (tester) async {
    final app = await AppTester.start(tester);
    await app.picture('phone home');
    await app.open('engine/everything.pdf');
    await app.picture('phone reader');
    await app.tapButton('More');
    await app.picture('phone more');
  });

  testWidgets('a tablet shows the quick bar beside the pages', (tester) async {
    final app = await AppTester.start(tester, size: tablet);
    await app.open('engine/everything.pdf');
    await app.picture('tablet reader');
    await app.tapText('All tools');
    await app.picture('tablet tools');
  });

  testWidgets('a computer shows files as tabs', variant: onComputer, (tester) async {
    final app = await AppTester.start(tester, size: computer);
    await app.picture('computer home');
    await app.open('engine/everything.pdf');
    await app.picture('computer reader');
    await app.tapText('All tools');
    await app.picture('computer tools');
    await app.tapText('Make smaller');
    await app.picture('computer smaller');
  });
}

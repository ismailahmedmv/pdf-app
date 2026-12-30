import 'package:flutter_test/flutter_test.dart';

import '../app_tester.dart';
import 'edit_tester.dart';

void main() {
  setUpAll(AppTester.prepare);

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('fits in Dhivehi on a $name', variant: variant, (tester) async {
      await open(tester, size: size, text: text, inDhivehi: true);
      expect(app.cutOff, isEmpty);
      await app.picture('edit dhivehi $name');
      await tapPage(line('Ferry times').box.center);
      expect(app.cutOff, isEmpty);
      await app.picture('edit dhivehi $name typing');
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('dark and tablet', (tester) async {
    await open(tester, size: tablet, isDark: true);
    await tapPage(line('Ferry times').box.center);
    await app.picture('edit tablet dark');
    expect(tester.takeException(), isNull);
  });
}

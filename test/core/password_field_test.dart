import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/password_field.dart';

void main() {
  testWidgets('the keyboard never learns a password, also not one that can be seen', (tester) async {
    var isHidden = true;
    final controller = TextEditingController();
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Material(
          child: StatefulBuilder(
            builder: (_, setState) => PasswordField(
              controller: controller,
              label: 'Password',
              isHidden: isHidden,
              onHide: (hides) => setState(() => isHidden = hides),
            ),
          ),
        ),
      ),
    );
    Object? sent(String name) => tester.testTextInput.setClientArgs![name];
    void expectSecret() => expect(
      [
        for (final name in ['enableIMEPersonalizedLearning', 'autocorrect', 'enableSuggestions']) sent(name),
      ],
      [false, false, false],
    );

    await tester.showKeyboard(find.byType(TextField));
    expect(sent('obscureText'), isTrue);
    expectSecret();
    await tester.tap(find.byTooltip('Show password'));
    await tester.pump();
    expect(
      (sent('obscureText'), (sent('inputType')! as Map)['name']),
      (false, 'TextInputType.visiblePassword'),
    );
    expectSecret();
  });
}

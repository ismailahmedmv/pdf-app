import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/change_document.dart';
import 'package:pdf_app/core/password_field.dart';
import 'package:pdf_app/core/problem_text.dart';
import 'package:pdf_app/core/question_buttons.dart';
import 'package:pdf_app/core/theme.dart';

/// How well two colours can be told apart, from 1 to 21. Text needs 4.5.
double contrast(Color a, Color b) {
  final (one, other) = (a.computeLuminance() + 0.05, b.computeLuminance() + 0.05);
  return one > other ? one / other : other / one;
}

void main() {
  for (final brightness in Brightness.values) {
    final colors = buildTheme(brightness).colorScheme;

    test('every text can be read in the ${brightness.name} colours', () {
      for (final (text, behind) in [
        (colors.onPrimary, colors.primary),
        (colors.onPrimaryContainer, colors.primaryContainer),
        (colors.onSecondaryContainer, colors.secondaryContainer),
        (colors.onTertiaryContainer, colors.tertiaryContainer),
        (colors.onInverseSurface, colors.inverseSurface),
        (colors.onError, colors.error),
        (colors.onErrorContainer, colors.errorContainer),
        for (final surface in [
          colors.surface,
          colors.surfaceContainerLowest,
          colors.surfaceContainerLow,
          colors.surfaceContainer,
          colors.surfaceContainerHigh,
          colors.surfaceContainerHighest,
        ])
          for (final text in [colors.primary, colors.error, colors.onSurface, colors.onSurfaceVariant])
            (text, surface),
      ]) {
        expect(contrast(text, behind), greaterThanOrEqualTo(4.5), reason: '$text on $behind');
      }
    });

    testWidgets('only the button that deletes is red, with a sign, in ${brightness.name}', (tester) async {
      Future<void> ask(bool? deletes) async {
        await tester.pumpWidget(
          MaterialApp(
            key: UniqueKey(),
            theme: buildTheme(brightness),
            home: Builder(
              builder: (context) => TextButton(
                onPressed: () =>
                    askWhich(context, title: 'Title', text: 'Text', no: 'No', yes: 'Yes', deletes: deletes),
                child: const Text('Ask'),
              ),
            ),
          ),
        );
        await tester.tap(find.text('Ask'));
        await tester.pumpAndSettle();
      }

      bool isRed(String label) {
        final button = find.ancestor(of: find.text(label), matching: find.byType(Material)).first;
        final text = tester.renderObject<RenderParagraph>(find.text(label)).text.style!.color;
        return tester.widget<Material>(button).color == colors.primary || text == colors.primary;
      }

      await ask(null);
      expect(find.byIcon(Icons.delete_outline), findsNothing);
      for (final (deletes, red, plain) in [(true, 'Yes', 'No'), (false, 'No', 'Yes')]) {
        await ask(deletes);
        expect(
          find.descendant(
            of: find.widgetWithText(DeleteButton, red),
            matching: find.byIcon(Icons.delete_outline),
          ),
          findsOneWidget,
        );
        expect(isRed(red), isTrue);
        expect(isRed(plain), isFalse);
      }
    });
  }

  testWidgets('what is wrong has a sign and is not red', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(Brightness.light),
        home: const Material(child: ProblemText('Wrong')),
      ),
    );
    expect(find.byIcon(Icons.warning_amber_rounded), findsOneWidget);
    final color = tester.widget<Text>(find.text('Wrong')).style!.color;
    expect(color, isNot(buildTheme(Brightness.light).colorScheme.primary));
  });

  testWidgets('a screen reader hears what is wrong as part of the field', (tester) async {
    final controller = TextEditingController();
    addTearDown(controller.dispose);
    await tester.pumpWidget(
      MaterialApp(
        home: Material(
          child: PasswordField(controller: controller, label: 'Password', isHidden: true, problem: 'Wrong'),
        ),
      ),
    );
    final field = tester.getSemantics(find.byType(EditableText));
    expect(field.flagsCollection.isTextField, isTrue);
    expect(field.hint, 'Wrong');
  });
}

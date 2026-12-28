import 'package:material_ui/material_ui.dart';

import '../core/question_buttons.dart';
import '../sign/signature_art.dart';
import '../words/words.dart';

/// Shows the saved signature. True when the person wants to delete it.
Future<bool> showSignature(BuildContext context, SignatureArt signature) async =>
    await showDialog<bool>(
      context: context,
      builder: (context) => _SignatureDialog(signature: signature),
    ) ??
    false;

/// Pops with true to delete the signature.
class _SignatureDialog extends StatelessWidget {
  const _SignatureDialog({required this.signature});
  final SignatureArt signature;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: Text(context.words.yourSignature),
    content: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 12,
      children: [
        // Always on white, like paper.
        Container(
          width: 320,
          height: 112,
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.white,
            border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Semantics(
            image: true,
            label: context.words.yourSignature,
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: CustomPaint(size: signature.size, painter: _SignaturePainter(signature)),
            ),
          ),
        ),
        Text(context.words.signatureKeptText),
      ],
    ),
    actions: [
      DeleteButton(
        context.words.deleteSignature,
        isMain: false,
        onPressed: () => Navigator.pop(context, true),
      ),
      PlainButton(context.words.close, look: PlainLook.filled, onPressed: () => Navigator.pop(context)),
    ],
  );
}

class _SignaturePainter extends CustomPainter {
  const _SignaturePainter(this.signature);
  final SignatureArt signature;

  @override
  void paint(Canvas canvas, Size size) => signature.paint(canvas, size);

  @override
  bool shouldRepaint(_SignaturePainter old) => old.signature != signature;
}

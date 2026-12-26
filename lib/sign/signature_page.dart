import 'package:flutter/gestures.dart';
import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../files/file_service.dart';
import 'ink_color.dart';
import 'sign_tools.dart';
import 'signature_art.dart';
import 'signature_store.dart';
import 'text_direction.dart';

enum _Way {
  draw('Draw', Icons.draw_outlined),
  type('Type', Icons.keyboard_outlined),
  picture('Picture', Icons.image_outlined);

  const _Way(this.label, this.icon);
  final String label;
  final IconData icon;
}

/// Makes a signature, or offers the one used before. Pops with a
/// [SignatureArt], or null when the person goes back.
class SignaturePage extends StatefulWidget {
  const SignaturePage({super.key, this.lastUsed});

  /// Made earlier while working on this file.
  final SignatureArt? lastUsed;

  @override
  State<SignaturePage> createState() => _SignaturePageState();
}

class _SignaturePageState extends State<SignaturePage> {
  final _typed = TextEditingController();
  final _strokes = <List<Offset>>[];
  _Way _way = _Way.draw;
  InkColor _ink = InkColor.black;
  PictureSignature? _picture;
  SignatureArt? _remembered;
  bool _remember = false;

  @override
  void initState() {
    super.initState();
    signatureStore.load().then((art) {
      if (mounted && art != null) setState(() => _remembered = art);
    });
  }

  @override
  void dispose() {
    _typed.dispose();
    super.dispose();
  }

  SignatureArt? get _art => switch (_way) {
    _Way.draw => _strokes.isEmpty ? null : DrawnSignature.crop(_strokes, _ink),
    _Way.type => _typed.text.trim().isEmpty ? null : TypedSignature(_typed.text.trim(), _ink),
    _Way.picture => _picture,
  };

  Future<void> _use(SignatureArt art) async {
    if (_remember) {
      try {
        await signatureStore.save(art);
      } on Object {
        if (mounted) showMessage(context, 'Your signature could not be remembered this time.');
      }
    }
    if (mounted) Navigator.pop(context, art);
  }

  Future<void> _forget() async {
    try {
      await signatureStore.delete();
      if (!mounted) return;
      setState(() => _remembered = null);
      showMessage(context, 'Your signature was deleted from this device.');
    } on Object {
      if (mounted) showMessage(context, 'Your signature could not be deleted. Please try again.');
    }
  }

  Future<void> _choosePicture() async {
    try {
      final files = await fileService.pickPictures();
      if (files.isEmpty) return;
      final picture = await PictureSignature.decode(files.first.bytes);
      if (mounted) setState(() => _picture = picture);
    } on Object {
      if (mounted) showMessage(context, 'That picture could not be opened. Try another one.');
    }
  }

  @override
  Widget build(BuildContext context) {
    final art = _art;
    final theme = Theme.of(context);
    final earlier = _remembered ?? widget.lastUsed;
    return Scaffold(
      appBar: AppBar(title: const Text('Add a signature')),
      body: SafeArea(
        child: Align(
          alignment: Alignment.topCenter,
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 600),
            child: Column(
              children: [
                Expanded(
                  child: ListView(
                    padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                    children: [
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Icon(Icons.info_outline, size: 20, color: theme.colorScheme.onSurfaceVariant),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Text(
                              'This is a picture of a signature, not a certificate signature.',
                              style: theme.textTheme.bodyMedium?.copyWith(
                                color: theme.colorScheme.onSurfaceVariant,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      if (earlier != null) ...[
                        _EarlierSignature(
                          art: earlier,
                          onUse: () => Navigator.pop(context, earlier),
                          onDelete: _remembered == null ? null : _forget,
                        ),
                        const SizedBox(height: 24),
                        Text('Or make a new one', style: theme.textTheme.titleMedium),
                        const SizedBox(height: 8),
                      ],
                      Wrap(
                        spacing: 8,
                        children: [
                          for (final way in _Way.values)
                            ChoiceChip(
                              label: Text(way.label),
                              avatar: Icon(way.icon),
                              showCheckmark: false,
                              materialTapTargetSize: MaterialTapTargetSize.padded,
                              selected: _way == way,
                              onSelected: (_) => setState(() => _way = way),
                            ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      ...switch (_way) {
                        _Way.draw => _drawing(),
                        _Way.type => _typing(),
                        _Way.picture => _pictureChoice(),
                      },
                      if (signatureStore.isAvailable) ...[
                        const SizedBox(height: 8),
                        CheckboxListTile(
                          contentPadding: EdgeInsets.zero,
                          controlAffinity: ListTileControlAffinity.leading,
                          title: const Text('Remember on this device'),
                          subtitle: const Text('Kept only inside this app. You can delete it here.'),
                          value: _remember,
                          onChanged: (value) => setState(() => _remember = value ?? false),
                        ),
                      ],
                    ],
                  ),
                ),
                // Outside the list, so that the keyboard cannot cover it.
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                  child: SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      onPressed: art == null ? null : () => _use(art),
                      child: const Text('Use this signature'),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _inks() => InkRow(chosen: _ink, onChosen: (ink) => setState(() => _ink = ink));

  List<Widget> _drawing() => [
    _Paper(
      child: Semantics(
        label: 'Draw your signature here',
        child: SignaturePad(strokes: _strokes, ink: _ink, onChanged: () => setState(() {})),
      ),
    ),
    Wrap(
      alignment: WrapAlignment.spaceBetween,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        _inks(),
        Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            IconButton(
              tooltip: 'Undo stroke',
              onPressed: _strokes.isEmpty ? null : () => setState(_strokes.removeLast),
              icon: const Icon(Icons.undo),
            ),
            TextButton(
              onPressed: _strokes.isEmpty ? null : () => setState(_strokes.clear),
              child: const Text('Clear'),
            ),
          ],
        ),
      ],
    ),
  ];

  List<Widget> _typing() => [
    TextField(
      controller: _typed,
      autofocus: true,
      maxLength: 60,
      textCapitalization: TextCapitalization.words,
      textDirection: directionOf(_typed.text),
      decoration: const InputDecoration(
        labelText: 'Your name',
        border: OutlineInputBorder(),
        counterText: '',
      ),
      onChanged: (_) => setState(() {}),
    ),
    const SizedBox(height: 12),
    _Paper(
      child: _Preview(art: _art, emptyText: 'Your signature shows here'),
    ),
    _inks(),
  ];

  List<Widget> _pictureChoice() => [
    _Paper(
      child: _Preview(art: _picture, emptyText: 'No picture chosen'),
    ),
    const SizedBox(height: 8),
    Align(
      alignment: AlignmentDirectional.centerStart,
      child: OutlinedButton.icon(
        onPressed: _choosePicture,
        icon: const Icon(Icons.image_outlined),
        label: Text(_picture == null ? 'Choose a picture' : 'Choose another picture'),
      ),
    ),
  ];
}

/// White in both themes, as the page it goes on is white.
class _Paper extends StatelessWidget {
  const _Paper({required this.child, this.height = 200});
  final Widget child;
  final double height;

  @override
  Widget build(BuildContext context) => Container(
    height: height,
    clipBehavior: Clip.antiAlias,
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(12),
      border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
    ),
    child: child,
  );
}

class _Preview extends StatelessWidget {
  const _Preview({required this.art, this.emptyText = ''});
  final SignatureArt? art;
  final String emptyText;

  @override
  Widget build(BuildContext context) {
    final art = this.art;
    if (art == null) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Text(
            emptyText,
            textAlign: TextAlign.center,
            style: const TextStyle(color: Color(0xFF666666)),
          ),
        ),
      );
    }
    return Padding(
      padding: const EdgeInsets.all(12),
      child: Semantics(
        image: true,
        label: 'Your signature',
        child: FittedBox(
          fit: BoxFit.scaleDown,
          child: CustomPaint(size: art.size, painter: _ArtPainter(art)),
        ),
      ),
    );
  }
}

class _ArtPainter extends CustomPainter {
  const _ArtPainter(this.art);
  final SignatureArt art;

  @override
  void paint(Canvas canvas, Size size) => art.paint(canvas, size);
  @override
  bool shouldRepaint(_ArtPainter old) => old.art != art;
}

class _EarlierSignature extends StatelessWidget {
  const _EarlierSignature({required this.art, required this.onUse, required this.onDelete});
  final SignatureArt art;
  final VoidCallback onUse;

  /// Null when it is not kept on the device, so there is nothing to delete.
  final VoidCallback? onDelete;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(
        onDelete == null ? 'Used just now' : 'Remembered on this device',
        style: Theme.of(context).textTheme.titleMedium,
      ),
      const SizedBox(height: 8),
      _Paper(height: 112, child: _Preview(art: art)),
      const SizedBox(height: 8),
      Wrap(
        spacing: 8,
        children: [
          FilledButton.tonal(onPressed: onUse, child: const Text('Use it again')),
          if (onDelete != null) TextButton(onPressed: onDelete, child: const Text('Delete from this device')),
        ],
      ),
    ],
  );
}

/// Takes strokes from a finger, pen or mouse into [strokes].
class SignaturePad extends StatefulWidget {
  const SignaturePad({super.key, required this.strokes, required this.ink, required this.onChanged});
  final List<List<Offset>> strokes;
  final InkColor ink;
  final VoidCallback onChanged;

  @override
  State<SignaturePad> createState() => _SignaturePadState();
}

class _SignaturePadState extends State<SignaturePad> {
  int? _pointer;
  Size _size = Size.zero;

  void _down(PointerDownEvent event) {
    final isOtherButton = event.kind == PointerDeviceKind.mouse && event.buttons != kPrimaryButton;
    if (_pointer != null || isOtherButton) return;
    _pointer = event.pointer;
    widget.strokes.add([event.localPosition]);
    widget.onChanged();
  }

  void _move(PointerMoveEvent event) {
    if (event.pointer != _pointer || widget.strokes.isEmpty) return;
    final point = Offset(
      event.localPosition.dx.clamp(0, _size.width),
      event.localPosition.dy.clamp(0, _size.height),
    );
    final stroke = widget.strokes.last;
    if ((point - stroke.last).distance < 1.5) return;
    stroke.add(point);
    widget.onChanged();
  }

  void _up(PointerEvent event) {
    if (event.pointer == _pointer) _pointer = null;
  }

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      _size = constraints.biggest;
      // Taking every touch at once keeps the screen from scrolling instead.
      return RawGestureDetector(
        gestures: {
          EagerGestureRecognizer: GestureRecognizerFactoryWithHandlers<EagerGestureRecognizer>(
            EagerGestureRecognizer.new,
            (_) {},
          ),
        },
        child: Listener(
          behavior: HitTestBehavior.opaque,
          onPointerDown: _down,
          onPointerMove: _move,
          onPointerUp: _up,
          onPointerCancel: _up,
          child: MouseRegion(
            cursor: SystemMouseCursors.precise,
            child: CustomPaint(
              painter: _PadPainter(widget.strokes, widget.ink.color),
              child: widget.strokes.isEmpty
                  ? const Center(
                      child: Padding(
                        padding: EdgeInsets.all(12),
                        child: Text(
                          'Draw your signature here',
                          textAlign: TextAlign.center,
                          style: TextStyle(color: Color(0xFF666666)),
                        ),
                      ),
                    )
                  : const SizedBox.expand(),
            ),
          ),
        ),
      );
    },
  );
}

class _PadPainter extends CustomPainter {
  const _PadPainter(this.strokes, this.color);
  final List<List<Offset>> strokes;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final y = size.height * 0.75;
    canvas.drawLine(Offset(24, y), Offset(size.width - 24, y), Paint()..color = const Color(0xFFD5DADF));
    DrawnSignature.paintStrokes(canvas, strokes, color);
  }

  @override
  bool shouldRepaint(_PadPainter old) => true;
}

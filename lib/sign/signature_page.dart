import 'dart:math';

import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/close_page.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/picture_room.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../words/words.dart';
import 'ink_color.dart';
import 'sign_tools.dart';
import 'signature_art.dart';
import 'signature_store.dart';
import 'text_direction.dart';

enum _Way {
  draw,
  type,
  picture;

  String label(Words words) => switch (this) {
    draw => words.quickDraw,
    type => words.wayType,
    picture => words.wayPicture,
  };
}

/// Null when the person goes back. [lastUsed] was made earlier while working on this file.
Future<SignatureArt?> askForSignature(BuildContext context, {SignatureArt? lastUsed}) {
  final screen = MediaQuery.sizeOf(context);
  // A phone keeps the whole screen when it is turned for more room to sign.
  final isFull = !isWideLayout(context) || screen.height < 600;
  final page = SignaturePage(lastUsed: lastUsed);
  return showDialog<SignatureArt>(
    context: context,
    // A touch beside it should not lose a drawn signature.
    barrierDismissible: false,
    useSafeArea: !isFull,
    builder: (context) => isFull
        ? Dialog.fullscreen(child: page)
        : Dialog(
            clipBehavior: Clip.antiAlias,
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 560, maxHeight: 640),
              child: page,
            ),
          ),
  );
}

/// Makes a signature, or offers the one used before. Pops with a [SignatureArt].
class SignaturePage extends StatefulWidget {
  const SignaturePage({super.key, this.lastUsed});
  final SignatureArt? lastUsed;

  @override
  State<SignaturePage> createState() => _SignaturePageState();
}

class _SignaturePageState extends State<SignaturePage> {
  final _typed = TextEditingController();
  final _nameFocus = FocusNode(debugLabel: 'Name');
  final _addFocus = FocusNode(debugLabel: 'Add to the page');
  final _strokes = <List<Offset>>[];
  _Way _way = _Way.draw;
  InkColor _ink = InkColor.black;
  PictureSignature? _picture;

  /// Nothing is shown before it is known whether there is one.
  bool _isReady = false;
  SignatureArt? _remembered;
  bool _makesNew = false;
  bool _remember = false;

  /// The signature is chosen, and the window closes once it is stored.
  bool _isStoring = false;

  SignatureArt? get _earlier => _remembered ?? widget.lastUsed;

  @override
  void initState() {
    super.initState();
    signatureStore.load().then((art) {
      if (!mounted) return;
      setState(() {
        _remembered = art;
        _isReady = true;
      });
    });
  }

  @override
  void dispose() {
    _typed.dispose();
    _nameFocus.dispose();
    _addFocus.dispose();
    super.dispose();
  }

  SignatureArt? get _art => switch (_way) {
    _Way.draw => _strokes.isEmpty ? null : DrawnSignature.crop(_strokes, _ink),
    _Way.type => _typed.text.trim().isEmpty ? null : TypedSignature(_typed.text.trim(), _ink),
    _Way.picture => _picture,
  };

  bool get _isBegun => _strokes.isNotEmpty || _typed.text.trim().isNotEmpty;

  /// The next thing to do for the way to type is typing, also when it was chosen with a key.
  void _choose(_Way way) {
    setState(() => _way = way);
    if (way != _Way.type) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _nameFocus.requestFocus();
    });
  }

  KeyEventResult _onKey(FocusNode node, KeyEvent event) {
    final isEscape = event is KeyDownEvent && event.logicalKey == LogicalKeyboardKey.escape;
    if (!isEscape) return KeyEventResult.ignored;
    Navigator.maybePop(context);
    return KeyEventResult.handled;
  }

  Future<void> _askToLeave() async {
    final leaves = await askYesOrNo(
      context,
      title: context.words.throwSignatureTitle,
      text: context.words.throwSignatureText,
      no: context.words.backToSignature,
      yes: context.words.throwAway,
      deletes: true,
    );
    if (leaves && mounted) closePage<void>(context);
  }

  Future<void> _use(SignatureArt art) async {
    if (_isStoring) return;
    if (_remember) {
      setState(() => _isStoring = true);
      try {
        await signatureStore.save(art);
      } on Object {
        if (mounted) showMessage(context, context.words.signatureNotKept);
      }
    }
    if (mounted) closePage(context, art);
  }

  Future<void> _forget() async {
    try {
      await signatureStore.delete();
      if (!mounted) return;
      setState(() => _remembered = null);
      showMessage(context, context.words.signatureDeleted);
    } on Object {
      if (mounted) showMessage(context, context.words.signatureNotDeleted);
    }
  }

  Future<void> _choosePicture() async {
    PdfFile? file;
    try {
      file = (await fileService.pickPictures()).firstOrNull;
      if (file == null) return;
      final picture = await PictureSignature.decode(file.bytes);
      if (mounted) setState(() => _picture = picture);
    } on PictureTooLarge {
      if (!mounted) return;
      final words = context.words;
      showMessage(context, words.picturesTooLarge(1, words.apart(file!.name)));
    } on Object {
      if (mounted) showMessage(context, context.words.pictureNotOpened);
    }
  }

  @override
  Widget build(BuildContext context) {
    final earlier = _makesNew ? null : _earlier;
    final art = _art;
    return PopScope(
      canPop: !_isStoring && (earlier != null || _earlier == null && !_isBegun),
      onPopInvokedWithResult: (didPop, _) {
        if (didPop || _isStoring) return;
        _earlier == null ? _askToLeave() : setState(() => _makesNew = false);
      },
      // Esc goes back, wherever the focus is.
      child: Focus(
        autofocus: true,
        skipTraversal: true,
        onKeyEvent: _onKey,
        child: Scaffold(
          appBar: AppBar(title: Text(context.words.addSignature)),
          body: !_isReady
              ? null
              : SafeArea(
                  child: Align(
                    alignment: Alignment.topCenter,
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 600),
                      child: SingleChildScrollView(
                        padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: earlier == null ? _making() : _choosing(earlier),
                        ),
                      ),
                    ),
                  ),
                ),
          // Outside the list, so that the keyboard cannot cover it.
          bottomNavigationBar: !_isReady || earlier != null
              ? null
              : Material(
                  color: Theme.of(context).colorScheme.surfaceContainer,
                  child: SafeArea(
                    top: false,
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      child: FilledButton(
                        focusNode: _addFocus,
                        onPressed: art == null || _isStoring ? null : () => _use(art),
                        child: Text(context.words.addToPage),
                      ),
                    ),
                  ),
                ),
        ),
      ),
    );
  }

  List<Widget> _choosing(SignatureArt earlier) => [
    Semantics(
      header: true,
      child: Text(context.words.yourSignature, style: Theme.of(context).textTheme.titleMedium),
    ),
    const SizedBox(height: 12),
    _Paper(height: 150, child: _Preview(art: earlier)),
    const SizedBox(height: 12),
    FilledButton.icon(
      onPressed: () => Navigator.pop(context, earlier),
      icon: const Icon(Icons.check),
      label: Text(context.words.useSignatureAgain),
    ),
    const SizedBox(height: 8),
    if (_remembered != null)
      TextButton(
        onPressed: _forget,
        child: Text(context.words.deleteSignature, textAlign: TextAlign.center),
      ),
    const SizedBox(height: 8),
    Text(
      _remembered == null ? context.words.usedJustNow : context.words.signatureKeptText,
      textAlign: TextAlign.center,
      style: Theme.of(context).textTheme.bodyMedium,
    ),
    const Divider(height: 40),
    OutlinedButton.icon(
      onPressed: () => setState(() => _makesNew = true),
      icon: const Icon(Icons.draw_outlined),
      label: Text(context.words.makeNewSignature),
    ),
  ];

  List<Widget> _making() => [
    LayoutBuilder(
      builder: (context, constraints) => SegmentedButton<_Way>(
        segments: [
          for (final way in _Way.values) ButtonSegment(value: way, label: Text(way.label(context.words))),
        ],
        selected: {_way},
        showSelectedIcon: false,
        // One below the other when large letters leave no room.
        direction: constraints.maxWidth < 260 * MediaQuery.textScalerOf(context).scale(1)
            ? Axis.vertical
            : Axis.horizontal,
        onSelectionChanged: (chosen) => _choose(chosen.single),
      ),
    ),
    const SizedBox(height: 16),
    ...switch (_way) {
      _Way.draw => _drawing(),
      _Way.type => _typing(),
      _Way.picture => _pictureChoice(),
    },
    const SizedBox(height: 8),
    if (signatureStore.isAvailable)
      SwitchListTile(
        contentPadding: EdgeInsets.zero,
        title: Text(context.words.rememberSignature),
        subtitle: Text(context.words.rememberSignatureHint),
        value: _remember,
        onChanged: (value) => setState(() => _remember = value),
      ),
    const SizedBox(height: 16),
    const _AboutSignatures(),
  ];

  Widget _inks() => InkRow(chosen: _ink, onChosen: (ink) => setState(() => _ink = ink));

  List<Widget> _drawing() => [
    _Paper(
      // As a whole in sight, also on a phone that is turned, because a finger on it does not scroll.
      height: min(200, MediaQuery.sizeOf(context).height * 0.4),
      child: Semantics(
        label: context.words.drawSignatureHere,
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
              tooltip: context.words.undoStroke,
              onPressed: _strokes.isEmpty ? null : () => setState(_strokes.removeLast),
              icon: const Icon(Icons.undo),
            ),
            TextButton(
              onPressed: _strokes.isEmpty ? null : () => setState(_strokes.clear),
              child: Text(context.words.clear),
            ),
          ],
        ),
      ],
    ),
  ];

  List<Widget> _typing() => [
    TextField(
      controller: _typed,
      focusNode: _nameFocus,
      maxLength: 60,
      textCapitalization: TextCapitalization.words,
      textDirection: directionOf(_typed.text),
      decoration: InputDecoration(
        labelText: context.words.yourName,
        border: const OutlineInputBorder(),
        counterText: '',
      ),
      onChanged: (_) => setState(() {}),
      onSubmitted: (_) => _addFocus.requestFocus(),
    ),
    const SizedBox(height: 12),
    _Paper(
      child: _Preview(art: _art, emptyText: context.words.signatureShowsHere),
    ),
    _inks(),
  ];

  List<Widget> _pictureChoice() => [
    _Paper(
      child: _Preview(art: _picture, emptyText: context.words.noPictureChosen),
    ),
    const SizedBox(height: 8),
    Align(
      alignment: AlignmentDirectional.centerStart,
      child: OutlinedButton.icon(
        onPressed: _choosePicture,
        icon: const Icon(Icons.image_outlined),
        label: Text(_picture == null ? context.words.choosePicture : context.words.chooseOtherPicture),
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
        label: context.words.yourSignature,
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

class _AboutSignatures extends StatelessWidget {
  const _AboutSignatures();

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return DecoratedBox(
      decoration: BoxDecoration(color: colors.surfaceContainerHigh, borderRadius: BorderRadius.circular(12)),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(Icons.info_outline, size: 20, color: colors.primary),
            const SizedBox(width: 12),
            Expanded(child: Text(context.words.aboutSignature)),
          ],
        ),
      ),
    );
  }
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
                  ? Center(
                      child: Padding(
                        padding: const EdgeInsets.all(12),
                        child: Text(
                          context.words.drawSignatureHere,
                          textAlign: TextAlign.center,
                          style: const TextStyle(color: Color(0xFF666666)),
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

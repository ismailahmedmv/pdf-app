import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../drafts/draft_stay.dart';
import '../files/open_with.dart';
import '../read_aloud/speaker.dart';
import '../words/words.dart';

/// Short answers to common questions.
class HelpView extends StatelessWidget {
  const HelpView({super.key});

  /// Only what is true on this system.
  List<({String question, String answer})> _entries(Words words) {
    final isAndroid = !kIsWeb && defaultTargetPlatform == TargetPlatform.android;
    return [
      (question: words.helpFiles, answer: kIsWeb ? words.helpFilesBrowser : words.helpFilesText),
      if (!kIsWeb) (question: words.helpStopped, answer: words.helpStoppedText(DraftStay.days)),
      (question: words.helpSignature, answer: words.helpSignatureText),
      (question: words.helpSending, answer: words.helpSendingText),
      (question: words.helpOwner, answer: words.helpOwnerText),
      (question: words.helpPasswords, answer: words.helpPasswordsText),
      (question: words.helpDhivehi, answer: words.helpDhivehiText),
      (question: words.helpCropping, answer: words.helpCroppingText),
      (question: words.helpChanging, answer: words.helpChangingText),
      (question: words.helpEditing, answer: words.helpEditingText),
      (question: words.helpSize, answer: words.helpSizeText),
      if (canReadAloud) (question: words.helpVoice, answer: words.helpVoiceText(defaultTargetPlatform.name)),
      if (isAndroid) (question: words.helpScanning, answer: words.helpScanningText),
    ];
  }

  @override
  Widget build(BuildContext context) => SingleChildScrollView(
    padding: const EdgeInsets.only(bottom: 24),
    // Not a list that builds only what is in sight, because it would close the answers that are scrolled away.
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final (:question, :answer) in _entries(context.words)) ...[
          _Entry(question, answer),
          const Divider(height: 1, indent: 16, endIndent: 16),
        ],
        const _DoubleClickEntry(),
      ],
    ),
  );
}

/// Only where the settings have the switch that it tells about.
class _DoubleClickEntry extends StatefulWidget {
  const _DoubleClickEntry();

  @override
  State<_DoubleClickEntry> createState() => _DoubleClickEntryState();
}

class _DoubleClickEntryState extends State<_DoubleClickEntry> {
  final _lists = OpenWith.read();

  @override
  Widget build(BuildContext context) => FutureBuilder(
    future: _lists,
    builder: (context, lists) {
      if (lists.data == null) return const SizedBox.shrink();
      final words = context.words;
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _Entry(words.helpDoubleClick, words.helpDoubleClickText(words.openWith, words.defaultApp)),
          const Divider(height: 1, indent: 16, endIndent: 16),
        ],
      );
    },
  );
}

/// A question that shows its answer after a tap.
class _Entry extends StatefulWidget {
  const _Entry(this.question, this.answer);
  final String question;
  final String answer;

  @override
  State<_Entry> createState() => _EntryState();
}

class _EntryState extends State<_Entry> {
  bool _isOpen = false;

  void _turn() {
    setState(() => _isOpen = !_isOpen);
    if (!_isOpen) return;
    // An answer at the bottom would open out of sight. A long one shows from its question on.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      Scrollable.ensureVisible(context, alignmentPolicy: ScrollPositionAlignmentPolicy.keepVisibleAtEnd);
      Scrollable.ensureVisible(context, alignmentPolicy: ScrollPositionAlignmentPolicy.keepVisibleAtStart);
    });
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // The system says in its own words whether it is open. An [ExpansionTile] would say it in English.
        MergeSemantics(
          child: Semantics(
            button: true,
            expanded: _isOpen,
            onExpand: _isOpen ? null : _turn,
            onCollapse: _isOpen ? _turn : null,
            child: ListTile(
              title: Text(widget.question, style: theme.textTheme.titleMedium),
              trailing: Icon(_isOpen ? Icons.expand_less : Icons.expand_more),
              onTap: _turn,
            ),
          ),
        ),
        if (_isOpen)
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
            child: Text(
              widget.answer,
              style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
            ),
          ),
      ],
    );
  }
}

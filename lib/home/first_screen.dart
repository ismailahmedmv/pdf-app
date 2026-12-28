import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import 'tool_cards.dart';

/// The home screen until there are recent files: what the app does, why to trust it, and the ways to start. A browser
/// keeps no files, so it shows this every time.
class FirstScreen extends StatelessWidget {
  const FirstScreen({super.key, required this.onOpen, required this.onUse});

  final VoidCallback onOpen;
  final ValueChanged<Tool> onUse;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final theme = Theme.of(context);
    final isWide = isWideLayout(context);
    final cards = [
      ToolCard(signTool.icon, words.startSign, words.toolSignHint, onTap: () => onUse(signTool)),
      if (canScan) ToolCard(scanTool.icon, words.startScan, words.toolScanHint, onTap: () => onUse(scanTool)),
      ToolCard(shrinkTool.icon, words.startShrink, words.toolShrinkHint, onTap: () => onUse(shrinkTool)),
      ToolCard(combineTool.icon, words.startJoin, words.startJoinHint, onTap: () => onUse(combineTool)),
    ];
    final button = FilledButton.icon(
      onPressed: onOpen,
      style: FilledButton.styleFrom(minimumSize: const Size(240, 56)),
      icon: const Icon(Icons.folder_open),
      label: Text(words.openPdf),
    );
    final promises = ToolCards(
      cards: [
        _Promise(Icons.money_off, words.freeTitle, words.freeText),
        // A browser gets the app itself from the internet.
        if (kIsWeb)
          _Promise(Icons.cloud_off_outlined, words.filesStayHere, words.nothingUploaded)
        else
          _Promise(Icons.wifi_off, words.offlineTitle, words.filesStayHere),
        _Promise(Icons.verified_user_outlined, words.originalStays, words.originalStaysText),
      ],
    );
    // Large letters in the promises would push the button out of sight, and most people come for that.
    final isButtonFirst = MediaQuery.sizeOf(context).height < 480 * MediaQuery.textScalerOf(context).scale(1);
    final open = isWide ? Align(alignment: AlignmentDirectional.centerStart, child: button) : button;
    return Align(
      alignment: AlignmentDirectional.topStart,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 960),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Semantics(header: true, child: Text(words.firstTitle, style: theme.textTheme.headlineSmall)),
            const SizedBox(height: 16),
            isButtonFirst ? open : promises,
            const SizedBox(height: 20),
            isButtonFirst ? promises : open,
            SizedBox(height: isWide ? 28 : 20),
            SectionTitle(words.orStartWith),
            const SizedBox(height: 12),
            ToolCards(cards: cards, maxColumns: isWide ? min(cards.length, 4) : 2, minWidth: 150),
            if (canScan && defaultTargetPlatform == TargetPlatform.android)
              Padding(
                padding: const EdgeInsets.only(top: 12),
                child: Text(
                  words.scanNeedsInternet,
                  style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// One reason to trust the app.
class _Promise extends StatelessWidget {
  const _Promise(this.icon, this.title, this.text);
  final IconData icon;
  final String title;
  final String text;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final style = theme.textTheme.bodyMedium;
    return MergeSemantics(
      child: Row(
        spacing: 16,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, color: theme.colorScheme.primary),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: style?.copyWith(fontWeight: FontWeight.w500)),
                Text(text, style: style?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

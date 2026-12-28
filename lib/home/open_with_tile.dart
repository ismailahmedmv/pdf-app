import 'dart:async';

import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/open_document.dart';
import '../files/open_with.dart';
import '../words/words.dart';

/// Puts the app into the lists that Windows has for PDFs. Takes no room where there are none.
class OpenWithTile extends StatefulWidget {
  const OpenWithTile({super.key});

  @override
  State<OpenWithTile> createState() => _OpenWithTileState();
}

class _OpenWithTileState extends State<OpenWithTile> {
  OpenWith? _lists;

  @override
  void initState() {
    super.initState();
    unawaited(_read());
  }

  Future<void> _read() async {
    final lists = await OpenWith.read();
    if (mounted) setState(() => _lists = lists);
  }

  Future<void> _turn(bool on) async {
    final words = context.words;
    var message = on ? null : words.openWithRemoved;
    try {
      await OpenWith.turn(on: on);
    } on PlatformException {
      message = words.openWithFailed;
    }
    await _read();
    if (message != null && mounted) showMessage(context, message);
  }

  Future<void> _showDefaultApps() async {
    try {
      await OpenWith.showDefaultApps();
    } on PlatformException {
      if (mounted) showMessage(context, context.words.defaultAppsFailed);
    }
  }

  @override
  Widget build(BuildContext context) {
    final lists = _lists;
    if (lists == null) return const SizedBox.shrink();
    final color = Theme.of(context).colorScheme.primary;
    final words = context.words;
    return Column(
      children: [
        SwitchListTile(
          secondary: Icon(Icons.folder_open, color: color),
          title: Text(words.openWith),
          subtitle: Text(switch (lists) {
            OpenWith(isOn: true) => words.openWithOn,
            OpenWith(:final otherCopy?) => words.openWithOther(words.apart(otherCopy)),
            _ => words.openWithOff,
          }),
          value: lists.isOn,
          onChanged: _turn,
        ),
        if (lists.isOn)
          ListTile(
            leading: Icon(Icons.open_in_new, color: color),
            title: Text(words.defaultApp),
            subtitle: Text(words.defaultAppHint(words.apart('.pdf'), words.apart(appName))),
            onTap: _showDefaultApps,
          ),
      ],
    );
  }
}

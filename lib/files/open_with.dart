import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../core/app_info.dart';
import '../words/words.dart';

/// Whether this app is in the lists that Windows has for PDFs: "Open with" in File Explorer, and the apps that a person
/// can choose as the default one. An installer would put it there, but the app comes without one.
///
/// See `windows/runner/open_with.cpp`.
@immutable
class OpenWith {
  const OpenWith._({required this.isOn, required this.otherCopy});

  final bool isOn;

  /// The path of another copy of the app that is in the lists instead.
  final String? otherCopy;

  static const _channel = OptionalMethodChannel('open_with');

  /// Null when the app has nothing to do with these lists: on another system, and when it comes from the Microsoft
  /// Store, where its package is in them already.
  static Future<OpenWith?> read() => _ask('state');

  static Future<void> turn({required bool on}) => _ask(on ? 'turnOn' : 'turnOff');

  /// Corrects the lists when they point to where the app was before its folder was moved, or have texts in another
  /// language. Leaves them alone when they are turned off.
  static Future<void> repair() async {
    try {
      await _ask('repair');
    } on PlatformException {
      // The next start may work.
    }
  }

  /// Opens the page of Windows where a person chooses the default apps. An app cannot do that itself.
  static Future<void> showDefaultApps() => _ask('showDefaultApps');

  static Future<OpenWith?> _ask(String method) async {
    if (kIsWeb || defaultTargetPlatform != TargetPlatform.windows) return null;
    final answer = await _channel.invokeMapMethod<String, String>(method, {
      'name': appName,
      'fileType': currentWords.openWithFileType,
      'description': currentWords.openWithDescription,
    });
    if (answer == null) return null;
    return OpenWith._(
      isOn: answer['state'] == 'on',
      otherCopy: answer['state'] == 'otherCopy' ? answer['path'] : null,
    );
  }
}

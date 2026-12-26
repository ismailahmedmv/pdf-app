import 'dart:js_interop';

import 'package:web/web.dart' as web;

void Function() askBeforeLeaving(bool Function() hasUnsavedWork) {
  final listener = (web.Event event) {
    if (hasUnsavedWork()) event.preventDefault();
  }.toJS;
  web.window.addEventListener('beforeunload', listener);
  return () => web.window.removeEventListener('beforeunload', listener);
}

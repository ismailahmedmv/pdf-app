import 'dart:js_interop';

import 'package:web/web.dart' as web;

void Function() askBeforeLeaving(bool Function() hasUnsavedWork) {
  final listener = (web.BeforeUnloadEvent event) {
    if (!hasUnsavedWork()) return;
    event.preventDefault();
    // For browsers that do not go by the line above yet.
    event.returnValue = 'unsaved';
  }.toJS;
  web.window.addEventListener('beforeunload', listener);
  return () => web.window.removeEventListener('beforeunload', listener);
}

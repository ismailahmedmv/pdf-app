import 'leave_page_native.dart' if (dart.library.js_interop) 'leave_page_web.dart' as platform;

/// Lets a browser ask before it closes or reloads the page while [hasUnsavedWork] is true. An app has a window or a
/// way back that asks instead. Returns what stops it.
void Function() askBeforeLeaving(bool Function() hasUnsavedWork) => platform.askBeforeLeaving(hasUnsavedWork);

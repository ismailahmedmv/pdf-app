import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'engine_request.dart';
import 'pdfium_library_web.dart';

/// The program of the web worker that changes PDFs.
///
/// `tool/build_engine_worker.dart` turns it into `web/engine_worker.js`. Run
/// that tool after any change in this folder.
Future<void> main() async {
  await _startPdfium().toDart;
  final library = WebPdfiumLibrary(_pdfium);

  void onMessage(_Message event) {
    final message = event.data.dartify()! as Map<Object?, Object?>;
    final id = message['id'];
    try {
      final answer = runEngineRequest(library, message['method']! as String, message['request']! as Map);
      final value = answer['value'];
      final transfer = value is Uint8List ? [value.toJS.getProperty<JSObject>('buffer'.toJS)] : <JSObject>[];
      _postMessage({'id': id, 'answer': answer}.jsify(), transfer.toJS);
    } catch (error) {
      _postMessage({'id': id, 'crash': '$error'}.jsify(), <JSObject>[].toJS);
    }
  }

  _onMessage = onMessage.toJS;
  _postMessage({'isReady': true}.jsify(), <JSObject>[].toJS);
}

/// Both are set up in `pdfium_editor_web.dart`, from pdfrx's worker script.
@JS('pdfAppPdfium')
external PdfiumModule get _pdfium;
@JS('pdfAppStartPdfium')
external JSPromise<JSAny?> _startPdfium();

@JS('onmessage')
external set _onMessage(JSFunction handler);
@JS('postMessage')
external void _postMessage(JSAny? message, JSArray<JSObject> transfer);

extension type _Message(JSObject _) implements JSObject {
  external JSAny? get data;
}

import 'dart:async';
import 'dart:js_interop';
import 'dart:ui_web' show assetManager;

import 'package:pdfrx/pdfrx.dart';
import 'package:web/web.dart' as web;

import 'pdf_editor.dart';
import 'pdfium_editor.dart';

PdfEditor createPdfEditor() => PdfiumEditor(_run);

_EngineWorker? _worker;

Future<Map<Object?, Object?>> _run(String method, Map<String, Object?> request) {
  var worker = _worker;
  if (worker == null || worker.isStopped) worker = _worker = _EngineWorker();
  return worker.run(method, request);
}

/// A web worker with its own copy of PDFium, so that long work does not stop the screen.
///
/// It uses the PDFium that pdfrx already ships. It stops when it breaks, and
/// when it has been idle for a while, to give back its memory.
class _EngineWorker {
  _EngineWorker() {
    _worker.onmessage = _onMessage.toJS;
    _worker.onerror = ((web.Event _) => _stop('The PDF engine could not run.')).toJS;
  }

  final web.Worker _worker = web.Worker(_script().toJS);
  final _ready = Completer<void>();
  final _waiting = <int, Completer<Map<Object?, Object?>>>{};
  var _lastId = 0;
  var isStopped = false;
  Timer? _idle;

  Future<Map<Object?, Object?>> run(String method, Map<String, Object?> request) async {
    _idle?.cancel();
    final id = ++_lastId;
    final answer = _waiting[id] = Completer();
    unawaited(
      _ready.future.then((_) {
        if (!isStopped) _worker.postMessage({'id': id, 'method': method, 'request': request}.jsify());
      }),
    );
    return answer.future;
  }

  void _onMessage(web.MessageEvent event) {
    final message = event.data.dartify();
    if (message is! Map) return;
    if (message['isReady'] == true) return _ready.complete();
    // pdfrx's script reports a failed start like this.
    if (message['type'] == 'error') return _stop('${message['error']}');
    final id = message['id'];
    if (id is! num) return;
    final crash = message['crash'];
    // PDFium's memory cannot be trusted after a crash, so later work gets a new worker.
    if (crash != null) return _stop('$crash');
    _waiting.remove(id.toInt())?.complete(message['answer']! as Map);
    if (_waiting.isEmpty) _idle = Timer(const Duration(minutes: 1), () => _stop('Idle'));
  }

  void _stop(String reason) {
    isStopped = true;
    _idle?.cancel();
    _worker.terminate();
    for (final answer in _waiting.values) {
      answer.completeError(StateError(reason));
    }
    _waiting.clear();
  }

  static String _script() {
    final folder = Pdfrx.pdfiumWasmModulesUrl ?? assetManager.getAssetUrl('packages/pdfrx/assets/');
    final base = Uri.parse(web.document.baseURI);
    final pdfium = base.resolve(folder.endsWith('/') ? folder : '$folder/');
    final content =
        '''
const pdfiumWasmUrl = "${pdfium.resolve('pdfium.wasm')}";
importScripts("${pdfium.resolve('pdfium_worker.js')}");
self.pdfAppPdfium = Pdfium;
self.pdfAppStartPdfium = () => initializePdfium();
importScripts("${base.resolve('engine_worker.js')}");
''';
    final blob = web.Blob([content.toJS].toJS, web.BlobPropertyBag(type: 'application/javascript'));
    return web.URL.createObjectURL(blob);
  }
}

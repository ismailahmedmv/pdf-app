import 'dart:async';

import 'package:flutter/gestures.dart';

/// Follows one finger, a pen or the mouse from the first touch, to draw with it. Two fingers together are left to the
/// pages below, which move and zoom with them.
class OneFingerRecognizer extends OneSequenceGestureRecognizer {
  OneFingerRecognizer() : super(allowedButtonsFilter: (buttons) => buttons == kPrimaryButton);

  /// These get places on the screen.
  late void Function(Offset position, PointerDeviceKind device) onStart;
  late void Function(Offset position) onMove;
  late void Function() onEnd;

  /// It was not meant to draw after all.
  late void Function() onCancel;

  /// A second finger that comes later than this, or after the first has moved this far, does not count.
  static const _patience = Duration(milliseconds: 300);
  static const _slop = 8.0;

  int? _pointer;
  Offset _from = Offset.zero;

  /// Whether this finger draws for certain.
  bool _isSure = false;

  /// Whether the fingers that are down now move the pages.
  bool _hasGivenUp = false;
  Timer? _timer;

  @override
  void addAllowedPointer(PointerDownEvent event) {
    super.addAllowedPointer(event);
    if (_hasGivenUp) {
      resolvePointer(event.pointer, GestureDisposition.rejected);
    } else if (_pointer == null) {
      _pointer = event.pointer;
      _from = event.position;
      onStart(event.position, event.kind);
      event.kind == PointerDeviceKind.touch ? _timer = Timer(_patience, _makeSure) : _makeSure();
    } else if (_isSure) {
      // A hand that rests on the screen does not move the pages.
      resolvePointer(event.pointer, GestureDisposition.accepted);
    } else {
      _giveUp();
    }
  }

  void _makeSure() {
    if (_isSure || _pointer == null) return;
    _timer?.cancel();
    _isSure = true;
    resolve(GestureDisposition.accepted);
  }

  void _giveUp() {
    _timer?.cancel();
    _hasGivenUp = true;
    _pointer = null;
    onCancel();
    resolve(GestureDisposition.rejected);
  }

  @override
  void handleEvent(PointerEvent event) {
    if (event.pointer == _pointer) {
      switch (event) {
        case PointerMoveEvent():
          onMove(event.position);
          if ((event.position - _from).distance > _slop) _makeSure();
        case PointerUpEvent():
          _makeSure();
          _pointer = null;
          onEnd();
        case PointerCancelEvent():
          _giveUp();
        default:
      }
    }
    stopTrackingIfPointerNoLongerDown(event);
  }

  @override
  void rejectGesture(int pointer) {
    // The pages have taken this finger.
    if (pointer == _pointer) _giveUp();
  }

  @override
  void didStopTrackingLastPointer(int pointer) {
    _timer?.cancel();
    _pointer = null;
    _isSure = _hasGivenUp = false;
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  String get debugDescription => 'one finger';
}

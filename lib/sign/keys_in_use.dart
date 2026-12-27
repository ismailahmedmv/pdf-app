import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

/// Whether the person works with the keyboard now, and not with a finger or a mouse. Only then do the pages show that
/// they have the focus.
class KeysInUse extends ValueNotifier<bool> {
  KeysInUse() : super(false) {
    HardwareKeyboard.instance.addHandler(_onKey);
    GestureBinding.instance.pointerRouter.addGlobalRoute(_onPointer);
  }

  static final _keys = {
    ...{LogicalKeyboardKey.tab, LogicalKeyboardKey.escape, LogicalKeyboardKey.f6},
    ...{LogicalKeyboardKey.enter, LogicalKeyboardKey.numpadEnter, LogicalKeyboardKey.space},
    ...{LogicalKeyboardKey.arrowUp, LogicalKeyboardKey.arrowDown},
    ...{LogicalKeyboardKey.arrowLeft, LogicalKeyboardKey.arrowRight},
    ...{LogicalKeyboardKey.pageUp, LogicalKeyboardKey.pageDown},
    ...{LogicalKeyboardKey.home, LogicalKeyboardKey.end},
  };

  bool _onKey(KeyEvent event) {
    if (event is KeyDownEvent && _keys.contains(event.logicalKey)) value = true;
    return false;
  }

  void _onPointer(PointerEvent event) {
    if (event is PointerDownEvent) value = false;
  }

  @override
  void dispose() {
    HardwareKeyboard.instance.removeHandler(_onKey);
    GestureBinding.instance.pointerRouter.removeGlobalRoute(_onPointer);
    super.dispose();
  }
}

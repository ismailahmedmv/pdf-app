import 'package:cupertino_ui/cupertino_ui.dart';
import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import 'words.dart';

/// What Flutter and the PDF view say themselves, in Dhivehi, which they do not have. The texts that this app never
/// shows stay English.
final dhivehiFrame = <LocalizationsDelegate<Object?>>[
  _Delegate<WidgetsLocalizations>(_Widgets.new),
  _Delegate<MaterialLocalizations>(_Material.new),
  _Delegate<CupertinoLocalizations>(_Cupertino.new),
  PdfrxLocalizations.delegate((locale) => _Pdfrx(lookupWords(locale))),
];

class _Delegate<T> extends LocalizationsDelegate<T> {
  const _Delegate(this._make);
  final T Function(Words words) _make;

  @override
  bool isSupported(Locale locale) => locale.languageCode == 'dv';
  @override
  Future<T> load(Locale locale) => SynchronousFuture(_make(lookupWords(locale)));
  @override
  bool shouldReload(_Delegate<T> old) => false;
}

class _Pdfrx extends PdfrxLocalizations {
  const _Pdfrx(this._words);
  final Words _words;

  @override
  String pageLabel(int pageNumber) => _words.pageNumber(pageNumber);
}

class _Widgets extends DefaultWidgetsLocalizations {
  const _Widgets(this._words);
  final Words _words;

  @override
  TextDirection get textDirection => TextDirection.rtl;
  @override
  String get copyButtonLabel => _words.copy;
  @override
  String get cutButtonLabel => _words.cut;
  @override
  String get pasteButtonLabel => _words.paste;
  @override
  String get selectAllButtonLabel => _words.selectAll;
  @override
  String get shareButtonLabel => _words.share;
  @override
  String get reorderItemUp => _words.moveUp;
  @override
  String get reorderItemDown => _words.moveDown;
  @override
  String get reorderItemLeft => _words.moveLeft;
  @override
  String get reorderItemRight => _words.moveRight;
  @override
  String get reorderItemToStart => _words.moveToStart;
  @override
  String get reorderItemToEnd => _words.moveToEnd;
  @override
  String get radioButtonUnselectedLabel => _words.notSelected;
}

class _Material extends DefaultMaterialLocalizations {
  const _Material(this._words);
  final Words _words;

  /// For letters that need more height, see `buildTheme`.
  @override
  ScriptCategory get scriptCategory => ScriptCategory.tall;

  @override
  String get backButtonTooltip => _words.back;
  @override
  String get closeButtonTooltip => _words.close;
  @override
  String get closeButtonLabel => _words.close;
  @override
  String get cancelButtonLabel => _words.cancel;
  @override
  String get okButtonLabel => _words.ok;
  @override
  String get continueButtonLabel => _words.goOn;
  @override
  String get deleteButtonTooltip => _words.delete;
  @override
  String get clearButtonTooltip => _words.clear;
  @override
  String get moreButtonTooltip => _words.more;
  @override
  String get searchFieldLabel => _words.search;
  @override
  String get showMenuTooltip => _words.showMenu;
  @override
  String get popupMenuLabel => _words.menu;
  @override
  String get dialogLabel => _words.dialog;
  @override
  String get alertDialogLabel => _words.alert;
  @override
  String get bottomSheetLabel => _words.sheet;
  @override
  String get modalBarrierDismissLabel => _words.dismiss;
  @override
  String get menuDismissLabel => _words.closeNamed(_words.menu);
  @override
  String get scrimLabel => _words.dismiss;
  @override
  String scrimOnTapHint(String modalRouteContentName) => _words.closeNamed(modalRouteContentName);
  @override
  String get selectedDateLabel => _words.selected;
  @override
  String tabLabel({required int tabIndex, required int tabCount}) => _words.tabOf(tabIndex, tabCount);

  @override
  String get copyButtonLabel => _words.copy;
  @override
  String get cutButtonLabel => _words.cut;
  @override
  String get pasteButtonLabel => _words.paste;
  @override
  String get selectAllButtonLabel => _words.selectAll;
  @override
  String get shareButtonLabel => _words.share;

  @override
  String get reorderItemUp => _words.moveUp;
  @override
  String get reorderItemDown => _words.moveDown;
  @override
  String get reorderItemLeft => _words.moveLeft;
  @override
  String get reorderItemRight => _words.moveRight;
  @override
  String get reorderItemToStart => _words.moveToStart;
  @override
  String get reorderItemToEnd => _words.moveToEnd;

  @override
  String get licensesPageTitle => _words.licences;
  @override
  String licensesPackageDetailText(int licenseCount) => _words.licenceCount(licenseCount);

  @override
  String formatShortMonthDay(DateTime date) => _words.dateShort(date.day, _words.monthName('${date.month}'));
  @override
  String formatShortDate(DateTime date) =>
      _words.dateLong(date.day, _words.monthName('${date.month}'), date.year);
}

class _Cupertino extends DefaultCupertinoLocalizations {
  const _Cupertino(this._words);
  final Words _words;

  @override
  String get alertDialogLabel => _words.alert;
  @override
  String get backButtonLabel => _words.back;
  @override
  String get cancelButtonLabel => _words.cancel;
  @override
  String get modalBarrierDismissLabel => _words.dismiss;
  @override
  String get menuDismissLabel => _words.closeNamed(_words.menu);
  @override
  String get copyButtonLabel => _words.copy;
  @override
  String get cutButtonLabel => _words.cut;
  @override
  String get pasteButtonLabel => _words.paste;
  @override
  String get clearButtonLabel => _words.clear;
  @override
  String get selectAllButtonLabel => _words.selectAll;
  @override
  String get shareButtonLabel => _words.share;
  @override
  String tabSemanticsLabel({required int tabIndex, required int tabCount}) =>
      _words.tabOf(tabIndex, tabCount);
}

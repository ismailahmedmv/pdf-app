import 'dart:ui' show Locale;

const _yearFirst = {'CN', 'JP', 'KR', 'TW', 'HU', 'LT', 'MN', 'SE', 'CA', 'IR', 'ZA', 'BT'};
const _monthFirst = {'US', 'PH', 'PR', 'GU', 'FM', 'MH', 'PW', 'AS', 'VI', 'MP'};
const _withDots = {
  'DE',
  'AT',
  'CH',
  'RU',
  'UA',
  'PL',
  'CZ',
  'SK',
  'NO',
  'FI',
  'TR',
  'RO',
  'BG',
  'EE',
  'LV',
  'IS',
};
const _withDashes = {'NL', 'DK', 'IN', 'SE', 'CA', 'LT'};

/// A short date in the order used where the device is set to, such as
/// `26/12/2026`, `12/26/2026` or `2026-12-26`.
String dateText(DateTime date, Locale locale) {
  final country = locale.countryCode?.toUpperCase() ?? (locale.languageCode == 'en' ? 'US' : '');
  final day = date.day.toString().padLeft(2, '0');
  final month = date.month.toString().padLeft(2, '0');
  final year = date.year.toString().padLeft(4, '0');
  final separator = _withDots.contains(country) ? '.' : (_withDashes.contains(country) ? '-' : '/');
  final parts = _yearFirst.contains(country)
      ? [year, month, day]
      : (_monthFirst.contains(country) ? [month, day, year] : [day, month, year]);
  return parts.join(separator);
}

/// `74 KB` or `8.7 MB`, for people.
String fileSizeText(int bytes) {
  const thousand = 1024;
  final kilobytes = (bytes / thousand).ceil();
  if (kilobytes < thousand) return '$kilobytes KB';
  return '${(bytes / thousand / thousand).toStringAsFixed(1)} MB';
}

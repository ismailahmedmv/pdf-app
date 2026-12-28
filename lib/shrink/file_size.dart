/// `74 KB`, `8.7 MB` or `1.2 GB`, for people.
String fileSizeText(int bytes) {
  const thousand = 1024;
  final kilobytes = (bytes / thousand).ceil();
  if (kilobytes < thousand) return '$kilobytes KB';
  final megabytes = bytes / thousand / thousand;
  if (megabytes < thousand) return '${megabytes.toStringAsFixed(1)} MB';
  return '${(megabytes / thousand).toStringAsFixed(1)} GB';
}

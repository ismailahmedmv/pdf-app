{{flutter_js}}
{{flutter_build_config}}

// Everything comes from this site. Without these settings Flutter fetches its
// drawing engine and its fonts from Google's servers.
_flutter.loader.load({
  config: {
    canvasKitBaseUrl: 'canvaskit/',
    fontFallbackBaseUrl: 'fonts/',
  },
});

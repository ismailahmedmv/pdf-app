#ifndef RUNNER_WINDOW_CHANNELS_H_
#define RUNNER_WINDOW_CHANNELS_H_

#include <flutter_linux/flutter_linux.h>
#include <gtk/gtk.h>

/**
 * window_channels_connect:
 * @window: the window of the app.
 * @view: the view in it.
 *
 * Gives Dart the files that are dropped on the window (see
 * lib/files/incoming_files.dart), and lets it set the title (see
 * lib/workspace/window_title.dart).
 */
void window_channels_connect(GtkWindow* window, FlView* view);

#endif  // RUNNER_WINDOW_CHANNELS_H_

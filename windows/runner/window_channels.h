#ifndef RUNNER_WINDOW_CHANNELS_H_
#define RUNNER_WINDOW_CHANNELS_H_

#include <flutter/binary_messenger.h>
#include <flutter/encodable_value.h>
#include <flutter/method_channel.h>
#include <windows.h>

#include <deque>
#include <memory>

// Gives Dart the files that are dropped on the window (see
// lib/files/incoming_files.dart), and lets it set the title (see
// lib/workspace/window_title.dart), offer the app for PDFs (see
// lib/files/open_with.dart) and name the shortcuts on its icon (see
// lib/home/icon_shortcuts.dart).
class WindowChannels {
 public:
  // |view| is the view in |window|. Both must outlive this.
  WindowChannels(HWND window, HWND view, flutter::BinaryMessenger* messenger);
  ~WindowChannels();

  WindowChannels(const WindowChannels&) = delete;
  WindowChannels& operator=(const WindowChannels&) = delete;

 private:
  HWND view_;
  flutter::MethodChannel<flutter::EncodableValue> files_;
  flutter::MethodChannel<flutter::EncodableValue> title_;
  flutter::MethodChannel<flutter::EncodableValue> open_with_;
  flutter::MethodChannel<flutter::EncodableValue> shortcuts_;

  // Dropped files, until Dart asks for them.
  std::deque<flutter::EncodableValue> waiting_;
};

#endif  // RUNNER_WINDOW_CHANNELS_H_

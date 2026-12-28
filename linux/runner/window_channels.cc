#include "window_channels.h"

#include <cstring>

namespace {

struct WindowChannels {
  GtkWindow* window;
  FlMethodChannel* files;
  FlMethodChannel* title;
  // Dropped files, until Dart asks for them.
  GQueue* waiting;
  gboolean is_dragging;
};

void window_channels_free(gpointer data) {
  auto* self = static_cast<WindowChannels*>(data);
  g_object_unref(self->files);
  g_object_unref(self->title);
  g_queue_free_full(self->waiting,
                    [](gpointer file) { fl_value_unref(static_cast<FlValue*>(file)); });
  g_free(self);
}

void files_call_cb(FlMethodChannel* channel, FlMethodCall* call,
                   gpointer user_data) {
  auto* self = static_cast<WindowChannels*>(user_data);
  g_autoptr(FlMethodResponse) response = nullptr;
  if (strcmp(fl_method_call_get_name(call), "next") == 0) {
    g_autoptr(FlValue) file =
        static_cast<FlValue*>(g_queue_pop_head(self->waiting));
    response = FL_METHOD_RESPONSE(fl_method_success_response_new(file));
  } else {
    response = FL_METHOD_RESPONSE(fl_method_not_implemented_response_new());
  }
  fl_method_call_respond(call, response, nullptr);
}

// The text called |name| in |arguments|. Null when there is none.
const gchar* text_in(FlValue* arguments, const gchar* name) {
  if (fl_value_get_type(arguments) != FL_VALUE_TYPE_MAP) return nullptr;
  FlValue* value = fl_value_lookup_string(arguments, name);
  return value != nullptr && fl_value_get_type(value) == FL_VALUE_TYPE_STRING
             ? fl_value_get_string(value)
             : nullptr;
}

void title_call_cb(FlMethodChannel* channel, FlMethodCall* call,
                   gpointer user_data) {
  auto* self = static_cast<WindowChannels*>(user_data);
  g_autoptr(FlMethodResponse) response = nullptr;
  if (strcmp(fl_method_call_get_name(call), "setTitle") != 0) {
    response = FL_METHOD_RESPONSE(fl_method_not_implemented_response_new());
  } else if (const gchar* title =
                 text_in(fl_method_call_get_args(call), "title")) {
    gtk_window_set_title(self->window, title);
    response = FL_METHOD_RESPONSE(fl_method_success_response_new(nullptr));
  } else {
    response = FL_METHOD_RESPONSE(
        fl_method_error_response_new("no title", nullptr, nullptr));
  }
  fl_method_call_respond(call, response, nullptr);
}

void set_dragging(WindowChannels* self, gboolean is_dragging) {
  if (self->is_dragging == is_dragging) return;
  self->is_dragging = is_dragging;
  g_autoptr(FlValue) value = fl_value_new_bool(is_dragging);
  fl_method_channel_invoke_method(self->files, "dragging", value, nullptr,
                                  nullptr, nullptr);
}

// Called only for files, and again for every move of the mouse.
gboolean drag_motion_cb(GtkWidget* widget, GdkDragContext* context, gint x,
                        gint y, guint time, gpointer user_data) {
  set_dragging(static_cast<WindowChannels*>(user_data), TRUE);
  return TRUE;
}

// Also called before a drop.
void drag_leave_cb(GtkWidget* widget, GdkDragContext* context, guint time,
                   gpointer user_data) {
  set_dragging(static_cast<WindowChannels*>(user_data), FALSE);
}

void drag_data_received_cb(GtkWidget* widget, GdkDragContext* context, gint x,
                           gint y, GtkSelectionData* data, guint info,
                           guint time, gpointer user_data) {
  auto* self = static_cast<WindowChannels*>(user_data);
  g_auto(GStrv) addresses = gtk_selection_data_get_uris(data);
  if (addresses == nullptr) return;
  for (int i = 0; addresses[i] != nullptr; i++) {
    g_autofree gchar* address = g_utf8_make_valid(addresses[i], -1);
    FlValue* file = fl_value_new_map();
    fl_value_set_string_take(file, "path", fl_value_new_string(address));
    fl_value_set_string_take(file, "more",
                             fl_value_new_bool(addresses[i + 1] != nullptr));
    g_queue_push_tail(self->waiting, file);
  }
  fl_method_channel_invoke_method(self->files, "available", nullptr, nullptr,
                                  nullptr, nullptr);
  // The other app was in use until now.
  gtk_window_present_with_time(self->window, time);
}

}  // namespace

void window_channels_connect(GtkWindow* window, FlView* view) {
  FlBinaryMessenger* messenger =
      fl_engine_get_binary_messenger(fl_view_get_engine(view));
  g_autoptr(FlStandardMethodCodec) codec = fl_standard_method_codec_new();

  WindowChannels* self = g_new0(WindowChannels, 1);
  self->window = window;
  self->waiting = g_queue_new();
  self->files = fl_method_channel_new(messenger, "incoming_files",
                                      FL_METHOD_CODEC(codec));
  self->title =
      fl_method_channel_new(messenger, "app_window", FL_METHOD_CODEC(codec));
  fl_method_channel_set_method_call_handler(self->files, files_call_cb, self,
                                            nullptr);
  fl_method_channel_set_method_call_handler(self->title, title_call_cb, self,
                                            nullptr);
  g_object_set_data_full(G_OBJECT(view), "window-channels", self,
                         window_channels_free);

  GtkWidget* widget = GTK_WIDGET(view);
  gtk_drag_dest_set(widget,
                    static_cast<GtkDestDefaults>(GTK_DEST_DEFAULT_MOTION |
                                                 GTK_DEST_DEFAULT_DROP),
                    nullptr, 0, GDK_ACTION_COPY);
  gtk_drag_dest_add_uri_targets(widget);
  g_signal_connect(widget, "drag-motion", G_CALLBACK(drag_motion_cb), self);
  g_signal_connect(widget, "drag-leave", G_CALLBACK(drag_leave_cb), self);
  g_signal_connect(widget, "drag-data-received",
                   G_CALLBACK(drag_data_received_cb), self);
}

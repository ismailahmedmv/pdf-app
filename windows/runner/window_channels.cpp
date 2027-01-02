#include "window_channels.h"

#include <flutter/standard_method_codec.h>
#include <ole2.h>
#include <shellapi.h>

#include <functional>
#include <optional>
#include <string>
#include <utility>
#include <vector>

#include "jump_list.h"
#include "open_with.h"
#include "utils.h"

namespace {

using flutter::EncodableList;
using flutter::EncodableMap;
using flutter::EncodableValue;

std::wstring Utf16FromUtf8(const std::string& text) {
  const int length = static_cast<int>(text.size());
  const int size =
      ::MultiByteToWideChar(CP_UTF8, 0, text.data(), length, nullptr, 0);
  std::wstring result(size, L'\0');
  ::MultiByteToWideChar(CP_UTF8, 0, text.data(), length, result.data(), size);
  return result;
}

// The text called |name| in |arguments|. Null when there is none.
const std::string* TextIn(const EncodableValue* arguments, const char* name) {
  const auto* map = std::get_if<EncodableMap>(arguments);
  if (!map) {
    return nullptr;
  }
  const auto found = map->find(EncodableValue(name));
  return found == map->end() ? nullptr
                             : std::get_if<std::string>(&found->second);
}

// Nothing when one of them is missing in |arguments|.
std::optional<OpenWithTexts> OpenWithTextsIn(const EncodableValue* arguments) {
  const std::string* app_name = TextIn(arguments, "name");
  const std::string* file_type = TextIn(arguments, "fileType");
  const std::string* description = TextIn(arguments, "description");
  if (!app_name || !file_type || !description) {
    return std::nullopt;
  }
  return OpenWithTexts{Utf16FromUtf8(*app_name), Utf16FromUtf8(*file_type),
                       Utf16FromUtf8(*description)};
}

// What Dart shows about the lists of Windows. Null when the app has nothing to
// do with them.
EncodableValue OpenWithAnswer() {
  if (IsStorePackage()) {
    return EncodableValue();
  }
  const char* state = "off";
  switch (GetOpenWithState()) {
    case OpenWithState::kOff:
      break;
    case OpenWithState::kOn:
      state = "on";
      break;
    case OpenWithState::kOtherCopy:
      state = "otherCopy";
      break;
  }
  return EncodableValue(EncodableMap{
      {EncodableValue("state"), EncodableValue(state)},
      {EncodableValue("path"),
       EncodableValue(Utf8FromUtf16(OpenWithPath().c_str()))},
  });
}

// The shortcuts in |arguments|, a list with the name and the title of each.
std::vector<JumpListEntry> ShortcutsIn(const EncodableValue* arguments) {
  std::vector<JumpListEntry> entries;
  const auto* list = std::get_if<EncodableList>(arguments);
  if (!list) {
    return entries;
  }
  for (const EncodableValue& item : *list) {
    const auto* pair = std::get_if<EncodableList>(&item);
    if (!pair || pair->size() != 2) {
      continue;
    }
    const auto* name = std::get_if<std::string>(&(*pair)[0]);
    const auto* title = std::get_if<std::string>(&(*pair)[1]);
    if (name && title) {
      entries.push_back(
          {L"--shortcut=" + Utf16FromUtf8(*name), Utf16FromUtf8(*title)});
    }
  }
  return entries;
}

// The full paths in |data|, however long they are.
std::vector<std::wstring> PathsIn(IDataObject* data, FORMATETC* format) {
  std::vector<std::wstring> paths;
  STGMEDIUM medium = {};
  if (FAILED(data->GetData(format, &medium))) {
    return paths;
  }
  const HDROP drop = reinterpret_cast<HDROP>(medium.hGlobal);
  const UINT count = ::DragQueryFileW(drop, 0xFFFFFFFF, nullptr, 0);
  for (UINT i = 0; i < count; i++) {
    const UINT length = ::DragQueryFileW(drop, i, nullptr, 0);
    std::wstring path(length + 1, L'\0');
    ::DragQueryFileW(drop, i, path.data(), length + 1);
    path.resize(length);
    paths.push_back(std::move(path));
  }
  ::ReleaseStgMedium(&medium);
  return paths;
}

// Windows calls this while something is dragged over the view.
class DropTarget : public IDropTarget {
 public:
  DropTarget(std::function<void(bool)> on_dragging,
             std::function<void(std::vector<std::wstring>)> on_drop)
      : on_dragging_(std::move(on_dragging)), on_drop_(std::move(on_drop)) {}
  virtual ~DropTarget() = default;

  STDMETHODIMP QueryInterface(REFIID id, void** object) override {
    if (id != IID_IUnknown && id != IID_IDropTarget) {
      *object = nullptr;
      return E_NOINTERFACE;
    }
    *object = static_cast<IDropTarget*>(this);
    AddRef();
    return S_OK;
  }

  STDMETHODIMP_(ULONG) AddRef() override {
    return ::InterlockedIncrement(&references_);
  }

  STDMETHODIMP_(ULONG) Release() override {
    const ULONG references = ::InterlockedDecrement(&references_);
    if (references == 0) {
      delete this;
    }
    return references;
  }

  STDMETHODIMP DragEnter(IDataObject* data, DWORD keys, POINTL point,
                         DWORD* effect) override {
    has_files_ = data->QueryGetData(&format_) == S_OK;
    on_dragging_(has_files_);
    return DragOver(keys, point, effect);
  }

  STDMETHODIMP DragOver(DWORD keys, POINTL point, DWORD* effect) override {
    *effect &= has_files_ ? DROPEFFECT_COPY : DROPEFFECT_NONE;
    return S_OK;
  }

  STDMETHODIMP DragLeave() override {
    on_dragging_(false);
    return S_OK;
  }

  STDMETHODIMP Drop(IDataObject* data, DWORD keys, POINTL point,
                    DWORD* effect) override {
    on_dragging_(false);
    if (has_files_) {
      on_drop_(PathsIn(data, &format_));
    }
    return DragOver(keys, point, effect);
  }

 private:
  LONG references_ = 1;
  bool has_files_ = false;
  FORMATETC format_ = {CF_HDROP, nullptr, DVASPECT_CONTENT, -1, TYMED_HGLOBAL};
  std::function<void(bool)> on_dragging_;
  std::function<void(std::vector<std::wstring>)> on_drop_;
};

}  // namespace

WindowChannels::WindowChannels(HWND window, HWND view,
                               flutter::BinaryMessenger* messenger)
    : view_(view),
      files_(messenger, "incoming_files",
             &flutter::StandardMethodCodec::GetInstance()),
      title_(messenger, "app_window",
             &flutter::StandardMethodCodec::GetInstance()),
      open_with_(messenger, "open_with",
                 &flutter::StandardMethodCodec::GetInstance()),
      shortcuts_(messenger, "icon_shortcuts",
                 &flutter::StandardMethodCodec::GetInstance()) {
  files_.SetMethodCallHandler([this](const auto& call, auto result) {
    if (call.method_name() != "next") {
      result->NotImplemented();
    } else if (waiting_.empty()) {
      result->Success();
    } else {
      result->Success(waiting_.front());
      waiting_.pop_front();
    }
  });
  title_.SetMethodCallHandler([window](const auto& call, auto result) {
    if (call.method_name() != "setTitle") {
      result->NotImplemented();
      return;
    }
    const std::string* title = TextIn(call.arguments(), "title");
    if (!title) {
      result->Error("no title");
      return;
    }
    ::SetWindowTextW(window, Utf16FromUtf8(*title).c_str());
    result->Success();
  });
  open_with_.SetMethodCallHandler([](const auto& call, auto result) {
    const std::string& method = call.method_name();
    const auto texts = OpenWithTextsIn(call.arguments());
    bool is_done = true;
    if (method == "turnOn" && texts) {
      is_done = TurnOpenWithOn(*texts);
    } else if (method == "turnOff") {
      is_done = TurnOpenWithOff();
    } else if (method == "repair" && texts) {
      if (!IsStorePackage()) {
        RepairOpenWith(*texts);
      }
    } else if (method == "showDefaultApps") {
      is_done = ShowDefaultApps();
    } else if (method != "state") {
      result->NotImplemented();
      return;
    }
    if (is_done) {
      result->Success(OpenWithAnswer());
    } else {
      result->Error("not done");
    }
  });

  shortcuts_.SetMethodCallHandler([](const auto& call, auto result) {
    if (call.method_name() != "name") {
      result->NotImplemented();
    } else if (SetJumpList(ShortcutsIn(call.arguments()))) {
      result->Success();
    } else {
      result->Error("not done");
    }
  });

  DropTarget* target = new DropTarget(
      [this](bool is_dragging) {
        files_.InvokeMethod("dragging",
                            std::make_unique<EncodableValue>(is_dragging));
      },
      [this, window](std::vector<std::wstring> paths) {
        for (size_t i = 0; i < paths.size(); i++) {
          waiting_.push_back(EncodableValue(EncodableMap{
              {EncodableValue("path"),
               EncodableValue(Utf8FromUtf16(paths[i].c_str()))},
              {EncodableValue("more"), EncodableValue(i + 1 < paths.size())},
          }));
        }
        files_.InvokeMethod("available", nullptr);
        // The other app was in use until now.
        ::SetForegroundWindow(window);
      });
  // Needs OLE, which main.cpp starts.
  ::RegisterDragDrop(view_, target);
  target->Release();
}

WindowChannels::~WindowChannels() {
  ::RevokeDragDrop(view_);
  files_.SetMethodCallHandler(nullptr);
  title_.SetMethodCallHandler(nullptr);
  open_with_.SetMethodCallHandler(nullptr);
  shortcuts_.SetMethodCallHandler(nullptr);
}

#include "jump_list.h"

#include <windows.h>

#include <objectarray.h>
#include <propsys.h>
#include <shlobj.h>
#include <shobjidl.h>
#include <wrl/client.h>

namespace {

using Microsoft::WRL::ComPtr;

// PKEY_Title of propkey.h, which would need one more library.
constexpr PROPERTYKEY kTitle = {
    {0xF29F85E0,
     0x4FF9,
     0x1068,
     {0xAB, 0x91, 0x08, 0x00, 0x2B, 0x27, 0xB3, 0xD9}},
    2};

// The path of this program. Empty when Windows does not say it.
std::wstring ThisProgram() {
  std::wstring path(MAX_PATH, L'\0');
  while (true) {
    const DWORD size = static_cast<DWORD>(path.size());
    const DWORD length = ::GetModuleFileNameW(nullptr, path.data(), size);
    if (length < size) {
      path.resize(length);
      return path;
    }
    path.resize(path.size() * 2);
  }
}

// Null when it cannot be made.
ComPtr<IShellLinkW> LinkTo(const std::wstring& program,
                           const JumpListEntry& entry) {
  ComPtr<IShellLinkW> link;
  ComPtr<IPropertyStore> facts;
  if (FAILED(::CoCreateInstance(CLSID_ShellLink, nullptr, CLSCTX_INPROC_SERVER,
                                IID_PPV_ARGS(&link))) ||
      FAILED(link->SetPath(program.c_str())) ||
      FAILED(link->SetArguments(entry.arguments.c_str())) ||
      FAILED(link->SetIconLocation(program.c_str(), 0)) ||
      FAILED(link.As(&facts))) {
    return nullptr;
  }
  PROPVARIANT title = {};
  title.vt = VT_LPWSTR;
  // It is only read.
  title.pwszVal = const_cast<wchar_t*>(entry.title.c_str());
  if (FAILED(facts->SetValue(kTitle, title)) || FAILED(facts->Commit())) {
    return nullptr;
  }
  return link;
}

}  // namespace

bool SetJumpList(const std::vector<JumpListEntry>& entries) {
  const std::wstring program = ThisProgram();
  ComPtr<ICustomDestinationList> list;
  ComPtr<IObjectCollection> tasks;
  if (program.empty() ||
      FAILED(::CoCreateInstance(CLSID_DestinationList, nullptr,
                                CLSCTX_INPROC_SERVER, IID_PPV_ARGS(&list))) ||
      FAILED(::CoCreateInstance(CLSID_EnumerableObjectCollection, nullptr,
                                CLSCTX_INPROC_SERVER, IID_PPV_ARGS(&tasks)))) {
    return false;
  }
  for (const JumpListEntry& entry : entries) {
    const ComPtr<IShellLinkW> link = LinkTo(program, entry);
    if (!link || FAILED(tasks->AddObject(link.Get()))) {
      return false;
    }
  }
  UINT room = 0;
  // Only files can be removed from the list by hand, and there are none in it.
  ComPtr<IObjectArray> removed;
  return SUCCEEDED(list->BeginList(&room, IID_PPV_ARGS(&removed))) &&
         SUCCEEDED(list->AddUserTasks(tasks.Get())) &&
         SUCCEEDED(list->CommitList());
}

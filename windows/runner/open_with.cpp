#include "open_with.h"

#include <windows.h>

#include <appmodel.h>
#include <shellapi.h>
#include <shlobj.h>

#include <algorithm>
#include <cwchar>
#include <optional>
#include <vector>

namespace {

// Never changes, also when the app gets another name, so that no old entries
// stay behind.
#define APP_ID L"io.github.ismailahmedmv.pdfapp"

constexpr wchar_t kAppId[] = APP_ID;
constexpr wchar_t kFileType[] = APP_ID L".pdf.1";
constexpr wchar_t kAppKey[] = L"Software\\" APP_ID;
constexpr wchar_t kCapabilities[] = L"Software\\" APP_ID L"\\Capabilities";
constexpr wchar_t kClasses[] = L"Software\\Classes\\";

// Belongs to any program with this file name, and Windows writes there too when
// a person looks for the program by hand.
constexpr wchar_t kPrograms[] = L"Software\\Classes\\Applications\\";
constexpr wchar_t kCommand[] = L"\\shell\\open\\command";

// What the app remembers: the path of the program, each value that it has
// written with its text, and each key that was not there.
constexpr wchar_t kRecord[] = L"Software\\" APP_ID L"\\OpenWith";
constexpr wchar_t kRecordOfValues[] =
    L"Software\\" APP_ID L"\\OpenWith\\Values";
constexpr wchar_t kRecordOfKeys[] = L"Software\\" APP_ID L"\\OpenWith\\Keys";
constexpr wchar_t kPath[] = L"Path";

// Between a key and the name of a value. No file name has it.
constexpr wchar_t kGap = L'|';

struct Entry {
  std::wstring key;
  std::wstring name;
  std::wstring text;
};

bool HasKey(const std::wstring& key) {
  HKEY handle;
  if (::RegOpenKeyExW(HKEY_CURRENT_USER, key.c_str(), 0, KEY_READ, &handle) !=
      ERROR_SUCCESS) {
    return false;
  }
  ::RegCloseKey(handle);
  return true;
}

// Whether there is a value of any kind.
bool HasValue(const std::wstring& key, const std::wstring& name) {
  return ::RegGetValueW(HKEY_CURRENT_USER, key.c_str(), name.c_str(),
                        RRF_RT_ANY | RRF_NOEXPAND, nullptr, nullptr,
                        nullptr) == ERROR_SUCCESS;
}

std::optional<std::wstring> Read(const std::wstring& key,
                                 const std::wstring& name) {
  DWORD size = 0;
  if (::RegGetValueW(HKEY_CURRENT_USER, key.c_str(), name.c_str(),
                     RRF_RT_REG_SZ, nullptr, nullptr,
                     &size) != ERROR_SUCCESS) {
    return std::nullopt;
  }
  std::wstring text(size / sizeof(wchar_t), L'\0');
  if (::RegGetValueW(HKEY_CURRENT_USER, key.c_str(), name.c_str(),
                     RRF_RT_REG_SZ, nullptr, text.data(),
                     &size) != ERROR_SUCCESS) {
    return std::nullopt;
  }
  text.resize(::wcslen(text.c_str()));
  return text;
}

bool Write(const std::wstring& key, const std::wstring& name,
           const std::wstring& text) {
  HKEY handle;
  if (::RegCreateKeyExW(HKEY_CURRENT_USER, key.c_str(), 0, nullptr, 0,
                        KEY_WRITE, nullptr, &handle,
                        nullptr) != ERROR_SUCCESS) {
    return false;
  }
  const LSTATUS result = ::RegSetValueExW(
      handle, name.c_str(), 0, REG_SZ,
      reinterpret_cast<const BYTE*>(text.c_str()),
      static_cast<DWORD>((text.size() + 1) * sizeof(wchar_t)));
  ::RegCloseKey(handle);
  return result == ERROR_SUCCESS;
}

// The names of the values in |key|.
std::vector<std::wstring> NamesIn(const std::wstring& key) {
  std::vector<std::wstring> names;
  HKEY handle;
  if (::RegOpenKeyExW(HKEY_CURRENT_USER, key.c_str(), 0, KEY_READ, &handle) !=
      ERROR_SUCCESS) {
    return names;
  }
  // The longest name that Windows allows, with its end.
  std::vector<wchar_t> name(16384);
  while (true) {
    DWORD length = static_cast<DWORD>(name.size());
    if (::RegEnumValueW(handle, static_cast<DWORD>(names.size()), name.data(),
                        &length, nullptr, nullptr, nullptr,
                        nullptr) != ERROR_SUCCESS) {
      break;
    }
    names.emplace_back(name.data(), length);
  }
  ::RegCloseKey(handle);
  return names;
}

// Leaves a key in which somebody else has put something.
void DeleteWhenEmpty(const std::wstring& key) {
  HKEY handle;
  if (::RegOpenKeyExW(HKEY_CURRENT_USER, key.c_str(), 0, KEY_READ, &handle) !=
      ERROR_SUCCESS) {
    return;
  }
  DWORD keys = 0;
  DWORD values = 0;
  const LSTATUS result =
      ::RegQueryInfoKeyW(handle, nullptr, nullptr, nullptr, &keys, nullptr,
                         nullptr, &values, nullptr, nullptr, nullptr, nullptr);
  ::RegCloseKey(handle);
  if (result == ERROR_SUCCESS && keys == 0 && values == 0) {
    ::RegDeleteKeyW(HKEY_CURRENT_USER, key.c_str());
  }
}

bool IsForAnyProgram(const std::wstring& key) {
  return key.rfind(kPrograms, 0) == 0;
}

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

bool IsSamePath(const std::wstring& one, const std::wstring& other) {
  return ::CompareStringOrdinal(one.c_str(), -1, other.c_str(), -1, TRUE) ==
         CSTR_EQUAL;
}

// The place for any program with the file name of |path|.
std::wstring KeyOfProgram(const std::wstring& path) {
  return kPrograms + path.substr(path.find_last_of(L'\\') + 1);
}

std::wstring CommandFor(const std::wstring& path) {
  return L"\"" + path + L"\" \"%1\"";
}

// Whether Windows starts something else than |path| for its file name. Then
// that place is about another program.
bool IsForAnother(const std::wstring& path) {
  const std::wstring key = KeyOfProgram(path) + kCommand;
  return HasValue(key, L"") &&
         !IsSamePath(Read(key, L"").value_or(L""), CommandFor(path));
}

std::vector<Entry> EntriesFor(const std::wstring& path,
                              const OpenWithTexts& texts) {
  const std::wstring type = std::wstring(kClasses) + kFileType;
  const std::wstring program = KeyOfProgram(path);
  const std::wstring command = CommandFor(path);
  const std::wstring icon = path + L",0";
  return {
      {type, L"", texts.file_type},
      {type + L"\\DefaultIcon", L"", icon},
      {type + kCommand, L"", command},
      {std::wstring(kClasses) + L".pdf\\OpenWithProgids", kFileType, L""},
      {program, L"FriendlyAppName", texts.app_name},
      {program + L"\\DefaultIcon", L"", icon},
      {program + kCommand, L"", command},
      {program + L"\\SupportedTypes", L".pdf", L""},
      {kCapabilities, L"ApplicationName", texts.app_name},
      // Without it, Windows would leave the app out of the list.
      {kCapabilities, L"ApplicationDescription", texts.description},
      {kCapabilities, L"ApplicationIcon", icon},
      {std::wstring(kCapabilities) + L"\\FileAssociations", L".pdf", kFileType},
      {L"Software\\RegisteredApplications", kAppId, kCapabilities},
  };
}

// Writes |entry|, and before that remembers it, so that no stop in the middle
// leaves anything that the app does not know.
bool Add(const Entry& entry) {
  for (size_t end = entry.key.find(L'\\'); end != std::wstring::npos;) {
    end = entry.key.find(L'\\', end + 1);
    const std::wstring key = entry.key.substr(0, end);
    if (!HasKey(key) && !Write(kRecordOfKeys, key, L"")) {
      return false;
    }
  }
  return Write(kRecordOfValues, entry.key + kGap + entry.name, entry.text) &&
         Write(entry.key, entry.name, entry.text);
}

// Takes away what the app has written, except where somebody else has changed
// it since.
bool Remove() {
  bool is_done = true;
  for (const std::wstring& place : NamesIn(kRecordOfValues)) {
    const size_t gap = place.find(kGap);
    const std::wstring key = place.substr(0, gap);
    const std::wstring name = place.substr(gap + 1);
    if (Read(key, name) != Read(kRecordOfValues, place)) {
      continue;
    }
    is_done = ::RegDeleteKeyValueW(HKEY_CURRENT_USER, key.c_str(),
                                   name.c_str()) == ERROR_SUCCESS &&
              is_done;
  }
  // It knows what is left for the next time.
  if (!is_done) {
    return false;
  }
  std::vector<std::wstring> keys = NamesIn(kRecordOfKeys);
  // The inner ones first.
  std::sort(keys.begin(), keys.end(), [](const auto& one, const auto& other) {
    return one.size() > other.size();
  });
  for (const std::wstring& key : keys) {
    DeleteWhenEmpty(key);
  }
  const LSTATUS result = ::RegDeleteTreeW(HKEY_CURRENT_USER, kRecord);
  DeleteWhenEmpty(kAppKey);
  return result == ERROR_SUCCESS || result == ERROR_FILE_NOT_FOUND;
}

void TellWindows() {
  ::SHChangeNotify(SHCNE_ASSOCCHANGED, SHCNF_IDLIST, nullptr, nullptr);
}

// Whether the entries are all there, as the app has written them.
bool HasEntries() {
  const std::vector<std::wstring> places = NamesIn(kRecordOfValues);
  return !places.empty() &&
         std::all_of(places.begin(), places.end(), [](const auto& place) {
           const size_t gap = place.find(kGap);
           return IsForAnyProgram(place) ||
                  Read(place.substr(0, gap), place.substr(gap + 1)) ==
                      Read(kRecordOfValues, place);
         });
}

// Whether the app has written these |entries|, as far as they are its own.
bool HasWritten(const std::vector<Entry>& entries) {
  return std::all_of(entries.begin(), entries.end(), [](const auto& entry) {
    return IsForAnyProgram(entry.key) ||
           Read(kRecordOfValues, entry.key + kGap + entry.name) == entry.text;
  });
}

// The form of |path| in which Windows takes more than 260 letters.
std::wstring LongForm(const std::wstring& path) {
  if (path.rfind(L"\\\\?\\", 0) == 0) {
    return path;
  }
  // In a network.
  if (path.rfind(L"\\\\", 0) == 0) {
    return L"\\\\?\\UNC\\" + path.substr(2);
  }
  return L"\\\\?\\" + path;
}

bool HasProgram(const std::wstring& path) {
  const DWORD attributes = ::GetFileAttributesW(LongForm(path).c_str());
  return attributes != INVALID_FILE_ATTRIBUTES &&
         (attributes & FILE_ATTRIBUTE_DIRECTORY) == 0;
}

// The first one with a page for each app.
bool IsWindows11() {
  OSVERSIONINFOEXW version = {};
  version.dwOSVersionInfoSize = sizeof(version);
  version.dwMajorVersion = 10;
  version.dwBuildNumber = 22000;
  DWORDLONG rules =
      ::VerSetConditionMask(0, VER_MAJORVERSION, VER_GREATER_EQUAL);
  rules = ::VerSetConditionMask(rules, VER_BUILDNUMBER, VER_GREATER_EQUAL);
  return ::VerifyVersionInfoW(&version, VER_MAJORVERSION | VER_BUILDNUMBER,
                              rules) != FALSE;
}

}  // namespace

std::wstring OpenWithPath() {
  return Read(kRecord, kPath).value_or(L"");
}

OpenWithState GetOpenWithState() {
  const std::wstring path = OpenWithPath();
  if (!HasEntries()) {
    return OpenWithState::kOff;
  }
  if (IsSamePath(path, ThisProgram())) {
    return OpenWithState::kOn;
  }
  return HasProgram(path) ? OpenWithState::kOtherCopy : OpenWithState::kOff;
}

bool TurnOpenWithOn(const OpenWithTexts& texts) {
  if (!Remove()) {
    return false;
  }
  const std::wstring path = ThisProgram();
  bool is_done = Write(kRecord, kPath, path);
  // What is there now is not from this app, which has just removed its own.
  const bool is_for_another = IsForAnother(path);
  for (const Entry& entry : EntriesFor(path, texts)) {
    if (IsForAnyProgram(entry.key) &&
        (is_for_another || HasValue(entry.key, entry.name))) {
      continue;
    }
    is_done = is_done && Add(entry);
  }
  if (!is_done) {
    Remove();
  }
  TellWindows();
  return is_done;
}

bool TurnOpenWithOff() {
  const bool is_done = Remove();
  TellWindows();
  return is_done;
}

void RepairOpenWith(const OpenWithTexts& texts) {
  if (!HasEntries()) {
    return;
  }
  const std::wstring path = OpenWithPath();
  const bool is_right = IsSamePath(path, ThisProgram())
                            ? HasWritten(EntriesFor(path, texts))
                            // Another copy of the app may be in use too.
                            : HasProgram(path);
  if (!is_right) {
    TurnOpenWithOn(texts);
  }
}

bool ShowDefaultApps() {
  std::wstring page = L"ms-settings:defaultapps";
  if (IsWindows11() && GetOpenWithState() == OpenWithState::kOn) {
    page += std::wstring(L"?registeredAppUser=") + kAppId;
  }
  // It gives a number above 32 when it worked.
  return reinterpret_cast<INT_PTR>(::ShellExecuteW(
             nullptr, L"open", page.c_str(), nullptr, nullptr,
             SW_SHOWNORMAL)) > 32;
}

bool IsStorePackage() {
  UINT32 length = 0;
  return ::GetCurrentPackageFullName(&length, nullptr) !=
         APPMODEL_ERROR_NO_PACKAGE;
}

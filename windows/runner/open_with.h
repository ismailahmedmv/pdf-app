#ifndef RUNNER_OPEN_WITH_H_
#define RUNNER_OPEN_WITH_H_

#include <string>

// Puts this app into the lists that Windows has for PDFs: "Open with" in
// Explorer, and the apps that a person can choose as the standard one. An
// installer would do this, but the app comes without one.
//
// All entries are for the current user only. The app remembers each of them in
// the registry, and takes away nothing else.

enum class OpenWithState {
  kOff,
  kOn,
  // The entries are for a copy of the app in another folder, which is there.
  kOtherCopy,
};

// What Windows shows about the app, in the language of the person.
struct OpenWithTexts {
  std::wstring app_name;
  // The type of a PDF in Explorer.
  std::wstring file_type;
  // Beside the app where a person chooses the standard one.
  std::wstring description;
};

// What is in the registry now.
OpenWithState GetOpenWithState();

// The path of the program that the entries are for. Empty when there are none.
std::wstring OpenWithPath();

// Writes the entries, in the place of those of another copy. False when Windows
// does not allow it.
bool TurnOpenWithOn(const OpenWithTexts& texts);

// Removes the entries. The standard app is the choice of the person, so Windows
// asks for another one when it was this app.
bool TurnOpenWithOff();

// Writes the entries again when they are for a program that is gone, because
// its folder was moved, or have other |texts|. Does nothing when they are turned
// off.
void RepairOpenWith(const OpenWithTexts& texts);

// Opens the page of Windows where a person chooses the standard app.
bool ShowDefaultApps();

// Whether the app comes from the Microsoft Store. Then its package has the
// entries, and what the app itself writes is seen by nobody else.
bool IsStorePackage();

#endif  // RUNNER_OPEN_WITH_H_

#ifndef RUNNER_JUMP_LIST_H_
#define RUNNER_JUMP_LIST_H_

#include <string>
#include <vector>

// A shortcut on the icon of the app in the taskbar and the Start menu.
struct JumpListEntry {
  // What the app gets in its arguments, such as --shortcut=open.
  std::wstring arguments;
  std::wstring title;
};

// Shows |entries| after a click with the right button on the icon, in place of
// those from before. Needs COM, which main.cpp starts. False when Windows does
// not take them.
bool SetJumpList(const std::vector<JumpListEntry>& entries);

#endif  // RUNNER_JUMP_LIST_H_

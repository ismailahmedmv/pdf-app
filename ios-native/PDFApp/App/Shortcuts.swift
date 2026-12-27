import SwiftUI

/// The keys of an iPad keyboard. They are menus, so iPadOS lists them while the Command key is held, and
/// shows them in its menu bar where it has one. Text boxes get the plain keys, such as Delete, before a menu does.
struct AppCommands: Commands {
    @ObservedObject var app: AppState

    var body: some Commands {
        CommandGroup(replacing: .appSettings) { HomeKeys(app: app) { ShortcutButton("Settings", ",") { app.sheet = .settings } } }
        CommandGroup(replacing: .newItem) {
            HomeKeys(app: app) {
                ShortcutButton("Open a PDF", "o") { app.sheet = .chooseFile(nil) }
                ShortcutButton("Add a PDF", "n") { app.sheet = .add }
            }
        }
        CommandGroup(replacing: .saveItem) { ReaderKeys(app: app) { FileKeys(model: $0) } }
        CommandGroup(replacing: .undoRedo) { UndoKeys(app: app) }
        CommandGroup(replacing: .textEditing) {
            HomeKeys(app: app) { ShortcutButton("Search", "f") { app.tab = .search } }
            ReaderKeys(app: app) { SearchKeys(model: $0) }
        }
        // Bigger and Smaller use the keys for zooming.
        CommandGroup(replacing: .textFormatting) {}
        CommandMenu("View") {
            HomeKeys(app: app) {
                ForEach(Array(HomeTab.allCases.enumerated()), id: \.element) { place, tab in
                    Button(tab.name) { app.tab = tab }.keyboardShortcut(KeyEquivalent(Character("\(place + 1)")))
                }
            }
            ReaderKeys(app: app) { PageKeys(model: $0) }
        }
        CommandMenu("Tools") { ReaderKeys(app: app) { ToolKeys(model: $0) } }
    }
}

private struct ShortcutButton: View {
    let name: LocalizedStringKey
    let key: KeyEquivalent
    let modifiers: EventModifiers
    let action: () -> Void

    init(_ name: LocalizedStringKey, _ key: KeyEquivalent, _ modifiers: EventModifiers = .command, action: @escaping () -> Void) {
        self.name = name
        self.key = key
        self.modifiers = modifiers
        self.action = action
    }

    var body: some View { Button(name, action: action).keyboardShortcut(key, modifiers: modifiers) }
}

/// Only while the first screens are in front.
private struct HomeKeys<Keys: View>: View {
    @ObservedObject var app: AppState
    @ViewBuilder let keys: () -> Keys

    var body: some View {
        if app.reader == nil, app.sheet == nil, app.locked == nil, app.message == nil, !app.busy, !app.scanning, !app.choosingPictures { keys() }
    }
}

/// Only while a PDF is open and nothing is in front of it.
private struct ReaderKeys<Keys: View>: View {
    @ObservedObject var app: AppState
    @ViewBuilder let keys: (ReaderModel) -> Keys

    var body: some View {
        if let reader = app.reader { InFront(model: reader, keys: keys) }
    }

    private struct InFront: View {
        @ObservedObject var model: ReaderModel
        let keys: (ReaderModel) -> Keys
        var body: some View { if model.isInFront { keys(model) } }
    }
}

private struct FileKeys: View {
    @ObservedObject var model: ReaderModel

    var body: some View {
        let reading = model.mode == .reading
        ShortcutButton("Save", "s") { model.sheet = .save }.disabled(!reading)
        ShortcutButton("Print", "p") { model.printIt() }.disabled(!reading)
        ShortcutButton("Close", "w") { model.close() }.disabled(!reading)
    }
}

/// The app's own undo for the open PDF, and the system's for text boxes in windows.
private struct UndoKeys: View {
    @ObservedObject var app: AppState

    var body: some View {
        if let reader = app.reader { ForReader(model: reader) } else { ForText() }
    }

    private struct ForReader: View {
        @ObservedObject var model: ReaderModel

        var body: some View {
            if model.isInFront {
                ShortcutButton("Undo", "z") { model.undo() }.disabled(!model.canUndo)
                ShortcutButton("Redo", "z", [.command, .shift]) { model.redo() }.disabled(!model.canRedo)
            } else if model.cover == nil {
                // Arrange has its own buttons with these keys.
                ForText()
            }
        }
    }

    private struct ForText: View {
        var body: some View {
            ShortcutButton("Undo", "z") { send("undo:") }
            ShortcutButton("Redo", "z", [.command, .shift]) { send("redo:") }
        }

        private func send(_ name: String) { UIApplication.shared.sendAction(Selector(name), to: nil, from: nil, for: nil) }
    }
}

private struct SearchKeys: View {
    @ObservedObject var model: ReaderModel

    var body: some View {
        ShortcutButton("Search", "f") { model.searching = true }.disabled(model.mode != .reading)
        ShortcutButton("Next match", "g") { model.showMatch(model.matchIndex + 1) }.disabled(model.matches.isEmpty)
        ShortcutButton("Previous match", "g", [.command, .shift]) { model.showMatch(model.matchIndex - 1) }.disabled(model.matches.isEmpty)
    }
}

private struct PageKeys: View {
    @ObservedObject var model: ReaderModel

    var body: some View {
        Section {
            ShortcutButton("Go to page", "g", [.command, .option]) { model.askForPage = true }
            ShortcutButton("Next page", .downArrow) { model.go(to: model.pageIndex + 1) }
            ShortcutButton("Page before", .upArrow) { model.go(to: model.pageIndex - 1) }
        }
        Section {
            ShortcutButton("Zoom in", "+") { model.screen?.zoom(by: 1.25) }
            ShortcutButton("Zoom out", "-") { model.screen?.zoom(by: 0.8) }
            ShortcutButton("Fit the page", "0") { model.screen?.zoom(by: nil) }
        }
        Section {
            ShortcutButton("Comments", "c", [.command, .option]) { model.openPanel(.comments) }
            ShortcutButton("Pages", "p", [.command, .option]) { model.openPanel(.pages) }
            ShortcutButton("Bookmark this page", "d") { model.toggleBookmark() }
        }
        .disabled(model.mode != .reading)
    }
}

private struct ToolKeys: View {
    @ObservedObject var model: ReaderModel

    var body: some View {
        let reading = model.mode == .reading
        Section {
            ShortcutButton("Comment", "1") { model.start(ReaderMode.comment) }
            ShortcutButton("Highlight", "2") { model.start(ReaderMode.highlight) }
            ShortcutButton("Draw", "3") { model.start(ReaderMode.draw) }
            ShortcutButton("Text", "4") { model.start(ReaderMode.text) }
            ShortcutButton("Fill in and sign", "5") { model.start(ReaderMode.fill) }
        }
        .disabled(!reading)
        if !reading {
            ShortcutButton("Done", .return) { model.settle { model.mode = .reading } }
            ShortcutButton("Close", .escape, []) { model.closeTool() }
        } else if model.searching {
            ShortcutButton("Close", .escape, []) { model.closeSearch() }
        }
        if let item = model.selected {
            ShortcutButton("Delete", .delete, []) { model.remove(item) }
            ShortcutButton("Move up", .upArrow, []) { model.nudgeSelected(right: 0, up: 2) }
            ShortcutButton("Move down", .downArrow, []) { model.nudgeSelected(right: 0, up: -2) }
            ShortcutButton("Move left", .leftArrow, []) { model.nudgeSelected(right: -2, up: 0) }
            ShortcutButton("Move right", .rightArrow, []) { model.nudgeSelected(right: 2, up: 0) }
        }
    }
}

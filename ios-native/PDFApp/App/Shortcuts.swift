import SwiftUI

/// What the keys can do now. The menus are built again only when this changes.
struct KeyState: Equatable {
    var isHome = false, hasPDF = false, hasCover = false
    /// Nothing is in front of the open PDF.
    var isPDFInFront = false
    var isReading = false, isSearching = false, hasMatches = false, hasItem = false, canUndo = false, canRedo = false

    @MainActor init(_ app: AppState) {
        guard let reader = app.reader else {
            isHome = app.sheet == nil && app.locked == nil && app.message == nil && !app.busy && !app.scanning && !app.choosingPictures
            return
        }
        hasPDF = true
        hasCover = reader.cover != nil
        isPDFInFront = reader.isInFront
        isReading = reader.mode == .reading
        isSearching = reader.searching
        hasMatches = !reader.matches.isEmpty
        hasItem = reader.selected != nil
        canUndo = reader.canUndo
        canRedo = reader.canRedo
    }

    init() {}
}

/// The keys of an iPad keyboard. They are menus, so iPadOS lists them while the Command key is held, and
/// shows them in its menu bar where it has one. Text boxes get the plain keys, such as Delete, before a menu does.
struct AppCommands: Commands {
    @ObservedObject var app: AppState

    private var keys: KeyState { app.keys }
    private var reader: ReaderModel? { app.reader }

    var body: some Commands {
        CommandGroup(replacing: .appSettings) {
            if keys.isHome { ShortcutButton("Settings", ",") { app.sheet = .settings } }
        }
        CommandGroup(replacing: .newItem) {
            if keys.isHome {
                ShortcutButton("Open a PDF", "o") { app.sheet = .chooseFile(nil) }
                ShortcutButton("Add a PDF", "n") { app.sheet = .add }
            }
        }
        CommandGroup(replacing: .saveItem) { if keys.isPDFInFront { files } }
        CommandGroup(replacing: .undoRedo) { undo }
        CommandGroup(replacing: .textEditing) { if keys.isPDFInFront || keys.isHome { search } }
        // Bigger and Smaller use the keys for zooming.
        CommandGroup(replacing: .textFormatting) {}
        CommandMenu("View") {
            if keys.isHome { places }
            if keys.isPDFInFront { pages }
        }
        CommandMenu("Tools") {
            if keys.isPDFInFront {
                tools
                if keys.hasItem { item }
            }
        }
    }

    @ViewBuilder private var places: some View {
        ForEach(Array(HomeTab.allCases.enumerated()), id: \.element) { place, tab in
            Button(tab.name) { app.tab = tab }.keyboardShortcut(KeyEquivalent(Character("\(place + 1)")))
        }
    }

    @ViewBuilder private var files: some View {
        ShortcutButton("Save", "s") { reader?.sheet = .save }.disabled(!keys.isReading)
        ShortcutButton("Print", "p") { reader?.printIt() }.disabled(!keys.isReading)
        ShortcutButton("Close", "w") { reader?.close() }.disabled(!keys.isReading)
    }

    /// The app's own undo for the open PDF, and the system's for text boxes. Arrange has its own buttons with these keys.
    @ViewBuilder private var undo: some View {
        if keys.isPDFInFront {
            ShortcutButton("Undo", "z") { reader?.undo() }.disabled(!keys.canUndo)
            ShortcutButton("Redo", "z", [.command, .shift]) { reader?.redo() }.disabled(!keys.canRedo)
        } else if !keys.hasCover {
            ShortcutButton("Undo", "z") { UIApplication.shared.sendAction(Selector(("undo:")), to: nil, from: nil, for: nil) }
            ShortcutButton("Redo", "z", [.command, .shift]) { UIApplication.shared.sendAction(Selector(("redo:")), to: nil, from: nil, for: nil) }
        }
    }

    @ViewBuilder private var search: some View {
        ShortcutButton("Search", "f") { if let reader { reader.searching = true } else { app.tab = .search } }.disabled(keys.hasPDF && !keys.isReading)
        if keys.hasMatches {
            ShortcutButton("Next match", "g") { if let reader { reader.showMatch(reader.matchIndex + 1) } }
            ShortcutButton("Previous match", "g", [.command, .shift]) { if let reader { reader.showMatch(reader.matchIndex - 1) } }
        }
    }

    @ViewBuilder private var pages: some View {
        Section {
            ShortcutButton("Go to page", "g", [.command, .option]) { reader?.askForPage = true }
            ShortcutButton("Next page", .downArrow) { if let reader { reader.go(to: reader.pageIndex + 1) } }
            ShortcutButton("Page before", .upArrow) { if let reader { reader.go(to: reader.pageIndex - 1) } }
        }
        Section {
            ShortcutButton("Zoom in", "+") { reader?.screen?.zoom(by: 1.25) }
            ShortcutButton("Zoom out", "-") { reader?.screen?.zoom(by: 0.8) }
            ShortcutButton("Fit the page", "0") { reader?.screen?.zoom(by: nil) }
        }
        Section {
            ShortcutButton("Comments", "c", [.command, .option]) { reader?.openPanel(.comments) }
            ShortcutButton("Pages", "p", [.command, .option]) { reader?.openPanel(.pages) }
            ShortcutButton("Bookmark this page", "d") { reader?.toggleBookmark() }
        }
        .disabled(!keys.isReading)
    }

    @ViewBuilder private var tools: some View {
        Section {
            ShortcutButton("Comment", "1") { reader?.start(ReaderMode.comment) }
            ShortcutButton("Highlight", "2") { reader?.start(ReaderMode.highlight) }
            ShortcutButton("Draw", "3") { reader?.start(ReaderMode.draw) }
            ShortcutButton("Text", "4") { reader?.start(ReaderMode.text) }
            ShortcutButton("Fill in and sign", "5") { reader?.start(ReaderMode.fill) }
        }
        .disabled(!keys.isReading)
        if !keys.isReading {
            ShortcutButton("Done", .return) { if let reader { reader.settle { reader.mode = .reading } } }
            ShortcutButton("Close", .escape, []) { reader?.closeTool() }
        } else if keys.isSearching {
            ShortcutButton("Close", .escape, []) { reader?.closeSearch() }
        }
    }

    @ViewBuilder private var item: some View {
        ShortcutButton("Delete", .delete, []) { if let reader, let item = reader.selected { reader.remove(item) } }
        ShortcutButton("Move up", .upArrow, []) { reader?.nudgeSelected(right: 0, up: 2) }
        ShortcutButton("Move down", .downArrow, []) { reader?.nudgeSelected(right: 0, up: -2) }
        ShortcutButton("Move left", .leftArrow, []) { reader?.nudgeSelected(right: -2, up: 0) }
        ShortcutButton("Move right", .rightArrow, []) { reader?.nudgeSelected(right: 2, up: 0) }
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

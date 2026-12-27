import SwiftUI

/// A keyboard shortcut without a button that people see. iPadOS lists its name while the Command key is held.
struct Shortcut: View {
    let name: String
    let key: KeyEquivalent
    var modifiers: EventModifiers = .command
    var isOn = true
    let action: () -> Void

    var body: some View {
        Button(name, action: action)
            .keyboardShortcut(key, modifiers: modifiers)
            .disabled(!isOn)
            .frame(width: 0, height: 0)
            .opacity(0)
            .allowsHitTesting(false)
            .accessibilityHidden(true)
    }
}

/// The keys that work on the first screens.
struct HomeShortcuts: View {
    @EnvironmentObject private var app: AppState

    var body: some View {
        ZStack {
            Shortcut(name: String(localized: "Open a PDF"), key: "o") { app.sheet = .chooseFile(nil) }
            Shortcut(name: String(localized: "Add a PDF"), key: "n") { app.sheet = .add }
            Shortcut(name: String(localized: "Settings"), key: ",") { app.sheet = .settings }
            Shortcut(name: String(localized: "Search"), key: "f") { app.tab = .search }
            ForEach(Array(HomeTab.allCases.enumerated()), id: \.element) { place, tab in
                Shortcut(name: tab.name, key: KeyEquivalent(Character("\(place + 1)"))) { app.tab = tab }
            }
        }
    }
}

/// The keys that work while a PDF is open.
struct ReaderShortcuts: View {
    @ObservedObject var model: ReaderModel
    let openPanel: (PanelTab) -> Void
    let closeTool: () -> Void

    private var reading: Bool { model.mode == .reading }
    private var chosen: Bool { model.selected != nil }

    /// Nothing may happen to the PDF behind a window, a question or a message.
    private var isInFront: Bool {
        model.sheet == nil && model.cover == nil && model.message == nil && !model.askForPage && !model.askBeforeLeaving && !model.busy
    }

    var body: some View {
        if isInFront {
            ZStack {
                files
                tools
                pages
                item
            }
        }
    }

    private var files: some View {
        Group {
            Shortcut(name: String(localized: "Save"), key: "s", isOn: reading) { model.sheet = .save }
            Shortcut(name: String(localized: "Print"), key: "p", isOn: reading) { model.printIt() }
            Shortcut(name: String(localized: "Close"), key: "w", isOn: reading) { model.close() }
            Shortcut(name: String(localized: "Undo"), key: "z", isOn: model.canUndo) { model.undo() }
            Shortcut(name: String(localized: "Redo"), key: "z", modifiers: [.command, .shift], isOn: model.canRedo) { model.redo() }
            Shortcut(name: String(localized: "Search"), key: "f", isOn: reading) { model.searching = true }
            Shortcut(name: String(localized: "Next match"), key: "g", isOn: !model.matches.isEmpty) { model.showMatch(model.matchIndex + 1) }
            Shortcut(name: String(localized: "Previous match"), key: "g", modifiers: [.command, .shift], isOn: !model.matches.isEmpty) { model.showMatch(model.matchIndex - 1) }
        }
    }

    private var tools: some View {
        Group {
            Shortcut(name: String(localized: "Comment"), key: "1", isOn: reading) { model.start(ReaderMode.comment) }
            Shortcut(name: String(localized: "Highlight"), key: "2", isOn: reading) { model.start(ReaderMode.highlight) }
            Shortcut(name: String(localized: "Draw"), key: "3", isOn: reading) { model.start(ReaderMode.draw) }
            Shortcut(name: String(localized: "Text"), key: "4", isOn: reading) { model.start(ReaderMode.text) }
            Shortcut(name: String(localized: "Fill in and sign"), key: "5", isOn: reading) { model.start(ReaderMode.fill) }
            Shortcut(name: String(localized: "Done"), key: .return, isOn: !reading) { model.settle { model.mode = .reading } }
            Shortcut(name: String(localized: "Close"), key: .escape, modifiers: [], isOn: !reading || model.searching) {
                if reading { model.closeSearch() } else { closeTool() }
            }
        }
    }

    private var pages: some View {
        Group {
            Shortcut(name: String(localized: "Go to page"), key: "g", modifiers: [.command, .option]) { model.askForPage = true }
            Shortcut(name: String(localized: "Next page"), key: .downArrow, isOn: !chosen) { model.go(to: model.pageIndex + 1) }
            Shortcut(name: String(localized: "Page before"), key: .upArrow, isOn: !chosen) { model.go(to: model.pageIndex - 1) }
            Shortcut(name: String(localized: "Zoom in"), key: "+") { model.screen?.zoom(by: 1.25) }
            Shortcut(name: String(localized: "Zoom in"), key: "=") { model.screen?.zoom(by: 1.25) }
            Shortcut(name: String(localized: "Zoom out"), key: "-") { model.screen?.zoom(by: 0.8) }
            Shortcut(name: String(localized: "Fit the page"), key: "0") { model.screen?.zoom(by: nil) }
            Shortcut(name: String(localized: "Comments"), key: "c", modifiers: [.command, .option], isOn: reading) { openPanel(.comments) }
            Shortcut(name: String(localized: "Pages"), key: "p", modifiers: [.command, .option], isOn: reading) { openPanel(.pages) }
            Shortcut(name: String(localized: "Bookmark this page"), key: "d", isOn: reading) { model.toggleBookmark() }
        }
    }

    private var item: some View {
        Group {
            Shortcut(name: String(localized: "Delete"), key: .delete, modifiers: [], isOn: chosen) { if let item = model.selected { model.remove(item) } }
            Shortcut(name: String(localized: "Move up"), key: .upArrow, modifiers: [], isOn: chosen) { model.nudgeSelected(right: 0, up: 2) }
            Shortcut(name: String(localized: "Move down"), key: .downArrow, modifiers: [], isOn: chosen) { model.nudgeSelected(right: 0, up: -2) }
            Shortcut(name: String(localized: "Move left"), key: .leftArrow, modifiers: [], isOn: chosen) { model.nudgeSelected(right: -2, up: 0) }
            Shortcut(name: String(localized: "Move right"), key: .rightArrow, modifiers: [], isOn: chosen) { model.nudgeSelected(right: 2, up: 0) }
        }
    }
}

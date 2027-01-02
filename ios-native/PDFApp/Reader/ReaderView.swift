import PDFKit
import SwiftUI

struct ReaderView: View {
    @ObservedObject var model: ReaderModel
    @EnvironmentObject private var app: AppState
    @Environment(\.isWide) private var wide
    @State private var pageNumber = ""
    @State private var bottomHeight: CGFloat = 60
    @State private var room: CGFloat = 1200

    private let topHeight: CGFloat = 52

    var body: some View {
        ZStack(alignment: .top) {
            HStack(spacing: 0) {
                if wide, model.allToolsShown, model.mode == .reading {
                    AllToolsList(model: model) { model.allToolsShown = false }
                        .padding(.top, model.barsShown ? topHeight : 0)
                        .frame(width: 290)
                        .transition(.move(edge: .leading))
                    Divider().ignoresSafeArea()
                }
                pages
                // Comments that change while the pages are edited would be lost with the version from before.
                if wide, model.searching ? model.resultsShown : model.sidePanelShown, model.mode != .edit {
                    Divider().ignoresSafeArea()
                    Group {
                        if model.searching { SearchResults(model: model) { model.resultsShown = false } } else { PanelView(model: model) { model.sidePanelShown = false } }
                    }
                    .padding(.top, model.barsShown ? topHeight : 0)
                    .frame(width: 330)
                    .transition(.move(edge: .trailing))
                }
            }
            if model.barsShown { topBar.transition(.move(edge: .top).combined(with: .opacity)) }
            if model.busy {
                ProgressView().controlSize(.large).padding(28).background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(Color.black.opacity(0.1).ignoresSafeArea())
                    .accessibilityElement()
                    .accessibilityLabel("Working")
                    .accessibilityAddTraits(.isModal)
            }
        }
        .background(GeometryReader { place in Color.clear.onAppear { room = place.size.width }.onChange(of: place.size.width) { room = $0 } })
        .background(Color(.systemBackground).ignoresSafeArea())
        .onAppear { model.hasRoom = wide }
        .onChange(of: wide) { model.roomChanged(hasRoom: $0) }
        .frame(minHeight: 0, maxHeight: .infinity, alignment: .top)
        // The bars stay where they are when the keyboard opens.
        .ignoresSafeArea(.keyboard, edges: .bottom)
        .glides(model.barsShown)
        .glides(model.allToolsShown)
        .glides(model.sidePanelShown)
        .glides(model.resultsShown)
        // Both panels together leave too little for the page on a small iPad.
        .onChange(of: model.allToolsShown) { if $0, room < 1000 { model.sidePanelShown = false } }
        .onChange(of: model.sidePanelShown) { if $0, room < 1000 { model.allToolsShown = false } }
        .onChange(of: model.resultsShown) { if $0, room < 1000 { model.allToolsShown = false } }
        .onChange(of: room) { if $0 < 1000 { model.keepOnePanel() } }
        .onChange(of: model.cover) { cover in
            // A file that came from another app while pages were being arranged or cropped.
            if cover == nil, app.isWaiting { DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { if app.isWaiting, app.reader === model { model.close() } } }
        }
        .onChange(of: model.askBeforeLeaving) { asking in
            // Closed without leaving or saving: nothing else should open later.
            if !asking { DispatchQueue.main.async { if model.sheet == nil, !model.leaveAfterSaving, app.reader === model { app.stopWaiting() } } }
        }
        .onChange(of: model.leaveAfterSaving) { if !$0, app.reader === model { app.stopWaiting() } }
        .statusBarHidden(!model.barsShown)
        .sheet(item: $model.sheet) { ReaderSheetView(sheet: $0, model: model) }
        .fullScreenCover(item: $model.cover) { cover in
            switch cover {
            case .arrange: ArrangeView(model: model)
            case .crop: CropView(model: model)
            }
        }
        .confirmationDialog("Save your changes?", isPresented: $model.askBeforeLeaving, titleVisibility: .visible) {
            Button("Save") {
                model.leaveAfterSaving = true
                model.saveNow()
            }
            Button("Leave without saving", role: .destructive) { model.leave() }
            Button("Keep working", role: .cancel) { app.stopWaiting() }
        }
        .alert("Open this link?", isPresented: Binding(get: { model.askToOpen != nil }, set: { if !$0 { model.askToOpen = nil } }), presenting: model.askToOpen) { link in
            Button("Open") { UIApplication.shared.open(link) }
            Button("Cancel", role: .cancel) {}
        } message: { Text(verbatim: PDFScreen.shown($0)) }
        .alert("This file is signed", isPresented: $model.askToBreakSignature) {
            Button("Go back", role: .cancel) {}
            Button("Go on") { model.startEditing(brokenSignature: true) }
        } message: { Text("Someone signed it with a certificate. If you edit it, the signature is no longer valid in your copy. The original stays as it is.") }
        .alert("Go to page", isPresented: $model.askForPage) {
            TextField("1 to \(model.pageCount)", text: $pageNumber).keyboardType(.numberPad)
            Button("Go") {
                if let number = Int(pageNumber), (1...model.pageCount).contains(number) { model.go(to: number - 1) } else {
                    model.toast = String(localized: "Choose a page from 1 to \(model.pageCount)")
                }
                pageNumber = ""
            }
            Button("Cancel", role: .cancel) { pageNumber = "" }
        }
        .problem($model.message)
    }

    private var pages: some View {
        ZStack {
            PDFPages(model: model, insets: UIEdgeInsets(top: topHeight, left: 0, bottom: bottomHeight, right: 0))
                .ignoresSafeArea()
            VStack(spacing: 0) {
                Spacer(minLength: 0)
                if model.speech.isActive { SpeechBar(speech: model.speech).padding(.bottom, 8) }
                if model.barsShown { bottomBar.transition(.move(edge: .bottom).combined(with: .opacity)) }
            }
            if model.barsShown { sideParts }
        }
        // Kept while the bars are hidden, so that the page doesn't move.
        .onPreferenceChange(BarHeight.self) { if model.barsShown { bottomHeight = $0 } }
        .toast($model.toast, bottom: bottomHeight + 16)
        .onReceive(model.speech.objectWillChange) { model.objectWillChange.send() }
    }

    @ViewBuilder private var sideParts: some View {
        if wide, model.mode == .reading {
            QuickBar(model: model, vertical: true)
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
                .padding(.leading, 12)
        }
        if model.pageCount > 1 {
            HStack(spacing: 8) {
                // On an iPad it is in the bar at the top.
                if !wide, model.mode == .reading {
                    Button { model.openPanel(.pages) } label: {
                        Image(systemName: "square.grid.2x2")
                            .font(.footnote.weight(.medium))
                            .padding(8)
                            .background(.regularMaterial, in: Circle())
                            .shadow(color: .black.opacity(0.12), radius: 3, y: 1)
                            .frame(minWidth: 44, minHeight: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Pages")
                    .accessibilityIdentifier("page-grid")
                }
                pageNumberButton
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topTrailing)
            .padding(.trailing, 10)
            .padding(.top, 62)
        }
    }

    private var pageNumberButton: some View {
            Button { model.askForPage = true } label: {
                Text("\(model.pageIndex + 1) / \(model.pageCount)")
                    .font(.footnote.monospacedDigit().weight(.medium))
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
                    .background(.regularMaterial, in: Capsule())
                    .shadow(color: .black.opacity(0.12), radius: 3, y: 1)
                    .frame(minHeight: 44)
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Page \(model.pageIndex + 1) of \(model.pageCount)")
            .accessibilityHint("Go to another page")
    }

    // MARK: Top

    @ViewBuilder private var topBar: some View {
        Group {
            if model.mode != .reading { toolTop } else if model.searching { SearchBar(model: model) } else if model.renaming { NameBar(model: model) } else { readingTop }
        }
        .frame(height: topHeight)
        .padding(.horizontal, 6)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
        .background(Color(.systemBackground).ignoresSafeArea(edges: .top))
        .overlay(alignment: .bottom) { Divider() }
    }

    private var readingTop: some View {
        HStack(spacing: 0) {
            IconButton(name: String(localized: "Back"), symbol: "chevron.backward") { model.close() }
            if wide {
                Button { model.allToolsShown.toggle() } label: { Label("All tools", systemImage: "wrench.and.screwdriver").frame(minHeight: 44) }
                    .padding(.horizontal, 8)
            }
            title.frame(maxWidth: .infinity, alignment: wide ? .center : .leading)
            if model.canUndo || model.canRedo { undoButtons }
            if model.isChanged {
                Button("Save") { if model.isInFront { model.saveNow() } }.font(.subheadline.weight(.semibold)).padding(.horizontal, 6).frame(minHeight: 44)
            }
            if wide {
                ForEach(room < 740 ? [.comments] : PanelTab.allCases) { tab in IconButton(name: tab.name, symbol: tab.symbol) { model.openPanel(tab) } }
            } else if !model.isChanged {
                IconButton(name: String(localized: "Comments"), symbol: "text.bubble") { model.openPanel(.comments) }
            }
            IconButton(name: String(localized: "Search"), symbol: "magnifyingglass") { if model.isInFront { model.searching = true } }
                .keyboardShortcut("f").accessibilityIdentifier("find-in-pdf")
            if wide || !model.isChanged { IconButton(name: String(localized: "Share"), symbol: "square.and.arrow.up") { model.share() } }
            MoreMenu(model: model, wide: wide, listsPanels: !wide || room < 740, openPanel: model.openPanel)
        }
    }

    /// A tap on the name of the app's own files changes it.
    @ViewBuilder private var title: some View {
        let name = Text(FileNames.base(model.name)).font(.subheadline.weight(.semibold)).lineLimit(1).truncationMode(.middle)
        if model.isOwnFile, model.recovered == nil {
            Button { if model.isInFront, model.mayRename { model.renaming = true } } label: {
                HStack(spacing: 4) {
                    name
                    Image(systemName: "pencil").font(.caption).foregroundStyle(.secondary)
                }
                .frame(minHeight: 44)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel(FileNames.base(model.name))
            .accessibilityHint("Rename")
            .accessibilityIdentifier("rename")
        } else { name }
    }

    private var undoButtons: some View {
        HStack(spacing: 0) {
            IconButton(name: String(localized: "Undo"), symbol: "arrow.uturn.backward") { model.undo() }.disabled(!model.canUndo)
            IconButton(name: String(localized: "Redo"), symbol: "arrow.uturn.forward") { model.redo() }.disabled(!model.canRedo)
        }
    }

    private var toolTop: some View {
        HStack(spacing: 0) {
                IconButton(name: String(localized: "Close"), symbol: "xmark") { if model.isInFront { model.closeTool() } }
                .keyboardShortcut(".")
                .confirmationDialog("Throw away your changes?", isPresented: $model.askToDrop, titleVisibility: .visible) {
                    Button("Throw away", role: .destructive) {
                        model.undoToolWork()
                        model.mode = .reading
                    }
                    Button("Keep working", role: .cancel) {}
                }
                Text(model.mode.title).font(.headline).lineLimit(1).minimumScaleFactor(0.7)
                    .frame(maxWidth: .infinity, alignment: wide ? .center : .leading)
                undoButtons
                Button("Done") { if model.isInFront { model.finishTool() } }.fontWeight(.semibold).padding(.horizontal, 8).frame(minHeight: 44)
        }
    }

    // MARK: Bottom

    @ViewBuilder private var bottomBar: some View {
        if model.mode != .reading {
            ToolChoices(model: model)
                .reportsHeight()
                .frame(maxWidth: .infinity)
                .background(Color(.systemBackground).ignoresSafeArea(edges: .bottom))
                .overlay(alignment: .top) { Divider() }
        } else if !wide {
            QuickBar(model: model, vertical: false)
                .reportsHeight()
                .background(Color(.systemBackground).ignoresSafeArea(edges: .bottom))
                .overlay(alignment: .top) { Divider() }
        }
    }
}

/// The tools used most, always at hand while reading.
private struct QuickBar: View {
    @ObservedObject var model: ReaderModel
    let vertical: Bool

    var body: some View {
        if vertical {
            VStack(spacing: 2) { buttons }
                .frame(width: 66)
                .padding(.vertical, 6)
                .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
                .shadow(color: .black.opacity(0.15), radius: 6, y: 2)
                .dynamicTypeSize(...DynamicTypeSize.xLarge)
        } else {
            HStack(spacing: 0) { buttons }.padding(.horizontal, 4).padding(.vertical, 5).dynamicTypeSize(...DynamicTypeSize.xLarge)
        }
    }

    @ViewBuilder private var buttons: some View {
        BarButton(name: String(localized: "Comment"), symbol: "text.bubble") { model.start(ReaderMode.comment) }
        BarButton(name: String(localized: "Highlight"), symbol: "highlighter") { model.start(ReaderMode.highlight) }
        BarButton(name: String(localized: "Draw"), symbol: "scribble.variable") { model.start(ReaderMode.draw) }
        BarButton(name: String(localized: "Text"), symbol: "textformat") { model.start(ReaderMode.text) }
        BarButton(name: String(localized: "Fill & sign"), symbol: "signature") { model.start(ReaderMode.fill) }
            .accessibilityLabel("Fill in and sign")
        if !vertical { BarButton(name: String(localized: "All tools"), symbol: "square.grid.2x2") { model.sheet = .allTools } }
    }
}

private struct MoreMenu: View {
    @ObservedObject var model: ReaderModel
    let wide: Bool
    let listsPanels: Bool
    let openPanel: (PanelTab) -> Void

    var body: some View {
        Menu {
            Section {
                Picker("View", selection: $model.layout) {
                    ForEach(PageLayout.allCases.filter { wide || $0 != .two }) { Label($0.name, systemImage: $0.symbol).tag($0) }
                }
                Toggle(isOn: $model.dark) { Label("Dark pages", systemImage: "moon") }
            }
            Section {
                if listsPanels { ForEach(PanelTab.allCases) { tab in Button { openPanel(tab) } label: { Label(tab.name, systemImage: tab.symbol) } } }
                Button { model.toggleBookmark() } label: {
                    model.bookmarks.contains(model.pageIndex)
                        ? Label("Remove bookmark", systemImage: "bookmark.slash") : Label("Bookmark this page", systemImage: "bookmark")
                }
                Button { model.toggleStar() } label: {
                    model.isStarred ? Label("Remove star", systemImage: "star.slash") : Label("Star this file", systemImage: "star")
                }
                if model.isOwnFile, model.recovered == nil { Button { model.renaming = true } label: { Label("Rename", systemImage: "pencil") } }
                Button { model.askForPage = true } label: { Label("Go to page", systemImage: "arrow.right.doc.on.clipboard") }
                Button { model.readAloud() } label: { Label("Read aloud", systemImage: "speaker.wave.2") }
            }
            Section {
                Button { model.saveCopy() } label: { Label("Save a copy", systemImage: "square.and.arrow.down") }
                Button { model.share() } label: { Label("Share", systemImage: "square.and.arrow.up") }
                Button { model.printIt() } label: { Label("Print", systemImage: "printer") }
            }
            Section {
                Button { model.sheet = .password } label: { Label("Password", systemImage: "lock") }
                Button { model.sheet = .smaller } label: { Label("Make smaller", systemImage: "arrow.down.right.and.arrow.up.left") }
            }
        } label: {
            Image(systemName: "ellipsis").font(.system(size: 18)).frame(width: 40, height: 44).contentShape(Rectangle())
        }
        .accessibilityLabel("More")
    }
}

struct AllToolsList: View {
    @ObservedObject var model: ReaderModel
    let close: () -> Void

    var body: some View {
        VStack(spacing: 0) {
            HStack {
                Text("All tools").font(.headline)
                Spacer()
                IconButton(name: String(localized: "Close all tools"), symbol: "xmark", action: close)
            }
            .padding(.leading, 20)
            .padding(.trailing, 8)
            .frame(height: 52)
            List {
                ForEach(Tool.forOpenFile, id: \.0) { group in
                    Section(group.0) {
                        ForEach(group.1) { tool in
                            ToolRow(tool: tool) {
                                close()
                                // The list has to go before the next window can open.
                                DispatchQueue.main.asyncAfter(deadline: .now() + 0.55) { if model.isInFront { model.start(tool) } }
                            }
                        }
                    }
                }
            }
        }
        .background(Color(.systemGroupedBackground).ignoresSafeArea())
    }
}

/// Takes the place of the bar at the top while the name of the file is typed.
private struct NameBar: View {
    @ObservedObject var model: ReaderModel
    @State private var name = ""
    @FocusState private var typing: Bool

    var body: some View {
        HStack(spacing: 4) {
            IconButton(name: String(localized: "Cancel"), symbol: "xmark") { model.renaming = false }
            TextField("Name", text: $name)
                .focused($typing)
                .submitLabel(.done)
                .autocorrectionDisabled()
                .onSubmit(finish)
                .accessibilityIdentifier("new-name")
                .padding(.horizontal, 10)
                .frame(height: 38)
                .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 10))
            Button("Rename", action: finish).fontWeight(.semibold).disabled(!FileNames.isUsable(name)).padding(.horizontal, 6).frame(minHeight: 44)
        }
        .onAppear {
            name = FileNames.base(model.name)
            typing = true
        }
        // A tap on the page ends the typing, and the name counts.
        .onChange(of: typing) { if !$0 { finish() } }
        .onDisappear { model.renaming = false }
    }

    private func finish() {
        guard model.renaming else { return }
        model.renaming = false
        model.rename(to: name)
    }
}

private struct SearchBar: View {
    @ObservedObject var model: ReaderModel
    @FocusState private var typing: Bool

    var body: some View {
        HStack(spacing: 4) {
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                TextField("Search in this PDF", text: $model.query)
                    .accessibilityIdentifier("find-words")
                    .focused($typing)
                    .submitLabel(.search)
                    .autocorrectionDisabled()
                    .textInputAutocapitalization(.never)
                    .onSubmit { model.search() }
                if !model.query.isEmpty { Text(count).font(.caption.monospacedDigit()).foregroundStyle(.secondary) }
            }
            .padding(.horizontal, 10)
            .frame(height: 38)
            .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 10))
            IconButton(name: String(localized: "Previous match"), symbol: "chevron.up") { model.showMatch(model.matchIndex - 1) }.disabled(model.matches.isEmpty)
            IconButton(name: String(localized: "Next match"), symbol: "chevron.down") { model.showMatch(model.matchIndex + 1) }.disabled(model.matches.isEmpty)
            IconButton(name: String(localized: "Show as a list"), symbol: "list.bullet") { model.showResults() }
                .disabled(model.matches.isEmpty && !model.resultsShown).accessibilityIdentifier("search-results")
            Button("Done") { model.closeSearch() }.keyboardShortcut(".").padding(.trailing, 6).frame(minHeight: 44)
        }
        .padding(.leading, 6)
        // Words that were searched in all files are there already, and the keyboard would hide the page.
        .onAppear { typing = model.query.isEmpty }
        .task(id: model.query) {
            // Wait until the person stops typing.
            try? await Task.sleep(for: .milliseconds(400))
            if !Task.isCancelled { model.search() }
        }
    }

    private var count: String {
        if !model.matches.isEmpty { return String(localized: "\(model.matchIndex + 1) of \(model.matches.count)") }
        return model.searchedFor == model.query ? (model.searchRunning ? "…" : String(localized: "None")) : ""
    }
}

private struct SpeechBar: View {
    @ObservedObject var speech: SpeechReader

    var body: some View {
        HStack(spacing: 2) {
            IconButton(name: String(localized: "Page before"), symbol: "backward.fill") { speech.skip(-1) }
            IconButton(name: speech.isPaused ? String(localized: "Go on reading") : String(localized: "Pause"), symbol: speech.isPaused ? "play.fill" : "pause.fill") { speech.togglePause() }
            IconButton(name: String(localized: "Next page"), symbol: "forward.fill") { speech.skip(1) }
            Menu {
                Picker("Speed", selection: $speech.speed) {
                    ForEach([0.5, 0.75, 1.0, 1.25, 1.5], id: \.self) { Text("\($0.formatted())×").tag($0) }
                }
            } label: { Text("\(speech.speed.formatted())×").font(.subheadline.monospacedDigit()).frame(width: 52, height: 44) }
            .accessibilityLabel("Speed")
            IconButton(name: String(localized: "Stop reading"), symbol: "xmark") { speech.stop() }
        }
        .padding(.horizontal, 8)
        .background(.regularMaterial, in: Capsule())
        .shadow(color: .black.opacity(0.15), radius: 6, y: 2)
    }
}

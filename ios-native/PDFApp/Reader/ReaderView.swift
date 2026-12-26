import PDFKit
import SwiftUI

struct ReaderView: View {
    @ObservedObject var model: ReaderModel
    @EnvironmentObject private var app: AppState
    @Environment(\.horizontalSizeClass) private var width
    @State private var pageNumber = ""
    @State private var droppingWork = false

    private var wide: Bool { width == .regular }

    var body: some View {
        HStack(spacing: 0) {
            if wide, model.allToolsShown, model.mode == .reading {
                AllToolsList(model: model) { model.allToolsShown = false }
                    .frame(width: 290)
                    .transition(.move(edge: .leading))
                Divider().ignoresSafeArea()
            }
            pages
            if wide, model.sidePanelShown {
                Divider().ignoresSafeArea()
                PanelView(model: model) { model.sidePanelShown = false }
                    .frame(width: 330)
                    .transition(.move(edge: .trailing))
            }
        }
        .background(Color(.systemBackground).ignoresSafeArea())
        .animation(.easeOut(duration: 0.2), value: model.allToolsShown)
        .animation(.easeOut(duration: 0.2), value: model.sidePanelShown)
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
                model.sheet = .save
            }
            Button("Leave without saving", role: .destructive) { model.leave() }
            Button("Keep working", role: .cancel) { app.stopWaiting() }
        }
        .alert("Go to page", isPresented: $model.askForPage) {
            TextField("1 to \(model.pageCount)", text: $pageNumber).keyboardType(.numberPad)
            Button("Go") {
                if let number = Int(pageNumber), (1...model.pageCount).contains(number) { model.go(to: number - 1) } else {
                    model.toast = "Choose a page from 1 to \(model.pageCount)"
                }
                pageNumber = ""
            }
            Button("Cancel", role: .cancel) { pageNumber = "" }
        }
        .problem($model.message)
    }

    private var pages: some View {
        ZStack {
            PDFPages(model: model, insets: UIEdgeInsets(top: 52, left: 0, bottom: wide ? 0 : 60, right: 0))
                .ignoresSafeArea()
            VStack(spacing: 0) {
                if model.barsShown { topBar.transition(.move(edge: .top).combined(with: .opacity)) }
                Spacer(minLength: 0)
                if model.speech.isActive { SpeechBar(speech: model.speech).padding(.bottom, 8) }
                if model.barsShown { bottomBar.transition(.move(edge: .bottom).combined(with: .opacity)) }
            }
            if model.barsShown { sideParts }
        }
        .animation(.easeOut(duration: 0.2), value: model.barsShown)
        .toast($model.toast, bottom: 76)
        .onReceive(model.speech.objectWillChange) { model.objectWillChange.send() }
    }

    @ViewBuilder private var sideParts: some View {
        if wide, model.mode == .reading {
            QuickBar(model: model, vertical: true)
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
                .padding(.leading, 12)
        }
        if model.pageCount > 1 {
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
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topTrailing)
            .padding(.trailing, 10)
            .padding(.top, 62)
        }
    }

    // MARK: Top

    @ViewBuilder private var topBar: some View {
        Group {
            if model.mode != .reading { toolTop } else if model.searching { SearchBar(model: model) } else { readingTop }
        }
        .frame(height: 52)
        .padding(.horizontal, 6)
        .background(Color(.systemBackground).ignoresSafeArea(edges: .top))
        .overlay(alignment: .bottom) { Divider() }
    }

    private var readingTop: some View {
        HStack(spacing: 0) {
            IconButton(name: "Back", symbol: "chevron.left") { model.close() }
            if wide {
                Button { model.allToolsShown.toggle() } label: { Label("All tools", systemImage: "wrench.and.screwdriver").frame(minHeight: 44) }
                    .padding(.horizontal, 8)
            }
            Text(FileNames.base(model.name))
                .font(.subheadline.weight(.semibold))
                .lineLimit(1)
                .truncationMode(.middle)
                .frame(maxWidth: .infinity, alignment: wide ? .center : .leading)
            if model.canUndo || model.canRedo { undoButtons }
            if model.isChanged {
                Button("Save") { model.sheet = .save }.font(.subheadline.weight(.semibold)).padding(.horizontal, 6).frame(minHeight: 44)
            }
            if wide {
                ForEach(PanelTab.allCases) { tab in IconButton(name: tab.rawValue, symbol: tab.symbol) { openPanel(tab) } }
            } else if !model.isChanged {
                IconButton(name: "Comments", symbol: "text.bubble") { openPanel(.comments) }
            }
            IconButton(name: "Search", symbol: "magnifyingglass") { model.searching = true }
            if wide || !model.isChanged { IconButton(name: "Share", symbol: "square.and.arrow.up") { model.share() } }
            MoreMenu(model: model, wide: wide, openPanel: openPanel)
        }
    }

    private func openPanel(_ tab: PanelTab) {
        if wide {
            model.sidePanelShown = !(model.sidePanelShown && model.panel == tab)
            model.panel = tab
        } else {
            model.panel = tab
            model.sheet = .panel
        }
    }

    private var undoButtons: some View {
        HStack(spacing: 0) {
            IconButton(name: "Undo", symbol: "arrow.uturn.backward") { model.undo() }.disabled(!model.canUndo)
            IconButton(name: "Redo", symbol: "arrow.uturn.forward") { model.redo() }.disabled(!model.canRedo)
        }
    }

    private var toolTop: some View {
        ZStack {
            Text(model.mode.title).font(.headline)
            HStack(spacing: 0) {
                IconButton(name: "Close", symbol: "xmark") {
                    endTyping()
                    model.noteAnswers()
                    if model.toolHasWork { droppingWork = true } else { model.mode = .reading }
                }
                .confirmationDialog("Throw away your changes?", isPresented: $droppingWork, titleVisibility: .visible) {
                    Button("Throw away", role: .destructive) {
                        model.undoToolWork()
                        model.mode = .reading
                    }
                    Button("Keep working", role: .cancel) {}
                }
                Spacer()
                undoButtons
                Button("Done") { finishTool() }.fontWeight(.semibold).padding(.horizontal, 8).frame(minHeight: 44)
            }
        }
    }

    /// Changes stay on the page. Leaving the PDF asks to save them.
    private func finishTool() {
        endTyping()
        model.mode = .reading
    }

    private func endTyping() {
        UIApplication.shared.sendAction(#selector(UIResponder.resignFirstResponder), to: nil, from: nil, for: nil)
    }

    // MARK: Bottom

    @ViewBuilder private var bottomBar: some View {
        if model.mode != .reading {
            ToolChoices(model: model)
                .frame(maxWidth: .infinity)
                .background(Color(.systemBackground).ignoresSafeArea(edges: .bottom))
                .overlay(alignment: .top) { Divider() }
        } else if !wide {
            QuickBar(model: model, vertical: false)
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
        } else {
            HStack(spacing: 0) { buttons }.padding(.horizontal, 4).padding(.vertical, 5)
        }
    }

    @ViewBuilder private var buttons: some View {
        BarButton(name: "Comment", symbol: "text.bubble") { model.start(ReaderMode.comment) }
        BarButton(name: "Highlight", symbol: "highlighter") { model.start(ReaderMode.highlight) }
        BarButton(name: "Draw", symbol: "scribble.variable") { model.start(ReaderMode.draw) }
        BarButton(name: "Text", symbol: "textformat") { model.start(ReaderMode.text) }
        BarButton(name: "Fill & sign", symbol: "signature") { model.start(ReaderMode.fill) }
            .accessibilityLabel("Fill in and sign")
        if !vertical { BarButton(name: "All tools", symbol: "square.grid.2x2") { model.sheet = .allTools } }
    }
}

private struct MoreMenu: View {
    @ObservedObject var model: ReaderModel
    let wide: Bool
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
                if !wide { ForEach(PanelTab.allCases) { tab in Button { openPanel(tab) } label: { Label(tab.rawValue, systemImage: tab.symbol) } } }
                Button { model.toggleBookmark() } label: {
                    model.bookmarks.contains(model.pageIndex)
                        ? Label("Remove bookmark", systemImage: "bookmark.slash") : Label("Bookmark this page", systemImage: "bookmark")
                }
                Button { model.toggleStar() } label: {
                    model.isStarred ? Label("Remove star", systemImage: "star.slash") : Label("Star this file", systemImage: "star")
                }
                Button { model.askForPage = true } label: { Label("Go to page", systemImage: "arrow.right.doc.on.clipboard") }
                Button { model.readAloud() } label: { Label("Read aloud", systemImage: "speaker.wave.2") }
            }
            Section {
                Button { model.sheet = .save } label: { Label("Save a copy", systemImage: "square.and.arrow.down") }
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
                IconButton(name: "Close all tools", symbol: "xmark", action: close)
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
                                DispatchQueue.main.asyncAfter(deadline: .now() + 0.55) { model.start(tool) }
                            }
                        }
                    }
                }
            }
        }
        .background(Color(.systemGroupedBackground).ignoresSafeArea())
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
            IconButton(name: "Previous match", symbol: "chevron.up") { model.showMatch(model.matchIndex - 1) }.disabled(model.matches.isEmpty)
            IconButton(name: "Next match", symbol: "chevron.down") { model.showMatch(model.matchIndex + 1) }.disabled(model.matches.isEmpty)
            Button("Done") { model.closeSearch() }.padding(.trailing, 6).frame(minHeight: 44)
        }
        .padding(.leading, 6)
        .onAppear { typing = true }
        .task(id: model.query) {
            // Wait until the person stops typing.
            try? await Task.sleep(for: .milliseconds(400))
            if !Task.isCancelled { model.search() }
        }
    }

    private var count: String {
        if !model.matches.isEmpty { return "\(model.matchIndex + 1) of \(model.matches.count)" }
        return model.searchRunning ? "…" : "None"
    }
}

private struct SpeechBar: View {
    @ObservedObject var speech: SpeechReader

    var body: some View {
        HStack(spacing: 2) {
            IconButton(name: "Page before", symbol: "backward.fill") { speech.skip(-1) }
            IconButton(name: speech.isPaused ? "Go on reading" : "Pause", symbol: speech.isPaused ? "play.fill" : "pause.fill") { speech.togglePause() }
            IconButton(name: "Next page", symbol: "forward.fill") { speech.skip(1) }
            Menu {
                Picker("Speed", selection: $speech.speed) {
                    ForEach([0.5, 0.75, 1.0, 1.25, 1.5], id: \.self) { Text("\($0.formatted())×").tag($0) }
                }
            } label: { Text("\(speech.speed.formatted())×").font(.subheadline.monospacedDigit()).frame(width: 52, height: 44) }
            .accessibilityLabel("Speed")
            IconButton(name: "Stop reading", symbol: "xmark") { speech.stop() }
        }
        .padding(.horizontal, 8)
        .background(.regularMaterial, in: Capsule())
        .shadow(color: .black.opacity(0.15), radius: 6, y: 2)
    }
}

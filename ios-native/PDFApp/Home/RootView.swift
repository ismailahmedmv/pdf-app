import PhotosUI
import SwiftUI

struct RootView: View {
    @EnvironmentObject private var app: AppState
    @Environment(\.isWide) private var isWide
    @State private var photos: [PhotosPickerItem] = []

    var body: some View {
        ZStack(alignment: .top) {
            tabs
                .accessibilityHidden(app.reader != nil)
            if let reader = app.reader {
                ReaderView(model: reader)
                    .id(ObjectIdentifier(reader))
                    .transition(.move(edge: .trailing))
                    .zIndex(1)
            }
            if app.busy {
                ZStack {
                    Color.black.opacity(0.15).ignoresSafeArea()
                    VStack(spacing: 16) {
                        ProgressView().controlSize(.large).accessibilityLabel("Working")
                        if app.isOpening { OpeningCancel() }
                    }
                    .padding(28)
                    .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
                }
                .zIndex(2)
                .accessibilityElement(children: .contain)
                .accessibilityAddTraits(.isModal)
            }
        }
        // On an iPad, the row of places is higher than what a keyboard leaves. In the middle of that room, everything would
        // move up, and the bar of the reader into the clock.
        .frame(minHeight: 0, maxHeight: .infinity, alignment: .top)
        .glides(app.reader.map(ObjectIdentifier.init))
        .sheet(item: $app.sheet) { sheet in
            switch sheet {
            case .chooseFile(let tool): ChooseFileView(tool: tool)
            case .add: AddView()
            case .combine: CombineView()
            case .settings: SettingsView()
            case .share(let files): ShareSheet(files: files).presentationDetents([.medium, .large])
            }
        }
        .sheet(item: $app.locked) { UnlockView(file: $0) }
        .fullScreenCover(isPresented: $app.scanning) {
            PaperScanner { pictures in
                app.scanning = false
                guard let pictures else {
                    app.tell(String(localized: "The scanner stopped. Check in the Settings app that this app may use the camera."))
                    return
                }
                app.makePDF(from: pictures, name: AppState.dated("Scan"))
            }
            .ignoresSafeArea()
        }
        .photosPicker(isPresented: $app.choosingPictures, selection: $photos, selectionBehavior: .ordered, matching: .images)
        .onChange(of: photos) { chosen in
            guard !chosen.isEmpty else { return }
            photos = []
            app.busy = true
            Task {
                let pictures = await chosen.loadPictures()
                app.busy = false
                if pictures.count < chosen.count {
                    app.message = pictures.isEmpty ? String(localized: "These pictures can't be read.") : String(localized: "\(pictures.count) of \(chosen.count) pictures could be read.")
                }
                app.makePDF(from: pictures, name: AppState.dated("Pictures"))
            }
        }
        .problem($app.message)
        .alert(AppInfo.name, isPresented: Binding(get: { app.recovered != nil }, set: { if !$0 { app.recovered = nil } }), presenting: app.recovered) { work in
            Button("Open it") { app.open(work) }
            Button("Save in Files") { app.saveRecovered(work) }
            Button("Delete", role: .destructive) { app.deleteRecovered(work) }
            Button("Ask me later", role: .cancel) { app.keepRecovered() }
        } message: { Text("The app was closed before you saved “\(FileNames.base($0.lastPathComponent))”. What do you want to do with this work?") }
    }

    @ViewBuilder private var tabs: some View {
        if isWide {
            HStack(spacing: 0) {
                SideTabs()
                Divider().ignoresSafeArea()
                page
            }
        } else {
            VStack(spacing: 0) {
                page
                BottomTabs()
            }
            .ignoresSafeArea(.keyboard, edges: .bottom)
        }
    }

    private var page: some View {
        NavigationStack {
            switch app.tab {
            case .home: HomeView()
            case .files: FilesView()
            case .tools: ToolsView()
            case .search: SearchView()
            }
        }
    }
}

/// Comes after a moment, because most files open at once.
private struct OpeningCancel: View {
    @EnvironmentObject private var app: AppState
    @State private var shown = false

    var body: some View {
        Group { if shown { Button("Cancel") { app.stopOpening() }.frame(minWidth: 88, minHeight: 44) } }
            .task {
                try? await Task.sleep(for: .seconds(1.5))
                if !Task.isCancelled { shown = true }
            }
    }
}

/// Four places, with the button for adding a PDF in the middle.
private struct BottomTabs: View {
    @EnvironmentObject private var app: AppState

    var body: some View {
        HStack(spacing: 0) {
            tab(.home)
            tab(.files)
            Button { app.sheet = .add } label: {
                Image(systemName: "plus")
                    .font(.system(size: 22, weight: .semibold))
                    .foregroundStyle(Color.overAccent)
                    .frame(width: 48, height: 48)
                    .background(Color.accentColor, in: Circle())
            }
            .buttonStyle(.plain)
            .frame(maxWidth: .infinity)
            .accessibilityLabel("Add a PDF")
            tab(.tools)
            tab(.search)
        }
        .padding(.horizontal, 4)
        .padding(.top, 4)
        .background(Color(.systemBackground).ignoresSafeArea())
        .overlay(alignment: .top) { Divider() }
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }

    private func tab(_ tab: HomeTab) -> some View {
        BarButton(name: tab.name, symbol: app.tab == tab ? tab.chosenSymbol : tab.symbol, isOn: app.tab == tab) { app.tab = tab }
            .accessibilityIdentifier("tab-\(tab.rawValue)")
    }
}

private struct SideTabs: View {
    @EnvironmentObject private var app: AppState

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(AppInfo.name).font(.title2.bold()).padding(.horizontal, 12).padding(.vertical, 16)
            ForEach(HomeTab.allCases) { tab in
                Button { app.tab = tab } label: {
                    Label(tab.name, systemImage: app.tab == tab ? tab.chosenSymbol : tab.symbol)
                        .fontWeight(app.tab == tab ? .semibold : .regular)
                        .foregroundStyle(app.tab == tab ? Color.accentColor : .primary)
                        .padding(.horizontal, 12)
                        .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                        .background(app.tab == tab ? Color.accentColor.opacity(0.12) : .clear, in: RoundedRectangle(cornerRadius: 10))
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .keyboardShortcut(tab == .search && app.keys.isHome ? KeyboardShortcut("f") : nil)
                .accessibilityIdentifier("tab-\(tab.rawValue)")
                .accessibilityAddTraits(app.tab == tab ? .isSelected : [])
            }
            Button { app.sheet = .add } label: {
                Label("Add a PDF", systemImage: "plus").frame(maxWidth: .infinity, minHeight: 32).onAccent()
            }
            .buttonStyle(.borderedProminent)
            .padding(.top, 16)
            Spacer()
            Button { app.sheet = .settings } label: { Label("Settings", systemImage: "gearshape").padding(12) }
                .buttonStyle(.plain)
        }
        .padding(.horizontal, 12)
        .frame(width: 230)
        .background(Color(.secondarySystemBackground).ignoresSafeArea())
    }
}

extension HomeTab {
    var chosenSymbol: String {
        switch self {
        case .home: return "house.fill"
        case .files: return "folder.fill"
        case .tools: return "wrench.and.screwdriver.fill"
        case .search: return "magnifyingglass"
        }
    }
}

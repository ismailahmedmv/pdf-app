import PhotosUI
import SwiftUI

struct RootView: View {
    @EnvironmentObject private var app: AppState
    @Environment(\.horizontalSizeClass) private var width
    @State private var photos: [PhotosPickerItem] = []

    var body: some View {
        ZStack {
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
                    ProgressView().controlSize(.large).padding(28).background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
                }
                .zIndex(2)
                .accessibilityLabel("Working")
            }
        }
        .animation(.easeOut(duration: 0.22), value: app.reader.map(ObjectIdentifier.init))
        .sheet(item: $app.sheet) { sheet in
            switch sheet {
            case .chooseFile(let tool): ChooseFileView(tool: tool)
            case .add: AddView()
            case .combine: CombineView()
            case .settings: SettingsView()
            case .share(let url): ShareSheet(items: [url]).presentationDetents([.medium, .large])
            }
        }
        .sheet(item: $app.locked) { UnlockView(file: $0) }
        .fullScreenCover(isPresented: $app.scanning) {
            PaperScanner { pictures in
                app.scanning = false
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
                if pictures.isEmpty { app.message = "These pictures can't be read." }
                app.makePDF(from: pictures, name: AppState.dated("Pictures"))
            }
        }
        .problem($app.message)
    }

    @ViewBuilder private var tabs: some View {
        if width == .regular {
            HStack(spacing: 0) {
                SideTabs()
                Divider().ignoresSafeArea()
                page
            }
        } else {
            page.safeAreaInset(edge: .bottom, spacing: 0) { BottomTabs() }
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
                    .foregroundStyle(Color(.systemBackground))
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
        .background(.bar)
        .overlay(alignment: .top) { Divider() }
    }

    private func tab(_ tab: HomeTab) -> some View {
        BarButton(name: tab.rawValue, symbol: app.tab == tab ? tab.chosenSymbol : tab.symbol, isOn: app.tab == tab) { app.tab = tab }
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
                    Label(tab.rawValue, systemImage: app.tab == tab ? tab.chosenSymbol : tab.symbol)
                        .fontWeight(app.tab == tab ? .semibold : .regular)
                        .foregroundStyle(app.tab == tab ? Color.accentColor : .primary)
                        .padding(.horizontal, 12)
                        .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                        .background(app.tab == tab ? Color.accentColor.opacity(0.12) : .clear, in: RoundedRectangle(cornerRadius: 10))
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityIdentifier("tab-\(tab.rawValue)")
                .accessibilityAddTraits(app.tab == tab ? .isSelected : [])
            }
            Button { app.sheet = .add } label: {
                Label("Add a PDF", systemImage: "plus").frame(maxWidth: .infinity, minHeight: 32)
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

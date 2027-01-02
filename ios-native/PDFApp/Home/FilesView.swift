import SwiftUI
import UniformTypeIdentifiers

/// Files saved in the app, and the way to every other place.
struct FilesView: View {
    @EnvironmentObject private var app: AppState
    @EnvironmentObject private var library: Library
    @State private var browsing = false
    @State private var renaming: Library.OwnFile?
    @State private var newName = ""
    @State private var deleting: Library.OwnFile?

    var body: some View {
        List {
            Section {
                Button { browsing = true } label: {
                    Label {
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Browse other places")
                            Text("iCloud Drive, this device and other cloud apps").font(.caption).foregroundStyle(.secondary)
                        }
                    } icon: { Image(systemName: "folder") }
                }
                .foregroundStyle(.primary)
            }
            Section("Saved in this app") {
                if library.ownFiles.isEmpty {
                    Text("Scans and copies that you save are kept here.").foregroundStyle(.secondary)
                }
                ForEach(library.ownFiles) { file in
                    HStack {
                        Button { app.open(file.url) } label: { OwnFileLabel(file: file) }.buttonStyle(.plain)
                        Menu {
                            Button { app.sheet = .share(WorkingFiles([file.url])) } label: { Label("Share", systemImage: "square.and.arrow.up") }
                            Button { newName = FileNames.base(file.name); renaming = file } label: { Label("Rename", systemImage: "pencil") }
                            Button(role: .destructive) { deleting = file } label: { Label("Delete", systemImage: "trash") }
                        } label: {
                            Image(systemName: "ellipsis").foregroundStyle(.secondary).frame(width: 44, height: 44).contentShape(Rectangle())
                        }
                        .accessibilityLabel("More for \(file.name)")
                    }
                }
            }
        }
        .placeTitle(String(localized: "Files"))
        .refreshable { library.refresh() }
        .onAppear { library.refresh() }
        .fileImporter(isPresented: $browsing, allowedContentTypes: [.pdf]) { result in
            if case .success(let url) = result { app.open(url) }
        }
        .alert("Rename", isPresented: Binding(get: { renaming != nil }, set: { if !$0 { renaming = nil } }), presenting: renaming) { file in
            TextField("Name", text: $newName)
            Button("Rename") {
                do { try library.rename(file, to: newName) } catch { app.message = String(localized: "This file can't be renamed.") }
            }
            Button("Cancel", role: .cancel) {}
        }
        .confirmationDialog("Delete “\(deleting?.name ?? "")”?", isPresented: Binding(get: { deleting != nil }, set: { if !$0 { deleting = nil } }),
                            titleVisibility: .visible, presenting: deleting) { file in
            Button("Delete", role: .destructive) {
                do { try library.delete(file) } catch { app.message = String(localized: "This file can't be deleted.") }
            }
        } message: { _ in Text("It is deleted from this device. This can't be undone.") }
    }
}

struct OwnFileLabel: View {
    let file: Library.OwnFile

    var body: some View {
        HStack(spacing: 14) {
            Image(systemName: "doc.text").font(.title2).foregroundStyle(Color.accentColor).frame(width: 32)
            VStack(alignment: .leading, spacing: 3) {
                Text(FileNames.base(file.name)).lineLimit(1).truncationMode(.middle)
                Text("\(file.changedAt.formatted(date: .abbreviated, time: .shortened)) · \(Int64(file.size).formatted(.byteCount(style: .file)))")
                    .font(.caption).foregroundStyle(.secondary).lineLimit(1)
            }
            Spacer(minLength: 0)
        }
        .contentShape(Rectangle())
    }
}

struct ToolsView: View {
    @EnvironmentObject private var app: AppState

    var body: some View {
        List {
            ForEach(Tool.groups, id: \.0) { group in
                Section(group.0) {
                    ForEach(group.1) { tool in ToolRow(tool: tool) { app.start(tool) } }
                }
            }
        }
        .placeTitle(String(localized: "Tools"))
    }
}

struct ToolRow: View {
    let tool: Tool
    var showsDetail = true
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 14) {
                Image(systemName: tool.symbol)
                    .font(.system(size: 17))
                    .foregroundStyle(Color.accentColor)
                    .frame(width: 36, height: 36)
                    .background(Color.accentColor.opacity(0.12), in: RoundedRectangle(cornerRadius: 10))
                VStack(alignment: .leading, spacing: 2) {
                    Text(tool.name)
                    if showsDetail { Text(tool.detail).font(.caption).foregroundStyle(.secondary) }
                }
                Spacer(minLength: 0)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityIdentifier("tool-\(tool.rawValue)")
    }
}

struct SearchView: View {
    @EnvironmentObject private var app: AppState
    @EnvironmentObject private var library: Library
    @StateObject private var inside = SavedSearch()
    @State private var query = ""
    /// Files whose matches are all shown. The others show the first few.
    @State private var whole: Set<String> = []

    /// A new search starts when the words or the files change.
    private struct Wanted: Equatable {
        var words: String
        var files: [Library.OwnFile]
    }

    private func matches(_ name: String) -> Bool { name.localizedStandardContains(query.trimmingCharacters(in: .whitespaces)) }

    var body: some View {
        let recents = library.recents.filter { matches($0.name) }
        let own = library.ownFiles.filter { file in
            matches(file.name) && !recents.contains { $0.place == library.place(for: file.url) }
        }
        let tools = Tool.allCases.filter { matches($0.name) || matches($0.detail) }
        VStack(spacing: 0) {
            HStack(spacing: 8) {
                Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                TextField("Words, file or tool", text: $query)
                    .submitLabel(.search)
                    .autocorrectionDisabled()
                    .textInputAutocapitalization(.never)
                    .accessibilityIdentifier("find-files")
                if !query.isEmpty {
                    Button { query = "" } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(.secondary).frame(width: 44, height: 44) }
                        .buttonStyle(.plain)
                        .accessibilityLabel("Clear")
                }
            }
            .padding(.leading, 12)
            .frame(minHeight: 44)
            .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 12))
            .padding(.horizontal, 16)
            .padding(.vertical, 8)
            if query.trimmingCharacters(in: .whitespaces).isEmpty {
                EmptyNote(symbol: "magnifyingglass", title: String(localized: "Find a file or a tool"), detail: String(localized: "This also finds words inside the PDFs that are saved in this app."))
                    .frame(maxHeight: .infinity)
            } else if recents.isEmpty, own.isEmpty, tools.isEmpty, inside.found.isEmpty, !isSearching, inside.closed == 0 {
                EmptyNote(symbol: "magnifyingglass", title: String(localized: "Nothing found"), detail: String(localized: "Check the spelling, or look for the file in Files."))
                    .frame(maxHeight: .infinity)
            } else {
                List {
                    if !recents.isEmpty {
                        Section("Recent files") { ForEach(recents) { RecentRow(file: $0).listRowInsets(EdgeInsets()) } }
                    }
                    if !own.isEmpty {
                        Section("Saved in this app") {
                            ForEach(own) { file in Button { app.open(file.url) } label: { OwnFileLabel(file: file) }.buttonStyle(.plain) }
                        }
                    }
                    if !tools.isEmpty {
                        Section("Tools") { ForEach(tools) { tool in ToolRow(tool: tool) { app.start(tool) } } }
                    }
                    insideFiles
                }
            }
        }
        .placeTitle(String(localized: "Search"))
        .task(id: Wanted(words: query, files: library.ownFiles)) {
            // Too short to look for. What was found with more letters goes at once.
            guard SavedSearch.isEnough(WordSearch.wanted(query)) else {
                whole = []
                inside.reset()
                return
            }
            // Wait until the person stops typing.
            try? await Task.sleep(for: .milliseconds(400))
            guard !Task.isCancelled else { return }
            if inside.searchedFor != WordSearch.wanted(query) { whole = [] }
            await inside.search(query, in: library.ownFiles)
        }
        .onDisappear { Task { await inside.forget() } }
    }

    /// Also in the moment before a search starts.
    private var isSearching: Bool {
        let words = WordSearch.wanted(query)
        return SavedSearch.isEnough(words) && (inside.isRunning || inside.searchedFor != words)
    }

    @ViewBuilder private var insideFiles: some View {
        ForEach(inside.found) { file in
            Section {
                ForEach(whole.contains(file.id) ? file.matches : Array(file.matches.prefix(3))) { match in
                    Button { app.open(file.url, at: AppState.Finding(words: inside.searchedFor, page: match.page, number: match.number)) } label: {
                        SnippetRow(words: match.words, page: match.page)
                    }
                    .buttonStyle(.plain)
                    .accessibilityIdentifier("found-\(match.id)")
                }
                if file.matches.count > 3, !whole.contains(file.id) {
                    Button("Show \(file.matches.count - 3) more") { whole.insert(file.id) }
                }
            } header: { Text("Inside “\(FileNames.base(file.url.lastPathComponent))”").textCase(nil) } footer: {
                if file.hasMore, whole.contains(file.id) { Text("There are more in this file. Open it to see all of them.") }
            }
        }
        if isSearching {
            HStack(spacing: 12) {
                ProgressView()
                Text("Searching inside your saved PDFs").foregroundStyle(.secondary)
            }
        } else if inside.closed > 0 {
            Text("Files with a password, damaged files and very long files were not searched: \(inside.closed)").font(.footnote).foregroundStyle(.secondary)
        }
    }
}

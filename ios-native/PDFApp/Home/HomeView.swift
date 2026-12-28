import SwiftUI

struct HomeView: View {
    @EnvironmentObject private var app: AppState
    @EnvironmentObject private var library: Library
    @Environment(\.isWide) private var isWide
    @AppStorage("homeGrid") private var grid = false
    @State private var onlyStarred = false

    private let shortcuts: [Tool] = [.fill, .comment, .scan, .combine, .arrange, .smaller, .password]
    private var files: [RecentFile] { onlyStarred ? library.starred : library.recents }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(alignment: .top, spacing: 8) {
                        ForEach(shortcuts) { tool in
                            Button { app.start(tool) } label: { shortcut(tool) }
                                .buttonStyle(.plain)
                                .accessibilityLabel(tool.name)
                        }
                    }
                    .padding(.horizontal, 16)
                }
                .padding(.vertical, 12)

                HStack(spacing: 20) {
                    switcher(String(localized: "Recent"), on: !onlyStarred) { onlyStarred = false }
                    switcher(String(localized: "Starred"), on: onlyStarred) { onlyStarred = true }
                    Spacer()
                    if !files.isEmpty {
                        IconButton(name: grid ? String(localized: "Show as a list") : String(localized: "Show as a grid"), symbol: grid ? "list.bullet" : "square.grid.2x2") { grid.toggle() }
                            .foregroundStyle(.secondary)
                    }
                }
                .padding(.horizontal, 16)
                Divider()

                if files.isEmpty { empty } else if grid { gridOfFiles } else { listOfFiles }
            }
        }
        .placeTitle(isWide ? String(localized: "Home") : AppInfo.name)
        .toolbar {
            if !isWide {
                Button { app.sheet = .settings } label: { Image(systemName: "gearshape") }.accessibilityLabel("Settings")
            }
        }
    }

    private func shortcut(_ tool: Tool) -> some View {
        VStack(spacing: 8) {
            Image(systemName: tool.symbol)
                .font(.system(size: 21))
                .foregroundStyle(Color.accentColor)
                .frame(width: 56, height: 56)
                .background(Color.accentColor.opacity(0.12), in: RoundedRectangle(cornerRadius: 16))
            Text(tool.name)
                .font(.caption)
                .multilineTextAlignment(.center)
                .lineLimit(2)
                .frame(width: 80)
                .dynamicTypeSize(...DynamicTypeSize.xLarge)
        }
        .contentShape(Rectangle())
    }

    private func switcher(_ name: String, on: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(name)
                .font(.headline)
                .foregroundStyle(on ? .primary : .secondary)
                .frame(minHeight: 44)
                .overlay(alignment: .bottom) { Rectangle().fill(on ? Color.accentColor : .clear).frame(height: 3) }
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(on ? .isSelected : [])
    }

    @ViewBuilder private var empty: some View {
        if onlyStarred {
            EmptyNote(symbol: "star", title: String(localized: "No starred files"), detail: String(localized: "Star a file in its menu, and it stays here."))
        } else {
            EmptyNote(symbol: "doc.text", title: String(localized: "Open your first PDF"), detail: String(localized: "Your files stay on this device. There is no account and nothing is uploaded."))
            Button { app.sheet = .chooseFile(nil) } label: { Label("Open a PDF", systemImage: "folder").foregroundStyle(Color.onAccent).padding(.horizontal, 8) }
                .buttonStyle(.borderedProminent)
                .controlSize(.large)
                .frame(maxWidth: .infinity)
        }
    }

    private var listOfFiles: some View {
        LazyVStack(spacing: 0) {
            ForEach(files) { file in
                RecentRow(file: file)
                Divider().padding(.leading, 76)
            }
        }
    }

    private var gridOfFiles: some View {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 150), spacing: 16)], spacing: 20) {
            ForEach(files) { file in RecentTile(file: file) }
        }
        .padding(16)
    }
}

struct FirstPage: View {
    let id: UUID
    let size: CGSize
    @ObservedObject private var thumbnails = Thumbnails.shared

    var body: some View {
        Group {
            if let picture = thumbnails.picture(for: id) {
                Image(uiImage: picture).resizable().scaledToFit()
            } else {
                RoundedRectangle(cornerRadius: 4).fill(Color(.secondarySystemBackground))
                    .overlay(Image(systemName: "doc.text").foregroundStyle(.secondary))
                    .aspectRatio(0.75, contentMode: .fit)
            }
        }
        .overlay(Rectangle().strokeBorder(.primary.opacity(0.15)))
        .frame(width: size.width, height: size.height)
        .accessibilityHidden(true)
    }
}

extension RecentFile {
    var details: String {
        var parts = [openedAt.formatted(.relative(presentation: .named))]
        if pageCount > 0 { parts.append(pageCount == 1 ? String(localized: "1 page") : String(localized: "\(pageCount) pages")) }
        if size > 0 { parts.append(Int64(size).formatted(.byteCount(style: .file))) }
        return parts.joined(separator: " · ")
    }
}

struct RecentRow: View {
    @EnvironmentObject private var app: AppState
    let file: RecentFile

    var body: some View {
        HStack(spacing: 0) {
            Button { app.open(file) } label: {
                HStack(spacing: 14) {
                    FirstPage(id: file.id, size: CGSize(width: 44, height: 56))
                    VStack(alignment: .leading, spacing: 4) {
                        HStack(spacing: 6) {
                            Text(FileNames.base(file.name)).lineLimit(1).truncationMode(.middle)
                            if file.starred { Image(systemName: "star.fill").font(.caption).foregroundStyle(.orange).accessibilityLabel("Starred") }
                        }
                        Text(file.details).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                    }
                    Spacer(minLength: 0)
                }
                .padding(.vertical, 10)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            RecentMenu(file: file)
        }
        .padding(.leading, 16)
        .padding(.trailing, 6)
        .accessibilityElement(children: .contain)
    }
}

private struct RecentTile: View {
    @EnvironmentObject private var app: AppState
    let file: RecentFile

    var body: some View {
        VStack(spacing: 6) {
            Button { app.open(file) } label: {
                FirstPage(id: file.id, size: CGSize(width: 130, height: 170))
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 10)
                    .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 12))
            }
            .buttonStyle(.plain)
            .accessibilityLabel(file.name)
            HStack(spacing: 0) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(FileNames.base(file.name)).font(.subheadline).lineLimit(1).truncationMode(.middle)
                    Text(file.openedAt.formatted(.relative(presentation: .named))).font(.caption).foregroundStyle(.secondary)
                }
                Spacer(minLength: 0)
                RecentMenu(file: file)
            }
        }
    }
}

struct RecentMenu: View {
    @EnvironmentObject private var app: AppState
    @EnvironmentObject private var library: Library
    let file: RecentFile

    var body: some View {
        Menu {
            Button { library.toggleStar(file) } label: {
                Label(file.starred ? "Remove star" : "Star", systemImage: file.starred ? "star.slash" : "star")
            }
            Button { share() } label: { Label("Share", systemImage: "square.and.arrow.up") }
            Button { app.open(file, with: .fill) } label: { Label("Fill in and sign", systemImage: "signature") }
            Button { app.open(file, with: .comment) } label: { Label("Comment", systemImage: "text.bubble") }
            Button { app.open(file, with: .arrange) } label: { Label("Arrange pages", systemImage: "square.grid.2x2") }
            Divider()
            Button { library.forget(file) } label: { Label("Remove from this list", systemImage: "minus.circle") }
        } label: {
            Image(systemName: "ellipsis").foregroundStyle(.secondary).frame(width: 44, height: 44).contentShape(Rectangle())
        }
        .accessibilityLabel("More for \(file.name)")
    }

    private func share() {
        guard let url = library.url(for: file) else { app.message = String(localized: "“\(file.name)” can't be found."); return }
        Task {
            do { app.sheet = .share(try await FileReading.workingCopy(of: url)) } catch { app.message = String(localized: "“\(file.name)” can't be found. It may have been moved or deleted.") }
        }
    }
}

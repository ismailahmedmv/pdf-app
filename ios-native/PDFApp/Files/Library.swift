import PDFKit
import SwiftUI

/// A PDF that was opened before.
struct RecentFile: Identifiable, Codable, Equatable {
    /// Where the file is. The app remembers it without keeping a copy.
    enum Place: Codable, Equatable {
        /// In the app's own folder, relative to it, because the folder moves when the app is updated.
        case own(String)
        /// Somewhere else, such as iCloud Drive: a bookmark made by the system.
        case elsewhere(Data)
    }

    var id = UUID()
    var name: String
    var place: Place
    var openedAt = Date()
    var starred = false
    var pageCount = 0
    var size = 0
    var lastPage = 0
    var bookmarks: [Int] = []
}

/// Recent files, and the files saved in the app.
@MainActor
final class Library: ObservableObject {
    @Published private(set) var recents: [RecentFile] = []
    @Published private(set) var ownFiles: [OwnFile] = []

    struct OwnFile: Identifiable, Equatable {
        var url: URL
        var changedAt: Date
        var size: Int
        var id: String { url.path }
        var name: String { url.lastPathComponent }
    }

    private let store: URL
    private let limit = 200

    init(store: URL = AppFolders.support.appendingPathComponent("recent.json")) {
        self.store = store
        if let data = try? Data(contentsOf: store), let saved = try? JSONDecoder().decode([RecentFile].self, from: data) {
            recents = saved
        }
        refresh()
    }

    var starred: [RecentFile] { recents.filter(\.starred) }

    // MARK: Files in the app

    func refresh() {
        let keys: [URLResourceKey] = [.contentModificationDateKey, .fileSizeKey, .isRegularFileKey]
        var found: [OwnFile] = []
        if let walker = FileManager.default.enumerator(at: AppFolders.documents, includingPropertiesForKeys: keys,
                                                       options: [.skipsHiddenFiles, .skipsPackageDescendants]) {
            for case let url as URL in walker where url.pathExtension.lowercased() == "pdf" {
                let values = try? url.resourceValues(forKeys: Set(keys))
                guard values?.isRegularFile == true else { continue }
                found.append(OwnFile(url: url, changedAt: values?.contentModificationDate ?? .distantPast, size: values?.fileSize ?? 0))
            }
        }
        ownFiles = found.sorted { $0.changedAt > $1.changedAt }
    }

    /// Saves in the app's folder under a name that is still free.
    @discardableResult
    func save(_ data: Data, name: String) throws -> URL {
        let url = FileNames.free(FileNames.clean(name), in: AppFolders.documents)
        try data.write(to: url, options: .atomic)
        refresh()
        return url
    }

    /// For files that another app only lends for a moment.
    func adopt(_ url: URL) throws -> URL {
        let target = FileNames.free(FileNames.clean(url.lastPathComponent), in: AppFolders.documents)
        try FileManager.default.copyItem(at: url, to: target)
        refresh()
        return target
    }

    func rename(_ file: OwnFile, to name: String) throws {
        let clean = FileNames.clean(name)
        guard clean != file.name else { return }
        let target = FileNames.free(clean, in: file.url.deletingLastPathComponent())
        let old = place(for: file.url)
        try FileManager.default.moveItem(at: file.url, to: target)
        if let index = recents.firstIndex(where: { $0.place == old }), let place = place(for: target) {
            recents[index].place = place
            recents[index].name = target.lastPathComponent
            write()
        }
        refresh()
    }

    func delete(_ file: OwnFile) throws {
        let old = place(for: file.url)
        try FileManager.default.removeItem(at: file.url)
        recents.removeAll { $0.place == old }
        write()
        refresh()
    }

    // MARK: Recent files

    /// Nil when the system can't make a bookmark for a file that another app lends.
    func place(for url: URL) -> RecentFile.Place? {
        if AppFolders.isOwn(url) {
            let root = AppFolders.documents.resolvingSymlinksInPath().path + "/"
            return .own(String(url.resolvingSymlinksInPath().path.dropFirst(root.count)))
        }
        return (try? url.bookmarkData(options: .minimalBookmark, includingResourceValuesForKeys: nil, relativeTo: nil)).map { .elsewhere($0) }
    }

    func url(for recent: RecentFile) -> URL? {
        switch recent.place {
        case .own(let path):
            return AppFolders.documents.appendingPathComponent(path)
        case .elsewhere(let bookmark):
            var stale = false
            return try? URL(resolvingBookmarkData: bookmark, options: [], relativeTo: nil, bookmarkDataIsStale: &stale)
        }
    }

    /// Puts the file at the top of the list and returns its entry.
    func opened(_ url: URL, place: RecentFile.Place, pageCount: Int, size: Int) -> RecentFile {
        let path = url.resolvingSymlinksInPath().path
        let known = recents.firstIndex { recent in
            recent.place == place || self.url(for: recent)?.resolvingSymlinksInPath().path == path
        }
        var entry = known.map { recents.remove(at: $0) } ?? RecentFile(name: url.lastPathComponent, place: place)
        entry.name = url.lastPathComponent
        entry.place = place
        entry.openedAt = Date()
        entry.pageCount = pageCount
        entry.size = size
        recents.insert(entry, at: 0)
        // Starred files stay, however old they are.
        var plain = 0
        recents = recents.filter { recent in
            if recent.starred { return true }
            plain += 1
            return plain <= limit
        }
        write()
        return entry
    }

    func update(_ id: UUID, _ change: (inout RecentFile) -> Void) {
        guard let index = recents.firstIndex(where: { $0.id == id }) else { return }
        change(&recents[index])
        write()
    }

    func toggleStar(_ recent: RecentFile) { update(recent.id) { $0.starred.toggle() } }

    func forget(_ recent: RecentFile) {
        recents.removeAll { $0.id == recent.id }
        Thumbnails.shared.forget(recent.id)
        write()
    }

    func forgetAll() {
        recents.forEach { Thumbnails.shared.forget($0.id) }
        recents = []
        write()
    }

    private func write() {
        guard let data = try? JSONEncoder().encode(recents) else { return }
        try? data.write(to: store, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }
}

/// Small pictures of first pages. None is kept for files with a password.
@MainActor
final class Thumbnails: ObservableObject {
    static let shared = Thumbnails()
    @Published private var pictures: [UUID: UIImage] = [:]

    private let folder: URL = {
        let folder = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0].appendingPathComponent("thumbnails")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }()

    func picture(for id: UUID) -> UIImage? {
        if let picture = pictures[id] { return picture }
        return UIImage(contentsOfFile: folder.appendingPathComponent("\(id).jpg").path)
    }

    func store(_ document: PDFDocument, for id: UUID) {
        guard !document.isEncrypted, let page = document.page(at: 0) else { forget(id); return }
        let picture = page.thumbnail(of: CGSize(width: 180, height: 240), for: .cropBox)
        pictures[id] = picture
        try? picture.jpegData(compressionQuality: 0.8)?
            .write(to: folder.appendingPathComponent("\(id).jpg"), options: .completeFileProtectionUntilFirstUserAuthentication)
    }

    func forget(_ id: UUID) {
        pictures[id] = nil
        try? FileManager.default.removeItem(at: folder.appendingPathComponent("\(id).jpg"))
    }
}

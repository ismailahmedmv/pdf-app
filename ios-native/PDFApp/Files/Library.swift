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

extension RecentFile {
    /// Fills in what an older version of the app didn't write, so that no update empties the list.
    init(from decoder: Decoder) throws {
        let values = try decoder.container(keyedBy: CodingKeys.self)
        name = try values.decode(String.self, forKey: .name)
        place = try values.decode(Place.self, forKey: .place)
        id = try values.decodeIfPresent(UUID.self, forKey: .id) ?? UUID()
        openedAt = try values.decodeIfPresent(Date.self, forKey: .openedAt) ?? .distantPast
        starred = try values.decodeIfPresent(Bool.self, forKey: .starred) ?? false
        pageCount = try values.decodeIfPresent(Int.self, forKey: .pageCount) ?? 0
        size = try values.decodeIfPresent(Int.self, forKey: .size) ?? 0
        lastPage = try values.decodeIfPresent(Int.self, forKey: .lastPage) ?? 0
        bookmarks = try values.decodeIfPresent([Int].self, forKey: .bookmarks) ?? []
    }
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
        refresh()
    }

    var starred: [RecentFile] { recents.filter(\.starred) }

    // MARK: Files in the app

    func refresh() {
        readRecents()
        let keys: [URLResourceKey] = [.contentModificationDateKey, .fileSizeKey, .isRegularFileKey]
        var found: [OwnFile] = []
        if let walker = FileManager.default.enumerator(at: AppFolders.documents, includingPropertiesForKeys: keys,
                                                       options: [.skipsHiddenFiles, .skipsPackageDescendants]) {
            for case let url as URL in walker {
                // iOS puts files from other apps there. Opening one moves it out.
                if url.lastPathComponent == "Inbox" { walker.skipDescendants(); continue }
                guard url.pathExtension.lowercased() == "pdf" else { continue }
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

    /// A copy shares its room on the disk with the first file, so it takes no time and fits on a full device.
    /// It gets its name only when it is whole, so that a problem on the way never leaves half a file.
    func save(copyOf file: URL, name: String) throws -> URL {
        let next = try AppFolders.newWorkingFolder().appendingPathComponent(FileNames.clean(name))
        defer { AppFolders.removeWorkingFolder(of: next) }
        try FileManager.default.copyItem(at: file, to: next)
        let url = FileNames.free(next.lastPathComponent, in: AppFolders.documents)
        try FileManager.default.moveItem(at: next, to: url)
        changedNow(url)
        return url
    }

    /// The file is either the old one or the new one, never half of it.
    func replace(_ own: URL, withCopyOf file: URL) throws {
        let next = try AppFolders.newWorkingFolder().appendingPathComponent(own.lastPathComponent)
        defer { AppFolders.removeWorkingFolder(of: next) }
        try FileManager.default.copyItem(at: file, to: next)
        _ = try FileManager.default.replaceItemAt(own, withItemAt: next)
        changedNow(own)
    }

    /// A copy has the date of the file that it was made from.
    private func changedNow(_ url: URL) {
        try? FileManager.default.setAttributes([.modificationDate: Date()], ofItemAtPath: url.path)
        refresh()
    }

    /// For files that another app only lends for a moment. `copy` is the working copy of `original`, which goes only when iOS has
    /// put it in the app's inbox. Another file there can have the same name.
    func adopt(_ copy: URL, from original: URL) throws -> URL {
        let target = try save(copyOf: copy, name: copy.lastPathComponent)
        if AppFolders.isInInbox(original) { try? FileManager.default.removeItem(at: original) }
        return target
    }

    func rename(_ file: OwnFile, to name: String) throws { _ = try rename(file.url, to: name) }

    /// Stays in its folder, and never takes the place of another file. Returns where the file is now.
    func rename(_ url: URL, to name: String) throws -> URL {
        let clean = FileNames.clean(name), folder = url.deletingLastPathComponent()
        guard clean != url.lastPathComponent, FileNames.isUsable(name) else { return url }
        guard AppFolders.isOwn(url) else { throw CocoaError(.fileWriteNoPermission) }
        // Only other capitals: on some disks the new name is taken by the file itself.
        let wanted = folder.appendingPathComponent(clean)
        let isItself = clean.lowercased() == url.lastPathComponent.lowercased() && Self.isSameFile(url, wanted)
        let target = isItself ? wanted : FileNames.free(clean, in: folder)
        let old = place(for: url)
        try FileManager.default.moveItem(at: url, to: target)
        if let index = recents.firstIndex(where: { $0.place == old }), let place = place(for: target) {
            recents[index].place = place
            recents[index].name = target.lastPathComponent
            write()
        }
        refresh()
        return target
    }

    private static func isSameFile(_ one: URL, _ other: URL) -> Bool {
        func number(_ url: URL) -> Int? { (try? FileManager.default.attributesOfItem(atPath: url.path))?[.systemFileNumber] as? Int }
        return number(one).map { $0 == number(other) } ?? false
    }

    func delete(_ file: OwnFile) throws {
        let old = place(for: file.url)
        try FileManager.default.removeItem(at: file.url)
        recents.filter { $0.place == old }.forEach { Thumbnails.shared.forget($0.id) }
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
            // The list is a file, so it doesn't decide which folders the app reads and writes.
            let url = AppFolders.documents.appendingPathComponent(path)
            return !path.split(separator: "/").contains("..") && AppFolders.isOwn(url) ? url : nil
        case .elsewhere(let bookmark):
            var stale = false
            return try? URL(resolvingBookmarkData: bookmark, options: [], relativeTo: nil, bookmarkDataIsStale: &stale)
        }
    }

    /// Puts the file at the top of the list and returns its entry.
    func opened(_ url: URL, place: RecentFile.Place, pageCount: Int, size: Int) -> RecentFile {
        let path = url.resolvingSymlinksInPath().path
        let known = recents.firstIndex { recent in
            recent.place == place
        } ?? recents.firstIndex { recent in
            // Finding where a bookmark leads can be slow, so only files with the same name are looked up.
            recent.name == url.lastPathComponent && self.url(for: recent)?.resolvingSymlinksInPath().path == path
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
            if plain > limit { Thumbnails.shared.forget(recent.id) }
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
        Thumbnails.shared.forgetAll()
        recents = []
        // Also when the list could not be read, or it would come back.
        hasRead = true
        unreadable.forEach { try? FileManager.default.removeItem(at: $0) }
        write()
    }

    /// False while the list is on the disk but can't be read, as before the device was first unlocked.
    private var hasRead = false

    /// Lists, or parts of one, that the app could not read. They may hold names of files, so they go with the list.
    private var unreadable: [URL] {
        let files = (try? FileManager.default.contentsOfDirectory(at: store.deletingLastPathComponent(), includingPropertiesForKeys: nil)) ?? []
        return files.filter { $0.lastPathComponent.hasPrefix(Self.unreadableName) }
    }
    private static let unreadableName = "recent unreadable"

    private struct Entry: Decodable {
        let file: RecentFile?
        init(from decoder: Decoder) throws { file = try? RecentFile(from: decoder) }
    }

    /// One entry that can't be read doesn't cost the others. What can't be read is put aside, never written over.
    private func readRecents() {
        guard !hasRead else { return }
        let data: Data
        do { data = try Data(contentsOf: store) } catch {
            hasRead = !FileManager.default.fileExists(atPath: store.path)
            return
        }
        hasRead = true
        let entries = try? JSONDecoder().decode([Entry].self, from: data)
        let saved = (entries ?? []).compactMap(\.file)
        let isDamaged = entries == nil || saved.count < entries?.count ?? 0
        if isDamaged {
            let aside = FileNames.free(Self.unreadableName + ".json", in: store.deletingLastPathComponent())
            do { try data.write(to: aside, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication]) } catch {
                // Without a second copy, the first one must stay.
                hasRead = false
            }
        }
        // Files may have been opened before the list could be read.
        recents += saved.filter { old in !recents.contains { $0.place == old.place } }
        // Otherwise the next start would put the same list aside again.
        if isDamaged, hasRead { write() }
    }

    /// Whether there is anything for `forgetAll`, also when none of it can be shown.
    var hasList: Bool { !recents.isEmpty || !unreadable.isEmpty }

    private func write() {
        readRecents()
        guard hasRead, let data = try? JSONEncoder().encode(recents) else { return }
        try? data.write(to: store, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }
}

/// Small pictures of first pages. None is kept for files with a password.
@MainActor
final class Thumbnails: ObservableObject {
    static let shared = Thumbnails()
    @Published private var pictures: [UUID: UIImage] = [:]

    let folder: URL = {
        let folder = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0].appendingPathComponent("thumbnails")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }()

    func picture(for id: UUID) -> UIImage? {
        if let picture = pictures[id] ?? read.object(forKey: id as NSUUID) { return picture }
        guard let picture = UIImage(contentsOfFile: folder.appendingPathComponent("\(id).jpg").path) else { return nil }
        read.setObject(picture, forKey: id as NSUUID)
        return picture
    }

    private let read = NSCache<NSUUID, UIImage>()

    func store(_ document: PDFDocument, for id: UUID, isSecret: Bool) {
        guard !isSecret, let page = document.page(at: 0) else { forget(id); return }
        let picture = DarkPage.withoutDark { page.thumbnail(of: CGSize(width: 180, height: 240), for: .cropBox) }
        read.removeObject(forKey: id as NSUUID)
        pictures[id] = picture
        try? picture.jpegData(compressionQuality: 0.8)?
            .write(to: folder.appendingPathComponent("\(id).jpg"), options: .completeFileProtectionUntilFirstUserAuthentication)
    }

    func forget(_ id: UUID) {
        pictures[id] = nil
        read.removeObject(forKey: id as NSUUID)
        try? FileManager.default.removeItem(at: folder.appendingPathComponent("\(id).jpg"))
    }

    /// Also those whose entry in the list is lost.
    func forgetAll() {
        pictures = [:]
        read.removeAllObjects()
        let files = (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? []
        for file in files where file.pathExtension == "jpg" { try? FileManager.default.removeItem(at: file) }
    }
}

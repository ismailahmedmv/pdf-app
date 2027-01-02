import Foundation
import PDFKit

/// A file in which a search found something.
struct FoundFile: Identifiable, Equatable, Sendable {
    struct Match: Identifiable, Equatable, Sendable {
        var page: Int
        /// Which of the matches on its page this is, from 0.
        var number: Int
        var words: Snippet
        var id: String { "\(page)-\(number)" }
    }

    var url: URL
    var matches: [Match]
    /// There are more than the app lists.
    var hasMore = false
    var id: String { url.path }
}

/// Reads the words of saved files away from the screen, page by page. They stay in memory while the person searches, so that
/// the next search is quick, but only as many as there is room for. Nothing of them is written down.
actor SavedTexts {
    private struct Entry {
        var changed: Date
        var pages: [String]
        var size: Int
    }
    private var kept: [String: Entry] = [:]
    private var order: [String] = []
    private let room: Int, most: Int, mostOnPage: Int
    /// How many letters are in memory.
    private(set) var size = 0
    /// For each file. More would help nobody.
    static let limit = 200

    /// `room`: how many letters stay in memory. `most` and `mostOnPage`: a file or a page with more is not searched. They are
    /// far more than any book has, and some files are made to fill the memory.
    init(room: Int = 10_000_000, most: Int = 50_000_000, mostOnPage: Int = 1_000_000) {
        (self.room, self.most, self.mostOnPage) = (room, most, mostOnPage)
    }

    enum Closed: Error { case locked, unreadable }

    /// Nil when the words are not there. Stops between two pages when the search is no longer wanted.
    func find(_ words: String, in url: URL, changed: Date) async throws -> FoundFile? {
        var file = FoundFile(url: url, matches: [])
        if let entry = kept[url.path], entry.changed == changed {
            for (index, page) in entry.pages.enumerated() {
                try Task.checkCancellation()
                guard autoreleasepool(invoking: { SavedTexts.look(for: words, on: page, index, &file) }) else { break }
            }
        } else { try await read(url, changed: changed, words, &file) }
        return file.matches.isEmpty ? nil : file
    }

    func forget() {
        kept = [:]
        order = []
        size = 0
    }

    /// False when the list of the file is full, so that the pages after this one don't matter.
    private static func look(for words: String, on page: String, _ index: Int, _ file: inout FoundFile) -> Bool {
        let text = WordSearch.flat(page), room = limit - file.matches.count
        let ranges = WordSearch.ranges(of: words, in: text, limit: room + 1)
        for (number, range) in ranges.prefix(room).enumerated() {
            if let words = WordSearch.around(range, in: text) { file.matches.append(.init(page: index, number: number, words: words)) }
        }
        file.hasMore = ranges.count > room
        return !file.hasMore
    }

    /// Only one page at a time is in memory, besides what is kept. A file that was not read to its end is not kept.
    private func read(_ url: URL, changed: Date, _ words: String, _ file: inout FoundFile) async throws {
        let key = url.path
        drop(key)
        // Another app may change the file meanwhile, so the app reads a copy. It takes no room on the disk.
        let copy = WorkingFiles([try await FileReading.workingCopy(of: url)])
        defer { withExtendedLifetime(copy) {} }
        try Task.checkCancellation()
        guard let document = PDFDocument(url: copy.urls[0]) else { throw Closed.unreadable }
        guard !document.isLocked else { throw Closed.locked }
        var pages: [String] = [], count = 0
        for index in 0..<document.pageCount {
            try Task.checkCancellation()
            let goesOn = try autoreleasepool { () -> Bool in
                let text = document.page(at: index)?.string ?? "", length = text.utf16.count
                count += length
                guard length <= mostOnPage, count <= most else { throw Closed.unreadable }
                if count <= room { pages.append(text) } else { pages = [] }
                return SavedTexts.look(for: words, on: text, index, &file)
            }
            guard goesOn else { return }
        }
        guard count <= room else { return }
        // Another search may have read it meanwhile.
        drop(key)
        kept[key] = Entry(changed: changed, pages: pages, size: count)
        order.append(key)
        size += count
        while size > room, let oldest = order.first { drop(oldest) }
    }

    private func drop(_ key: String) {
        guard let entry = kept.removeValue(forKey: key) else { return }
        size -= entry.size
        order.removeAll { $0 == key }
    }
}

/// Searches inside all files that are saved in the app.
@MainActor
final class SavedSearch: ObservableObject {
    @Published private(set) var found: [FoundFile] = []
    @Published private(set) var isRunning = false
    /// Files with a password, and those that are damaged or made to fill the memory.
    @Published private(set) var closed = 0
    @Published private(set) var searchedFor = ""
    private let texts = SavedTexts()

    /// One letter is in every file.
    static func isEnough(_ words: String) -> Bool { words.count > 1 }

    /// Shows each file as soon as it was searched. Ends when its task is cancelled, and then changes nothing any more.
    func search(_ query: String, in files: [Library.OwnFile]) async {
        let words = WordSearch.wanted(query)
        found = []
        closed = 0
        searchedFor = words
        isRunning = Self.isEnough(words)
        guard isRunning else { return }
        for file in files {
            do {
                let result = try await texts.find(words, in: file.url, changed: file.changedAt)
                if Task.isCancelled { return }
                if let result { found.append(result) }
            } catch {
                if Task.isCancelled { return }
                closed += 1
            }
        }
        isRunning = false
    }

    /// Nothing of the last search stays in sight.
    func reset() {
        found = []
        closed = 0
        searchedFor = ""
        isRunning = false
    }

    func forget() async {
        reset()
        await texts.forget()
    }
}

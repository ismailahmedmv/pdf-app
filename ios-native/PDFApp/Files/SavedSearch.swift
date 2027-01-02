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

/// Reads the words of saved files away from the screen. They stay in memory while the person searches, so that the next
/// search is quick. Nothing of them is written down.
actor SavedTexts {
    private struct Entry {
        var changed: Date
        var pages: [String]
        var size: Int
    }
    private var kept: [String: Entry] = [:]
    private var order: [String] = []
    private let room: Int
    /// For each file. More would help nobody.
    static let limit = 200

    /// `room`: how many letters stay in memory.
    init(room: Int = 10_000_000) { self.room = room }

    enum Closed: Error { case locked, unreadable }

    /// Nil when the words are not there. Stops between two pages when the search is no longer wanted.
    func find(_ words: String, in url: URL, changed: Date) async throws -> FoundFile? {
        let all = try await pages(of: url, changed: changed)
        var file = FoundFile(url: url, matches: [])
        for (index, page) in all.enumerated() {
            try Task.checkCancellation()
            let text = WordSearch.flat(page), room = Self.limit - file.matches.count
            let ranges = WordSearch.ranges(of: words, in: text, limit: room + 1)
            for (number, range) in ranges.prefix(room).enumerated() {
                if let words = WordSearch.around(range, in: text) { file.matches.append(.init(page: index, number: number, words: words)) }
            }
            if ranges.count > room {
                file.hasMore = true
                break
            }
        }
        return file.matches.isEmpty ? nil : file
    }

    func forget() {
        kept = [:]
        order = []
    }

    private func pages(of url: URL, changed: Date) async throws -> [String] {
        let key = url.path
        if let entry = kept[key], entry.changed == changed { return entry.pages }
        drop(key)
        // Another app may change the file meanwhile, so the app reads a copy. It takes no room on the disk.
        let copy = WorkingFiles([try await FileReading.workingCopy(of: url)])
        defer { withExtendedLifetime(copy) {} }
        try Task.checkCancellation()
        guard let document = PDFDocument(url: copy.urls[0]) else { throw Closed.unreadable }
        guard !document.isLocked else { throw Closed.locked }
        var pages: [String] = [], size = 0
        for index in 0..<document.pageCount {
            try Task.checkCancellation()
            let text = autoreleasepool { document.page(at: index)?.string ?? "" }
            size += text.utf16.count
            pages.append(text)
        }
        guard size <= room else { return pages }
        kept[key] = Entry(changed: changed, pages: pages, size: size)
        order.append(key)
        while kept.values.reduce(0, { $0 + $1.size }) > room, let oldest = order.first { drop(oldest) }
        return pages
    }

    private func drop(_ key: String) {
        kept[key] = nil
        order.removeAll { $0 == key }
    }
}

/// Searches inside all files that are saved in the app.
@MainActor
final class SavedSearch: ObservableObject {
    @Published private(set) var found: [FoundFile] = []
    @Published private(set) var isRunning = false
    /// Files with a password, and those that are damaged.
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

    func forget() async {
        found = []
        await texts.forget()
    }
}

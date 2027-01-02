import Foundation

/// A name, an address and the like, for the next form. Nothing gets here unless the person asks for it. The file is encrypted
/// while the device is locked, as the signature is.
enum DetailsStore {
    enum Problem: LocalizedError {
        case tooLong, full, notKept

        var errorDescription: String? {
            switch self {
            case .tooLong: return String(localized: "This text is too long to keep for the next form.")
            case .full: return String(localized: "No more than \(DetailsStore.limit) texts can be kept. Delete one in Settings first.")
            case .notKept: return String(localized: "This couldn't be kept for the next form.")
            }
        }
    }

    static let limit = 20, longest = 500
    static var file: URL { AppFolders.support.appendingPathComponent("details.json") }

    /// The newest first.
    static func load(from file: URL = file) -> [String] { (try? read(file)) ?? [] }

    /// Also when the app can't read them, so that they can still be deleted.
    static func hasAny(in file: URL = file) -> Bool { FileManager.default.fileExists(atPath: file.path) }

    private static func read(_ file: URL) throws -> [String] {
        guard hasAny(in: file) else { return [] }
        return try JSONDecoder().decode([String].self, from: Data(contentsOf: file))
    }

    /// Whether keeping these words would add anything. Room around them doesn't count, because it isn't kept.
    static func isNew(_ text: String, among details: [String]) -> Bool {
        let text = text.trimmingCharacters(in: .whitespacesAndNewlines)
        return !text.isEmpty && !details.contains(text)
    }

    static func add(_ text: String, to file: URL = file) throws {
        let text = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }
        guard text.count <= longest else { throw Problem.tooLong }
        // What can't be read now is not written over.
        guard let old = try? read(file) else { throw Problem.notKept }
        let others = old.filter { $0 != text }
        // None goes without the person's knowledge.
        guard others.count < limit else { throw Problem.full }
        try write([text] + others, to: file)
    }

    /// Takes nothing away that was typed already.
    static func putting(_ text: String, into words: String) -> String {
        words.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? text : words + (words.last?.isNewline == true ? "" : "\n") + text
    }

    static func remove(_ text: String, from file: URL = file) throws {
        guard let old = try? read(file) else { throw Problem.notKept }
        let left = old.filter { $0 != text }
        if left.isEmpty { try removeAll(from: file) } else { try write(left, to: file) }
    }

    static func removeAll(from file: URL = file) throws {
        if hasAny(in: file) { try FileManager.default.removeItem(at: file) }
    }

    private static func write(_ details: [String], to file: URL) throws {
        do { try JSONEncoder().encode(details).write(to: file, options: [.atomic, .completeFileProtection]) } catch { throw Problem.notKept }
    }
}

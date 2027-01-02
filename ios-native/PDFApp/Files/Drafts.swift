import Foundation

/// Unsaved work, kept in the app's own folder in case the app ends before the person saves.
enum Drafts {
    /// Unsaved work is written here, one after the other, away from the screen.
    static let queue = DispatchQueue(label: "drafts", qos: .userInitiated)

    private static let all = AppFolders.support.appendingPathComponent("unsaved", isDirectory: true)
    /// Each start of the app has its own folder, so that work from an earlier time is never written over.
    private static let folder = all.appendingPathComponent(UUID().uuidString, isDirectory: true)
    private static let lock = NSLock()
    private static var round = 0

    /// Goes up when the work was saved or given up. What is still being written then doesn't count any more.
    static var currentRound: Int { lock.withLock { round } }

    /// False when it could not be written, such as on a full device.
    static func write(_ data: Data, name: String, round wanted: Int) -> Bool {
        let temporary = AppFolders.working.appendingPathComponent(UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: temporary) }
        guard (try? data.write(to: temporary, options: .completeFileProtectionUntilFirstUserAuthentication)) != nil else { return false }
        return lock.withLock {
            guard wanted == round else { return true }
            let file = folder.appendingPathComponent(FileNames.clean(name))
            try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            if FileManager.default.fileExists(atPath: file.path) {
                guard (try? FileManager.default.replaceItemAt(file, withItemAt: temporary)) != nil else { return false }
            } else {
                guard (try? FileManager.default.moveItem(at: temporary, to: file)) != nil else { return false }
            }
            // Only the newest work counts.
            for old in contents(of: folder) where old.lastPathComponent != file.lastPathComponent { try? FileManager.default.removeItem(at: old) }
            return true
        }
    }

    static var files: [URL] { contents(of: folder) }

    /// Work that was left behind when the app was ended.
    static var leftBehind: [URL] {
        contents(of: all).filter { $0.lastPathComponent != folder.lastPathComponent }.flatMap { contents(of: $0) }
    }

    static func isLeftBehind(_ file: URL) -> Bool {
        let folder = file.deletingLastPathComponent()
        return folder.lastPathComponent != self.folder.lastPathComponent
            && folder.deletingLastPathComponent().resolvingSymlinksInPath().path == all.resolvingSymlinksInPath().path
    }

    /// For work from an earlier time that the person saved or doesn't want.
    static func remove(_ file: URL) {
        guard isLeftBehind(file) else { return }
        try? FileManager.default.removeItem(at: file)
        removeEmptyFolders()
    }

    /// Removes the work of this time. What was left behind stays until the person has decided.
    static func clear() {
        lock.withLock {
            round += 1
            try? FileManager.default.removeItem(at: folder)
        }
    }

    /// Every start has a folder. The empty ones are of no use.
    static func removeEmptyFolders() {
        for old in contents(of: all) where old.lastPathComponent != folder.lastPathComponent && contents(of: old).isEmpty { try? FileManager.default.removeItem(at: old) }
    }

    static func clearAll() {
        clear()
        try? FileManager.default.removeItem(at: all)
    }

    private static func contents(of folder: URL) -> [URL] {
        (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? []
    }
}

import Foundation

/// Unsaved work, kept in the app's own folder in case the app ends before the person saves.
enum Drafts {
    static let folder = AppFolders.support.appendingPathComponent("unsaved", isDirectory: true)

    static func write(_ data: Data, name: String) {
        let file = folder.appendingPathComponent(FileNames.clean(name))
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        guard (try? data.write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])) != nil else { return }
        // Only the newest work counts.
        for old in files where old.lastPathComponent != file.lastPathComponent { try? FileManager.default.removeItem(at: old) }
    }

    static var files: [URL] { (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? [] }

    static func clear() {
        guard !files.isEmpty else { return }
        try? FileManager.default.removeItem(at: folder)
    }
}

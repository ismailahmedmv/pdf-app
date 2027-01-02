import Foundation

enum AppFolders {
    /// Files that people save in the app. Also shown in the Files app.
    static let documents = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]

    /// The app's own data: recent files, the signature and unsaved work. Left out of backups.
    static let support: URL = {
        var folder = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("private", isDirectory: true)
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        // On the folder, because a file loses the mark each time it is written.
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try? folder.setResourceValues(values)
        return folder
    }()

    /// Working copies. `AppState` asks for the folder when the app starts, which removes what an earlier start left there.
    static let working = emptied(FileManager.default.temporaryDirectory.appendingPathComponent("working", isDirectory: true))

    static func emptied(_ folder: URL) -> URL {
        try? FileManager.default.removeItem(at: folder)
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true, attributes: protection)
        return folder
    }

    /// Files that are made in a folder get its protection: nobody can read them from a device that was not unlocked since
    /// it started. Stronger protection would stop the app while a long file is saved and the screen locks.
    private static let protection: [FileAttributeKey: Any] = [.protectionKey: FileProtectionType.completeUntilFirstUserAuthentication]

    static func newWorkingFolder() throws -> URL {
        let folder = working.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true, attributes: protection)
        return folder
    }

    /// For files that come from elsewhere or are written by PDFKit. A copy keeps the protection of the first file.
    static func protect(_ file: URL) { try? FileManager.default.setAttributes(protection, ofItemAtPath: file.path) }

    /// Removes a file that was put in a folder of its own by `newWorkingFolder`, with that folder. Leaves every other file alone.
    static func removeWorkingFolder(of file: URL) {
        let folder = file.deletingLastPathComponent()
        guard folder.deletingLastPathComponent().resolvingSymlinksInPath().path == working.resolvingSymlinksInPath().path else { return }
        try? FileManager.default.removeItem(at: folder)
    }

    static func changeDate(_ url: URL) -> Date? {
        (try? FileManager.default.attributesOfItem(atPath: url.path))?[.modificationDate] as? Date
    }

    static func isOwn(_ url: URL) -> Bool { isIn(documents, url) }

    /// iOS puts files from other apps there, and the app takes them out.
    static func isInInbox(_ url: URL) -> Bool { isIn(documents.appendingPathComponent("Inbox", isDirectory: true), url) }

    private static func isIn(_ folder: URL, _ url: URL) -> Bool {
        url.resolvingSymlinksInPath().path.hasPrefix(folder.resolvingSymlinksInPath().path + "/")
    }
}

/// Files in one working folder, which goes as soon as nothing uses them any more. Files from other places stay.
final class WorkingFiles {
    let urls: [URL]
    private var stay = false

    init(_ urls: [URL]) { self.urls = urls }
    deinit { if !stay, let file = urls.first { AppFolders.removeWorkingFolder(of: file) } }

    /// For a copy on the clipboard, which may be read later. It goes when the app starts again.
    func keep() { stay = true }
}

enum FileNames {
    /// Removes what a file name may not hold, and always ends in .pdf.
    static func clean(_ name: String, extension ending: String = "pdf") -> String {
        var name = name.components(separatedBy: CharacterSet(charactersIn: "/\\:\0").union(.newlines)).joined(separator: " ")
        // Letters that nobody sees, and those that turn a name round so that its end looks like another one.
        name.unicodeScalars.removeAll { $0.properties.generalCategory == .control || (0x202A...0x202E).contains($0.value) || (0x2066...0x2069).contains($0.value) }
        name = name.trimmingCharacters(in: .whitespaces)
        if name.lowercased().hasSuffix("." + ending) { name = String(name.dropLast(ending.count + 1)) }
        while let first = name.first, first == "." || first.isWhitespace { name.removeFirst() }
        // A name may take 255 bytes. Leave room for the ending and a number.
        while name.utf8.count > 200 { name.removeLast() }
        return (name.isEmpty ? "Document" : name) + "." + ending
    }

    /// Whether anything is left of a name that somebody typed. `clean` always gives one.
    static func isUsable(_ name: String) -> Bool { clean(name) != clean("") || name.trimmingCharacters(in: .whitespaces).hasPrefix("Document") }

    static func base(_ name: String) -> String {
        name.lowercased().hasSuffix(".pdf") ? String(name.dropLast(4)) : name
    }

    /// Adds a number when the name is taken, so that no file is ever replaced.
    static func free(_ name: String, in folder: URL) -> URL {
        let url = folder.appendingPathComponent(name)
        guard FileManager.default.fileExists(atPath: url.path) else { return url }
        let ending = url.pathExtension, base = url.deletingPathExtension().lastPathComponent
        for number in 2... {
            let next = folder.appendingPathComponent("\(base) \(number)").appendingPathExtension(ending)
            if !FileManager.default.fileExists(atPath: next.path) { return next }
        }
        return url
    }
}

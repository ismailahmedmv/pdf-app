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

    /// Working copies, removed when the app starts.
    static let working: URL = {
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("working", isDirectory: true)
        try? FileManager.default.removeItem(at: folder)
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }()

    static func newWorkingFolder() throws -> URL {
        let folder = working.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }

    /// For a file that was put in a folder of its own by `newWorkingFolder`.
    static func removeWorkingFolder(of file: URL) { try? FileManager.default.removeItem(at: file.deletingLastPathComponent()) }

    static func changeDate(_ url: URL) -> Date? {
        (try? FileManager.default.attributesOfItem(atPath: url.path))?[.modificationDate] as? Date
    }

    static func isOwn(_ url: URL) -> Bool {
        url.resolvingSymlinksInPath().path.hasPrefix(documents.resolvingSymlinksInPath().path + "/")
    }
}

enum FileNames {
    /// Removes what a file name may not hold, and always ends in .pdf.
    static func clean(_ name: String, extension ending: String = "pdf") -> String {
        var name = name.components(separatedBy: CharacterSet(charactersIn: "/\\:\0").union(.newlines)).joined(separator: " ")
        name = name.trimmingCharacters(in: .whitespaces)
        if name.lowercased().hasSuffix("." + ending) { name = String(name.dropLast(ending.count + 1)) }
        while name.hasPrefix(".") { name.removeFirst() }
        // A name may take 255 bytes. Leave room for the ending and a number.
        while name.utf8.count > 200 { name.removeLast() }
        return (name.isEmpty ? "Document" : name) + "." + ending
    }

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

import Foundation

enum FileReading {
    /// Copies a file that may belong to another app or to iCloud Drive into the
    /// app's working folder. The original is only read. May wait for a download.
    static func workingCopy(of url: URL) async throws -> URL {
        try await Task.detached(priority: .userInitiated) {
            let allowed = url.startAccessingSecurityScopedResource()
            defer { if allowed { url.stopAccessingSecurityScopedResource() } }
            let copy = try AppFolders.newWorkingFolder().appendingPathComponent(url.lastPathComponent)
            var coordinationError: NSError?
            var copyError: Error?
            NSFileCoordinator().coordinate(readingItemAt: url, options: .withoutChanges, error: &coordinationError) { place in
                do { try FileManager.default.copyItem(at: place, to: copy) } catch { copyError = error }
            }
            if let error = coordinationError ?? copyError { throw error }
            return copy
        }.value
    }
}

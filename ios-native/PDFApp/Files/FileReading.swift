import Foundation

enum FileReading {
    /// Copies a file that may belong to another app or to iCloud Drive into the
    /// app's working folder. The original is only read. May wait for a download.
    static func workingCopy(of url: URL) async throws -> URL {
        let coordinator = NSFileCoordinator()
        let copying = Task.detached(priority: .userInitiated) {
            let allowed = url.startAccessingSecurityScopedResource()
            defer { if allowed { url.stopAccessingSecurityScopedResource() } }
            let copy = try AppFolders.newWorkingFolder().appendingPathComponent(url.lastPathComponent)
            var coordinationError: NSError?
            var copyError: Error?
            coordinator.coordinate(readingItemAt: url, options: .withoutChanges, error: &coordinationError) { place in
                do { try FileManager.default.copyItem(at: place, to: copy) } catch { copyError = error }
            }
            if let error = coordinationError ?? copyError {
                // Half a file may be there.
                AppFolders.removeWorkingFolder(of: copy)
                throw error
            }
            AppFolders.protect(copy)
            return copy
        }
        // Without this, a download goes on after the person gave up.
        return try await withTaskCancellationHandler { try await copying.value } onCancel: { coordinator.cancel() }
    }
}

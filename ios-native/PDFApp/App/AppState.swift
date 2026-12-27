import PDFKit
import SwiftUI

/// Every tool that can be started from Home or from Tools.
enum Tool: String, CaseIterable, Identifiable {
    case comment, highlight, draw, text, fill
    case arrange, crop, combine
    case scan, pictures
    case smaller, password, export
    var id: String { rawValue }

    var name: String {
        switch self {
        case .comment: return "Comment"
        case .highlight: return "Highlight"
        case .draw: return "Draw"
        case .text: return "Add text"
        case .fill: return "Fill in and sign"
        case .arrange: return "Arrange pages"
        case .crop: return "Crop pages"
        case .combine: return "Combine files"
        case .scan: return "Scan paper"
        case .pictures: return "Pictures to PDF"
        case .smaller: return "Make smaller"
        case .password: return "Password"
        case .export: return "Save as pictures or text"
        }
    }

    var detail: String {
        switch self {
        case .comment: return "Put notes on a page"
        case .highlight: return "Mark, underline or strike through words"
        case .draw: return "Draw with a finger or a pencil"
        case .text: return "Type anywhere on a page"
        case .fill: return "Fill in forms, tick and sign"
        case .arrange: return "Move, turn, add or delete pages"
        case .crop: return "Hide the edges of pages"
        case .combine: return "Join PDFs and pictures in one file"
        case .scan: return "Make a PDF with the camera"
        case .pictures: return "Make a PDF from your photos"
        case .smaller: return "Easier to send and store"
        case .password: return "Lock or unlock a PDF"
        case .export: return "Use pages in other apps"
        }
    }

    var symbol: String {
        switch self {
        case .comment: return "text.bubble"
        case .highlight: return "highlighter"
        case .draw: return "scribble.variable"
        case .text: return "textformat"
        case .fill: return "signature"
        case .arrange: return "square.grid.2x2"
        case .crop: return "crop"
        case .combine: return "doc.on.doc"
        case .scan: return "doc.viewfinder"
        case .pictures: return "photo.on.rectangle"
        case .smaller: return "arrow.down.right.and.arrow.up.left"
        case .password: return "lock"
        case .export: return "square.and.arrow.down.on.square"
        }
    }

    static let groups: [(String, [Tool])] = [
        ("Write on a PDF", [.fill, .comment, .highlight, .draw, .text]),
        ("Pages", [.arrange, .combine, .crop]),
        ("Make a PDF", [.scan, .pictures]),
        ("Protect and save", [.password, .smaller, .export]),
    ]

    /// Tools that work on the PDF that is open.
    static let forOpenFile: [(String, [Tool])] = [
        ("Write on a PDF", [.fill, .comment, .highlight, .draw, .text]),
        ("Pages", [.arrange, .crop]),
        ("Protect and save", [.password, .smaller, .export]),
    ]
}

enum HomeTab: String, CaseIterable, Identifiable {
    case home = "Home", files = "Files", tools = "Tools", search = "Search"
    var id: String { rawValue }
    var symbol: String {
        switch self {
        case .home: return "house"
        case .files: return "folder"
        case .tools: return "wrench.and.screwdriver"
        case .search: return "magnifyingglass"
        }
    }
}

enum HomeSheet: Identifiable {
    case chooseFile(Tool?)
    case add
    case combine
    case settings
    case share(URL)

    var id: String {
        switch self {
        case .chooseFile: return "chooseFile"
        case .add: return "add"
        case .combine: return "combine"
        case .settings: return "settings"
        case .share: return "share"
        }
    }
}

struct LockedFile: Identifiable {
    let id = UUID()
    let document: PDFDocument
    let copy: URL
    let original: URL
    let tool: Tool?
}

@MainActor
final class AppState: ObservableObject {
    let library = Library()
    @Published var tab = HomeTab.home
    @Published var reader: ReaderModel?
    @Published var sheet: HomeSheet?
    @Published var locked: LockedFile?
    @Published var scanning = false
    @Published var choosingPictures = false
    @Published var busy = false
    @Published var message: String?
    private var waiting: (URL, Tool?)?
    private var opening: Task<Void, Never>?
    private var openings = 0

    // MARK: Opening

    func open(_ url: URL, with tool: Tool? = nil) {
        if let reader {
            if reader.cover != nil {
                // Opens when the person has finished there.
                waiting = (url, tool)
                return
            }
            // Give the person the chance to save first.
            waiting = (url, tool)
            let hadSheet = reader.sheet != nil
            reader.sheet = nil
            DispatchQueue.main.asyncAfter(deadline: .now() + (hadSheet ? 0.6 : 0)) { reader.close() }
            return
        }
        // The next window can open only after the one before it has closed.
        let hadSheet = sheet != nil || locked != nil
        sheet = nil
        locked = nil
        opening?.cancel()
        openings += 1
        let number = openings
        opening = Task {
            busy = true
            defer { if number == openings { busy = false } }
            do {
                if hadSheet { try await Task.sleep(for: .milliseconds(600)) }
                let copy = try await FileReading.workingCopy(of: url)
                try Task.checkCancellation()
                guard let document = PDFDocument(url: copy) else { throw PDFProblem.unreadable }
                if document.isLocked {
                    locked = LockedFile(document: document, copy: copy, original: url, tool: tool)
                } else {
                    try show(document, copy: copy, original: url, password: nil, tool: tool)
                }
            } catch is CancellationError {
            } catch let problem as PDFProblem {
                message = problem.errorDescription
            } catch {
                message = "This file can't be opened. It may have been moved or deleted, or it isn't on this device yet."
            }
        }
    }

    func open(_ recent: RecentFile, with tool: Tool? = nil) {
        guard let url = library.url(for: recent) else {
            tell("“\(recent.name)” can't be found. It may have been moved or deleted.")
            return
        }
        open(url, with: tool)
    }

    /// Closes the window that is open first, because a message can't show over it.
    func tell(_ words: String) {
        let hadSheet = sheet != nil
        sheet = nil
        DispatchQueue.main.asyncAfter(deadline: .now() + (hadSheet ? 0.6 : 0)) { self.message = words }
    }

    /// Returns false when the password is wrong.
    func unlock(_ file: LockedFile, password: String) -> Bool {
        guard file.document.unlock(withPassword: password) else { return false }
        locked = nil
        do {
            try show(file.document, copy: file.copy, original: file.original, password: password, tool: file.tool, wait: 0.6)
        } catch { tell(error.localizedDescription) }
        return true
    }

    private func show(_ document: PDFDocument, copy: URL, original: URL, password: String?, tool: Tool?, wait: Double = 0.3) throws {
        guard document.pageCount > 0 else { throw PDFProblem.unreadable }
        var original = original
        // Some apps lend a file for a moment only. Keep that one, or it could never be opened again.
        let place: RecentFile.Place
        if let known = placeFor(original) { place = known } else {
            original = try library.adopt(copy)
            guard let own = library.place(for: original) else { throw PDFProblem.unreadable }
            place = own
        }
        let size = (try? copy.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
        let recent = library.opened(original, place: place, pageCount: document.pageCount, size: size)
        let model = ReaderModel(document: document, file: copy, recent: recent, password: password, library: library)
        model.leave = { [weak self] in self?.closeReader() }
        Thumbnails.shared.store(document, for: recent.id, isSecret: password != nil)
        reader = model
        if let tool { DispatchQueue.main.asyncAfter(deadline: .now() + wait) { model.start(tool) } }
    }

    private func placeFor(_ url: URL) -> RecentFile.Place? {
        let path = url.path
        if path.contains("/Documents/Inbox/") || path.hasPrefix(FileManager.default.temporaryDirectory.path) { return nil }
        let allowed = url.startAccessingSecurityScopedResource()
        defer { if allowed { url.stopAccessingSecurityScopedResource() } }
        return library.place(for: url)
    }

    func closeReader() {
        reader = nil
        DarkPage.isOn = false
        library.refresh()
        if let (url, tool) = waiting {
            waiting = nil
            open(url, with: tool)
        }
    }

    var isWaiting: Bool { waiting != nil }

    func stopWaiting() { waiting = nil }

    // MARK: Unsaved work

    private static let draft = AppFolders.support.appendingPathComponent("unsaved", isDirectory: true)

    /// iOS may end the app while it is out of sight, so unsaved work is written down first.
    func leftTheScreen() {
        guard let reader else { return }
        reader.rememberPlace()
        reader.noteAnswers()
        guard reader.isChanged, let data = try? reader.currentData() else { return }
        try? FileManager.default.createDirectory(at: Self.draft, withIntermediateDirectories: true)
        let name = FileNames.clean(FileNames.base(reader.name) + " recovered")
        try? data.write(to: Self.draft.appendingPathComponent(name), options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }

    func cameBack() { try? FileManager.default.removeItem(at: Self.draft) }

    /// At the start: work that was left behind when the app was ended.
    func recoverUnsavedWork() {
        guard let files = try? FileManager.default.contentsOfDirectory(at: Self.draft, includingPropertiesForKeys: nil), let file = files.first else { return }
        defer { cameBack() }
        guard let data = try? Data(contentsOf: file), let saved = try? library.save(data, name: file.lastPathComponent) else { return }
        message = "The app was closed before you saved. Your work is in Files, as “\(saved.lastPathComponent)”."
    }

    // MARK: Tools

    func start(_ tool: Tool) {
        switch tool {
        case .scan:
            if PaperScanner.isAvailable { scanning = true } else {
                message = "This device can't scan paper. Take photos instead, then use Pictures to PDF."
            }
        case .pictures: choosingPictures = true
        case .combine: sheet = .combine
        default: sheet = .chooseFile(tool)
        }
    }

    /// Saves a new PDF in the app and opens it.
    func openNew(_ data: Data, name: String) {
        do { open(try library.save(data, name: name)) } catch { message = PDFProblem.cannotWrite.errorDescription }
    }

    /// The pictures went through `PDFWork.lighter` already.
    func makePDF(from pictures: [UIImage], name: String) {
        guard !pictures.isEmpty else { return }
        busy = true
        Task {
            let result = await Task.detached { Result { try PDFWork.fromPictures(pictures, packed: true) } }.value
            busy = false
            switch result {
            case .success(let data): openNew(data, name: name)
            case .failure(let error): message = error.localizedDescription
            }
        }
    }

    static func dated(_ word: String) -> String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyy-MM-dd HH.mm"
        return "\(word) \(formatter.string(from: Date()))"
    }

    #if DEBUG
    /// The tests start the app with files to show.
    func openForTests() {
        let arguments = ProcessInfo.processInfo.arguments
        if arguments.contains("-clean") {
            library.forgetAll()
            library.ownFiles.forEach { try? library.delete($0) }
            SignatureStore.remove()
            for key in ["layout", "darkPages"] { UserDefaults.standard.removeObject(forKey: key) }
        }
        if let place = arguments.firstIndex(of: "-files"), arguments.count > place + 1 {
            for path in arguments[place + 1].split(separator: "|") {
                guard let data = FileManager.default.contents(atPath: String(path)) else { continue }
                _ = try? library.save(data, name: URL(fileURLWithPath: String(path)).lastPathComponent)
            }
        }
        if let place = arguments.firstIndex(of: "-open"), arguments.count > place + 1,
           let file = library.ownFiles.first(where: { $0.name == arguments[place + 1] }) {
            open(file.url)
        }
    }
    #endif
}

extension ReaderModel {
    func start(_ tool: Tool) {
        switch tool {
        case .comment: start(ReaderMode.comment)
        case .highlight: start(ReaderMode.highlight)
        case .draw: start(ReaderMode.draw)
        case .text: start(ReaderMode.text)
        case .fill: start(ReaderMode.fill)
        case .arrange: open(.arrange)
        case .crop: open(.crop)
        case .smaller: sheet = .smaller
        case .password: sheet = .password
        case .export: sheet = .export
        case .combine, .scan, .pictures: break
        }
    }
}

import Combine
import PDFKit
import SwiftUI

/// Every tool that can be started from Home or from Tools.
enum Tool: String, CaseIterable, Identifiable {
    case comment, highlight, draw, text, fill, edit
    case arrange, crop, combine
    case scan, pictures
    case smaller, password, export, words
    var id: String { rawValue }

    var name: String {
        switch self {
        case .comment: return String(localized: "Comment")
        case .highlight: return String(localized: "Highlight")
        case .draw: return String(localized: "Draw")
        case .text: return String(localized: "Add text")
        case .fill: return String(localized: "Fill in and sign")
        case .edit: return String(localized: "Edit")
        case .arrange: return String(localized: "Arrange pages")
        case .crop: return String(localized: "Crop pages")
        case .combine: return String(localized: "Combine files")
        case .scan: return String(localized: "Scan paper")
        case .pictures: return String(localized: "Pictures to PDF")
        case .smaller: return String(localized: "Make smaller")
        case .password: return String(localized: "Password")
        case .export: return String(localized: "Save as pictures or text")
        case .words: return String(localized: "Recognise words")
        }
    }

    var detail: String {
        switch self {
        case .comment: return String(localized: "Put notes on a page")
        case .highlight: return String(localized: "Mark, underline or strike through words")
        case .draw: return String(localized: "Draw with a finger or a pencil")
        case .text: return String(localized: "Type anywhere on a page")
        case .fill: return String(localized: "Fill in forms, tick and sign")
        case .edit: return String(localized: "Text and pictures already on the page")
        case .arrange: return String(localized: "Move, turn, add or delete pages")
        case .crop: return String(localized: "Hide the edges of pages")
        case .combine: return String(localized: "Join PDFs and pictures in one file")
        case .scan: return String(localized: "Make a PDF with the camera")
        case .pictures: return String(localized: "Make a PDF from your photos")
        case .smaller: return String(localized: "Easier to send and store")
        case .password: return String(localized: "Lock or unlock a PDF")
        case .export: return String(localized: "Use pages in other apps")
        case .words: return String(localized: "Search and copy the words in a scan")
        }
    }

    var symbol: String {
        switch self {
        case .comment: return "text.bubble"
        case .highlight: return "highlighter"
        case .draw: return "scribble.variable"
        case .text: return "textformat"
        case .fill: return "signature"
        case .edit: return "square.and.pencil"
        case .arrange: return "square.grid.2x2"
        case .crop: return "crop"
        case .combine: return "doc.on.doc"
        case .scan: return "doc.viewfinder"
        case .pictures: return "photo.on.rectangle"
        case .smaller: return "arrow.down.right.and.arrow.up.left"
        case .password: return "lock"
        case .export: return "square.and.arrow.down.on.square"
        case .words: return "text.viewfinder"
        }
    }

    static let groups: [(String, [Tool])] = [
        (String(localized: "Write on a PDF"), [.fill, .edit, .comment, .highlight, .draw, .text]),
        (String(localized: "Pages"), [.arrange, .combine, .crop]),
        (String(localized: "Make a PDF"), [.scan, .pictures, .words]),
        (String(localized: "Protect and save"), [.password, .smaller, .export]),
    ]

    /// Tools that work on the PDF that is open.
    static let forOpenFile: [(String, [Tool])] = [
        (String(localized: "Write on a PDF"), [.fill, .edit, .comment, .highlight, .draw, .text]),
        (String(localized: "Pages"), [.arrange, .crop, .words]),
        (String(localized: "Protect and save"), [.password, .smaller, .export]),
    ]
}

enum HomeTab: String, CaseIterable, Identifiable {
    case home = "Home", files = "Files", tools = "Tools", search = "Search"
    var id: String { rawValue }
    var name: String {
        switch self {
        case .home: return String(localized: "Home")
        case .files: return String(localized: "Files")
        case .tools: return String(localized: "Tools")
        case .search: return String(localized: "Search")
        }
    }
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
    case share(WorkingFiles)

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
    let copy: WorkingFiles
    let original: URL
    let tool: Tool?
    /// When the app's own file was last written before it was read.
    let written: Date?
}

@MainActor
final class AppState: ObservableObject {
    let library = Library()
    @Published var tab = HomeTab.home
    @Published var reader: ReaderModel? { didSet { watchReader() } }
    @Published private(set) var keys = KeyState()
    @Published var sheet: HomeSheet? { didSet { if sheet == nil, oldValue != nil { goOn() } } }
    @Published var locked: LockedFile? { didSet { if locked == nil, oldValue != nil { goOn() } } }
    @Published var scanning = false { didSet { if !scanning, oldValue { goOn() } } }
    @Published var choosingPictures = false { didSet { if !choosingPictures, oldValue { goOn() } } }
    /// Pictures that the person looks through before they become a PDF.
    @Published var review: PictureReview? { didSet { if review == nil, oldValue != nil { goOn() } } }
    /// From the choice of the pictures until they can be looked through.
    private var gathering = false
    /// Shown when the next PDF is open.
    private var note: String?
    @Published var busy = false { didSet { if !busy, oldValue { goOn() } } }
    @Published var message: String? { didSet { if message == nil, oldValue != nil { goOn() } } }
    /// Unsaved work from an earlier time, while the app asks what to do with it. It may come from another app or have a
    /// password, and the Files app shows what is in the app's folder. So it goes there only when the person says so.
    @Published var recovered: URL?
    private var leftWork: [URL] = []
    private var waiting: (URL, Tool?)?
    private var opening: Task<Void, Never>?
    private var openings = 0
    private var lookedForWork = false
    private var watching: [AnyCancellable] = []
    private var watchingReader: AnyCancellable?

    init() {
        _ = AppFolders.working
        // These messages come just before a change, so look at the new state a moment later.
        objectWillChange.receive(on: DispatchQueue.main).sink { [weak self] _ in self?.updateKeys() }.store(in: &watching)
        updateKeys()
    }

    private func watchReader() {
        watchingReader = reader?.objectWillChange.receive(on: DispatchQueue.main).sink { [weak self] _ in self?.updateKeys() }
    }

    private func updateKeys() {
        let now = KeyState(self)
        if now != keys { keys = now }
    }

    // MARK: Opening

    /// A file that is still in iCloud can take long, so the person may give up.
    @Published private(set) var isOpening = false

    func stopOpening() {
        opening?.cancel()
        openings += 1
        isOpening = false
        busy = false
    }

    /// A match in the search of all files, shown when its file is open.
    struct Finding {
        var words: String
        var page: Int
        var number: Int
    }
    private var finding: Finding?

    func open(_ url: URL, with tool: Tool? = nil, at finding: Finding? = nil) {
        self.finding = finding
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
        // Pictures that aren't a PDF yet come first, and so do the windows that bring them.
        if review != nil || gathering || scanning || choosingPictures {
            waiting = (url, tool)
            return
        }
        // The next window can open only after the one before it has closed.
        var hadSheet = sheet != nil || locked != nil
        sheet = nil
        locked = nil
        // The question about unsaved work comes again later. It may not stand over this file.
        if let asked = recovered, asked != url {
            leftWork.append(asked)
            recovered = nil
            hadSheet = true
        }
        opening?.cancel()
        openings += 1
        let number = openings, wait = hadSheet
        // At once, so that no question opens over the file that is coming.
        busy = true
        isOpening = true
        opening = Task {
            defer {
                if number == openings {
                    busy = false
                    isOpening = false
                }
            }
            do {
                if wait { try await Task.sleep(for: .milliseconds(600)) }
                let written = AppFolders.isOwn(url) ? AppFolders.changeDate(url) : nil
                let copy = WorkingFiles([try await FileReading.workingCopy(of: url)])
                try Task.checkCancellation()
                guard let document = PDFDocument(url: copy.urls[0]) else { throw PDFProblem.unreadable }
                if document.isLocked {
                    locked = LockedFile(document: document, copy: copy, original: url, tool: tool, written: written)
                } else {
                    try show(document, copy: copy, original: url, password: nil, tool: tool, written: written)
                }
            } catch is CancellationError {
            } catch let problem as PDFProblem {
                message = problem.errorDescription
            } catch {
                message = String(localized: "This file can't be opened. It may have been moved or deleted, or it isn't on this device yet.")
            }
        }
    }

    func open(_ recent: RecentFile, with tool: Tool? = nil) {
        guard let url = library.url(for: recent) else {
            tell(String(localized: "“\(recent.name)” can't be found. It may have been moved or deleted."))
            return
        }
        open(url, with: tool)
    }

    /// Closes the window that is open first, because a message can't show over it.
    /// `closing`: a window has just been told to close.
    func tell(_ words: String, closing: Bool = false) {
        let hadSheet = closing || sheet != nil || scanning
        sheet = nil
        scanning = false
        DispatchQueue.main.asyncAfter(deadline: .now() + (hadSheet ? 0.6 : 0)) { self.message = words }
    }

    /// Returns false when the password is wrong.
    func unlock(_ file: LockedFile, password: String) -> Bool {
        guard file.document.open(with: password) else { return false }
        locked = nil
        do {
            try show(file.document, copy: file.copy, original: file.original, password: password, tool: file.tool, written: file.written, wait: 0.6)
        } catch { tell(error.localizedDescription, closing: true) }
        return true
    }

    private func show(_ document: PDFDocument, copy: WorkingFiles, original: URL, password: String?, tool: Tool?, written: Date?, wait: Double = 0.3) throws {
        guard document.pageCount > 0 else { throw PDFProblem.unreadable }
        let file = copy.urls[0]
        let size = (try? file.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
        let isRecovered = Drafts.isLeftBehind(original)
        var original = original, written = written
        let recent: RecentFile
        if isRecovered {
            // Not among the recent files before it is saved.
            recent = RecentFile(name: original.lastPathComponent, place: .elsewhere(Data()), pageCount: document.pageCount, size: size)
        } else {
            // Some apps lend a file for a moment only. Keep that one, or it could never be opened again.
            let place: RecentFile.Place
            if let known = placeFor(original) { place = known } else {
                original = try library.adopt(file, from: original)
                written = nil
                guard let own = library.place(for: original) else { throw PDFProblem.unreadable }
                place = own
            }
            recent = library.opened(original, place: place, pageCount: document.pageCount, size: size)
        }
        let model = ReaderModel(document: document, file: file, recent: recent, password: password, library: library, written: written,
                                keeping: copy, recovered: isRecovered ? original : nil)
        // A save can end after its PDF was closed. It must not close the next one.
        model.leave = { [weak self, weak model] in if let self, let model, self.reader === model { self.closeReader() } }
        if !isRecovered { Thumbnails.shared.store(document, for: recent.id, isSecret: password != nil) }
        reader = model
        if let finding { model.find(finding.words, page: finding.page, number: finding.number) }
        finding = nil
        if let note { model.toast = note }
        note = nil
        if let tool { DispatchQueue.main.asyncAfter(deadline: .now() + wait) { if model.isInFront { model.start(tool) } } }
    }

    private func placeFor(_ url: URL) -> RecentFile.Place? {
        let path = url.path
        if path.contains("/Documents/Inbox/") || path.hasPrefix(FileManager.default.temporaryDirectory.path) { return nil }
        let allowed = url.startAccessingSecurityScopedResource()
        defer { if allowed { url.stopAccessingSecurityScopedResource() } }
        return library.place(for: url)
    }

    func closeReader() {
        reader?.dropDraft()
        reader?.forgetRecovered()
        reader = nil
        DarkPage.isOn = false
        library.refresh()
        if let (url, tool) = waiting {
            waiting = nil
            open(url, with: tool)
        } else { goOn() }
    }

    var isWaiting: Bool { waiting != nil }

    func stopWaiting() { waiting = nil }

    // MARK: Unsaved work

    /// iOS may end the app while it is out of sight, so unsaved work is written down first.
    func leftTheScreen() {
        guard reader != nil || review != nil else { return }
        reader?.rememberPlace()
        // A few seconds more than iOS gives by itself, for a long file.
        var time = UIBackgroundTaskIdentifier.invalid
        let end = {
            UIApplication.shared.endBackgroundTask(time)
            time = .invalid
        }
        time = UIApplication.shared.beginBackgroundTask(expirationHandler: end)
        if let reader { reader.keepDraft(leaving: true, done: end) } else { review?.keepDraft(done: end) }
    }

    /// Unsaved work may still be being written, and a form must not change meanwhile.
    func cameBack() {
        if let reader, reader.hasForm { reader.waitForDraft() }
    }

    /// At the start: work that was left behind when the app was ended.
    func recoverUnsavedWork() {
        #if DEBUG
        if ProcessInfo.processInfo.arguments.contains("-clean") { Drafts.clearAll() }
        #endif
        // Later, a file here belongs to the PDF that is open.
        guard !lookedForWork else { return }
        lookedForWork = true
        Drafts.removeEmptyFolders()
        leftWork = Drafts.leftBehind
        // A file from another app may be opening already. The question comes after it.
        if isClear { recovered = leftWork.popLast() }
    }

    /// Nothing is in front of Home, and nothing is about to be.
    var isClear: Bool {
        reader == nil && review == nil && sheet == nil && locked == nil && message == nil && recovered == nil
            && !busy && !scanning && !choosingPictures && !gathering
    }

    /// The next question can open only after the one before it has closed. Other messages wait 0.6 seconds and come first.
    /// A file that waits is opened before any question.
    private func goOn() {
        guard !leftWork.isEmpty || waiting != nil else { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.9) {
            guard self.isClear else { return }
            if let (url, tool) = self.waiting {
                self.waiting = nil
                self.open(url, with: tool)
            } else { self.recovered = self.leftWork.popLast() }
        }
    }

    /// Puts unsaved work in the app's folder, where the Files app shows it. It stays where it is when that fails.
    func saveRecovered(_ work: URL) {
        do {
            _ = try library.save(copyOf: work, name: work.lastPathComponent)
            Drafts.remove(work)
            if reader == nil { tab = .files }
            goOn()
        } catch {
            // The question is still closing.
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { self.message = PDFProblem.cannotWrite.errorDescription }
        }
    }

    func deleteRecovered(_ work: URL) {
        Drafts.remove(work)
        goOn()
    }

    /// The work stays in the app's own folder, and the app asks again at its next start.
    func keepRecovered() { goOn() }

    // MARK: Tools

    func start(_ tool: Tool) {
        switch tool {
        case .scan:
            if PaperScanner.isAvailable { scanning = true } else {
                message = String(localized: "This device can't scan paper. Take photos instead, then use Pictures to PDF.")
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

    // MARK: Pictures

    static var scannerStopped: String { String(localized: "The scanner stopped. Check in the Settings app that this app may use the camera.") }

    /// What to say when some of the chosen pictures could not be read.
    static func missing(_ read: Int, of chosen: Int) -> String? {
        guard read < chosen else { return nil }
        return read == 0 ? String(localized: "These pictures can't be read.") : String(localized: "\(read) of \(chosen) pictures could be read.")
    }

    /// Nil when the scanner failed. Empty when the person cancelled.
    func scanned(_ pictures: [UIImage]?) {
        guard let pictures else { tell(Self.scannerStopped); return }
        gathering = !pictures.isEmpty
        scanning = false
        look(through: pictures, name: Self.dated("Scan"))
    }

    func chose(_ count: Int, load: @escaping () async -> [UIImage]) {
        gathering = true
        busy = true
        Task {
            let pictures = await load()
            look(through: pictures, name: Self.dated("Pictures"), message: Self.missing(pictures.count, of: count))
        }
    }

    /// The pictures went through `PDFWork.lighter` already.
    func look(through pictures: [UIImage], name: String, message problem: String? = nil) {
        guard !pictures.isEmpty else {
            gathering = false
            if let problem { message = problem }
            busy = false
            return
        }
        gathering = true
        busy = true
        Task {
            let pages = await Task.detached { pictures.map { picture in autoreleasepool { PicturePage(picture) } } }.value
            // The scanner or the window for photos is still closing.
            try? await Task.sleep(for: .milliseconds(600))
            review = PictureReview(pages, name: name, message: problem)
            gathering = false
            busy = false
        }
    }

    /// The pictures stay in sight until the PDF is safe in the app's folder.
    func finishReview(_ review: PictureReview, paper: PaperSize, recognises: Bool) async {
        guard let made = await review.make(paper: paper, recognises: recognises), self.review === review else { return }
        do {
            let file = try library.save(made.data, name: review.name)
            review.dropDraft()
            if recognises, !made.hasWords { note = String(localized: "No words were found on these pages.") }
            // A file that came from another app meanwhile goes first. This one is in Files.
            if waiting == nil { open(file) }
            library.refresh()
            self.review = nil
        } catch { review.message = PDFProblem.cannotWrite.errorDescription }
    }

    func dropReview() {
        review?.dropDraft()
        review = nil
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
            try? DetailsStore.removeAll()
            for key in ["layout", "darkPages", "hasPencil", "pencilOnly", "paperSize"] { UserDefaults.standard.removeObject(forKey: key) }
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
        // The simulator has no camera, and the window for photos belongs to the system.
        if let place = arguments.firstIndex(of: "-pictures"), arguments.count > place + 1 {
            look(through: arguments[place + 1].split(separator: "|").compactMap { UIImage(contentsOfFile: String($0)) }.map { PDFWork.lighter($0, longestSide: 2900, quality: 0.8) },
                 name: "Pictures")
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
        case .edit: start(ReaderMode.edit)
        case .arrange: open(.arrange)
        case .crop: open(.crop)
        case .smaller: sheet = .smaller
        case .password: sheet = .password
        case .export: sheet = .send(.pictures)
        case .words: sheet = .words
        case .combine, .scan, .pictures: break
        }
    }
}

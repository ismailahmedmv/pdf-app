import Combine
import PDFKit
import SwiftUI

enum ReaderMode: Equatable {
    case reading, comment, highlight, draw, text, fill, edit

    var title: String {
        switch self {
        case .reading: return ""
        case .comment: return String(localized: "Comment")
        case .highlight: return String(localized: "Highlight")
        case .draw: return String(localized: "Draw")
        case .text: return String(localized: "Text")
        case .fill: return String(localized: "Fill in and sign")
        case .edit: return String(localized: "Edit")
        }
    }

    var placesItems: Bool { self == .text || self == .fill }
}

enum FillTool: String, CaseIterable, Identifiable {
    case text, tick, cross, dot, date, signature
    var id: String { rawValue }

    var name: String {
        switch self {
        case .text: return String(localized: "Text")
        case .tick: return String(localized: "Tick")
        case .cross: return String(localized: "Cross")
        case .dot: return String(localized: "Dot")
        case .date: return String(localized: "Date")
        case .signature: return String(localized: "Sign")
        }
    }

    var symbol: String {
        switch self {
        case .text: return "textformat"
        case .tick: return "checkmark"
        case .cross: return "xmark"
        case .dot: return "circle.fill"
        case .date: return "calendar"
        case .signature: return "signature"
        }
    }
}

/// A place on a page that waits for something to be put there.
struct Spot {
    var page: PDFPage
    var point: CGPoint
}

struct CommentEntry: Identifiable {
    let annotation: PDFAnnotation
    let page: PDFPage
    let pageIndex: Int
    var id: ObjectIdentifier { ObjectIdentifier(annotation) }
}

enum ReaderSheet: Identifiable {
    case newNote(Spot)
    case comment(CommentEntry)
    case newText(Spot)
    case editText(PlacedItem)
    case signature(Spot?)
    case panel
    case results
    case allTools
    case save
    case share(WorkingFiles)
    /// `savesDocument` is false for pictures and text, which don't keep the person's changes.
    case elsewhere(WorkingFiles, savesDocument: Bool)
    case password
    case smaller
    case send(ShareKind)
    case words

    var id: String {
        switch self {
        case .newNote: return "newNote"
        case .comment(let entry): return "comment\(entry.id.hashValue)"
        case .newText: return "newText"
        case .editText: return "editText"
        case .signature: return "signature"
        case .panel: return "panel"
        case .results: return "results"
        case .allTools: return "allTools"
        case .save: return "save"
        case .share: return "share"
        case .elsewhere: return "elsewhere"
        case .password: return "password"
        case .smaller: return "smaller"
        case .send: return "send"
        case .words: return "words"
        }
    }
}

enum ReaderCover: String, Identifiable {
    case arrange, crop
    var id: String { rawValue }
}

enum PanelTab: String, CaseIterable, Identifiable {
    case comments = "Comments", contents = "Contents", pages = "Pages", bookmarks = "Bookmarks"
    var id: String { rawValue }

    var name: String {
        switch self {
        case .comments: return String(localized: "Comments")
        case .contents: return String(localized: "Contents")
        case .pages: return String(localized: "Pages")
        case .bookmarks: return String(localized: "Bookmarks")
        }
    }

    var symbol: String {
        switch self {
        case .comments: return "text.bubble"
        case .contents: return "list.bullet"
        case .pages: return "square.grid.2x2"
        case .bookmarks: return "bookmark"
        }
    }
}

enum PageLayout: String, CaseIterable, Identifiable {
    case continuous, single, two
    var id: String { rawValue }
    var name: String {
        switch self {
        case .continuous: return String(localized: "Continuous")
        case .single: return String(localized: "One page at a time")
        case .two: return String(localized: "Two pages")
        }
    }
    var symbol: String {
        switch self {
        case .continuous: return "rectangle.grid.1x2"
        case .single: return "doc"
        case .two: return "rectangle.split.2x1"
        }
    }
}

/// One open PDF: what is on the screen, what changed, and how to undo it.
@MainActor
final class ReaderModel: ObservableObject {
    // MARK: The document

    @Published private(set) var document: PDFDocument
    @Published private(set) var name: String
    @Published private(set) var recent: RecentFile
    let library: Library
    /// The file as it was opened. Used as it is when nothing was changed.
    private var savedFile: URL { saved.urls[0] }
    private var saved: WorkingFiles
    /// The file as it was opened. Copies by PDFKit say less about the letters on the pages.
    private(set) var source: OriginalPage.Source?
    /// The document may still be read from this one.
    private let opened: WorkingFiles
    /// Work from an earlier time that is open here. It stays on the disk until it is saved or given up.
    private(set) var recovered: URL?
    /// Kept in memory only, to read the changed file again after arranging.
    private(set) var password: String?
    private let helper = DocumentHelper()

    // MARK: The screen

    @Published var mode = ReaderMode.reading { didSet { if mode != oldValue { modeChanged(from: oldValue) } } }
    @Published var barsShown = true
    @Published var sheet: ReaderSheet?
    @Published var cover: ReaderCover? {
        didSet { if cover == nil { coverDraft = nil } }
    }
    @Published var panel: PanelTab = .contents
    @Published var sidePanelShown = false
    @Published var allToolsShown = false
    @Published var message: String?
    @Published var toast: String?
    @Published var askBeforeLeaving = false
    @Published var askForPage = false
    /// Set while the name is typed in the bar at the top.
    @Published var renaming = false
    @Published var askToDrop = false
    @Published var askToBreakSignature = false
    /// The address of a link that the person tapped, until they say whether to open it.
    @Published var askToOpen: URL?
    /// On a wide screen the lists open beside the page, not over it.
    var hasRoom = false

    /// Nothing may happen to the PDF behind a window, a question or a message.
    var isInFront: Bool {
        sheet == nil && cover == nil && message == nil && !askForPage && !askBeforeLeaving && !askToDrop && !askToBreakSignature && askToOpen == nil && !busy
    }
    @Published var busy = false
    @Published private(set) var pageIndex = 0
    @Published var layout: PageLayout { didSet { UserDefaults.standard.set(layout.rawValue, forKey: "layout"); screen?.applyLayout() } }
    @Published var dark: Bool {
        didSet {
            UserDefaults.standard.set(dark, forKey: "darkPages")
            DarkPage.isOn = dark
            screen?.redraw()
        }
    }

    weak var screen: PDFScreen?
    let speech = SpeechReader()
    var leave: () -> Void = {}
    /// Set when the person chose to save on the way out.
    @Published var leaveAfterSaving = false

    // MARK: Tools

    @Published var markup = MarkupStyle.highlight
    @Published var markupColor = Palette.yellow
    @Published var noteColor = Palette.yellow
    @Published var penColor = Palette.red
    @Published var penWidth: CGFloat = 3
    @Published var rubbing = false
    /// The Pencil marks and a finger scrolls. Turns itself on when the Pencil is first used.
    @Published var pencilOnly: Bool { didSet { UserDefaults.standard.set(pencilOnly, forKey: "pencilOnly"); screen?.setTouches() } }
    /// Whether this device has a Pencil, as far as the app has seen.
    @Published private(set) var hasPencil: Bool
    @Published var ink = UIColor.black { didSet { if ink != oldValue { recolorSelected() } } }
    @Published var fontSize: CGFloat = 14
    @Published var fillTool = FillTool.text
    @Published var selected: PlacedItem?
    @Published private(set) var signature: Signature?
    /// Set while words and pictures of the pages are edited.
    @Published private(set) var editTool: EditTool?
    private var editWatch: AnyCancellable?

    // MARK: Changes

    private struct Change {
        let id = UUID()
        /// Holds a whole PDF, so only a few of these are kept.
        var isLarge = false
        var undo: () -> Void
        var redo: () -> Void
    }
    @Published private var undoList: [Change] = []
    @Published private var redoList: [Change] = []
    @Published private(set) var isChanged = false
    /// The last change that was in the PDF when the person saved it, and when `savedFile` was written.
    private var savedMark: UUID?
    private var fileMark: UUID?
    /// When the app's own file was last written, as far as this model knows.
    private var fileDate: Date?
    /// Whether this model wrote the file that is open. Then writing over it can't lose a password or limits of somebody else.
    private var isOurWriting = false
    private(set) var isSaving = false
    private var closeWhenDone = false
    /// Whether the PDF was signed with a certificate, which any change breaks.
    @Published private(set) var hasCertificate = false
    private var warnedAboutCertificate = false
    /// Looking through a long file takes a moment. Nil when the answer is known.
    private var certificateCheck: Task<Void, Never>?
    /// Goes up with every change, so that lists of comments are made again.
    @Published private(set) var revision = 0
    private var answers: [ObjectIdentifier: String] = [:]
    private var undoCountAtToolStart = 0

    // MARK: Drafts

    /// Set while pages are arranged or cropped: makes the PDF as it would be if the person finished now, from
    /// a copy of the open one. Runs away from the screen.
    var coverDraft: ((PDFDocument) throws -> Data)?
    private var draftTask: Task<Void, Never>?
    private var draftCost: TimeInterval = 0
    /// Changes have to wait while a draft is written. When that takes this long, none starts while a tool is open.
    private var draftIsSlow: Bool { draftCost > 1 }
    private var warnedAboutRoom = false

    // MARK: Search

    @Published var searching = false
    @Published var query = ""
    @Published private(set) var matches: [PDFSelection] = []
    @Published private(set) var matchIndex = 0
    @Published private(set) var searchRunning = false
    @Published private(set) var searchedFor: String?
    /// The list of matches beside the page, where there is room for it.
    @Published var resultsShown = false
    /// The match to show first, when the person chose one in the search of all files.
    private var searchStart: (words: String, page: Int, number: Int)?
    private var snippets: [Int: Snippet] = [:]
    /// The page that was read last, because its matches come one after the other.
    private var snippetText: (page: PDFPage, text: NSString)?

    init(document: PDFDocument, file: URL, recent: RecentFile, password: String?, library: Library, written: Date? = nil,
         keeping: WorkingFiles? = nil, recovered: URL? = nil) {
        self.document = document
        self.name = recent.name
        self.recent = recent
        let first = keeping ?? WorkingFiles([file])
        self.opened = first
        self.saved = first
        self.recovered = recovered
        self.password = password
        self.library = library
        // Not read before it is needed.
        source = (try? Data(contentsOf: file, options: .mappedIfSafe)).map { OriginalPage.Source(file: $0, password: password, pages: (0..<document.pageCount).map { ($0, []) }) }
        layout = PageLayout(rawValue: UserDefaults.standard.string(forKey: "layout") ?? "") ?? .continuous
        dark = UserDefaults.standard.bool(forKey: "darkPages")
        pencilOnly = UserDefaults.standard.bool(forKey: "pencilOnly")
        hasPencil = UserDefaults.standard.bool(forKey: "hasPencil")
        pageIndex = min(recent.lastPage, max(0, document.pageCount - 1))
        signature = SignatureStore.load()
        DarkPage.isOn = dark
        prepare(document)
        if recovered != nil {
            // No change is the one that was saved.
            savedMark = UUID()
            isChanged = true
        }
        fileDate = written ?? dateOfOwnFile()
        certificateCheck = Task { [weak self] in
            let found = await Task.detached(priority: .utility) { PDFWork.hasCertificate(file) }.value
            self?.hasCertificate = found
            self?.certificateCheck = nil
        }
        NotificationCenter.default.addObserver(self, selector: #selector(editingEnded), name: UITextField.textDidEndEditingNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(editingEnded), name: UITextView.textDidEndEditingNotification, object: nil)
    }

    private func prepare(_ document: PDFDocument) {
        document.delegate = helper
        helper.found = { [weak self] selection in self?.addMatch(selection) }
        helper.finished = { [weak self] in self?.searchEnded() }
        answers = readAnswers()
    }

    var pageCount: Int { document.pageCount }
    /// Inside a tool, only what was done with that tool.
    var canUndo: Bool { mode == .reading ? !undoList.isEmpty : toolHasWork || editTool?.typing?.isChanged == true }
    var canRedo: Bool { !redoList.isEmpty }
    /// Whether the file is one of the app's own, so that it may be replaced when the person asks for it.
    var isOwnFile: Bool { if case .own = recent.place { return true } else { return false } }

    private func dateOfOwnFile() -> Date? {
        guard isOwnFile, let url = library.url(for: recent) else { return nil }
        return AppFolders.changeDate(url)
    }

    /// The Files app shows the app's folder, so another app may have changed, moved or deleted the file meanwhile.
    var changedElsewhere: Bool { isOwnFile && (fileDate == nil || dateOfOwnFile() != fileDate) }

    // MARK: Permissions set by the owner of the file

    var mayComment: Bool { document.allowsCommenting }
    var mayFill: Bool { document.allowsFormFieldEntry || document.allowsCommenting }
    var mayArrange: Bool { document.allowsDocumentAssembly }
    var mayChange: Bool { document.allowsDocumentChanges }
    var mayCopy: Bool { document.allowsCopying }
    var mayPrint: Bool { document.allowsPrinting }

    func start(_ mode: ReaderMode) {
        guard mode == .fill ? mayFill : mode == .edit ? mayChange : mayComment else { message = PDFProblem.restricted.errorDescription; return }
        allToolsShown = false
        if mode == .edit { return whenChecked { self.startEditing() } }
        // Words chosen before the tool are marked straight away.
        if mode == .highlight, let selection = screen?.pdfView.currentSelection, !(selection.string ?? "").isEmpty {
            mark(selection)
            screen?.pdfView.clearSelection()
        }
        speech.stop()
        closeSearch()
        self.mode = mode
        barsShown = true
        if hasCertificate, !warnedAboutCertificate {
            warnedAboutCertificate = true
            message = String(localized: "This PDF was signed with a certificate. A changed copy no longer counts as signed. The original stays as it is.")
        }
    }

    /// Edit reads the whole PDF first, which takes a moment for a long one.
    func startEditing(brokenSignature: Bool = false) {
        if hasCertificate, !warnedAboutCertificate, !brokenSignature { askToBreakSignature = true; return }
        warnedAboutCertificate = warnedAboutCertificate || brokenSignature
        speech.stop()
        closeSearch()
        settle { self.working {
            let tool = EditTool(model: self)
            do { try await tool.open(self.workingCopy(placedItems: false)) } catch {
                self.message = error is PDFReader.Damaged ? String(localized: "The words in this PDF can't be edited. The file is built in a way that the app doesn't know.") : error.localizedDescription
                return
            }
            // The buttons for undo go by what is being typed.
            self.editWatch = tool.objectWillChange.sink { [weak self] in self?.objectWillChange.send() }
            self.editTool = tool
            self.mode = .edit
            self.barsShown = true
        } }
    }

    /// Done, for every tool.
    func finishTool(then next: @escaping () -> Void = {}) {
        settle {
            guard let tool = self.editTool, !tool.edits.isEmpty else { self.mode = .reading; next(); return }
            self.working {
                let (data, source) = try await tool.finished()
                // One step for all of it. The single steps belong to the document from before.
                guard self.replace(with: data, keepsPlace: true, source: source, first: { self.undoToolWork() }) else { return }
                self.mode = .reading
                next()
            }
        }
    }

    /// For changes that couldn't be made after all.
    func forget(_ steps: [UUID]) {
        undoList.removeAll { steps.contains($0.id) }
        redoList = []
        touched()
    }

    private func modeChanged(from old: ReaderMode) {
        if old == .edit {
            editTool?.close()
            editTool = nil
            editWatch = nil
            // These steps mean nothing without the tool.
            redoList = []
            if coverDraft != nil { coverClosed() }
        }
        deselect()
        rubbing = false
        noteAnswers()
        if old == .reading { undoCountAtToolStart = undoList.count }
        if mode == .reading, draftIsSlow { keepDraft() }
        screen?.applyMode()
    }

    /// Whether anything was done since the tool was opened.
    var toolHasWork: Bool { undoList.count > undoCountAtToolStart }

    func undoToolWork() {
        editTool?.cancelTyping()
        noteAnswers()
        while toolHasWork { undo() }
    }

    func closeTool() {
        settle { if self.toolHasWork { self.askToDrop = true } else { self.mode = .reading } }
    }

    func openPanel(_ tab: PanelTab) {
        if hasRoom { sidePanelShown = !(sidePanelShown && panel == tab) }
        panel = tab
        if !hasRoom { sheet = .panel }
    }

    /// The window got wide or narrow, as in Split View or when an iPad is turned. The list of matches goes along to where it belongs.
    func roomChanged(hasRoom now: Bool) {
        guard now != hasRoom else { return }
        hasRoom = now
        if now, case .results = sheet {
            sheet = nil
            resultsShown = searching
        } else if !now { resultsShown = false }
    }

    /// Both panels together leave too little for the page on a small iPad.
    func keepOnePanel() { if allToolsShown, searching ? resultsShown : sidePanelShown { allToolsShown = false } }

    func open(_ cover: ReaderCover) {
        guard cover == .arrange ? mayArrange : mayChange else { message = PDFProblem.restricted.errorDescription; return }
        speech.stop()
        closeSearch()
        settle { self.cover = cover }
    }

    // MARK: Moving about

    func pageChanged(to index: Int) {
        guard index != pageIndex else { return }
        pageIndex = index
    }

    /// Kept when the PDF closes or the app leaves the screen, not at every page.
    func rememberPlace() { library.update(recent.id) { $0.lastPage = pageIndex } }

    func go(to index: Int) {
        guard let page = document.page(at: min(max(index, 0), pageCount - 1)) else { return }
        screen?.show(page)
    }

    func go(to destination: PDFDestination) { screen?.pdfView.go(to: destination) }

    func show(_ entry: CommentEntry) {
        screen?.pdfView.go(to: entry.annotation.bounds.insetBy(dx: -20, dy: -80), on: entry.page)
    }

    var bookmarks: [Int] { library.recents.first { $0.id == recent.id }?.bookmarks.filter { $0 < pageCount } ?? [] }
    var isStarred: Bool { library.recents.first { $0.id == recent.id }?.starred ?? false }

    func toggleBookmark(_ index: Int? = nil) {
        guard !asksToSaveFirst() else { return }
        let page = index ?? pageIndex
        library.update(recent.id) { entry in
            if let place = entry.bookmarks.firstIndex(of: page) { entry.bookmarks.remove(at: place) } else {
                entry.bookmarks.append(page)
                entry.bookmarks.sort()
            }
        }
        objectWillChange.send()
    }

    /// Bookmarks and stars belong to a file in the list, and work from an earlier time is no file yet.
    private func asksToSaveFirst() -> Bool {
        if recovered != nil { toast = String(localized: "Save this work first") }
        return recovered != nil
    }

    func toggleStar() {
        guard !asksToSaveFirst() else { return }
        library.update(recent.id) { $0.starred.toggle() }
        objectWillChange.send()
    }

    // MARK: The name

    /// A file from another place is never changed, and its name belongs to that place too.
    var mayRename: Bool { isOwnFile && recovered == nil && !isSaving && !busy }

    /// Gives the open file another name in its folder. What is on the screen, and the work that isn't saved, stay as they are.
    func rename(to newName: String) {
        guard mayRename, FileNames.isUsable(newName), FileNames.clean(newName) != name else { return }
        do {
            guard let old = library.url(for: recent) else { throw PDFProblem.unreadable }
            let new = try library.rename(old, to: newName)
            var now = library.recents.first { $0.id == recent.id } ?? recent
            now.name = new.lastPathComponent
            if let place = library.place(for: new) { now.place = place }
            recent = now
            name = now.name
            if name != FileNames.clean(newName) { toast = String(localized: "That name is taken, so the file is called “\(FileNames.base(name))”") }
            // Work that comes back later has the new name too.
            if isChanged { draftSoon() }
        } catch { message = String(localized: "This file can't be renamed.") }
    }

    // MARK: Changes and undo

    @discardableResult
    func record(isLarge: Bool = false, undo: @escaping () -> Void, redo: @escaping () -> Void) -> UUID {
        let change = Change(isLarge: isLarge, undo: undo, redo: redo)
        undoList.append(change)
        redoList = []
        let large = undoList.indices.filter { undoList[$0].isLarge }
        if large.count > 3 {
            let gone = undoList.prefix(large[0] + 1)
            // A mark on a change that is gone can never be reached again.
            if savedMark == nil || gone.contains(where: { $0.id == savedMark }) { savedMark = UUID() }
            if fileMark == nil || gone.contains(where: { $0.id == fileMark }) { fileMark = UUID() }
            undoCountAtToolStart = max(0, undoCountAtToolStart - gone.count)
            undoList.removeFirst(gone.count)
        }
        touched()
        return change.id
    }

    private func touched() {
        isChanged = undoList.last?.id != savedMark
        revision += 1
        draftSoon()
    }

    // MARK: Drafts

    /// Writes unsaved work down a few seconds after a change. A large file takes longer to write, so it is written less often.
    func draftSoon() {
        guard isChanged || coverDraft != nil else { dropDraft(); return }
        guard draftTask == nil else { return }
        draftTask = Task { [weak self] in
            try? await Task.sleep(for: .seconds(max(4, min(90, (self?.draftCost ?? 0) * 40))))
            guard !Task.isCancelled else { return }
            guard let self else { return }
            self.draftTask = nil
            if self.isSaving || self.screen?.isTouched == true || (self.draftIsSlow && self.mode != .reading) { self.draftSoon(); return }
            self.keepDraft()
        }
    }

    /// Writes away from the screen, because a long file takes seconds. Until it is done, `waitForDraft` holds back
    /// every change, because PDFKit can't write a document that changes.
    func keepDraft(leaving: Bool = false, done: @escaping () -> Void = {}) {
        noteAnswers()
        guard isChanged || coverDraft != nil else { done(); return }
        let document = document, password = password, cover = coverDraft, isChanged = isChanged
        let base = FileNames.base(name), name = base.hasSuffix(" recovered") ? base : base + " recovered", round = Drafts.currentRound
        let work: @Sendable () -> Void = { [weak self] in
            let began = Date()
            let kept = DarkPage.withoutDark { () -> Bool in
                // Work that can't be made into a PDF yet must not lose what was done before it.
                let inCover = cover.flatMap { finish in try? finish(PDFWork.open(PDFWork.write(document), password: password)) }
                guard let data = inCover ?? (isChanged ? try? PDFWork.write(document) : nil) else { return false }
                return Drafts.write(data, name: name, round: round)
            }
            let cost = Date().timeIntervalSince(began)
            DispatchQueue.main.async {
                self?.draftCost = cost
                // The new draft has the recovered work in it, and nobody should be asked about both.
                if kept, let recovered = self?.recovered { Drafts.remove(recovered) }
                // By now the work may be saved.
                if !kept, let self, self.isChanged || self.coverDraft != nil { self.tellAboutRoom() }
                done()
            }
        }
        // PDFKit fills in forms by itself, which nothing here can hold back. So a form is written at once,
        // unless the app is out of sight.
        if hasForm, !leaving { Drafts.queue.sync(execute: work) } else { Drafts.queue.async(execute: work) }
    }

    /// Once is enough, and not while another window would hide it.
    private func tellAboutRoom() {
        guard !warnedAboutRoom, isInFront else { return }
        warnedAboutRoom = true
        message = String(localized: "The app can't keep your unsaved work safe. There may be too little free space. Save your work soon.")
    }

    /// Arrange or Crop was closed. What was given up there must not come back later as recovered work.
    func coverClosed() {
        coverDraft = nil
        if isChanged { keepDraft() } else { dropDraft() }
    }

    /// The person has saved the work from an earlier time, or left it.
    func forgetRecovered() {
        if let recovered { Drafts.remove(recovered) }
        recovered = nil
    }

    func waitForDraft() { Drafts.queue.sync {} }

    func dropDraft() {
        draftTask?.cancel()
        draftTask = nil
        Drafts.clear()
    }

    func undo() {
        // What is being typed becomes a step first, so that Redo brings it back.
        editTool?.finishTyping()
        noteAnswers()
        deselect()
        waitForDraft()
        guard let change = undoList.popLast() else { return }
        change.undo()
        redoList.append(change)
        touched()
    }

    func redo() {
        editTool?.finishTyping()
        deselect()
        waitForDraft()
        guard let change = redoList.popLast() else { return }
        change.redo()
        undoList.append(change)
        touched()
    }

    func add(_ annotations: [(PDFPage, PDFAnnotation)]) {
        guard !annotations.isEmpty else { return }
        waitForDraft()
        let put = { annotations.forEach { $0.0.addAnnotation($0.1) } }
        put()
        record(undo: { annotations.forEach { $0.0.removeAnnotation($0.1) } }, redo: put)
    }

    func remove(_ annotation: PDFAnnotation) {
        guard let page = annotation.page else { return }
        waitForDraft()
        if selected === annotation { selected = nil }
        page.removeAnnotation(annotation)
        record(undo: { page.addAnnotation(annotation) }, redo: { page.removeAnnotation(annotation) })
    }

    /// Changes something about an annotation, then draws its page again.
    private func change(_ annotation: PDFAnnotation, _ redo: @escaping () -> Void, undo: @escaping () -> Void) {
        waitForDraft()
        let apply = { [weak self] (work: @escaping () -> Void) in
            // Taking it off and putting it back is what makes PDFKit draw it again.
            let page = annotation.page
            page?.removeAnnotation(annotation)
            work()
            page?.addAnnotation(annotation)
            self?.screen?.selectionChanged()
        }
        apply(redo)
        record(undo: { apply(undo) }, redo: { apply(redo) })
    }

    // MARK: Comments

    func comments() -> [CommentEntry] {
        (0..<pageCount).flatMap { index -> [CommentEntry] in
            guard let page = document.page(at: index) else { return [] }
            return page.annotations.filter(Comments.isComment)
                .sorted { $0.bounds.maxY > $1.bounds.maxY }
                .map { CommentEntry(annotation: $0, page: page, pageIndex: index) }
        }
    }

    func entry(for annotation: PDFAnnotation) -> CommentEntry? {
        guard let page = annotation.page else { return nil }
        return CommentEntry(annotation: annotation, page: page, pageIndex: document.index(for: page))
    }

    func mark(_ selection: PDFSelection) {
        add(Comments.markup(markup, over: selection, color: markupColor.ink(for: markup)))
    }

    func addNote(_ text: String, at spot: Spot) {
        guard !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }
        add([(spot.page, Comments.note(text, at: spot.point, color: noteColor.color))])
    }

    func setNote(_ text: String, on annotation: PDFAnnotation) {
        let old = annotation.contents
        guard (old ?? "") != text else { return }
        change(annotation, { annotation.contents = text }, undo: { annotation.contents = old })
    }

    func setColor(_ color: UIColor, on annotation: PDFAnnotation) {
        let old = annotation.color
        change(annotation, { annotation.color = color }, undo: { annotation.color = old })
    }

    func addDrawing(_ points: [CGPoint], on page: PDFPage) {
        guard let drawing = Comments.drawing([points], color: penColor.color, width: penWidth) else { return }
        add([(page, drawing)])
    }

    func pencilSeen() {
        guard !hasPencil else { return }
        hasPencil = true
        UserDefaults.standard.set(true, forKey: "hasPencil")
        pencilOnly = true
    }

    func rub(at point: CGPoint, on page: PDFPage) {
        let reach = max(8, penWidth)
        guard let hit = page.annotations.reversed().first(where: { Comments.drawing($0, isNear: point, within: reach) }) else { return }
        remove(hit)
    }

    // MARK: Placed items

    func place(_ content: PlacedContent, at spot: Spot) {
        var size: CGSize
        switch content {
        case .text(let text): size = PlacedItem.size(of: text, fontSize: fontSize, within: spot.page.room(from: spot.point, leftwards: text.isRightToLeft))
        case .signature(let picture):
            let width = min(160, spot.page.shownSize.width * 0.4)
            size = CGSize(width: width, height: width * picture.size.height / max(picture.size.width, 1))
            if size.height > 80 { size = CGSize(width: size.width * 80 / size.height, height: 80) }
        default: size = CGSize(width: 16, height: 16)
        }
        // Text starts where the person tapped, on the side where its language starts.
        // Everything else sits around that point.
        var center = spot.point
        if case .text(let text) = content {
            center = spot.page.move(spot.point, right: text.isRightToLeft ? -size.width / 2 : size.width / 2, up: 0)
        }
        size = PlacedItem.upright(size, turn: spot.page.rotation)
        let bounds = spot.page.keepInside(CGRect(x: center.x - size.width / 2, y: center.y - size.height / 2, width: size.width, height: size.height))
        let item = PlacedItem(content, ink: ink, fontSize: fontSize, bounds: bounds)
        add([(spot.page, item)])
        select(item)
    }

    func placeWithTool(at spot: Spot) {
        switch mode == .text ? .text : fillTool {
        case .text: sheet = .newText(spot)
        case .tick: place(.tick, at: spot)
        case .cross: place(.cross, at: spot)
        case .dot: place(.dot, at: spot)
        case .date: place(.text(Date().formatted(date: .numeric, time: .omitted)), at: spot)
        case .signature:
            if let signature { place(.signature(signature), at: spot) } else { sheet = .signature(spot) }
        }
    }

    func select(_ item: PlacedItem) {
        selected = item
        if item.content.isText { fontSize = item.fontSize }
        screen?.selectionChanged()
    }

    func deselect() {
        guard selected != nil else { return }
        selected = nil
        screen?.selectionChanged()
    }

    func move(_ item: PlacedItem, to bounds: CGRect, fontSize newSize: CGFloat? = nil) {
        let oldBounds = item.bounds, oldSize = item.fontSize
        let size = newSize ?? oldSize
        guard bounds != oldBounds || size != oldSize else { return }
        change(item, { item.bounds = bounds; item.fontSize = size }, undo: { item.bounds = oldBounds; item.fontSize = oldSize })
        if item.content.isText { fontSize = size }
    }

    /// Makes the chosen item larger or smaller around its middle.
    func resizeSelected(by factor: CGFloat) {
        guard let item = selected, let page = item.page else {
            fontSize = min(72, max(6, (fontSize * factor).rounded()))
            return
        }
        if case .text(let text) = item.content {
            let size = min(144, max(5, (item.fontSize * factor).rounded(factor > 1 ? .up : .down)))
            let box = item.box(for: text, fontSize: size, on: page)
            move(item, to: page.keepInside(CGRect(x: item.bounds.midX - box.width / 2, y: item.bounds.midY - box.height / 2, width: box.width, height: box.height)), fontSize: size)
        } else {
            let box = CGSize(width: max(6, item.bounds.width * factor), height: max(6, item.bounds.height * factor))
            move(item, to: page.keepInside(CGRect(x: item.bounds.midX - box.width / 2, y: item.bounds.midY - box.height / 2, width: box.width, height: box.height)))
        }
    }

    func setText(_ text: String, on item: PlacedItem) {
        guard case .text(let old) = item.content, old != text, let page = item.page else { return }
        if text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { remove(item); return }
        let oldBounds = item.bounds
        let turn = item.turn, middle = CGPoint(x: oldBounds.midX, y: oldBounds.midY)
        let oldSize = PlacedItem.upright(oldBounds.size, turn: turn)
        let side = oldSize.width / 2 * (text.isRightToLeft ? 1 : -1)
        let room = page.room(from: middle.moved(right: side, up: 0, turn: turn), leftwards: text.isRightToLeft, turn: turn)
        // The first letter stays where it is. Growing takes half the difference from the middle.
        let newSize = PlacedItem.size(of: text, fontSize: item.fontSize, within: room)
        let box = PlacedItem.upright(newSize, turn: turn)
        let shift = (newSize.width - oldSize.width) / 2
        let center = middle.moved(right: text.isRightToLeft ? -shift : shift, up: (oldSize.height - newSize.height) / 2, turn: turn)
        let bounds = page.keepInside(CGRect(x: center.x - box.width / 2, y: center.y - box.height / 2, width: box.width, height: box.height))
        change(item, { item.content = .text(text); item.contents = text; item.bounds = bounds },
               undo: { item.content = .text(old); item.contents = old; item.bounds = oldBounds })
    }

    /// Moves the chosen item as a person sees the page, for people who can't drag it.
    func nudgeSelected(right: CGFloat, up: CGFloat) {
        guard let item = selected, let page = item.page else { return }
        let middle = page.move(CGPoint(x: item.bounds.midX, y: item.bounds.midY), right: right, up: up)
        move(item, to: page.keepInside(CGRect(x: middle.x - item.bounds.width / 2, y: middle.y - item.bounds.height / 2,
                                              width: item.bounds.width, height: item.bounds.height)))
    }

    /// Chooses the next item on the page in sight, from top to bottom.
    func selectNextItem() {
        guard let page = document.page(at: pageIndex) else { return }
        let items = page.annotations.compactMap { $0 as? PlacedItem }.sorted { page.shownPlace($0).y < page.shownPlace($1).y }
        guard !items.isEmpty else { toast = String(localized: "Nothing has been placed on this page yet"); return }
        let current = selected.flatMap { chosen in items.firstIndex { $0 === chosen } } ?? -1
        select(items[(current + 1) % items.count])
    }

    func placeInTheMiddle() {
        guard let page = document.page(at: pageIndex) else { return }
        let room = page.bounds(for: .cropBox)
        placeWithTool(at: Spot(page: page, point: CGPoint(x: room.midX, y: room.midY)))
    }

    private func recolorSelected() {
        guard let item = selected, item.ink != ink else { return }
        if case .signature = item.content { return }
        let old = item.ink, new = ink
        change(item, { item.ink = new }, undo: { item.ink = old })
    }

    func keep(signature new: Signature, remember: Bool) {
        signature = new
        guard remember else { return }
        do { try SignatureStore.save(new) } catch { message = String(localized: "The signature works now, but it couldn't be kept for next time.") }
    }

    func forgetSignature() {
        SignatureStore.remove()
        signature = nil
    }

    // MARK: Form answers

    private func fields() -> [PDFAnnotation] {
        (0..<document.pageCount).flatMap { document.page(at: $0)?.annotations ?? [] }.filter { $0.type == "Widget" }
    }

    var hasForm: Bool { !answers.isEmpty }

    private func answer(_ field: PDFAnnotation) -> String {
        field.widgetFieldType == .button ? "\(field.buttonWidgetState.rawValue)" : field.widgetStringValue ?? ""
    }

    private func readAnswers() -> [ObjectIdentifier: String] {
        // Looking at every page takes time in long files, so ask first whether there is a form at all.
        var form: CGPDFDictionaryRef?
        guard let catalog = document.documentRef?.catalog, CGPDFDictionaryGetDictionary(catalog, "AcroForm", &form) else { return [:] }
        return Dictionary(fields().map { (ObjectIdentifier($0), answer($0)) }, uniquingKeysWith: { first, _ in first })
    }

    /// PDFKit writes an answer just after its box closes or is ticked.
    @objc func editingEnded() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) { [weak self] in self?.noteAnswers() }
    }

    /// Lets PDFKit finish the answer that is being typed, then goes on.
    func settle(_ action: @escaping () -> Void) {
        editTool?.finishTyping()
        let typing = screen?.view.endEditing(true) ?? false
        deselect()
        guard typing, hasForm else { noteAnswers(); action(); return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { [weak self] in
            self?.noteAnswers()
            action()
        }
    }

    /// PDFKit fills in forms by itself. This finds what changed, so that it can be undone and saved.
    func noteAnswers() {
        guard !answers.isEmpty else { return }
        var changed: [(PDFAnnotation, String, String)] = []
        for field in fields() {
            let key = ObjectIdentifier(field), now = answer(field)
            if let before = answers[key], before != now {
                changed.append((field, before, now))
                answers[key] = now
            }
        }
        guard !changed.isEmpty else { return }
        let put = { [weak self] (pick: @escaping ((PDFAnnotation, String, String)) -> String) in
            for item in changed {
                let value = pick(item)
                if item.0.widgetFieldType == .button {
                    item.0.buttonWidgetState = PDFWidgetCellState(rawValue: Int(value) ?? 0) ?? .offState
                } else {
                    item.0.widgetStringValue = value
                }
                self?.answers[ObjectIdentifier(item.0)] = value
            }
            self?.screen?.redraw()
        }
        record(undo: { put { $0.1 } }, redo: { put { $0.2 } })
    }

    // MARK: Search

    func search() {
        document.cancelFindString()
        searchedFor = query
        matches = []
        matchIndex = 0
        snippets = [:]
        snippetText = nil
        screen?.pdfView.highlightedSelections = nil
        let text = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { searchRunning = false; return }
        if let start = searchStart, start.words != text { searchStart = nil }
        searchRunning = true
        document.beginFindString(text, withOptions: [.caseInsensitive, .diacriticInsensitive])
    }

    /// Starts with a match that was found in the search of all files. The bar for searching does the rest.
    func find(_ words: String, page: Int, number: Int) {
        searchStart = (words, page, number)
        query = words
        searching = true
    }

    private func searchEnded() {
        searchRunning = false
        // The match that was wanted is not there, as after a change in the file.
        if searchStart != nil, !matches.isEmpty {
            searchStart = nil
            showMatch(0)
        } else if !matches.isEmpty { colourMatches() }
    }

    func pageOfMatch(_ index: Int) -> Int { matches[index].pages.first.map(document.index(for:)) ?? 0 }

    /// A match with the words around it.
    func snippet(_ index: Int) -> Snippet {
        if let known = snippets[index] { return known }
        let match = matches[index], words = match.string ?? ""
        var found: Snippet?
        if let page = match.pages.first, match.numberOfTextRanges(on: page) > 0 {
            if snippetText?.page !== page { snippetText = (page, WordSearch.flat(page.string ?? "")) }
            let text = snippetText?.text ?? "", first = match.range(at: 0, on: page), last = match.range(at: match.numberOfTextRanges(on: page) - 1, on: page)
            // PDFKit may count the letters of a page in another way. Then only the match itself is sure.
            if let around = WordSearch.around(NSUnionRange(first, last), in: text), WordSearch.wanted(around.match) == WordSearch.wanted(words) { found = around }
        }
        let snippet = found ?? Snippet(match: WordSearch.wanted(words))
        snippets[index] = snippet
        return snippet
    }

    /// Opens the list of matches, or closes it.
    func showResults() {
        if hasRoom { resultsShown.toggle() } else {
            screen?.view.window?.endEditing(true)
            sheet = .results
        }
    }

    private func addMatch(_ selection: PDFSelection) {
        guard searching, matches.count < 5000 else { return }
        selection.color = UIColor.systemYellow.withAlphaComponent(0.5)
        matches.append(selection)
        if let start = searchStart {
            let page = pageOfMatch(matches.count - 1)
            if page > start.page || page == start.page && matches.indices.filter({ pageOfMatch($0) == page }).count > start.number {
                searchStart = nil
                showMatch(matches.count - 1)
            }
        } else if matches.count == 1 { showMatch(0) } else if matches.count % 20 == 0 || matches.count < 20 {
            screen?.pdfView.highlightedSelections = matches
        }
    }

    func showMatch(_ index: Int) {
        guard !matches.isEmpty else { return }
        matchIndex = (index + matches.count) % matches.count
        colourMatches()
        screen?.pdfView.go(to: matches[matchIndex])
    }

    private func colourMatches() {
        for (place, match) in matches.enumerated() {
            match.color = place == matchIndex ? UIColor.systemOrange.withAlphaComponent(0.7) : UIColor.systemYellow.withAlphaComponent(0.5)
        }
        // PDFKit goes on with the colours it has drawn already, unless it gets new objects.
        screen?.pdfView.highlightedSelections = nil
        screen?.pdfView.highlightedSelections = matches.map { $0.copy() as? PDFSelection ?? $0 }
    }

    func closeSearch() {
        guard searching else { return }
        searching = false
        searchStart = nil
        resultsShown = false
        snippets = [:]
        snippetText = nil
        document.cancelFindString()
        query = ""
        matches = []
        searchRunning = false
        screen?.pdfView.highlightedSelections = nil
    }

    // MARK: Making files

    /// The PDF as it is now. `final` makes answers and comments part of the page.
    func currentData(final: Bool = false) throws -> Data {
        stopEditing()
        waitForDraft()
        return try DarkPage.withoutDark {
            if final { return try PDFWork.flattened(document, password: password) }
            if undoList.last?.id == fileMark { return try Data(contentsOf: savedFile, options: .mappedIfSafe) }
            return try PDFWork.write(document)
        }
    }

    /// A separate copy to work on, so that the open document stays as it is. Placed items that are left out
    /// go back in `replace`, so that they can still be changed.
    func workingCopy(placedItems: Bool = true) throws -> PDFDocument {
        let items = placedItems ? [] : self.placedItems().flatMap { $0 }
        guard !items.isEmpty else { return try PDFWork.open(currentData(), password: password) }
        stopEditing()
        waitForDraft()
        let pages = items.map(\.page)
        for (item, page) in zip(items, pages) { page?.removeAnnotation(item) }
        defer { for (item, page) in zip(items, pages) { page?.addAnnotation(item) } }
        return try DarkPage.withoutDark { try PDFWork.open(PDFWork.write(document), password: password) }
    }

    /// For every page, what was put there since the file was opened.
    private func placedItems() -> [[PlacedItem]] {
        (0..<pageCount).map { document.page(at: $0)?.annotations.compactMap { $0 as? PlacedItem } ?? [] }
    }

    /// Shows a changed version of the whole file, after arranging or cropping.
    /// `origins` says for each new page which old page it was, so that bookmarks and placed items can follow.
    /// `data` must come from a copy without the placed items. `first` runs just before the new version takes its place.
    @discardableResult
    func replace(with data: Data, page: Int? = nil, origins: [Int?]? = nil, keepsPlace: Bool = false, source: OriginalPage.Source? = nil, first: () -> Void = {}) -> Bool {
        guard let new = try? PDFWork.open(data, password: password) else { message = PDFProblem.unreadable.errorDescription; return false }
        // Before anything asks for a page, or the pages can't be shown dark or edited.
        new.delegate = helper
        let old = document
        for (index, origin) in (origins ?? Array(0..<new.pageCount)).enumerated() {
            guard let origin, let from = old.page(at: origin), let to = new.page(at: index) else { continue }
            // Writing a page moves its corner to zero.
            let a = from.bounds(for: .mediaBox).origin, b = to.bounds(for: .mediaBox).origin
            for case let item as PlacedItem in from.annotations { to.addAnnotation(item.twin(movedBy: CGPoint(x: b.x - a.x, y: b.y - a.y))) }
        }
        let place = page ?? pageIndex
        let oldMarks = bookmarks
        let newMarks = origins.map { origins in origins.indices.filter { place in origins[place].map(oldMarks.contains) ?? false } } ?? oldMarks
        let oldSource = self.source, newSource = source ?? origins.map { oldSource?.arranged($0) } ?? oldSource
        let show = { [weak self] (document: PDFDocument, index: Int, marks: [Int], source: OriginalPage.Source?) in
            guard let self else { return }
            self.speech.stop()
            self.closeSearch()
            self.library.update(self.recent.id) { $0.bookmarks = marks }
            self.document = document
            self.source = source
            self.prepare(document)
            self.pageIndex = min(index, max(0, document.pageCount - 1))
            self.screen?.showDocument(keepsPlace: keepsPlace)
        }
        first()
        let oldPage = pageIndex
        show(new, place, newMarks, newSource)
        record(isLarge: true, undo: { show(old, oldPage, oldMarks, oldSource) }, redo: { show(new, place, newMarks, newSource) })
        return true
    }

    /// Puts the changes in the file that is open, when it is one of the app's own. The window for a copy opens for a file
    /// from another place, and wherever writing over the file would lose something: a certificate, what another app did,
    /// or a password. A PDF can have two of those, and the app knows only the one that was typed.
    func saveNow() {
        settle { self.whenChecked {
            guard self.isChanged, self.mayReplace, self.isOurWriting || !self.document.isEncrypted else { self.sheet = .save; return }
            self.working { try await self.save(as: self.name, final: false, replacing: true) }
        } }
    }

    /// Opens the window for a copy.
    func saveCopy() { settle { self.whenChecked { self.sheet = .save } } }

    /// Goes on when it is known whether the file was signed with a certificate.
    private func whenChecked(_ action: @escaping () -> Void) {
        guard let check = certificateCheck else { action(); return }
        busy = true
        Task {
            await check.value
            busy = false
            action()
            closeIfAsked()
        }
    }

    /// Whether the person may choose to write over the file that is open.
    var mayReplace: Bool { isOwnFile && !hasCertificate && !changedElsewhere && (isOurWriting || PDFWork.mayChangeProtection(document)) }
    var mayLosePassword: Bool { document.isEncrypted && !isOurWriting }

    /// Saves in the app's folder: a copy, or over the file that is open when that is one of the app's own.
    /// The file is finished before anything in the app's folder changes. So a full device can't leave half of it, and
    /// nothing after that can fail.
    func save(as newName: String, final: Bool, replacing: Bool) async throws {
        isSaving = true
        defer { isSaving = false }
        stopEditing()
        // Without changes, the file is as somebody else made it, with their passwords.
        let mark = undoList.last?.id, isNew = final || mark != fileMark
        let copy = try await fileToSend(final: final, name: newName)
        do {
            let shown = final ? try PDFWork.open(Data(contentsOf: copy, options: .alwaysMapped), password: password) : nil
            let url: URL
            if replacing {
                // Making the PDF takes a while, and another app may have changed the file since the person chose.
                guard mayReplace, let own = library.url(for: recent) else {
                    AppFolders.removeWorkingFolder(of: copy)
                    sheet = .save
                    return
                }
                try library.replace(own, withCopyOf: copy)
                url = own
            } else {
                url = try library.save(copyOf: copy, name: newName)
            }
            nowShowing(url, copy: copy, mark: mark, isNew: isNew, document: shown)
            toast = replacing ? String(localized: "Saved") : String(localized: "Saved as \(url.lastPathComponent)")
        } catch {
            AppFolders.removeWorkingFolder(of: copy)
            throw error
        }
        if leaveAfterSaving {
            if isChanged { askBeforeLeaving = true } else { leave() }
            leaveAfterSaving = false
        }
    }

    /// `mark` is the last change that is in the file. `document` is the file itself, when it differs from what is on the screen.
    private func nowShowing(_ url: URL, copy: URL, mark: UUID?, isNew: Bool, document shown: PDFDocument?) {
        // The one before goes. Many saves of a large file would fill the device.
        saved = WorkingFiles([copy])
        forgetRecovered()
        let marks = bookmarks
        if let place = library.place(for: url) {
            let size = (try? FileManager.default.attributesOfItem(atPath: copy.path))?[.size] as? Int
            recent = library.opened(url, place: place, pageCount: pageCount, size: size ?? 0)
        }
        fileDate = dateOfOwnFile()
        library.update(recent.id) { $0.bookmarks = marks; $0.lastPage = self.pageIndex }
        Thumbnails.shared.store(document, for: recent.id, isSecret: password != nil)
        name = recent.name
        if let shown {
            document = shown
            prepare(shown)
            screen?.showDocument()
            undoList = []
            redoList = []
            undoCountAtToolStart = 0
        }
        fileMark = shown == nil ? mark : nil
        if isNew {
            isOurWriting = true
            hasCertificate = false
        }
        savedMark = fileMark
        isChanged = undoList.last?.id != savedMark
        if isChanged { draftSoon() } else { dropDraft() }
    }

    /// The person has their changes in a file now. Leaving no longer asks.
    func markSaved() {
        forgetRecovered()
        savedMark = undoList.last?.id
        isChanged = false
        dropDraft()
        if leaveAfterSaving {
            leaveAfterSaving = false
            leave()
        }
    }

    private func stopEditing() {
        screen?.view.endEditing(true)
        noteAnswers()
        deselect()
    }

    /// Puts the PDF as it is now in a file with the right name. Away from the screen, because a long file takes seconds.
    /// Until it is done, `waitForDraft` holds back every change.
    func fileToSend(final: Bool = false, name newName: String? = nil) async throws -> URL {
        stopEditing()
        let url = try AppFolders.newWorkingFolder().appendingPathComponent(FileNames.clean(newName ?? name))
        let document = document, password = password
        let known = !final && undoList.last?.id == fileMark ? savedFile : nil
        let work: @Sendable () -> Result<Void, Error> = {
            Result {
                try DarkPage.withoutDark {
                    if let known { try FileManager.default.copyItem(at: known, to: url) } else {
                        try (final ? PDFWork.flattened(document, password: password) : PDFWork.write(document)).write(to: url, options: .completeFileProtectionUntilFirstUserAuthentication)
                    }
                    AppFolders.protect(url)
                }
            }
        }
        // PDFKit fills in forms by itself, which nothing here can hold back. So a form is written at once.
        let result: Result<Void, Error> = hasForm ? Drafts.queue.sync(execute: work) : await withCheckedContinuation { next in
            Drafts.queue.async { next.resume(returning: work()) }
        }
        do { try result.get() } catch {
            AppFolders.removeWorkingFolder(of: url)
            throw error
        }
        return url
    }

    /// Asks for the name and the kind first.
    func share() { settle { self.sheet = .send(.pdf) } }

    func printIt() {
        guard mayPrint else { message = String(localized: "The owner of this PDF doesn't allow printing."); return }
        settle { self.working {
            // The printer gets a file without a password, or nothing comes out.
            let data = self.document.isEncrypted ? try PDFWork.unlockedForPrinting(self.workingCopy()) : try self.currentData()
            Printing.start(data, name: self.name) { [weak self] problem in self?.message = problem }
        } }
    }

    /// Shows that the app is busy before it starts something that may take long.
    func working(_ work: @escaping @MainActor () async throws -> Void) {
        busy = true
        Task {
            try? await Task.sleep(for: .milliseconds(60))
            do { try await work() } catch {
                leaveAfterSaving = false
                message = error.localizedDescription
            }
            busy = false
            closeIfAsked()
        }
    }

    // MARK: Leaving

    func close() {
        speech.stop()
        // The changes have to be in the PDF before the person is asked whether to save it.
        if let tool = editTool, !tool.allEdits.isEmpty, !busy { return finishTool { self.close() } }
        settle {
            self.rememberPlace()
            // Another app can hand over a file while this one is being saved.
            if self.isSaving { self.leaveAfterSaving = true } else if self.busy { self.closeWhenDone = true } else if self.isChanged { self.askBeforeLeaving = true } else { self.leave() }
        }
    }

    /// Somebody wanted to close the PDF while the app was busy with it.
    private func closeIfAsked() {
        guard closeWhenDone, !busy else { return }
        closeWhenDone = false
        guard message == nil else { return }
        // The question can open only after the window that just opened has closed.
        let hadSheet = sheet != nil
        sheet = nil
        DispatchQueue.main.asyncAfter(deadline: .now() + (hadSheet ? 0.6 : 0)) { self.close() }
    }

    // MARK: Reading aloud

    func readAloud() {
        guard mayCopy || document.allowsContentAccessibility else { message = PDFProblem.restricted.errorDescription; return }
        speech.start(document: document, page: pageIndex) { [weak self] page, range in
            guard let self, let page = self.document.page(at: page) else { return }
            guard let range, let words = page.selection(for: range) else { self.screen?.pdfView.highlightedSelections = nil; return }
            words.color = UIColor.systemYellow.withAlphaComponent(0.6)
            self.screen?.pdfView.highlightedSelections = [words]
            if self.screen?.pdfView.currentPage !== page { self.screen?.pdfView.go(to: page) }
        } failed: { [weak self] problem in
            self?.message = problem
        }
    }
}

extension PlacedItem {
    /// Page coordinates are sideways for an item that is turned a quarter.
    static func upright(_ size: CGSize, turn: Int) -> CGSize {
        turn % 180 == 0 ? size : CGSize(width: size.height, height: size.width)
    }

    /// The room that words need in another size. The lines break in the same places, unless they get too long for the page.
    func box(for text: String, fontSize size: CGFloat, on page: PDFPage) -> CGSize {
        let turn = self.turn
        let now = PlacedItem.upright(bounds.size, turn: turn).width, whole = PlacedItem.upright(page.bounds(for: .cropBox).size, turn: turn).width
        let width = min(now * size / max(fontSize, 1) * 1.02 + 3, whole)
        return PlacedItem.upright(PlacedItem.size(of: text, fontSize: size, within: width), turn: turn)
    }
}

extension PDFPage {
    /// Keeps a box on the part of the page that is shown.
    func keepInside(_ box: CGRect) -> CGRect {
        let room = bounds(for: .cropBox)
        var box = box
        box.origin.x = min(max(box.minX, room.minX), max(room.minX, room.maxX - box.width))
        box.origin.y = min(max(box.minY, room.minY), max(room.minY, room.maxY - box.height))
        return box
    }

    /// Moves a point as a person sees it, whichever way the page is turned.
    func move(_ point: CGPoint, right: CGFloat, up: CGFloat) -> CGPoint { point.moved(right: right, up: up, turn: rotation) }

    /// How wide a line can be that starts at a point. Near the edge it is half the page, and the text moves over.
    func room(from point: CGPoint, leftwards: Bool, turn: Int? = nil) -> CGFloat {
        let turn = turn ?? rotation
        let box = bounds(for: .cropBox), whole = PlacedItem.upright(box.size, turn: turn).width
        // One step along the line shows which way it runs on the page.
        let step = CGPoint.zero.moved(right: leftwards ? -1 : 1, up: 0, turn: turn)
        let left = step.x > 0 ? box.maxX - point.x : step.x < 0 ? point.x - box.minX : step.y > 0 ? box.maxY - point.y : point.y - box.minY
        return min(whole, max(left, whole / 2))
    }

    /// The middle of an item as parts of the page from 0 to 1, from the top left as shown.
    func shownPlace(_ item: PDFAnnotation) -> CGPoint {
        let box = bounds(for: .cropBox)
        let x = (item.bounds.midX - box.minX) / max(box.width, 1), y = (item.bounds.midY - box.minY) / max(box.height, 1)
        switch ((rotation % 360) + 360) % 360 {
        case 90: return CGPoint(x: y, y: x)
        case 180: return CGPoint(x: 1 - x, y: y)
        case 270: return CGPoint(x: 1 - y, y: 1 - x)
        default: return CGPoint(x: x, y: 1 - y)
        }
    }
}

extension CGPoint {
    /// Moves a point on a page that is shown turned clockwise.
    func moved(right: CGFloat, up: CGFloat, turn: Int) -> CGPoint {
        switch ((turn % 360) + 360) % 360 {
        case 90: return CGPoint(x: x - up, y: y + right)
        case 180: return CGPoint(x: x - right, y: y - up)
        case 270: return CGPoint(x: x + up, y: y - right)
        default: return CGPoint(x: x + right, y: y + up)
        }
    }
}

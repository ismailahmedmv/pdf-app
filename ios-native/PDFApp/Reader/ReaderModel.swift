import PDFKit
import SwiftUI

enum ReaderMode: Equatable {
    case reading, comment, highlight, draw, text, fill

    var title: String {
        switch self {
        case .reading: return ""
        case .comment: return "Comment"
        case .highlight: return "Highlight"
        case .draw: return "Draw"
        case .text: return "Text"
        case .fill: return "Fill in and sign"
        }
    }

    var placesItems: Bool { self == .text || self == .fill }
}

enum FillTool: String, CaseIterable, Identifiable {
    case text, tick, cross, dot, date, signature
    var id: String { rawValue }

    var name: String {
        switch self {
        case .text: return "Text"
        case .tick: return "Tick"
        case .cross: return "Cross"
        case .dot: return "Dot"
        case .date: return "Date"
        case .signature: return "Sign"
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
    case allTools
    case save
    case share([Any])
    /// `savesDocument` is false for pictures and text, which don't keep the person's changes.
    case elsewhere([URL], savesDocument: Bool)
    case password
    case smaller
    case export

    var id: String {
        switch self {
        case .newNote: return "newNote"
        case .comment(let entry): return "comment\(entry.id.hashValue)"
        case .newText: return "newText"
        case .editText: return "editText"
        case .signature: return "signature"
        case .panel: return "panel"
        case .allTools: return "allTools"
        case .save: return "save"
        case .share: return "share"
        case .elsewhere: return "elsewhere"
        case .password: return "password"
        case .smaller: return "smaller"
        case .export: return "export"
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
        case .continuous: return "Continuous"
        case .single: return "One page at a time"
        case .two: return "Two pages"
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
    private var savedFile: URL
    /// Kept in memory only, to read the changed file again after arranging.
    private(set) var password: String?
    private let helper = DocumentHelper()

    // MARK: The screen

    @Published var mode = ReaderMode.reading { didSet { if mode != oldValue { modeChanged(from: oldValue) } } }
    @Published var barsShown = true
    @Published var sheet: ReaderSheet?
    @Published var cover: ReaderCover?
    @Published var panel: PanelTab = .contents
    @Published var sidePanelShown = false
    @Published var allToolsShown = false
    @Published var message: String?
    @Published var toast: String?
    @Published var askBeforeLeaving = false
    @Published var askForPage = false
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
    @Published var ink = UIColor.black { didSet { if ink != oldValue { recolorSelected() } } }
    @Published var fontSize: CGFloat = 14
    @Published var fillTool = FillTool.text
    @Published var selected: PlacedItem?
    @Published private(set) var signature: UIImage?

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
    /// Whether the PDF was signed with a certificate, which any change breaks.
    @Published private(set) var hasCertificate = false
    private var warnedAboutCertificate = false
    /// Goes up with every change, so that lists of comments are made again.
    @Published private(set) var revision = 0
    private var answers: [FieldPlace: String] = [:]
    /// The fields that the file came with. PDFKit adds others by itself where it sees an empty line.
    private var ownFields: Set<FieldPlace> = []
    private var undoCountAtToolStart = 0

    // MARK: Search

    @Published var searching = false
    @Published var query = ""
    @Published private(set) var matches: [PDFSelection] = []
    @Published private(set) var matchIndex = 0
    @Published private(set) var searchRunning = false
    @Published private(set) var searchedFor: String?

    init(document: PDFDocument, file: URL, recent: RecentFile, password: String?, library: Library) {
        self.document = document
        self.name = recent.name
        self.recent = recent
        self.savedFile = file
        self.password = password
        self.library = library
        layout = PageLayout(rawValue: UserDefaults.standard.string(forKey: "layout") ?? "") ?? .continuous
        dark = UserDefaults.standard.bool(forKey: "darkPages")
        pageIndex = min(recent.lastPage, max(0, document.pageCount - 1))
        signature = SignatureStore.load()
        DarkPage.isOn = dark
        prepare(document)
        Task { [weak self] in
            let found = await Task.detached(priority: .utility) { PDFWork.hasCertificate(file) }.value
            self?.hasCertificate = found
        }
        NotificationCenter.default.addObserver(self, selector: #selector(editingEnded), name: UITextField.textDidEndEditingNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(editingEnded), name: UITextView.textDidEndEditingNotification, object: nil)
    }

    private func prepare(_ document: PDFDocument) {
        document.delegate = helper
        helper.found = { [weak self] selection in self?.addMatch(selection) }
        helper.finished = { [weak self] in self?.searchRunning = false }
        answers = readAnswers()
        ownFields = Set(answers.keys)
    }

    var pageCount: Int { document.pageCount }
    /// Inside a tool, only what was done with that tool.
    var canUndo: Bool { mode == .reading ? !undoList.isEmpty : toolHasWork }
    var canRedo: Bool { !redoList.isEmpty }
    /// Whether the file is one of the app's own, so that it may be replaced when the person asks for it.
    var isOwnFile: Bool { if case .own = recent.place { return true } else { return false } }

    // MARK: Permissions set by the owner of the file

    var mayComment: Bool { document.allowsCommenting }
    var mayFill: Bool { document.allowsFormFieldEntry || document.allowsCommenting }
    var mayArrange: Bool { document.allowsDocumentAssembly }
    var mayChange: Bool { document.allowsDocumentChanges }
    var mayCopy: Bool { document.allowsCopying }
    var mayPrint: Bool { document.allowsPrinting }

    func start(_ mode: ReaderMode) {
        guard mode == .fill ? mayFill : mayComment else { message = PDFProblem.restricted.errorDescription; return }
        allToolsShown = false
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
            message = "This PDF was signed with a certificate. A changed copy no longer counts as signed. The original stays as it is."
        }
    }

    private func modeChanged(from old: ReaderMode) {
        deselect()
        rubbing = false
        noteAnswers()
        if old == .reading { undoCountAtToolStart = undoList.count }
        screen?.applyMode()
    }

    /// Whether anything was done since the tool was opened.
    var toolHasWork: Bool { undoList.count > undoCountAtToolStart }

    func undoToolWork() {
        noteAnswers()
        while toolHasWork { undo() }
    }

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
        let page = index ?? pageIndex
        library.update(recent.id) { entry in
            if let place = entry.bookmarks.firstIndex(of: page) { entry.bookmarks.remove(at: place) } else {
                entry.bookmarks.append(page)
                entry.bookmarks.sort()
            }
        }
        objectWillChange.send()
    }

    func toggleStar() {
        library.update(recent.id) { $0.starred.toggle() }
        objectWillChange.send()
    }

    // MARK: Changes and undo

    private func record(isLarge: Bool = false, undo: @escaping () -> Void, redo: @escaping () -> Void) {
        undoList.append(Change(isLarge: isLarge, undo: undo, redo: redo))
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
    }

    private func touched() {
        isChanged = undoList.last?.id != savedMark
        revision += 1
    }

    func undo() {
        noteAnswers()
        deselect()
        guard let change = undoList.popLast() else { return }
        change.undo()
        redoList.append(change)
        touched()
    }

    func redo() {
        deselect()
        guard let change = redoList.popLast() else { return }
        change.redo()
        undoList.append(change)
        touched()
    }

    func add(_ annotations: [(PDFPage, PDFAnnotation)]) {
        guard !annotations.isEmpty else { return }
        let put = { annotations.forEach { $0.0.addAnnotation($0.1) } }
        put()
        record(undo: { annotations.forEach { $0.0.removeAnnotation($0.1) } }, redo: put)
    }

    func remove(_ annotation: PDFAnnotation) {
        guard let page = annotation.page else { return }
        if selected === annotation { selected = nil }
        page.removeAnnotation(annotation)
        record(undo: { page.addAnnotation(annotation) }, redo: { page.removeAnnotation(annotation) })
    }

    /// Changes something about an annotation, then draws its page again.
    private func change(_ annotation: PDFAnnotation, _ redo: @escaping () -> Void, undo: @escaping () -> Void) {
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

    func rub(at point: CGPoint, on page: PDFPage) {
        let reach = max(8, penWidth)
        guard let hit = page.annotations.reversed().first(where: { Comments.drawing($0, isNear: point, within: reach) }) else { return }
        remove(hit)
    }

    // MARK: Placed items

    func place(_ content: PlacedContent, at spot: Spot) {
        var size: CGSize
        switch content {
        case .text(let text): size = PlacedItem.size(of: text, fontSize: fontSize)
        case .picture(let picture):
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
        size = PlacedItem.upright(size, on: spot.page)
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
            if let signature { place(.picture(signature), at: spot) } else { sheet = .signature(spot) }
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
            let box = PlacedItem.upright(PlacedItem.size(of: text, fontSize: size), on: page)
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
        let box = PlacedItem.upright(PlacedItem.size(of: text, fontSize: item.fontSize), on: page)
        // The first letter stays where it is. Growing takes half the difference from the middle.
        let oldSize = PlacedItem.upright(oldBounds.size, on: page), newSize = PlacedItem.upright(box, on: page)
        let shift = (newSize.width - oldSize.width) / 2
        let center = page.move(CGPoint(x: oldBounds.midX, y: oldBounds.midY), right: text.isRightToLeft ? -shift : shift,
                               up: (oldSize.height - newSize.height) / 2)
        let bounds = page.keepInside(CGRect(x: center.x - box.width / 2, y: center.y - box.height / 2, width: box.width, height: box.height))
        change(item, { item.content = .text(text); item.contents = text; item.bounds = bounds },
               undo: { item.content = .text(old); item.contents = old; item.bounds = oldBounds })
    }

    private func recolorSelected() {
        guard let item = selected, item.ink != ink else { return }
        if case .picture = item.content { return }
        let old = item.ink, new = ink
        change(item, { item.ink = new }, undo: { item.ink = old })
    }

    func keep(signature picture: UIImage, remember: Bool) {
        signature = picture
        guard remember else { return }
        do { try SignatureStore.save(picture) } catch { message = "The signature works now, but it couldn't be kept for next time." }
    }

    func forgetSignature() {
        SignatureStore.remove()
        signature = nil
    }

    // MARK: Form answers

    private func fields() -> [PDFAnnotation] {
        (0..<document.pageCount).flatMap { document.page(at: $0)?.annotations ?? [] }.filter { $0.type == "Widget" }
    }

    /// PDFKit can swap the objects of a page for new ones, so a field is known by where it is.
    private struct FieldPlace: Hashable {
        let page: Int
        let x: Int, y: Int, width: Int, height: Int
    }

    private func place(of field: PDFAnnotation) -> FieldPlace {
        let box = field.bounds
        let page = field.page.map { document.index(for: $0) } ?? -1
        return FieldPlace(page: page, x: Int(box.minX.rounded()), y: Int(box.minY.rounded()),
                          width: Int(box.width.rounded()), height: Int(box.height.rounded()))
    }

    func isOwnField(_ annotation: PDFAnnotation) -> Bool {
        annotation.type == "Widget" && ownFields.contains(place(of: annotation))
    }

    var hasForm: Bool { !ownFields.isEmpty }

    private func answer(_ field: PDFAnnotation) -> String {
        field.widgetFieldType == .button ? "\(field.buttonWidgetState.rawValue)" : field.widgetStringValue ?? ""
    }

    private func readAnswers() -> [FieldPlace: String] {
        // Looking at every page takes time in long files, so ask first whether there is a form at all.
        var form: CGPDFDictionaryRef?
        guard let catalog = document.documentRef?.catalog, CGPDFDictionaryGetDictionary(catalog, "AcroForm", &form) else { return [:] }
        return Dictionary(fields().map { (place(of: $0), answer($0)) }, uniquingKeysWith: { first, _ in first })
    }

    /// PDFKit writes an answer just after its box closes or is ticked.
    @objc func editingEnded() {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) { [weak self] in self?.noteAnswers() }
    }

    /// Lets PDFKit finish the answer that is being typed, then goes on.
    func settle(_ action: @escaping () -> Void) {
        let typing = screen?.view.endEditing(true) ?? false
        deselect()
        guard typing else { noteAnswers(); action(); return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { [weak self] in
            self?.noteAnswers()
            action()
        }
    }

    /// PDFKit fills in forms by itself. This finds what changed, so that it can be undone and saved.
    func noteAnswers() {
        // Without a form of its own, a file only has answers where PDFKit made a field for the person.
        let places = hasForm ? fields() : (screen?.pdfView.visiblePages ?? []).flatMap(\.annotations).filter { $0.type == "Widget" }
        var changed: [(PDFAnnotation, String, String)] = []
        var seen = Set<FieldPlace>()
        for field in places {
            let key = place(of: field), now = answer(field)
            guard seen.insert(key).inserted else { continue }
            let before = answers[key] ?? (field.widgetFieldType == .button ? "\(PDFWidgetCellState.offState.rawValue)" : "")
            if before != now {
                changed.append((field, before, now))
                answers[key] = now
            }
        }
        guard !changed.isEmpty else { return }
        let put = { [weak self] (pick: @escaping ((PDFAnnotation, String, String)) -> String) in
            for item in changed {
                guard let self else { return }
                let value = pick(item), key = self.place(of: item.0)
                let field = item.0.page?.annotations.first { $0.type == "Widget" && self.place(of: $0) == key } ?? item.0
                if field.widgetFieldType == .button {
                    field.buttonWidgetState = PDFWidgetCellState(rawValue: Int(value) ?? 0) ?? .offState
                } else {
                    field.widgetStringValue = value
                }
                self.answers[key] = value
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
        screen?.pdfView.highlightedSelections = nil
        let text = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { searchRunning = false; return }
        searchRunning = true
        document.beginFindString(text, withOptions: [.caseInsensitive, .diacriticInsensitive])
    }

    private func addMatch(_ selection: PDFSelection) {
        guard searching, matches.count < 5000 else { return }
        selection.color = UIColor.systemYellow.withAlphaComponent(0.5)
        matches.append(selection)
        if matches.count == 1 { showMatch(0) } else if matches.count % 20 == 0 || matches.count < 20 {
            screen?.pdfView.highlightedSelections = matches
        }
    }

    func showMatch(_ index: Int) {
        guard !matches.isEmpty else { return }
        matchIndex = (index + matches.count) % matches.count
        for (place, match) in matches.enumerated() {
            match.color = place == matchIndex ? UIColor.systemOrange.withAlphaComponent(0.7) : UIColor.systemYellow.withAlphaComponent(0.5)
        }
        screen?.pdfView.highlightedSelections = matches
        screen?.pdfView.go(to: matches[matchIndex])
    }

    func closeSearch() {
        guard searching else { return }
        searching = false
        document.cancelFindString()
        query = ""
        matches = []
        searchRunning = false
        screen?.pdfView.highlightedSelections = nil
    }

    // MARK: Making files

    /// The PDF as it is now. `final` makes answers and comments part of the page.
    func currentData(final: Bool = false) throws -> Data {
        screen?.view.endEditing(true)
        noteAnswers()
        deselect()
        return try DarkPage.withoutDark {
            if final { return try PDFWork.flattened(document, password: password) }
            if undoList.last?.id == fileMark { return try Data(contentsOf: savedFile, options: .mappedIfSafe) }
            return try PDFWork.write(document)
        }
    }

    /// A separate copy to work on, so that the open document stays as it is.
    func workingCopy() throws -> PDFDocument { try PDFWork.open(currentData(), password: password) }

    /// Shows a changed version of the whole file, after arranging or cropping.
    /// `origins` says for each new page which old page it was, so that bookmarks can follow.
    func replace(with data: Data, page: Int? = nil, origins: [Int?]? = nil) {
        guard let new = try? PDFWork.open(data, password: password) else { message = PDFProblem.unreadable.errorDescription; return }
        let old = document
        let place = page ?? pageIndex
        let oldMarks = bookmarks
        let newMarks = origins.map { origins in origins.indices.filter { place in origins[place].map(oldMarks.contains) ?? false } } ?? oldMarks
        let show = { [weak self] (document: PDFDocument, index: Int, marks: [Int]) in
            guard let self else { return }
            self.speech.stop()
            self.closeSearch()
            self.library.update(self.recent.id) { $0.bookmarks = marks }
            self.document = document
            self.prepare(document)
            self.pageIndex = min(index, max(0, document.pageCount - 1))
            self.screen?.showDocument()
        }
        let oldPage = pageIndex
        show(new, place, newMarks)
        record(isLarge: true, undo: { show(old, oldPage, oldMarks) }, redo: { show(new, place, newMarks) })
    }

    /// Saves in the app's folder. The original stays as it was, unless the person chose to replace it.
    func save(as newName: String, final: Bool, replacing: Bool) {
        attempt(leaving: true) {
            let data = try self.currentData(final: final)
            let url: URL
            if replacing, let own = self.library.url(for: self.recent), self.isOwnFile {
                try data.write(to: own, options: .atomic)
                self.library.refresh()
                url = own
            } else {
                url = try self.library.save(data, name: newName)
            }
            try self.nowShowing(url, data: data, reload: final)
            self.toast = "Saved as \(url.lastPathComponent)"
        }
    }

    private func nowShowing(_ url: URL, data: Data, reload: Bool) throws {
        let copy = try AppFolders.newWorkingFolder().appendingPathComponent(url.lastPathComponent)
        try data.write(to: copy)
        savedFile = copy
        let marks = bookmarks
        guard let place = library.place(for: url) else { return }
        recent = library.opened(url, place: place, pageCount: pageCount, size: data.count)
        library.update(recent.id) { $0.bookmarks = marks; $0.lastPage = self.pageIndex }
        Thumbnails.shared.store(document, for: recent.id, isSecret: password != nil)
        name = recent.name
        if reload {
            document = try PDFWork.open(data, password: password)
            prepare(document)
            screen?.showDocument()
            undoList = []
            redoList = []
            undoCountAtToolStart = 0
        }
        fileMark = undoList.last?.id
        hasCertificate = hasCertificate && !isChanged
        markSaved()
    }

    /// The person has their changes in a file now. Leaving no longer asks.
    func markSaved() {
        savedMark = undoList.last?.id
        isChanged = false
        if leaveAfterSaving {
            leaveAfterSaving = false
            leave()
        }
    }

    /// Puts the current PDF in a file with the right name, for sharing.
    func fileToSend(final: Bool = false, name newName: String? = nil) throws -> URL {
        let url = try AppFolders.newWorkingFolder().appendingPathComponent(FileNames.clean(newName ?? name))
        try currentData(final: final).write(to: url)
        return url
    }

    func share() { settle { self.working { self.sheet = .share([try self.fileToSend()]) } } }

    func printIt() {
        guard mayPrint else { message = "The owner of this PDF doesn't allow printing."; return }
        settle { self.working {
            // The printer gets a file without a password, or nothing comes out.
            let data = self.document.isEncrypted ? try PDFWork.unlockedForPrinting(self.workingCopy()) : try self.currentData()
            Printing.start(data, name: self.name) { [weak self] problem in self?.message = problem }
        } }
    }

    func attempt(leaving: Bool = false, _ work: () throws -> Void) {
        do { try work() } catch {
            if leaving { leaveAfterSaving = false }
            message = error.localizedDescription
        }
    }

    /// Shows that the app is busy before it starts something that may take long.
    func working(_ work: @escaping () throws -> Void) {
        busy = true
        Task {
            try? await Task.sleep(for: .milliseconds(60))
            attempt(leaving: true, work)
            busy = false
        }
    }

    // MARK: Leaving

    func close() {
        speech.stop()
        settle {
            self.rememberPlace()
            if self.isChanged { self.askBeforeLeaving = true } else { self.leave() }
        }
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
    /// Page coordinates are sideways on a page that is turned a quarter.
    static func upright(_ size: CGSize, on page: PDFPage) -> CGSize {
        page.rotation % 180 == 0 ? size : CGSize(width: size.height, height: size.width)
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
    func move(_ point: CGPoint, right: CGFloat, up: CGFloat) -> CGPoint {
        switch ((rotation % 360) + 360) % 360 {
        case 90: return CGPoint(x: point.x - up, y: point.y + right)
        case 180: return CGPoint(x: point.x - right, y: point.y - up)
        case 270: return CGPoint(x: point.x + up, y: point.y - right)
        default: return CGPoint(x: point.x + right, y: point.y + up)
        }
    }
}

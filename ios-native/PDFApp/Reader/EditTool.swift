import PDFKit
import SwiftUI

/// The tool for words and pictures that are part of the pages. What it changes shows at once, and `finish` makes one
/// new version of the PDF from all of it.
@MainActor
final class EditTool: ObservableObject {
    /// The line in which the person types.
    struct Typing: Equatable {
        var page: Int
        /// The line before, which is off the page while the person types.
        var old: EditLine
        var now: EditLine
        /// The last words that had room. Letters that a keyboard still puts together can be longer for a moment.
        var settled: String
        /// Where the finger was, from 0 to 1 along the line.
        var cursor: CGFloat
        /// Another look means nothing while nobody knows the words. The line must not go for it.
        var isChanged: Bool { now.text != old.text || !now.text.isEmpty && (now.face != old.face || now.wanted != old.wanted) }
    }

    private unowned let model: ReaderModel
    private var editor: PageEditor?
    private let document: PDFDocument
    private let queue = DispatchQueue(label: "edit", qos: .userInitiated)
    @Published private(set) var pages: [Int: EditablePage] = [:]
    @Published private(set) var edits: [Int: PageEdit] = [:]
    @Published private(set) var typing: Typing?
    @Published private(set) var picture: (page: Int, picture: EditPicture)?
    private var reading = Set<Int>()
    /// The last changes of each page that could be shown, and the steps since then.
    private var good: [Int: PageEdit] = [:]
    private var steps: [Int: [UUID]] = [:]
    /// Counts what was asked to be drawn for each page, so that only the newest is shown.
    private var rounds: [Int: Int] = [:]
    private var isClosed = false

    init(model: ReaderModel) {
        self.model = model
        document = model.document
    }

    /// Reads the PDF, away from the screen. `copy` is a copy to keep.
    func open(_ copy: PDFDocument) async throws {
        let queue = queue, source = model.source
        editor = try await withCheckedThrowingContinuation { next in queue.async { next.resume(with: Result { try PageEditor(copy, source: source) }) } }
    }

    // MARK: What is on the pages

    /// Asks for the lines of a page when they aren't known yet.
    func page(_ index: Int) -> EditablePage? {
        if let page = pages[index] { return page }
        guard let editor, reading.insert(index).inserted else { return nil }
        queue.async { [weak self] in
            let page = editor.page(index)
            DispatchQueue.main.async { self?.pages[index] = page }
            // Before the person has typed anything that couldn't be kept.
            guard self != nil, !page.lines.isEmpty || !page.pictures.isEmpty, !editor.canChange(index) else { return }
            DispatchQueue.main.async { self?.refuse(index) }
        }
        return nil
    }

    private func refuse(_ index: Int) {
        guard !isClosed, edits[index] == nil, let page = pages[index] else { return }
        if typing?.page == index { cancelTyping() }
        if picture?.page == index { picture = nil }
        pages[index] = EditablePage(lines: [], pictures: [], isScan: false, room: page.room, isKnown: false)
    }

    func lines(_ index: Int) -> [EditLine] {
        let edit = edits[index] ?? PageEdit()
        let all = (page(index)?.lines ?? []).filter { !edit.goneLines.contains($0.number ?? -1) && !edit.gonePictures.contains($0.picture ?? -1) } + edit.added
        return all.filter { !(typing?.page == index && typing?.old.id == $0.id) }
    }

    func pictures(_ index: Int) -> [EditPicture] {
        (page(index)?.pictures ?? []).filter { !(edits[index]?.gonePictures.contains($0.id) ?? false) }
    }

    /// From the coordinates of the copy to those of the page on the screen.
    func shift(_ index: Int) -> CGPoint {
        guard let editor, let corner = document.page(at: index)?.bounds(for: .mediaBox).origin else { return .zero }
        let copy = editor.corner(index)
        return CGPoint(x: corner.x - copy.x, y: corner.y - copy.y)
    }

    // MARK: Tapping and typing

    func tap(_ spot: Spot) {
        let index = document.index(for: spot.page), shift = shift(index)
        let point = CGPoint(x: spot.point.x - shift.x, y: spot.point.y - shift.y)
        finishTyping()
        picture = nil
        func distance(_ box: CGRect) -> CGFloat {
            hypot(max(box.minX - point.x, 0, point.x - box.maxX), max(box.minY - point.y, 0, point.y - box.maxY))
        }
        if let line = lines(index).filter({ distance($0.box) < 8 }).min(by: { distance($0.box) < distance($1.box) }) {
            let across = line.turn % 180 == 0 ? point.x - line.start.x : point.y - line.start.y
            edit(line, page: index, cursor: min(max(abs(across) / max(line.length, 1), 0), 1))
        } else if let hit = pictures(index).last(where: { $0.box.contains(point) }) {
            picture = (index, hit)
        } else if let reason = reason(at: point, spot, index) { model.toast = reason }
    }

    /// Why a tap there changes nothing, when the person could expect that it does. Nil where there is nothing.
    private func reason(at point: CGPoint, _ spot: Spot, _ index: Int) -> String? {
        guard let page = pages[index] else { return nil }
        if let problem = page.problem { return problem }
        // Words that the person has just deleted are still in the PDF.
        guard !page.lines.contains(where: { $0.box.insetBy(dx: -8, dy: -8).contains(point) }), spot.page.annotation(at: spot.point) == nil else { return nil }
        let isOther = page.others.contains { $0.box.insetBy(dx: -4, dy: -4).contains(point) }
        // The words of a picture that went are still in the PDF too.
        let isGone = page.pictures.contains { edits[index]?.gonePictures.contains($0.id) == true && $0.box.contains(point) }
        guard isOther || !isGone && spot.page.selectionForWord(at: spot.point).map({ $0.string?.isEmpty == false && $0.bounds(for: spot.page).insetBy(dx: -2, dy: -2).contains(spot.point) }) == true else { return nil }
        return String(localized: "These words can't be edited. They are in the file in a way that the app can't change.")
    }

    func edit(_ line: EditLine, page: Int, cursor: CGFloat? = nil) {
        finishTyping()
        picture = nil
        let now = line.with(line.text, face: line.face, wanted: line.wanted, on: room(line, page))
        typing = Typing(page: page, old: line, now: now, settled: line.text, cursor: cursor ?? (line.isLeftwards ? 0 : 1))
        show(page)
    }

    /// Up to the next line beside it, a picture, or the edge of the page.
    private func room(_ line: EditLine, _ page: Int) -> CGRect {
        guard let known = pages[page] else { return .infinite }
        let (words, pictures) = beside(line, page)
        return line.room(beside: words, pictures, in: known.room)
    }

    private func beside(_ line: EditLine, _ page: Int) -> ([EditLine], [CGRect]) {
        (lines(page).filter { $0.id != line.id } + (pages[page]?.others ?? []), pictures(page).map(\.box))
    }

    /// What the line in which the person types has met.
    var meets: EditLine.Meets {
        guard let typing, let known = pages[typing.page] else { return .nothing }
        let (words, pictures) = beside(typing.old, typing.page)
        return typing.now.meets(words, pictures, rules: known.rules, in: known.room, since: typing.old)
    }

    func choose(_ hit: EditPicture, page: Int) {
        finishTyping()
        picture = (page, hit)
    }

    /// Without room for so many words, the line stays as it was. A keyboard can still be putting its letters together.
    func write(_ text: String, isOpen: Bool = false) {
        let fits = isOpen || hasRoom(for: text)
        retype { $0.text = fits ? text : typing?.settled ?? text }
        if !isOpen { typing?.settled = typing?.now.text ?? "" }
    }

    /// Whether these words can still be read on this line. If not, the person is told.
    func hasRoom(for text: String) -> Bool {
        guard let typing, text.count > typing.settled.count else { return true }
        let line = typing.old.with(text, face: typing.now.face, wanted: typing.now.wanted, on: room(typing.old, typing.page))
        guard !line.hasRoom(from: typing.old) else { return true }
        model.toast = String(localized: "That text is too long for this line, so it was not added.")
        return false
    }
    func set(face: TextFace) { retype { $0.face = face } }
    func set(size: CGFloat) { retype { $0.wanted = min(144, max(4, size)) } }

    private func retype(_ change: (inout EditLine) -> Void) {
        guard var typing else { return }
        var wish = typing.now
        change(&wish)
        guard wish != typing.now else { return }
        typing.now = typing.old.with(wish.text, face: wish.face, wanted: wish.wanted, on: room(typing.old, typing.page))
        self.typing = typing
        setDraft()
        model.draftSoon()
    }

    /// Everything that was changed, with the line that is still being typed.
    var allEdits: [Int: PageEdit] {
        guard let typing, typing.isChanged else { return edits }
        return edits.merging([typing.page: edited(typing)]) { $1 }
    }

    private func edited(_ typing: Typing) -> PageEdit {
        var edit = without(typing.old, on: typing.page)
        if !typing.now.text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { edit.added.append(typing.now) }
        return edit
    }

    /// Keeps what was typed. Without words, the line is gone.
    func finishTyping() {
        // Letters that a keyboard was still putting together may not fit.
        if let typing, typing.now.text != typing.settled { write(typing.now.text) }
        guard let typing else { return }
        self.typing = nil
        guard typing.isChanged else { return show(typing.page) }
        apply(edited(typing), to: typing.page)
    }

    func cancelTyping() {
        guard let typing else { return }
        self.typing = nil
        setDraft()
        show(typing.page)
    }

    func deleteLine() {
        guard let typing else { return }
        self.typing = nil
        apply(without(typing.old, on: typing.page), to: typing.page)
    }

    func deletePicture() {
        guard let picture else { return }
        self.picture = nil
        var edit = edits[picture.page] ?? PageEdit()
        edit.gonePictures.insert(picture.picture.id)
        apply(edit, to: picture.page)
    }

    func unchoose() { picture = nil }

    private func without(_ line: EditLine, on page: Int) -> PageEdit {
        var edit = edits[page] ?? PageEdit()
        if let number = line.number {
            edit.goneLines.insert(number)
            edit.starts[number] = line.start
        } else if let picture = line.picture {
            edit.gonePictures.insert(picture)
            edit.pictureStarts[picture] = line.start
        } else { edit.added.removeAll { $0.id == line.id } }
        return edit
    }

    private func apply(_ edit: PageEdit, to page: Int) {
        let old = edits[page] ?? PageEdit()
        guard edit != old else { return show(page) }
        let put = { [weak self] (edit: PageEdit) in
            guard let self else { return }
            self.typing = nil
            self.picture = nil
            self.edits[page] = edit.isEmpty ? nil : edit
            self.setDraft()
            self.show(page)
        }
        put(edit)
        steps[page, default: []].append(model.record(undo: { put(old) }, redo: { put(edit) }))
    }

    // MARK: Showing and keeping

    private func show(_ index: Int) {
        guard let editor, let page = document.page(at: index) as? DarkPage else { return }
        var edit = edits[index] ?? PageEdit()
        if let typing, typing.page == index { edit = without(typing.old, on: index) }
        let round = (rounds[index] ?? 0) + 1
        rounds[index] = round
        queue.async { [weak self] in
            let result = Result { edit.isEmpty ? nil : try editor.preview(index, edit) }
            DispatchQueue.main.async {
                guard let self, !self.isClosed, self.rounds[index] == round else { return }
                switch result {
                case .success(let new):
                    if self.typing?.page != index {
                        self.good[index] = edit
                        self.steps[index] = nil
                    }
                    guard new != nil || page.standIn != nil else { return }
                    page.standIn = new
                    self.model.screen?.redraw(page)
                case .failure:
                    // Back to what the page shows, so that nothing is kept that says otherwise.
                    if self.typing?.page == index { self.typing = nil }
                    if let steps = self.steps.removeValue(forKey: index) {
                        self.edits[index] = self.good[index].flatMap { $0.isEmpty ? nil : $0 }
                        self.setDraft()
                        self.model.forget(steps)
                    }
                    self.show(index)
                    self.model.message = String(localized: "This line or picture can't be changed. The rest of the page would move.")
                }
            }
        }
    }

    /// Unfinished work is kept as if the person tapped Done now.
    private func setDraft() {
        let edits = allEdits, source = model.source
        model.coverDraft = edits.isEmpty ? nil : { copy in try PageEditor(copy, source: source).finished(edits, like: copy) }
    }

    /// The PDF with everything that was changed, and what is still known about its letters.
    func finished() async throws -> (Data, OriginalPage.Source?) {
        guard let editor else { throw PDFProblem.cannotWrite }
        let edits = edits, document = document, queue = queue
        return try await withCheckedThrowingContinuation { next in queue.async { next.resume(with: Result { (try editor.finished(edits, like: document), editor.source(after: edits)) }) } }
    }

    func close() {
        isClosed = true
        typing = nil
        picture = nil
        for index in 0..<document.pageCount {
            guard let page = document.page(at: index) as? DarkPage, page.standIn != nil else { continue }
            page.standIn = nil
            if model.document === document { model.screen?.redraw(page) }
        }
    }
}

extension EditablePage {
    /// Why nothing on this page can be edited, or nil when something can.
    var problem: String? {
        guard lines.isEmpty, pictures.isEmpty else { return nil }
        if !isKnown { return String(localized: "This page can't be edited. It is built in a way that the app doesn't know.") }
        return isScan ? String(localized: "This page is a scan. Its words are part of one picture, so you can't edit them.") : String(localized: "There is nothing on this page that the app can edit.")
    }
}

import PDFKit
import PhotosUI
import SwiftUI
import UniformTypeIdentifiers

/// The order of the pages, what is chosen, and undo. No screen code, so it can be tested.
struct ArrangeModel {
    struct Page: Identifiable, Equatable {
        let id: UUID
        let file: Int
        let index: Int
        var turn = 0
    }

    private(set) var pages: [Page]
    var chosen: Set<UUID> = []
    private var past: [[Page]] = []
    private var future: [[Page]] = []
    private let start: [Page]

    init(pageCount: Int) {
        pages = (0..<pageCount).map { Page(id: UUID(), file: 0, index: $0) }
        start = pages
    }

    var isChanged: Bool { pages != start }
    var canUndo: Bool { !past.isEmpty }
    var canRedo: Bool { !future.isEmpty }
    var sources: [PageSource] { pages.map { PageSource(file: $0.file, page: $0.index, turn: $0.turn) } }
    /// In page order, whatever the order they were tapped in.
    var chosenPlaces: [Int] { pages.indices.filter { chosen.contains(pages[$0].id) } }

    private mutating func change(_ work: (inout [Page]) -> Void) {
        var next = pages
        work(&next)
        guard next != pages else { return }
        past.append(pages)
        future = []
        pages = next
        tidy()
    }

    private mutating func tidy() { chosen.formIntersection(pages.map(\.id)) }

    mutating func undo() {
        guard let last = past.popLast() else { return }
        future.append(pages)
        pages = last
        tidy()
    }

    mutating func redo() {
        guard let next = future.popLast() else { return }
        past.append(pages)
        pages = next
        tidy()
    }

    mutating func toggle(_ id: UUID) { if chosen.remove(id) == nil { chosen.insert(id) } }
    mutating func chooseAll() { chosen = chosen.count == pages.count ? [] : Set(pages.map(\.id)) }

    mutating func turn(_ degrees: Int) {
        let chosen = chosen
        change { pages in
            for index in pages.indices where chosen.contains(pages[index].id) {
                pages[index].turn = (pages[index].turn + degrees + 360) % 360
            }
        }
    }

    mutating func delete() {
        let chosen = chosen
        change { $0.removeAll { chosen.contains($0.id) } }
    }

    /// Moves a page, or all chosen pages when it is one of them, to where another page is.
    mutating func move(_ id: UUID, onto target: UUID) {
        let group = chosen.contains(id) ? chosen : [id]
        guard !group.contains(target) else { return }
        change { pages in
            guard let from = pages.firstIndex(where: { $0.id == id }), let to = pages.firstIndex(where: { $0.id == target }) else { return }
            let moving = pages.filter { group.contains($0.id) }
            pages.removeAll { group.contains($0.id) }
            guard let place = pages.firstIndex(where: { $0.id == target }) else { return }
            pages.insert(contentsOf: moving, at: from < to ? place + 1 : place)
        }
    }

    mutating func step(_ id: UUID, by offset: Int) {
        change { pages in
            guard let from = pages.firstIndex(where: { $0.id == id }) else { return }
            let to = min(max(from + offset, 0), pages.count - 1)
            pages.insert(pages.remove(at: from), at: to)
        }
    }

    /// New pages go after the last chosen page, or at the end.
    mutating func add(file: Int, pageCount: Int) {
        let place = chosenPlaces.last.map { $0 + 1 } ?? pages.count
        let new = (0..<pageCount).map { Page(id: UUID(), file: file, index: $0) }
        change { $0.insert(contentsOf: new, at: place) }
    }
}

struct ArrangeView: View {
    @ObservedObject var model: ReaderModel
    @EnvironmentObject private var library: Library
    @Environment(\.dismiss) private var dismiss
    @State private var arrange = ArrangeModel(pageCount: 0)
    @State private var files: [PDFDocument] = []
    /// What was added is read from these until the window closes.
    @State private var copies: [WorkingFiles] = []
    @State private var addingFile = false
    @State private var addingPictures = false
    @State private var photos: [PhotosPickerItem] = []
    @State private var leaving = false
    @State private var busy = false
    @State private var message: String?
    @State private var toast: String?

    var body: some View {
        VStack(spacing: 0) {
            top
            Divider()
            grid
            Divider()
            bottom
        }
        .background(Color(.systemBackground).ignoresSafeArea())
        .overlay { if busy { ProgressView().controlSize(.large).padding(28).background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16)) } }
        .disabled(busy)
        .onAppear {
            guard files.isEmpty else { return }
            busy = true
            Task {
                // Shows that the app is busy first, because a long file takes a moment.
                try? await Task.sleep(for: .milliseconds(60))
                defer { busy = false }
                do {
                    files = [try model.workingCopy()]
                    arrange = ArrangeModel(pageCount: files[0].pageCount)
                } catch { message = error.localizedDescription }
            }
        }
        .onChange(of: arrange.pages) { _ in
            let added = Array(files.dropFirst()), sources = arrange.sources
            model.coverDraft = arrange.isChanged ? { copy in
                try PDFWork.arrange([copy] + added.map { try PDFWork.open(PDFWork.write($0)) }, pages: sources)
            } : nil
            model.draftSoon()
        }
        .onDisappear { model.coverClosed() }
        .fileImporter(isPresented: $addingFile, allowedContentTypes: [.pdf], allowsMultipleSelection: true) { result in
            if case .success(let urls) = result { add(urls) }
        }
        .photosPicker(isPresented: $addingPictures, selection: $photos, selectionBehavior: .ordered, matching: .images)
        .onChange(of: photos) { chosen in
            guard !chosen.isEmpty else { return }
            photos = []
            busy = true
            Task {
                defer { busy = false }
                let pictures = await chosen.loadPictures()
                do { append(try PDFWork.open(PDFWork.fromPictures(pictures, packed: true))) } catch { message = error.localizedDescription }
            }
        }
        .confirmationDialog("Throw away your changes?", isPresented: $leaving, titleVisibility: .visible) {
            Button("Throw away", role: .destructive) { dismiss() }
            Button("Keep working", role: .cancel) {}
        }
        .problem($message)
        .toast($toast, bottom: 90)
    }

    private var top: some View {
            HStack(spacing: 0) {
                IconButton(name: String(localized: "Close"), symbol: "xmark") { if arrange.isChanged { leaving = true } else { dismiss() } }.keyboardShortcut(.cancelAction)
                Text(arrange.chosen.isEmpty ? "Arrange pages" : "\(arrange.chosen.count) chosen").font(.headline).lineLimit(1).minimumScaleFactor(0.7)
                    .frame(maxWidth: .infinity, alignment: .leading)
                IconButton(name: String(localized: "Undo"), symbol: "arrow.uturn.backward") { arrange.undo() }.disabled(!arrange.canUndo).keyboardShortcut("z")
                IconButton(name: String(localized: "Redo"), symbol: "arrow.uturn.forward") { arrange.redo() }.disabled(!arrange.canRedo).keyboardShortcut("z", modifiers: [.command, .shift])
                Button("Done", action: finish).keyboardShortcut(.return).fontWeight(.semibold).padding(.horizontal, 8).frame(minHeight: 44)
            }
        .padding(.horizontal, 6)
        .frame(height: 52)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }

    private var grid: some View {
        ScrollView {
            LazyVGrid(columns: [GridItem(.adaptive(minimum: 100), spacing: 14)], spacing: 18) {
                ForEach(Array(arrange.pages.enumerated()), id: \.element.id) { place, page in tile(page, place: place) }
            }
            .padding(16)
            .glides(arrange.pages)
        }
        .background(Color(.secondarySystemBackground))
    }

    private func tile(_ page: ArrangeModel.Page, place: Int) -> some View {
        let chosen = arrange.chosen.contains(page.id)
        let source = files.indices.contains(page.file) ? files[page.file].page(at: page.index) : nil
        return Button { arrange.toggle(page.id) } label: {
            VStack(spacing: 6) {
                PagePicture(page: source, turn: page.turn)
                    .frame(maxWidth: .infinity)
                    .frame(height: 134)
                    .padding(6)
                    .background(chosen ? Color.accentColor.opacity(0.18) : .clear, in: RoundedRectangle(cornerRadius: 8))
                    .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(Color.accentColor, lineWidth: chosen ? 2.5 : 0))
                    .overlay(alignment: .topTrailing) {
                        Image(systemName: chosen ? "checkmark.circle.fill" : "circle")
                            .symbolRenderingMode(.palette)
                            .foregroundStyle(chosen ? Color.overAccent : .gray, chosen ? Color.accentColor : .clear)
                            .background(Circle().fill(.white).padding(2))
                            .font(.title3)
                            .padding(8)
                    }
                Text("\(place + 1)").font(.caption.monospacedDigit())
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .draggable(page.id.uuidString)
        .dropDestination(for: String.self) { items, _ in
            guard let id = items.first.flatMap(UUID.init(uuidString:)) else { return false }
            arrange.move(id, onto: page.id)
            return true
        }
        .accessibilityLabel("Page \(place + 1)")
        .accessibilityAddTraits(chosen ? .isSelected : [])
        .accessibilityAction(named: "Move earlier") { arrange.step(page.id, by: -1) }
        .accessibilityAction(named: "Move later") { arrange.step(page.id, by: 1) }
    }

    private var bottom: some View {
        let nothing = arrange.chosen.isEmpty
        return VStack(spacing: 0) {
            Text(nothing ? "Tap pages to choose them. Hold and drag to move them." : "Hold a chosen page to move all of them.")
                .font(.caption).foregroundStyle(.secondary).padding(.top, 6)
            HStack(spacing: 0) {
                Menu {
                    Button { addingFile = true } label: { Label("Pages from a PDF", systemImage: "doc") }
                    Button { addingPictures = true } label: { Label("Pictures", systemImage: "photo") }
                } label: { barLabel(String(localized: "Add"), "plus.rectangle.on.rectangle") }
                BarButton(name: arrange.chosen.count == arrange.pages.count && !nothing ? String(localized: "None") : String(localized: "All"), symbol: "checklist") { arrange.chooseAll() }.keyboardShortcut("a")
                BarButton(name: String(localized: "Turn left"), symbol: "rotate.left") { arrange.turn(-90) }.disabled(nothing)
                BarButton(name: String(localized: "Turn right"), symbol: "rotate.right") { arrange.turn(90) }.disabled(nothing)
                BarButton(name: String(localized: "Extract"), symbol: "arrow.up.doc", action: extract).disabled(nothing)
                BarButton(name: String(localized: "Delete"), symbol: "trash", action: delete).disabled(nothing).keyboardShortcut(.delete, modifiers: [])
            }
            .padding(.horizontal, 4)
            .padding(.vertical, 5)
            .frame(maxWidth: 700)
        }
        .frame(maxWidth: .infinity)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }

    private func barLabel(_ name: String, _ symbol: String) -> some View {
        VStack(spacing: 3) {
            Image(systemName: symbol).font(.system(size: 19)).frame(height: 24)
            Text(name).font(.caption2)
        }
        .foregroundStyle(.primary)
        .frame(maxWidth: .infinity, minHeight: 50)
        .contentShape(Rectangle())
    }

    private func delete() {
        if arrange.chosen.count == arrange.pages.count { message = PDFProblem.noPagesLeft.errorDescription; return }
        let count = arrange.chosen.count
        arrange.delete()
        toast = count == 1 ? String(localized: "1 page deleted") : String(localized: "\(count) pages deleted")
    }

    private func add(_ urls: [URL]) {
        busy = true
        Task {
            defer { busy = false }
            for url in urls {
                do {
                    let copy = WorkingFiles([try await FileReading.workingCopy(of: url)])
                    guard let document = PDFDocument(url: copy.urls[0]) else { throw PDFProblem.unreadable }
                    if document.isLocked { throw PDFProblem.locked(url.lastPathComponent) }
                    // Its limits would be lost in another file.
                    guard document.allowsDocumentAssembly, PDFWork.mayChangeProtection(document) else { throw PDFProblem.restricted }
                    copies.append(copy)
                    append(document)
                } catch { message = error.localizedDescription }
            }
        }
    }

    private func append(_ document: PDFDocument) {
        files.append(document)
        arrange.add(file: files.count - 1, pageCount: document.pageCount)
    }

    /// Always starts from fresh copies, because building a file moves pages out of their old one.
    private func freshFiles(placedItems: Bool = true) throws -> [PDFDocument] {
        try [model.workingCopy(placedItems: placedItems)] + files.dropFirst().map { try PDFWork.open(PDFWork.write($0)) }
    }

    private func extract() {
        let places = arrange.chosenPlaces.map { arrange.sources[$0] }
        run { files in try PDFWork.arrange(files, pages: places) } done: { data in
            let url = try library.save(data, name: FileNames.base(model.name) + " pages")
            toast = String(localized: "Saved as \(url.lastPathComponent)")
        }
    }

    private func finish() {
        guard arrange.isChanged else { dismiss(); return }
        let sources = arrange.sources
        run(placedItems: false) { files in try PDFWork.arrange(files, pages: sources) } done: { data in
            model.replace(with: data, origins: sources.map { $0.file == 0 ? $0.page : nil })
            dismiss()
        }
    }

    private func run(placedItems: Bool = true, _ work: @escaping ([PDFDocument]) throws -> Data, done: @escaping (Data) throws -> Void) {
        busy = true
        Task {
            try? await Task.sleep(for: .milliseconds(60))
            defer { busy = false }
            do {
                let files = try freshFiles(placedItems: placedItems)
                let result = await Task.detached { Result { try work(files) } }.value
                try done(result.get())
            } catch { message = error.localizedDescription }
        }
    }
}

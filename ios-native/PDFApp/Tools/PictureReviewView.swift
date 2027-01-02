import PhotosUI
import SwiftUI

/// Scanned sheets or photos that wait for a last look before they become a PDF.
@MainActor
final class PictureReview: ObservableObject, Identifiable {
    let name: String
    @Published var stack: PictureStack { didSet { if stack.pages != oldValue.pages { draftSoon() } } }
    @Published var message: String?
    @Published private(set) var busy = false
    private var draftTask: Task<Void, Never>?
    private var draftCost: Double = 0

    init(_ pages: [PicturePage], name: String, message: String? = nil) {
        self.name = name
        self.message = message
        stack = PictureStack(pages)
        draftSoon()
    }

    deinit { draftTask?.cancel() }

    // MARK: Unsaved work

    /// Paper that was scanned may be gone, so it is written down like other unsaved work, as a PDF.
    private func draftSoon() {
        guard draftTask == nil else { return }
        draftTask = Task { [weak self] in
            // Many pages take long, so they are written less often.
            try? await Task.sleep(for: .seconds(max(4, min(90, (self?.draftCost ?? 0) * 20))))
            guard !Task.isCancelled, let self else { return }
            self.draftTask = nil
            self.keepDraft()
        }
    }

    func keepDraft(done: @escaping () -> Void = {}) {
        let pages = stack.pages, name = name + " recovered", round = Drafts.currentRound
        guard !pages.isEmpty else { done(); return }
        Drafts.queue.async { [weak self] in
            let began = Date()
            if round == Drafts.currentRound, let made = try? PictureWork.document(pages, paper: .a4) { _ = Drafts.write(made.data, name: name, round: round) }
            let cost = Date().timeIntervalSince(began)
            DispatchQueue.main.async {
                self?.draftCost = cost
                done()
            }
        }
    }

    /// The PDF is saved, or the person has thrown the pictures away.
    func dropDraft() {
        draftTask?.cancel()
        Drafts.clear()
    }

    // MARK: Done

    /// Nil when it failed. The pictures are still there then.
    func make(paper: PaperSize, recognises: Bool) async -> (data: Data, hasWords: Bool)? {
        guard !busy, !stack.pages.isEmpty else { return nil }
        busy = true
        defer { busy = false }
        // Shows that the app is busy first, because many pages take a moment.
        try? await Task.sleep(for: .milliseconds(60))
        let pages = stack.pages
        do { return try await Task.detached(priority: .userInitiated) { try PictureWork.document(pages, paper: paper, recognises: recognises) }.value } catch {
            message = error.localizedDescription
            return nil
        }
    }

    func add(_ pictures: [UIImage]) async {
        guard !pictures.isEmpty else { return }
        busy = true
        defer { busy = false }
        stack.add(await Task.detached { pictures.map { picture in autoreleasepool { PicturePage(picture) } } }.value)
    }
}

struct PictureReviewView: View {
    @ObservedObject var review: PictureReview
    @EnvironmentObject private var app: AppState
    @AppStorage("paperSize") private var paper = PaperSize.a4
    @State private var recognises = false
    @State private var editing: PicturePage?
    @State private var leaving = false
    @State private var scanning = false
    @State private var choosing = false
    @State private var photos: [PhotosPickerItem] = []
    @State private var loading = false

    private var busy: Bool { review.busy || loading }

    var body: some View {
        VStack(spacing: 0) {
            top
            Divider()
            grid
            Divider()
            bottom
        }
        .background(Color(.systemBackground).ignoresSafeArea())
        .overlay { if busy { ProgressView().controlSize(.large).padding(28).background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16)).accessibilityLabel("Working") } }
        .disabled(busy)
        .confirmationDialog("Throw away these pictures?", isPresented: $leaving, titleVisibility: .visible) {
            Button("Throw away", role: .destructive) { app.dropReview() }
            Button("Keep working", role: .cancel) {}
        }
        .fullScreenCover(item: $editing) { page in
            PictureEditor(page: page, count: review.stack.pages.count) { corners, look, everywhere in review.stack.set(corners, look, on: page.id, everywhere: everywhere) }
        }
        .fullScreenCover(isPresented: $scanning) {
            PaperScanner { pictures in
                scanning = false
                if let pictures { Task { await review.add(pictures) } } else {
                    // The scanner is still closing.
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { review.message = AppState.scannerStopped }
                }
            }
            .ignoresSafeArea()
        }
        .photosPicker(isPresented: $choosing, selection: $photos, selectionBehavior: .ordered, matching: .images)
        .onChange(of: photos) { chosen in
            guard !chosen.isEmpty else { return }
            photos = []
            loading = true
            Task {
                let pictures = await chosen.loadPictures()
                await review.add(pictures)
                loading = false
                if let problem = AppState.missing(pictures.count, of: chosen.count) { review.message = problem }
            }
        }
        .problem($review.message)
    }

    private var top: some View {
        HStack(spacing: 0) {
            IconButton(name: String(localized: "Close"), symbol: "xmark") { leaving = true }.keyboardShortcut(.cancelAction)
            Text("Check the pictures").font(.headline).lineLimit(1).minimumScaleFactor(0.7).frame(maxWidth: .infinity, alignment: .leading)
            IconButton(name: String(localized: "Undo"), symbol: "arrow.uturn.backward") { review.stack.undo() }.disabled(!review.stack.canUndo).keyboardShortcut("z")
            Button("Done") { Task { await app.finishReview(review, paper: paper, recognises: recognises) } }
                .keyboardShortcut(.return).fontWeight(.semibold).padding(.horizontal, 8).frame(minHeight: 44)
        }
        .padding(.horizontal, 6)
        .frame(height: 52)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }

    private var grid: some View {
        ScrollView {
            LazyVGrid(columns: [GridItem(.adaptive(minimum: 140), spacing: 14)], spacing: 18) {
                ForEach(Array(review.stack.pages.enumerated()), id: \.element.id) { place, page in tile(page, place: place) }
            }
            .padding(16)
            .glides(review.stack.pages.map(\.id))
        }
        .background(Color(.secondarySystemBackground))
    }

    private func tile(_ page: PicturePage, place: Int) -> some View {
        let chosen = review.stack.chosen == page.id
        return Button { review.stack.choose(page.id) } label: {
            VStack(spacing: 6) {
                PictureTile(page: page)
                    .frame(maxWidth: .infinity)
                    .frame(height: 180)
                    .padding(6)
                    .background(chosen ? Color.accentColor.opacity(0.18) : .clear, in: RoundedRectangle(cornerRadius: 8))
                    .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(Color.accentColor, lineWidth: chosen ? 2.5 : 0))
                Text("\(place + 1)").font(.caption.monospacedDigit())
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .draggable(page.id.uuidString)
        .dropDestination(for: String.self) { items, _ in
            guard let id = items.first.flatMap(UUID.init(uuidString:)) else { return false }
            review.stack.move(id, onto: page.id)
            return true
        }
        .accessibilityLabel("Picture \(place + 1)")
        .accessibilityIdentifier("picture-\(place + 1)")
        .accessibilityAddTraits(chosen ? .isSelected : [])
        .accessibilityAction(named: "Move earlier") { review.stack.step(page.id, by: -1) }
        .accessibilityAction(named: "Move later") { review.stack.step(page.id, by: 1) }
    }

    private var bottom: some View {
        VStack(spacing: 4) {
            HStack {
                Text("Page size").font(.subheadline)
                Spacer()
                Picker("Page size", selection: $paper) { ForEach(PaperSize.allCases) { Text($0.name).tag($0) } }.accessibilityIdentifier("paper-size")
            }
            .frame(minHeight: 44)
            Toggle(isOn: $recognises) {
                VStack(alignment: .leading, spacing: 1) {
                    Text("Recognise words").font(.subheadline)
                    Text("So that you can search and copy them. It can't read Dhivehi.").font(.caption).foregroundStyle(.secondary)
                }
            }
            .tint(.accentColor)
            .accessibilityIdentifier("recognise-words")
            HStack(spacing: 0) {
                Menu {
                    if PaperScanner.isAvailable { Button { scanning = true } label: { Label("Scan paper", systemImage: "doc.viewfinder") } }
                    Button { choosing = true } label: { Label("Pictures", systemImage: "photo") }
                } label: {
                    VStack(spacing: 3) {
                        Image(systemName: "plus.rectangle.on.rectangle").font(.system(size: 19)).frame(height: 24)
                        Text("Add").font(.caption2)
                    }
                    .foregroundStyle(.primary)
                    .frame(maxWidth: .infinity, minHeight: 50)
                    .contentShape(Rectangle())
                }
                BarButton(name: String(localized: "Turn right"), symbol: "rotate.right") { review.stack.turnRight() }
                BarButton(name: String(localized: "Crop and look"), symbol: "crop.rotate") { editing = review.stack.place.map { review.stack.pages[$0] } }
                // A PDF needs at least one page.
                BarButton(name: String(localized: "Delete"), symbol: "trash", deletes: true) { review.stack.delete() }.disabled(review.stack.pages.count < 2)
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 6)
        .frame(maxWidth: 700)
        .frame(maxWidth: .infinity)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }
}

/// Makes its picture away from the screen, and only while it is in sight.
private struct PictureTile: View {
    let page: PicturePage
    @State private var picture: UIImage?

    var body: some View {
        Image(uiImage: picture ?? page.small)
            .resizable()
            .scaledToFit()
            .shadow(color: .black.opacity(0.15), radius: 2, y: 1)
            .task(id: page) {
                let page = page
                let made = await Task.detached(priority: .userInitiated) { PictureWork.preview(page) }.value
                if !Task.isCancelled { picture = made }
            }
    }
}

/// The corners of the paper in one picture, and how it looks.
struct PictureEditor: View {
    let page: PicturePage
    let count: Int
    let done: (Corners, PictureLook, Bool) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var corners: Corners
    @State private var look: PictureLook
    @State private var everywhere = false
    @State private var picture: UIImage?
    @State private var searching = false
    @State private var toast: String?
    /// The corners while a finger moves one. They go by themselves when the system breaks the drag off.
    @GestureState private var dragged: Corners?

    init(page: PicturePage, count: Int, done: @escaping (Corners, PictureLook, Bool) -> Void) {
        self.page = page
        self.count = count
        self.done = done
        _corners = State(initialValue: page.corners)
        _look = State(initialValue: page.look)
    }

    var body: some View {
        VStack(spacing: 0) {
            ZStack {
                Text("Crop and look").font(.headline)
                HStack {
                    Button("Cancel") { dismiss() }.keyboardShortcut(.cancelAction).padding(.horizontal, 8).frame(minHeight: 44)
                    Spacer()
                    Button("Use") {
                        done(corners, look, everywhere)
                        dismiss()
                    }
                    .keyboardShortcut(.return).fontWeight(.semibold).padding(.horizontal, 8).frame(minHeight: 44)
                }
            }
            .padding(.horizontal, 6)
            .frame(height: 52)
            .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
            Divider()
            GeometryReader { room in
                if let picture {
                    let size = fit(picture.size, in: CGSize(width: room.size.width - 56, height: room.size.height - 56))
                    ZStack(alignment: .topLeading) {
                        Image(uiImage: picture).resizable()
                        frame(size)
                    }
                    .frame(width: size.width, height: size.height)
                    .position(x: room.size.width / 2, y: room.size.height / 2)
                } else { ProgressView().frame(maxWidth: .infinity, maxHeight: .infinity) }
            }
            .background(Color(.secondarySystemBackground))
            // Places in a picture are counted from the left in every language.
            .environment(\.layoutDirection, .leftToRight)
            Divider()
            VStack(spacing: 8) {
                HStack {
                    Button("Find the edges", action: suggest).disabled(searching || picture == nil)
                    Spacer()
                    Button("Whole picture") { corners = .whole }.disabled(corners.isWhole)
                }
                .frame(minHeight: 44)
                Picker("Look", selection: $look) { ForEach(PictureLook.allCases) { Text($0.name).tag($0) } }.pickerStyle(.segmented)
                if count > 1 { Toggle("The same look for every picture", isOn: $everywhere).tint(.accentColor) }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .frame(maxWidth: 640)
            .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
        }
        .background(Color(.systemBackground).ignoresSafeArea())
        .toast($toast, bottom: 190)
        .task(id: look) {
            let page = page, look = look
            let made = await Task.detached(priority: .userInitiated) { PictureWork.uncut(page, look: look) }.value
            if !Task.isCancelled { picture = made }
        }
    }

    private func suggest() {
        searching = true
        let page = page
        Task {
            let found = await Task.detached(priority: .userInitiated) { PictureWork.suggestion(in: PictureWork.uncut(page, look: .original)) }.value
            searching = false
            if let found { corners = found } else { toast = String(localized: "No sheet of paper was found. Move the corners yourself.") }
        }
    }

    private func fit(_ size: CGSize, in room: CGSize) -> CGSize {
        let scale = min(max(room.width, 1) / max(size.width, 1), max(room.height, 1) / max(size.height, 1))
        return CGSize(width: size.width * scale, height: size.height * scale)
    }

    private func frame(_ size: CGSize) -> some View {
        let places = (dragged ?? corners).points.map { CGPoint(x: $0.x * size.width, y: $0.y * size.height) }
        let sheet = Path { $0.addLines(places); $0.closeSubpath() }
        return ZStack(alignment: .topLeading) {
            Path { path in
                path.addRect(CGRect(origin: .zero, size: size))
                path.addPath(sheet)
            }
            .fill(.black.opacity(0.5), style: FillStyle(eoFill: true))
            .allowsHitTesting(false)
            sheet.stroke(Color.accentColor, lineWidth: 2).allowsHitTesting(false)
            ForEach(0..<4) { corner in
                Circle().fill(Color.accentColor).overlay(Circle().strokeBorder(.white, lineWidth: 2))
                    .frame(width: 22, height: 22)
                    .padding(11)
                    .contentShape(Rectangle())
                    .offset(x: places[corner].x - 22, y: places[corner].y - 22)
                    .gesture(
                        DragGesture(minimumDistance: 1, coordinateSpace: .global)
                            .updating($dragged) { drag, now, _ in now = corners.moving(corner, by: part(drag.translation, of: size)) }
                            .onEnded { corners = corners.moving(corner, by: part($0.translation, of: size)) }
                    )
                    .accessibilityAdjustableAction { direction in
                        // Up keeps more of the picture, down keeps less.
                        let step: CGFloat = direction == .increment ? 0.02 : -0.02
                        corners = corners.moving(corner, by: CGSize(width: corner == 0 || corner == 3 ? -step : step, height: corner < 2 ? -step : step))
                    }
                    .accessibilityLabel(cornerName(corner))
                    .accessibilityIdentifier("picture-corner-\(corner)")
            }
        }
    }

    private func part(_ way: CGSize, of size: CGSize) -> CGSize { CGSize(width: way.width / max(size.width, 1), height: way.height / max(size.height, 1)) }

    private func cornerName(_ corner: Int) -> String {
        switch corner {
        case 0: return String(localized: "Top left corner")
        case 1: return String(localized: "Top right corner")
        case 2: return String(localized: "Bottom right corner")
        default: return String(localized: "Bottom left corner")
        }
    }
}

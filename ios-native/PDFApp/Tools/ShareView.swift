import PDFKit
import SwiftUI

enum ShareKind: String, CaseIterable, Identifiable {
    case pdf, pictures, long, text
    var id: String { rawValue }

    var name: String {
        switch self {
        case .pdf: return String(localized: "PDF")
        case .pictures: return String(localized: "A picture of each page")
        case .long: return String(localized: "One long picture")
        case .text: return String(localized: "Only the text")
        }
    }

    var detail: String {
        switch self {
        case .pdf: return String(localized: "The whole file, with your changes")
        case .pictures: return String(localized: "For apps that take no PDFs")
        case .long: return String(localized: "The pages below each other")
        case .text: return String(localized: "Saves the words as a plain file. Scans and pictures have no words to save.")
        }
    }

    var isPicture: Bool { self == .pictures || self == .long }
}

/// One window for every way to send the PDF or its pages: under which name, as what, and where to.
struct ShareView: View {
    private enum Pages: String, CaseIterable, Identifiable {
        case this, all, some
        var id: String { rawValue }
        var name: String {
            switch self {
            case .this: return String(localized: "This page")
            case .all: return String(localized: "All pages")
            case .some: return String(localized: "Some pages")
            }
        }
    }

    private enum Goal { case share, elsewhere, photos }

    @ObservedObject var model: ReaderModel
    @State var kind: ShareKind
    @Environment(\.dismiss) private var dismiss
    @State private var name = ""
    @State private var pages = Pages.this
    @State private var range = ""
    @State private var png = false
    @State private var job: Task<Void, Never>?
    @State private var busy = false
    @State private var message: String?

    /// The places of the chosen pages. Nil when what was typed is no list of pages.
    private var chosen: [Int]? {
        switch pages {
        case .this: return [model.pageIndex]
        case .all: return Array(0..<model.pageCount)
        case .some: return PageExport.pages(range, of: model.pageCount)
        }
    }

    private var isReady: Bool { !busy && (!kind.isPicture || chosen != nil) }

    var body: some View {
        NavigationStack {
            Form {
                Section("Name") { TextField("Name", text: $name).autocorrectionDisabled().accessibilityIdentifier("share-name") }
                Section("Share as") { ForEach(ShareKind.allCases) { row($0) } }
                if kind.isPicture { pictureChoices }
                Section { Button { make(.elsewhere) } label: { Label("Save to another place", systemImage: "folder") }.disabled(!isReady) }
            }
            .disabled(busy)
            .overlay { if busy { ProgressView().controlSize(.large).accessibilityLabel("Working") } }
            // Always in sight, also with large letters.
            .safeAreaInset(edge: .bottom) { buttons }
            .navigationTitle("Share")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    // Many pages take a while, so the person can stop that first.
                    Button(busy ? "Cancel" : "Close") { if busy { job?.cancel() } else { dismiss() } }
                }
            }
            .problem($message)
        }
        .onAppear { if name.isEmpty { name = FileNames.base(model.name) } }
        .onChange(of: kind) { kind in if kind == .long, pages == .this { pages = .all } }
        .onDisappear { job?.cancel() }
        .interactiveDismissDisabled(busy)
        .presentationDetents([.large])
    }

    private var buttons: some View {
        VStack(spacing: 8) {
            Button { make(.share) } label: { Label("Share", systemImage: "square.and.arrow.up").frame(maxWidth: .infinity).onAccent() }
                .buttonStyle(.borderedProminent)
                .accessibilityIdentifier("share-now")
            if kind.isPicture {
                Button { make(.photos) } label: { Label("Save to Photos", systemImage: "photo.badge.plus").frame(maxWidth: .infinity) }
                    .buttonStyle(.bordered)
                    .accessibilityIdentifier("save-to-photos")
            }
        }
        .controlSize(.large)
        .disabled(!isReady)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
        .padding(16)
        .background(.bar)
    }

    private func row(_ choice: ShareKind) -> some View {
        Button { kind = choice } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(choice.name)
                    Text(choice.detail).font(.caption).foregroundStyle(.secondary)
                }
                Spacer()
                if kind == choice { Image(systemName: "checkmark").foregroundStyle(Color.accentColor) }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityIdentifier("share-\(choice.rawValue)")
        .accessibilityAddTraits(kind == choice ? .isSelected : [])
    }

    private var pictureChoices: some View {
        Section("Pictures") {
            if model.pageCount > 1 {
                Picker("Pages", selection: $pages) { ForEach(Pages.allCases) { Text($0.name).tag($0) } }.pickerStyle(.segmented)
                if pages == .some {
                    TextField("Such as 1-3, 5", text: $range)
                        .keyboardType(.numbersAndPunctuation)
                        .autocorrectionDisabled()
                        .accessibilityIdentifier("share-range")
                    if !range.isEmpty, chosen == nil { WarningLabel("Type pages from 1 to \(model.pageCount), such as 1-3, 5.") }
                }
            }
            Picker("Kind", selection: $png) {
                Text("JPEG, smaller").tag(false)
                Text("PNG, sharper").tag(true)
            }
        }
    }

    private func make(_ goal: Goal) {
        guard kind == .pdf || model.mayCopy else { message = PDFProblem.restricted.errorDescription; return }
        guard isReady else { return }
        busy = true
        job = Task {
            defer { busy = false }
            // Shows that the app is busy first, because a long file takes a moment.
            try? await Task.sleep(for: .milliseconds(60))
            do {
                if goal == .photos { try await PageExport.askForPhotos() }
                let files = try await files()
                try Task.checkCancellation()
                switch goal {
                case .share: next(.share(files))
                case .elsewhere: next(.elsewhere(files, savesDocument: kind == .pdf))
                case .photos:
                    try await PageExport.addToPhotos(files)
                    dismiss()
                    model.toast = files.urls.count == 1 ? String(localized: "1 picture saved in your photos") : String(localized: "\(files.urls.count) pictures saved in your photos")
                }
            } catch is CancellationError {} catch { message = error.localizedDescription }
        }
    }

    private func files() async throws -> WorkingFiles {
        let name = FileNames.isUsable(name) ? name : model.name
        if kind == .pdf { return WorkingFiles([try await model.fileToSend(name: name)]) }
        let copy = try model.workingCopy(), kind = kind, pages = chosen ?? [], png = png
        let work = Task.detached(priority: .userInitiated) { () throws -> WorkingFiles in
            guard kind == .text else { return try PageExport.files(copy, pages: pages, as: kind == .long ? .long : .each, png: png, name: name) }
            let text = try PDFWork.text(of: copy)
            let file = WorkingFiles([try AppFolders.newWorkingFolder().appendingPathComponent(FileNames.clean(FileNames.base(FileNames.clean(name)), extension: "txt"))])
            try Data(text.utf8).write(to: file.urls[0], options: .completeFileProtectionUntilFirstUserAuthentication)
            return file
        }
        return try await withTaskCancellationHandler { try await work.value } onCancel: { work.cancel() }
    }

    /// The next window can open only after this one has closed.
    private func next(_ sheet: ReaderSheet) {
        dismiss()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.55) { model.sheet = sheet }
    }
}

import PDFKit
import PhotosUI
import SwiftUI

struct CombineView: View {
    private struct Part: Identifiable {
        let id = UUID()
        let name: String
        let document: PDFDocument
        /// PDFKit reads from the copy for as long as the file is in the list.
        var copy: WorkingFiles?
    }

    @EnvironmentObject private var app: AppState
    @EnvironmentObject private var library: Library
    @Environment(\.dismiss) private var dismiss
    @State private var parts: [Part] = []
    @State private var name = AppState.dated("Combined")
    @State private var browsing = false
    @State private var choosingPictures = false
    @State private var photos: [PhotosPickerItem] = []
    @State private var busy = false
    @State private var message: String?

    var body: some View {
        NavigationStack {
            List {
                Section {
                    ForEach(parts) { part in
                        HStack(spacing: 12) {
                            PagePicture(page: part.document.page(at: 0), side: 120).frame(width: 36, height: 46)
                            VStack(alignment: .leading, spacing: 3) {
                                Text(part.name).lineLimit(1).truncationMode(.middle)
                                Text(part.document.pageCount == 1 ? "1 page" : "\(part.document.pageCount) pages").font(.caption).foregroundStyle(.secondary)
                            }
                        }
                    }
                    .onMove { parts.move(fromOffsets: $0, toOffset: $1) }
                    .onDelete { parts.remove(atOffsets: $0) }
                } header: { Text("Files, in the order they are joined") } footer: {
                    if parts.isEmpty { Text("Add at least two.") } else if parts.count > 1 { Text("Drag the handles to change the order.") }
                }
                Section {
                    Button { browsing = true } label: { Label("Add PDFs", systemImage: "doc.badge.plus") }
                    Button { choosingPictures = true } label: { Label("Add pictures", systemImage: "photo.badge.plus") }
                    if !library.recents.isEmpty {
                        Menu {
                            ForEach(library.recents.prefix(15)) { file in
                                Button(FileNames.base(file.name)) { if let url = library.url(for: file) { add([url]) } }
                            }
                        } label: {
                            Label("Add a recent file", systemImage: "clock").frame(maxWidth: .infinity, alignment: .leading).contentShape(Rectangle())
                        }
                    }
                }
                .buttonStyle(.borderless)
                if parts.count > 1 { Section("Name") { TextField("Name", text: $name) } }
            }
            .environment(\.editMode, .constant(.active))
            .safeAreaInset(edge: .bottom) {
                Button(action: combine) { Text(busy ? "Working…" : "Combine").frame(maxWidth: .infinity).onAccent() }
                    .buttonStyle(.borderedProminent)
                    .controlSize(.large)
                    .disabled(parts.count < 2 || busy)
                    .padding(16)
                    .background(.bar)
            }
            .navigationTitle("Combine files")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } } }
            .fileImporter(isPresented: $browsing, allowedContentTypes: [.pdf], allowsMultipleSelection: true) { result in
                if case .success(let urls) = result { add(urls) }
            }
            .photosPicker(isPresented: $choosingPictures, selection: $photos, selectionBehavior: .ordered, matching: .images)
            .onChange(of: photos) { chosen in
                guard !chosen.isEmpty else { return }
                photos = []
                busy = true
                Task {
                    defer { busy = false }
                    let pictures = await chosen.loadPictures()
                    do {
                        parts.append(Part(name: pictures.count == 1 ? String(localized: "1 picture") : String(localized: "\(pictures.count) pictures"), document: try PDFWork.open(PDFWork.fromPictures(pictures, packed: true))))
                    } catch { message = error.localizedDescription }
                }
            }
            .problem($message)
        }
        .interactiveDismissDisabled(!parts.isEmpty)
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
                    parts.append(Part(name: url.lastPathComponent, document: document, copy: copy))
                } catch { message = error.localizedDescription }
            }
        }
    }

    private func combine() {
        let documents = parts.map(\.document), copies = parts.compactMap(\.copy)
        busy = true
        Task {
            let result = await Task.detached { () -> Result<Data, Error> in
                Result {
                    // Work on copies, so that the list stays right if something fails.
                    let files = try documents.map { try PDFWork.open(PDFWork.write($0)) }
                    let pages = files.enumerated().flatMap { file, document in (0..<document.pageCount).map { PageSource(file: file, page: $0) } }
                    return try PDFWork.arrange(files, pages: pages)
                }
            }.value
            // The person may have closed the window meanwhile.
            withExtendedLifetime(copies) {}
            busy = false
            switch result {
            case .success(let data):
                dismiss()
                app.openNew(data, name: name)
            case .failure(let error): message = error.localizedDescription
            }
        }
    }
}

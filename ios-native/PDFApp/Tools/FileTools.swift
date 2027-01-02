import PDFKit
import SwiftUI

struct SmallerView: View {
    @ObservedObject var model: ReaderModel
    @Environment(\.dismiss) private var dismiss
    @State private var level = SmallerLevel.strong
    @State private var before = 0
    @State private var results: [SmallerLevel: Data] = [:]
    @State private var failed = false
    @State private var message: String?

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    if helps(.light) { row(.light, String(localized: "Good quality"), String(localized: "Pictures stay sharp for printing")) }
                    row(.strong, String(localized: "Smallest"), String(localized: "Pictures are fine on a screen"))
                } footer: { Text("Only pictures are changed. A PDF with mostly words may not get smaller.") }
                Section("Size") {
                    LabeledContent("Now", value: size(before))
                    LabeledContent("After") {
                        if let data = results[level] { Text(size(data.count)).foregroundStyle(data.count < before ? Color.accentColor : .secondary) } else if failed { Text("Not possible").foregroundStyle(.secondary) } else { ProgressView() }
                    }
                }
                if let data = results[level] {
                    if helps(level) {
                        Button { save(data) } label: { Label("Save a smaller copy", systemImage: "square.and.arrow.down") }
                    } else {
                        Text("This PDF is already about as small as it can be.").foregroundStyle(.secondary)
                    }
                }
            }
            .navigationTitle("Make smaller")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() } } }
            .task {
                await work(.strong)
                await work(.light)
            }
            .problem($message)
        }
        .presentationDetents([.large])
    }

    private func row(_ choice: SmallerLevel, _ name: String, _ detail: String) -> some View {
        Button { level = choice } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(name)
                    Text(detail).font(.caption).foregroundStyle(.secondary)
                }
                Spacer()
                if level == choice { Image(systemName: "checkmark").foregroundStyle(Color.accentColor) }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(level == choice ? .isSelected : [])
    }

    private func size(_ bytes: Int) -> String { Int64(bytes).formatted(.byteCount(style: .file)) }

    /// Many PDFs only get smaller in one of the two ways, so a way that does nothing isn't offered.
    private func helps(_ level: SmallerLevel) -> Bool { results[level].map { $0.count < before * 98 / 100 } ?? false }

    private func work(_ level: SmallerLevel) async {
        guard results[level] == nil, !Task.isCancelled else { return }
        do {
            let data = try model.currentData()
            before = data.count
            let password = model.password
            let made = try await Task.detached { try PDFWork.smaller(PDFWork.open(data, password: password), level: level, password: password) }.value
            results[level] = made
        } catch {
            guard !Task.isCancelled, level == .strong else { return }
            failed = true
            message = error.localizedDescription
        }
    }

    private func save(_ data: Data) {
        do {
            let url = try model.library.save(data, name: FileNames.base(model.name) + " smaller")
            dismiss()
            model.toast = String(localized: "Saved as \(url.lastPathComponent)")
        } catch { message = error.localizedDescription }
    }
}

struct PasswordView: View {
    @ObservedObject var model: ReaderModel
    @Environment(\.dismiss) private var dismiss
    @State private var first = ""
    @State private var second = ""
    @State private var busy = false
    @State private var message: String?
    @State private var asksAboutParts = false

    private var hasPassword: Bool { model.document.isEncrypted }

    var body: some View {
        NavigationStack {
            Form {
                if hasPassword {
                    Section {
                        Button { unlock(mayLoseParts: false) } label: { Label("Save a copy without a password", systemImage: "lock.open") }
                    } footer: { Text("Anyone who gets the copy can open it.") }
                }
                Section(hasPassword ? "New password" : "Password") {
                    SecureField("Password", text: $first).accessibilityIdentifier("password-1")
                    SecureField("The same password again", text: $second).accessibilityIdentifier("password-2")
                }
                Section {
                    Button { make("locked") { [first] in try PDFWork.locked($0, password: first) } } label: { Label("Save a locked copy", systemImage: "lock") }
                        .disabled(first.isEmpty || first != second)
                } footer: {
                    if !second.isEmpty, first != second { WarningLabel("The two passwords are not the same.").foregroundStyle(Color.warning) } else {
                        Text("Write the password down. It can't be recovered. A long password protects better than a short one.")
                    }
                }
            }
            .disabled(busy)
            .overlay { if busy { ProgressView().controlSize(.large) } }
            .navigationTitle("Password")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() }.disabled(busy) } }
            .problem($message)
            .background {
                // Two questions in one place would hide each other.
                Color.clear.alert("Leave parts of the file out?", isPresented: $asksAboutParts) {
                    Button("Save the copy") { unlock(mayLoseParts: true) }
                    Button("Cancel", role: .cancel) {}
                } message: { Text(PDFProblem.losesParts.localizedDescription) }
            }
        }
        .interactiveDismissDisabled(busy)
        .presentationDetents([.large])
    }

    private func unlock(mayLoseParts: Bool) { make("unlocked") { try PDFWork.unlocked($0, mayLoseParts: mayLoseParts) } }

    private func make(_ word: String, _ work: @escaping (PDFDocument) throws -> Data) {
        busy = true
        Task {
            try? await Task.sleep(for: .milliseconds(60))
            defer { busy = false }
            do {
                let copy = try model.workingCopy()
                let data = try await Task.detached { Result { try work(copy) } }.value.get()
                let url = try model.library.save(data, name: FileNames.base(model.name) + " " + word)
                dismiss()
                model.toast = String(localized: "Saved as \(url.lastPathComponent)")
            } catch PDFProblem.losesParts { asksAboutParts = true } catch { message = error.localizedDescription }
        }
    }
}

struct ExportView: View {
    private enum Pages: String, CaseIterable, Identifiable {
        case this = "This page", all = "All pages"
        var name: String { self == .this ? String(localized: "This page") : String(localized: "All pages") }
        var id: String { rawValue }
    }

    @ObservedObject var model: ReaderModel
    @Environment(\.dismiss) private var dismiss
    @State private var pages = Pages.this
    @State private var png = false
    @State private var busy = false
    @State private var message: String?

    var body: some View {
        NavigationStack {
            Form {
                Section("Pictures") {
                    Picker("Pages", selection: $pages) { ForEach(Pages.allCases) { Text($0.name).tag($0) } }.pickerStyle(.segmented)
                    Picker("Kind", selection: $png) {
                        Text("JPEG, smaller").tag(false)
                        Text("PNG, sharper").tag(true)
                    }
                    Button { savePictures(share: true) } label: { Label("Share pictures", systemImage: "square.and.arrow.up") }
                    Button { savePictures(share: false) } label: { Label("Save pictures to a folder", systemImage: "folder") }
                }
                Section {
                    Button { saveText() } label: { Label("Save the text", systemImage: "doc.plaintext") }
                } header: { Text("Text") } footer: { Text("Saves the words as a plain file. Scans and pictures have no words to save.") }
            }
            .disabled(busy)
            .overlay { if busy { ProgressView().controlSize(.large) } }
            .navigationTitle("Save as pictures or text")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() }.disabled(busy) } }
            .problem($message)
        }
        .interactiveDismissDisabled(busy)
        .presentationDetents([.large])
    }

    private func savePictures(share: Bool) {
        guard model.mayCopy else { message = PDFProblem.restricted.errorDescription; return }
        do {
            let document = try model.workingCopy()
            let indexes = pages == .this ? [model.pageIndex] : Array(0..<document.pageCount)
            let base = FileNames.base(model.name), png = png
            busy = true
            Task {
                let result = await Task.detached { () -> Result<WorkingFiles, Error> in
                    Result {
                        let folder = try AppFolders.newWorkingFolder()
                        // Pictures that were made before a problem go too.
                        let started = WorkingFiles([folder.appendingPathComponent("pictures")])
                        let urls: [URL] = try indexes.compactMap { index in
                            try autoreleasepool {
                                guard let page = document.page(at: index) else { return nil }
                                let picture = PDFWork.picture(of: page, longestSide: 2200)
                                guard let data = png ? picture.pngData() : picture.jpegData(compressionQuality: 0.9) else { throw PDFProblem.cannotWrite }
                                let url = folder.appendingPathComponent(FileNames.clean("\(base) page \(index + 1)", extension: png ? "png" : "jpg"))
                                try data.write(to: url, options: .completeFileProtectionUntilFirstUserAuthentication)
                                return url
                            }
                        }
                        started.keep()
                        return WorkingFiles(urls)
                    }
                }.value
                busy = false
                switch result {
                case .success(let files): next(share ? .share(files) : .elsewhere(files, savesDocument: false))
                case .failure(let error): message = error.localizedDescription
                }
            }
        } catch { message = error.localizedDescription }
    }

    private func saveText() {
        busy = true
        Task {
            try? await Task.sleep(for: .milliseconds(60))
            defer { busy = false }
            do {
                let copy = try model.workingCopy()
                let text = try await Task.detached { Result { try PDFWork.text(of: copy) } }.value.get()
                let file = WorkingFiles([try AppFolders.newWorkingFolder().appendingPathComponent(FileNames.clean(FileNames.base(model.name), extension: "txt"))])
                try Data(text.utf8).write(to: file.urls[0], options: .completeFileProtectionUntilFirstUserAuthentication)
                next(.elsewhere(file, savesDocument: false))
            } catch { message = error.localizedDescription }
        }
    }

    private func next(_ sheet: ReaderSheet) {
        dismiss()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.55) { model.sheet = sheet }
    }
}

/// Finds the words in a scan, so that search, copying and reading aloud work.
struct RecogniseView: View {
    @ObservedObject var model: ReaderModel
    @Environment(\.dismiss) private var dismiss
    @State private var without: Int?
    @State private var busy = false
    @State private var message: String?

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    LabeledContent("Pages without words") {
                        if let without { Text("\(without) of \(model.pageCount)") } else { ProgressView() }
                    }
                } footer: {
                    Text("The words go behind the picture, so the page looks the same. Then you can search, copy and listen to it. This happens on your device. Dhivehi can't be recognised yet.")
                }
                Section {
                    Button(action: start) { Label("Recognise words", systemImage: "text.viewfinder") }.disabled(busy || without == nil || without == 0)
                        .accessibilityIdentifier("recognise")
                } footer: {
                    if busy { Text("Reading the pages. A long scan can take a few minutes.") } else if without == 0 { Text("Every page has words already.") }
                }
            }
            .overlay { if busy { ProgressView().controlSize(.large) } }
            .navigationTitle("Recognise words")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() }.disabled(busy) } }
            .task {
                var count = 0
                for index in 0..<model.pageCount {
                    if let page = model.document.page(at: index), !PDFWork.hasWords(page) { count += 1 }
                    // Lets the screen go on in a long file.
                    await Task.yield()
                    if Task.isCancelled { return }
                }
                without = count
            }
            .problem($message)
        }
        .interactiveDismissDisabled(busy)
        .presentationDetents([.medium, .large])
    }

    private func start() {
        do {
            let copy = try model.workingCopy(placedItems: false), password = model.password
            busy = true
            Task {
                let result = await Task.detached(priority: .userInitiated) { Result { try PDFWork.recognised(copy, password: password) } }.value
                busy = false
                switch result {
                case .success(let data?):
                    model.replace(with: data)
                    dismiss()
                    model.toast = String(localized: "The words can be searched now")
                case .success(nil): message = String(localized: "No words were found on these pages.")
                case .failure(let error): message = error.localizedDescription
                }
            }
        } catch { message = error.localizedDescription }
    }
}

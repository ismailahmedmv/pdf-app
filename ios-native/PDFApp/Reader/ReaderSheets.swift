import PDFKit
import SwiftUI

struct ReaderSheetView: View {
    let sheet: ReaderSheet
    @ObservedObject var model: ReaderModel

    var body: some View {
        switch sheet {
        case .newNote(let spot):
            WordsView(title: String(localized: "New note"), words: "", action: String(localized: "Add")) { model.addNote($0, at: spot) }
        case .comment(let entry): CommentView(model: model, entry: entry)
        case .newText(let spot):
            WordsView(title: String(localized: "Add text"), words: "", action: String(localized: "Place"), offersDetails: model.mode == .fill) { words in
                if !words.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { model.place(.text(words), at: spot) }
            }
        case .editText(let item):
            WordsView(title: String(localized: "Change the words"), words: item.contents ?? "", action: String(localized: "Done")) { model.setText($0, on: item) }
        case .signature(let spot): SignatureView(model: model, spot: spot)
        case .panel: PanelView(model: model) { model.sheet = nil }.presentationDetents([.medium, .large])
        case .results: SearchResults(model: model) { model.sheet = nil }.presentationDetents([.medium, .large])
        case .allTools: AllToolsList(model: model) { model.sheet = nil }.presentationDetents([.medium, .large])
        case .save: SaveView(model: model)
        case .share(let files): ShareSheet(files: files).presentationDetents([.medium, .large])
        case .elsewhere(let files, let savesDocument):
            SaveElsewhere(files: files) { places in
                model.sheet = nil
                guard !places.isEmpty else { model.leaveAfterSaving = false; return }
                model.toast = places.count == 1 ? String(localized: "Saved as \(places[0].lastPathComponent)") : String(localized: "Saved \(places.count) files")
                if savesDocument { model.markSaved() }
            }
            .ignoresSafeArea()
        case .password: PasswordView(model: model)
        case .smaller: SmallerView(model: model)
        case .send(let kind): ShareView(model: model, kind: kind)
        case .words: RecogniseView(model: model)
        }
    }
}

/// A small window for typing. The keyboard decides the direction of Dhivehi and Arabic.
struct WordsView: View {
    let title: String
    @State var words: String
    let action: String
    /// Whether what the person kept for forms can be put in here, and these words kept too.
    var offersDetails = false
    let done: (String) -> Void
    @Environment(\.dismiss) private var dismiss
    @FocusState private var typing: Bool
    @State private var before: String?
    @State private var details: [String] = []
    @State private var keeps = false
    @State private var message: String?

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                TextEditor(text: $words)
                    .focused($typing)
                    .font(.body)
                    .padding(12)
                    .accessibilityIdentifier("words")
                if offersDetails { detailsRow }
            }
                .navigationTitle(title)
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                    ToolbarItem(placement: .confirmationAction) {
                        Button(action) {
                            if keeps, mayKeep {
                                do { try DetailsStore.add(words) } catch {
                                    keeps = false
                                    message = error.localizedDescription
                                    return
                                }
                            }
                            dismiss()
                            done(words)
                        }
                        .accessibilityIdentifier("words-done")
                    }
                }
        }
        .problem($message)
        .onAppear {
            before = words
            typing = true
            if offersDetails { details = DetailsStore.load() }
        }
        .interactiveDismissDisabled(before != nil && before != words)
        .presentationDetents([.height(offersDetails ? 340 : 260), offersDetails ? .large : .medium])
    }

    private var mayKeep: Bool { DetailsStore.isNew(words, among: details) }

    private var detailsRow: some View {
        VStack(alignment: .leading, spacing: 6) {
            if !details.isEmpty {
                Text("Your details").font(.caption).foregroundStyle(.secondary)
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(details, id: \.self) { text in
                            Button { words = DetailsStore.putting(text, into: words) } label: {
                                Text(verbatim: FieldDetails.line(text)).lineLimit(1).frame(maxWidth: 220).fixedSize(horizontal: true, vertical: false)
                                    .padding(.horizontal, 12).frame(minHeight: 36)
                                    .background(Color(.secondarySystemBackground), in: Capsule())
                                    .frame(minHeight: 44)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            // Never for what is kept already.
            Toggle("Keep for the next form", isOn: $keeps).tint(.accentColor)
                .disabled(!mayKeep)
                // A switch that is off for good must not stay on.
                .onChange(of: words) { if !DetailsStore.isNew($0, among: details) { keeps = false } }
                .accessibilityIdentifier("keep-details")
            if keeps { Text("Kept only inside this app. You can delete it in Settings.").font(.caption).foregroundStyle(.secondary) }
        }
        .padding(.horizontal, 16)
        .padding(.bottom, 8)
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }
}

private struct CommentView: View {
    @ObservedObject var model: ReaderModel
    let entry: CommentEntry
    @State private var words = ""
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Form {
                if let marked = Comments.markedText(entry.annotation), !marked.isEmpty {
                    Section { Text("“\(marked)”").foregroundStyle(.secondary) }
                }
                if Comments.takesNote(entry.annotation) {
                    Section("Note") { TextField("Write something", text: $words, axis: .vertical).lineLimit(3...8).disabled(!model.mayComment) }
                    if model.mayComment {
                        Section("Colour") {
                            ColorDots(choices: entry.annotation.type == "Ink" ? Palette.pens : Palette.marks, chosen: entry.annotation.color) {
                                model.setColor($0.color, on: entry.annotation)
                            }
                        }
                    }
                }
                if model.mayComment {
                    Button(role: .destructive) {
                        dismiss()
                        model.remove(entry.annotation)
                    } label: { DeleteLabel("Delete") }
                }
            }
            .navigationTitle(Comments.name(for: entry.annotation))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") {
                        if Comments.takesNote(entry.annotation) { model.setNote(words, on: entry.annotation) }
                        dismiss()
                    }
                }
            }
        }
        .onAppear { words = entry.annotation.contents ?? "" }
        .interactiveDismissDisabled(words != entry.annotation.contents ?? "")
        .presentationDetents([.medium, .large])
    }
}

/// One place for every way to keep or send the changed PDF.
private struct SaveView: View {
    @ObservedObject var model: ReaderModel
    @Environment(\.dismiss) private var dismiss
    @State private var name = ""
    @State private var final = false
    @State private var replacing = false
    @State private var acting = false

    var body: some View {
        NavigationStack {
            Form {
                Section("Name") {
                    TextField("Name", text: $name).autocorrectionDisabled().accessibilityIdentifier("file-name")
                }
                if model.hasCertificate, model.isChanged {
                    Section { WarningLabel("This PDF was signed with a certificate. The changed copy no longer counts as signed.") }
                }
                if model.changedElsewhere, model.isChanged {
                    Section { WarningLabel("This file was changed or moved outside the app since you opened it. Save a copy to keep both.") }
                }
                Section {
                    Toggle("Make the changes permanent", isOn: $final).tint(.accentColor).disabled(!PDFWork.mayChangeProtection(model.document))
                } footer: {
                    Text("Notes, answers and signatures become part of the page. No one can move or remove them, and a form can no longer be filled in.")
                }
                Section {
                    Button { finish { model.working { try await model.save(as: name, final: final, replacing: false) } } } label: {
                        Label("Save a copy in the app", systemImage: "square.and.arrow.down")
                    }
                    Button { finish { model.working { model.sheet = .elsewhere(WorkingFiles([try await model.fileToSend(final: final, name: name)]), savesDocument: true) } } } label: {
                        Label("Save to another place", systemImage: "folder")
                    }
                    Button { finish { model.working {
                        model.leaveAfterSaving = false
                        model.sheet = .share(WorkingFiles([try await model.fileToSend(final: final, name: name)]))
                    } } } label: {
                        Label("Share", systemImage: "square.and.arrow.up")
                    }
                }
                if model.mayReplace, model.isChanged {
                    Section {
                        Button(role: .destructive) { replacing = true } label: {
                            DeleteLabel("Replace “\(FileNames.base(model.name))”", symbol: "arrow.triangle.2.circlepath")
                        }
                    } footer: {
                        if model.mayLosePassword {
                            Text("The version without your changes is gone after this. If the file has a second password, that one no longer works.")
                        } else { Text("The version without your changes is gone after this.") }
                    }
                }
            }
            .navigationTitle("Save")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } } }
            .confirmationDialog("Replace the file?", isPresented: $replacing, titleVisibility: .visible) {
                Button("Replace", role: .destructive) { finish { model.working { try await model.save(as: name, final: final, replacing: true) } } }
            }
        }
        .onDisappear { if !acting { model.leaveAfterSaving = false } }
        .onAppear {
            let base = FileNames.base(model.name), ending = model.isChanged ? " changed" : " copy"
            // Saving again adds a number, not the same word again.
            name = base.hasSuffix(ending) || model.recovered != nil ? base : base + ending
        }
        .presentationDetents([.large])
    }

    private func finish(_ action: @escaping () -> Void) {
        acting = true
        dismiss()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.55, execute: action)
    }
}

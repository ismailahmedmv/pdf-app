import SwiftUI
import UniformTypeIdentifiers

/// The window behind the plus button.
struct AddView: View {
    @EnvironmentObject private var app: AppState
    @Environment(\.dismiss) private var dismiss
    @State private var browsing = false

    var body: some View {
        NavigationStack {
            List {
                row(String(localized: "Open a PDF"), "folder", String(localized: "From this device or a cloud drive")) { browsing = true }
                row(Tool.scan.name, Tool.scan.symbol, Tool.scan.detail) { then { app.start(.scan) } }
                row(Tool.pictures.name, Tool.pictures.symbol, Tool.pictures.detail) { then { app.start(.pictures) } }
                row(Tool.combine.name, Tool.combine.symbol, Tool.combine.detail) { then { app.start(.combine) } }
            }
            .navigationTitle("Add a PDF")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() } } }
            .fileImporter(isPresented: $browsing, allowedContentTypes: [.pdf]) { result in
                if case .success(let url) = result { app.open(url) }
            }
        }
        .presentationDetents([.medium, .large])
    }

    /// A new window can open only after this one has closed.
    private func then(_ action: @escaping () -> Void) {
        dismiss()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6, execute: action)
    }

    private func row(_ name: String, _ symbol: String, _ detail: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Label {
                VStack(alignment: .leading, spacing: 2) {
                    Text(name)
                    Text(detail).font(.caption).foregroundStyle(.secondary)
                }
            } icon: { Image(systemName: symbol) }
        }
        .foregroundStyle(.primary)
    }
}

/// Asks which PDF a tool should work on.
struct ChooseFileView: View {
    @EnvironmentObject private var app: AppState
    @EnvironmentObject private var library: Library
    @Environment(\.dismiss) private var dismiss
    let tool: Tool?
    @State private var browsing = false

    var body: some View {
        NavigationStack {
            List {
                Section {
                    Button { browsing = true } label: { Label("Browse", systemImage: "folder") }
                } footer: { if tool != nil { Text("Choose the PDF to work on.") } }
                if !library.recents.isEmpty {
                    Section("Recent") {
                        ForEach(library.recents.prefix(30)) { file in
                            Button { app.open(file, with: tool) } label: {
                                HStack(spacing: 12) {
                                    FirstPage(id: file.id, size: CGSize(width: 36, height: 46))
                                    VStack(alignment: .leading, spacing: 3) {
                                        Text(FileNames.base(file.name)).lineLimit(1).truncationMode(.middle)
                                        Text(file.details).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                                    }
                                    Spacer(minLength: 0)
                                }
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
                let others = library.ownFiles.filter { file in !library.recents.contains { $0.place == library.place(for: file.url) } }
                if !others.isEmpty {
                    Section("Saved in this app") {
                        ForEach(others) { file in
                            Button { app.open(file.url, with: tool) } label: { OwnFileLabel(file: file) }.buttonStyle(.plain)
                        }
                    }
                }
            }
            .navigationTitle(tool?.name ?? String(localized: "Open a PDF"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close") { dismiss() } } }
            .fileImporter(isPresented: $browsing, allowedContentTypes: [.pdf]) { result in
                if case .success(let url) = result { app.open(url, with: tool) }
            }
        }
        .presentationDetents([.medium, .large])
    }
}

struct UnlockView: View {
    @EnvironmentObject private var app: AppState
    @Environment(\.dismiss) private var dismiss
    let file: LockedFile
    @State private var password = ""
    @State private var wrong = false
    @FocusState private var typing: Bool

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    SecureField("Password", text: $password)
                        .focused($typing)
                        .submitLabel(.go)
                        .onSubmit(unlock)
                } header: { Text("“\(file.original.lastPathComponent)” is locked").textCase(nil) } footer: {
                    if wrong {
                        WarningLabel("That password doesn't open this file. Check capital letters and try again.").foregroundStyle(Color.warning)
                    } else {
                        Text("The app doesn't keep the password.")
                    }
                }
            }
            .navigationTitle("Password")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) { Button("Open", action: unlock).disabled(password.isEmpty) }
            }
            .onAppear { typing = true }
        }
        .presentationDetents([.medium])
    }

    private func unlock() {
        guard !password.isEmpty else { return }
        if !app.unlock(file, password: password) {
            wrong = true
            password = ""
            typing = true
            UINotificationFeedbackGenerator().notificationOccurred(.error)
        }
    }
}

struct SettingsView: View {
    @EnvironmentObject private var library: Library
    @Environment(\.dismiss) private var dismiss
    @State private var hasSignature = SignatureStore.load() != nil
    @State private var asking = false
    @State private var askingSignature = false
    @State private var licences = false
    @State private var language = AppLanguage.chosen

    var body: some View {
        NavigationStack {
            List {
                Section("Kept on this device") {
                    NavigationLink("Your details for forms") { DetailsView() }.accessibilityIdentifier("details")
                    Button(role: .destructive) { askingSignature = true } label: { DeleteLabel("Delete my signature") }
                        .disabled(!hasSignature)
                        .confirmationDialog("Delete your signature?", isPresented: $askingSignature, titleVisibility: .visible) {
                            Button("Delete", role: .destructive) {
                                SignatureStore.remove()
                                hasSignature = false
                            }
                        }
                    Button(role: .destructive) { asking = true } label: { DeleteLabel("Clear the recent files") }
                        .disabled(library.recents.isEmpty)
                }
                Section {
                    Picker("Language", selection: $language) {
                        Text("Same as this device").tag("")
                        Text(verbatim: "English").tag("en")
                        Text(verbatim: "ދިވެހި").tag("dv")
                    }
                    .onChange(of: language) { AppLanguage.choose($0) }
                } footer: { Text("The language changes when you close the app and open it again.") }
                Section("Privacy") {
                    Text("Your PDFs stay on this device. There is no account, no upload, no advertising and no tracking.")
                    Text("Save puts your changes in a PDF that is kept in this app. A file from another place stays as it is, and your changes go in a copy.")
                    Link("Privacy policy", destination: AppInfo.privacyPage)
                }
                Section {
                    Link("Contact us", destination: AppInfo.contactPage)
                } header: { Text("Help") } footer: {
                    if let address = AppInfo.contactAddress { Text("Opens your mail app. The address is \(address).") } else {
                        Text("Opens a public page on GitHub. Don't put private details or documents there.")
                    }
                }
                Section("About") {
                    LabeledContent("Version", value: AppInfo.version)
                    Button("Font licences") { licences = true }
                }
            }
            .navigationTitle("Settings")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
            .confirmationDialog("Clear the recent files?", isPresented: $asking, titleVisibility: .visible) {
                Button("Clear", role: .destructive) { library.forgetAll() }
            } message: { Text("Stars and bookmarks go too. The files themselves are not deleted.") }
            .navigationDestination(isPresented: $licences) {
                ScrollView { Text(licenceText).font(.footnote).padding() }.navigationTitle("Font licences")
            }
        }
    }

    private var licenceText: String {
        Bundle.main.url(forResource: "OFL", withExtension: "txt").flatMap { try? String(contentsOf: $0, encoding: .utf8) } ?? ""
    }
}

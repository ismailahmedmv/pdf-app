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
                row("Open a PDF", "folder", "From this device or a cloud drive") { browsing = true }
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
                }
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
            }
            .navigationTitle(tool.map { "\($0.name): choose a file" } ?? "Open a PDF")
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
                } header: { Text("“\(file.original.lastPathComponent)” is locked") } footer: {
                    Text(wrong ? "That password doesn't open this file. Check capital letters and try again." : "The app doesn't keep the password.")
                        .foregroundStyle(wrong ? .red : .secondary)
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
    @State private var licences = false

    var body: some View {
        NavigationStack {
            List {
                Section("Kept on this device") {
                    Button("Delete my signature", role: .destructive) {
                        SignatureStore.remove()
                        hasSignature = false
                    }
                    .disabled(!hasSignature)
                    Button("Clear the recent files", role: .destructive) { asking = true }.disabled(library.recents.isEmpty)
                }
                Section("Privacy") {
                    Text("Your PDFs stay on this device. There is no account, no upload, no advertising and no tracking.")
                    Text("The app changes a copy. Your original file stays as it is, unless you choose to replace it.")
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

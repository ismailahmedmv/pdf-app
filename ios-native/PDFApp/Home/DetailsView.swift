import SwiftUI

/// What the person kept for the next form, and the way to delete it.
struct DetailsView: View {
    @State private var details = DetailsStore.load()
    @State private var hasAny = DetailsStore.hasAny()
    @State private var asking = false
    @State private var message: String?

    var body: some View {
        List {
            Section {
                if details.isEmpty { Text("None yet. You can keep your name or address when you fill in a form.").foregroundStyle(.secondary) }
                ForEach(details, id: \.self) { text in
                    HStack {
                        Text(verbatim: text).frame(maxWidth: .infinity, alignment: .leading)
                        Button { change { try DetailsStore.remove(text) } } label: {
                            Image(systemName: "trash").foregroundStyle(.secondary).frame(width: 44, height: 44).contentShape(Rectangle())
                        }
                        .buttonStyle(.borderless)
                        .accessibilityLabel("Delete “\(text)”")
                    }
                }
            } footer: { Text("Kept only inside this app, to fill in forms with a tap.") }
            if hasAny {
                Button(role: .destructive) { asking = true } label: { DeleteLabel("Delete all") }
                    .confirmationDialog("Delete all your details?", isPresented: $asking, titleVisibility: .visible) {
                        Button("Delete", role: .destructive) { change { try DetailsStore.removeAll() } }
                    }
            }
        }
        .navigationTitle("Your details")
        .navigationBarTitleDisplayMode(.inline)
        .problem($message)
    }

    private func change(_ work: () throws -> Void) {
        do { try work() } catch { message = String(localized: "This couldn't be deleted.") }
        details = DetailsStore.load()
        hasAny = DetailsStore.hasAny()
    }
}

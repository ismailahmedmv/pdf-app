import SwiftUI

/// What a search has found in the open PDF, with the words around it. A sheet on phones, a side panel on iPad.
struct SearchResults: View {
    @ObservedObject var model: ReaderModel
    let close: () -> Void
    /// The list grows a few times a second, not with each of thousands of matches.
    @State private var shown = 0

    var body: some View {
        VStack(spacing: 0) {
            HStack {
                Text("Search results").font(.headline)
                Spacer()
                IconButton(name: String(localized: "Close"), symbol: "xmark", action: close)
            }
            .padding(.leading, 16)
            .padding(.trailing, 8)
            .frame(height: 52)
            Divider()
            Group {
                if shown > 0 { list } else if model.searchRunning || model.searchedFor != model.query {
                    ProgressView()
                } else if model.query.isEmpty {
                    EmptyNote(symbol: "magnifyingglass", title: String(localized: "Search in this PDF"), detail: String(localized: "Type a word, and every place where it stands is listed here."))
                } else {
                    EmptyNote(symbol: "magnifyingglass", title: String(localized: "Nothing found"), detail: String(localized: "Check the spelling. A scan has no words before they are recognised."))
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .background(Color(.systemBackground).ignoresSafeArea())
        .task {
            while !Task.isCancelled {
                if shown != model.matches.count { shown = model.matches.count }
                try? await Task.sleep(for: .milliseconds(300))
            }
        }
    }

    private var list: some View {
        ScrollViewReader { scroll in
            List(0..<shown, id: \.self) { index in
                Button {
                    // The sheet on a phone covers the page. The panel on iPad stays.
                    if case .results = model.sheet { model.sheet = nil }
                    model.showMatch(index)
                } label: {
                    if model.matches.indices.contains(index) { SnippetRow(words: model.snippet(index), page: model.pageOfMatch(index)) }
                }
                .buttonStyle(.plain)
                .listRowBackground(index == model.matchIndex ? Color.accentColor.opacity(0.12) : nil)
                .accessibilityAddTraits(index == model.matchIndex ? .isSelected : [])
                .accessibilityIdentifier("result-\(index)")
            }
            .listStyle(.plain)
            .onAppear { scroll.scrollTo(model.matchIndex, anchor: .center) }
            .onChange(of: model.matchIndex) { scroll.scrollTo($0) }
        }
    }
}

struct SnippetRow: View {
    let words: Snippet
    let page: Int

    var body: some View {
        VStack(alignment: .leading, spacing: 3) {
            (Text(verbatim: words.before) + Text(verbatim: words.match).bold().foregroundColor(.accentColor) + Text(verbatim: words.after))
                .lineLimit(2)
            Text("Page \(page + 1)").font(.caption).foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .contentShape(Rectangle())
    }
}

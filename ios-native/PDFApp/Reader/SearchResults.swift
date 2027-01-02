import SwiftUI

/// Which matches the list shows, and the one it still has to scroll to. No screen code, so it can be tested.
struct ResultRows: Equatable {
    private(set) var shown = 0
    /// A match can be chosen before its row is there.
    private(set) var wanted: Int?

    /// Another search: the rows of the one before mean nothing now.
    mutating func startAgain() { (shown, wanted) = (0, nil) }
    mutating func update(_ count: Int) { if shown != count { shown = count } }
    mutating func want(_ index: Int) { wanted = index }

    /// Never more rows than there are matches at this moment.
    func rows(of count: Int) -> Int { min(shown, count) }

    /// The row to scroll to now. Once, or the list would fight with the finger.
    mutating func takeWanted(of count: Int) -> Int? {
        guard let index = wanted, index < rows(of: count) else { return nil }
        wanted = nil
        return index
    }
}

/// What a search has found in the open PDF, with the words around it. A sheet on phones, a side panel on iPad.
struct SearchResults: View {
    @ObservedObject var model: ReaderModel
    let close: () -> Void
    /// The list grows a few times a second, not with each of thousands of matches.
    @State private var rows = ResultRows()

    /// Changes when a search starts or ends. A short one can do both before the screen hears of it, so the words and the end count too.
    private struct Stage: Equatable {
        var isRunning: Bool
        var words: String?
        var found: Int?
    }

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
                if rows.rows(of: model.matches.count) > 0 { list } else if model.searchRunning || model.searchedFor != model.query {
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
        .onChange(of: model.searchedFor) { _ in rows.startAgain() }
        .task(id: Stage(isRunning: model.searchRunning, words: model.searchedFor, found: model.searchRunning ? nil : model.matches.count)) {
            while !Task.isCancelled {
                rows.update(model.matches.count)
                guard model.searchRunning else { return }
                try? await Task.sleep(for: .milliseconds(300))
            }
        }
    }

    private var list: some View {
        ScrollViewReader { scroll in
            List(0..<rows.rows(of: model.matches.count), id: \.self) { index in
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
            .onAppear {
                rows.want(model.matchIndex)
                follow(scroll, anchor: .center)
            }
            .onChange(of: model.matchIndex) { index in
                rows.want(index)
                follow(scroll)
            }
            .onChange(of: rows.shown) { _ in follow(scroll) }
        }
    }

    private func follow(_ scroll: ScrollViewProxy, anchor: UnitPoint? = nil) {
        guard let index = rows.takeWanted(of: model.matches.count) else { return }
        // The list makes a new row a moment later.
        DispatchQueue.main.async { scroll.scrollTo(index, anchor: anchor) }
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

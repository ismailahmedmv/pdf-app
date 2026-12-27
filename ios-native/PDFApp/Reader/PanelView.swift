import PDFKit
import SwiftUI

/// Comments, contents, page pictures and bookmarks. A sheet on phones, a side panel on iPad.
struct PanelView: View {
    @ObservedObject var model: ReaderModel
    let close: () -> Void

    var body: some View {
        VStack(spacing: 0) {
            HStack {
                Text(model.panel.name).font(.headline)
                Spacer()
                IconButton(name: String(localized: "Close"), symbol: "xmark", action: close)
            }
            .padding(.leading, 16)
            .padding(.trailing, 8)
            .frame(height: 52)
            Picker("Show", selection: $model.panel) {
                ForEach(PanelTab.allCases) { Image(systemName: $0.symbol).accessibilityLabel($0.name).tag($0) }
            }
            .pickerStyle(.segmented)
            .padding(.horizontal, 16)
            .padding(.bottom, 8)
            Divider()
            Group {
                switch model.panel {
                case .comments: CommentsList(model: model, picked: picked)
                case .contents: ContentsList(model: model, picked: picked)
                case .pages: PagesGrid(model: model, picked: picked)
                case .bookmarks: BookmarksList(model: model, picked: picked)
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .background(Color(.systemBackground).ignoresSafeArea())
    }

    /// The sheet on a phone covers the page, so it closes. The panel on iPad stays.
    private func picked() { if case .panel = model.sheet { model.sheet = nil } }
}

private struct CommentsList: View {
    @ObservedObject var model: ReaderModel
    let picked: () -> Void
    @State private var entries: [CommentEntry]?

    var body: some View {
        Group {
            if let entries, entries.isEmpty {
                EmptyNote(symbol: "text.bubble", title: String(localized: "No comments yet"), detail: String(localized: "Notes, highlights and drawings are listed here."))
            } else if let entries {
                List(entries) { entry in
                    Button {
                        picked()
                        model.show(entry)
                        DispatchQueue.main.asyncAfter(deadline: .now() + 0.55) { if model.isInFront { model.sheet = .comment(entry) } }
                    } label: {
                        HStack(alignment: .top, spacing: 12) {
                            Image(systemName: Comments.symbol(for: entry.annotation)).foregroundStyle(Color.accentColor).frame(width: 24)
                            VStack(alignment: .leading, spacing: 3) {
                                Text("\(Comments.name(for: entry.annotation)) · page \(entry.pageIndex + 1)").font(.caption).foregroundStyle(.secondary)
                                if let words = entry.annotation.contents, !words.isEmpty { Text(words).lineLimit(4) }
                                if let marked = Comments.markedText(entry.annotation), !marked.isEmpty {
                                    Text("“\(marked)”").font(.subheadline).foregroundStyle(.secondary).lineLimit(3)
                                }
                            }
                            Spacer(minLength: 0)
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .swipeActions {
                        if model.mayComment {
                            Button(role: .destructive) { model.remove(entry.annotation) } label: { Label("Delete", systemImage: "trash") }
                        }
                    }
                }
                .listStyle(.plain)
            } else { ProgressView() }
        }
        .task(id: model.revision) { entries = model.comments() }
    }
}

private struct ContentsList: View {
    struct Item: Identifiable {
        let id: Int
        let title: String
        let depth: Int
        let destination: PDFDestination?
        let page: Int?
    }

    @ObservedObject var model: ReaderModel
    let picked: () -> Void
    @State private var items: [Item] = []

    var body: some View {
        Group {
            if items.isEmpty {
                EmptyNote(symbol: "list.bullet", title: String(localized: "No contents list"), detail: String(localized: "This PDF doesn't have one. Look under Pages instead."))
            } else {
                List(items) { item in
                    Button {
                        picked()
                        if let destination = item.destination { model.go(to: destination) }
                    } label: {
                        HStack {
                            Text(item.title).fontWeight(item.depth == 0 ? .medium : .regular).lineLimit(3)
                            Spacer()
                            if let page = item.page { Text("\(page + 1)").foregroundStyle(.secondary).monospacedDigit() }
                        }
                        .padding(.leading, CGFloat(min(item.depth, 6)) * 16)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
                .listStyle(.plain)
            }
        }
        .task(id: model.revision) { items = read() }
    }

    private func read() -> [Item] {
        var result: [Item] = []
        func visit(_ outline: PDFOutline, depth: Int) {
            for index in 0..<outline.numberOfChildren {
                // Some damaged files have lists that never end.
                guard result.count < 5000, depth < 30, let child = outline.child(at: index) else { return }
                let destination = child.destination ?? (child.action as? PDFActionGoTo)?.destination
                let page = destination?.page.map { model.document.index(for: $0) }.flatMap { $0 == NSNotFound ? nil : $0 }
                result.append(Item(id: result.count, title: child.label ?? "", depth: depth, destination: destination, page: page))
                visit(child, depth: depth + 1)
            }
        }
        if let root = model.document.outlineRoot { visit(root, depth: 0) }
        return result
    }
}

/// A picture of a page, made when it comes into sight.
struct PagePicture: View {
    let page: PDFPage?
    var turn = 0
    var revision = 0
    var side: CGFloat = 240
    @State private var picture: UIImage?

    private struct Key: Equatable { var page: ObjectIdentifier?; var turn: Int; var revision: Int }

    var body: some View {
        ZStack {
            if let picture {
                Image(uiImage: picture).resizable().scaledToFit().border(.primary.opacity(0.15))
            } else {
                Color(.secondarySystemBackground)
            }
        }
        .task(id: Key(page: page.map(ObjectIdentifier.init), turn: turn, revision: revision)) {
            guard let page else { return }
            let side = side, turn = turn
            // Drawn in the background, one at a time for each page in sight.
            let drawing = Task.detached(priority: .utility) { () -> UIImage? in
                guard !Task.isCancelled else { return nil }
                return page.thumbnail(of: CGSize(width: side, height: side), for: .cropBox).turned(turn)
            }
            // A page that has left the screen again doesn't have to be drawn.
            let made = await withTaskCancellationHandler { await drawing.value } onCancel: { drawing.cancel() }
            if !Task.isCancelled, let made { picture = made }
        }
    }
}

extension UIImage {
    func turned(_ degrees: Int) -> UIImage {
        let turn = ((degrees % 360) + 360) % 360
        guard turn != 0 else { return self }
        let target = turn % 180 == 0 ? size : CGSize(width: size.height, height: size.width)
        let format = UIGraphicsImageRendererFormat()
        format.scale = scale
        return UIGraphicsImageRenderer(size: target, format: format).image { context in
            context.cgContext.translateBy(x: target.width / 2, y: target.height / 2)
            context.cgContext.rotate(by: CGFloat(turn) * .pi / 180)
            draw(in: CGRect(x: -size.width / 2, y: -size.height / 2, width: size.width, height: size.height))
        }
    }
}

private struct PagesGrid: View {
    @ObservedObject var model: ReaderModel
    let picked: () -> Void

    var body: some View {
        ScrollViewReader { scroll in
            ScrollView {
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 90), spacing: 14)], spacing: 16) {
                    ForEach(0..<model.pageCount, id: \.self) { index in
                        Button {
                            picked()
                            model.go(to: index)
                        } label: {
                            VStack(spacing: 6) {
                                PagePicture(page: model.document.page(at: index), revision: model.revision)
                                    .frame(height: 124)
                                    .padding(3)
                                    .overlay(RoundedRectangle(cornerRadius: 4).strokeBorder(Color.accentColor, lineWidth: index == model.pageIndex ? 3 : 0))
                                HStack(spacing: 4) {
                                    Text("\(index + 1)").font(.caption.monospacedDigit())
                                    if model.bookmarks.contains(index) { Image(systemName: "bookmark.fill").font(.caption2).foregroundStyle(Color.accentColor) }
                                }
                            }
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel("Page \(index + 1)")
                        .accessibilityAddTraits(index == model.pageIndex ? .isSelected : [])
                        .id(index)
                    }
                }
                .padding(16)
            }
            .onAppear { scroll.scrollTo(model.pageIndex, anchor: .center) }
        }
    }
}

private struct BookmarksList: View {
    @ObservedObject var model: ReaderModel
    let picked: () -> Void

    var body: some View {
        VStack(spacing: 0) {
            Button { model.toggleBookmark() } label: {
                model.bookmarks.contains(model.pageIndex)
                    ? Label("Remove the bookmark on page \(model.pageIndex + 1)", systemImage: "bookmark.slash")
                    : Label("Bookmark page \(model.pageIndex + 1)", systemImage: "bookmark")
            }
            .buttonStyle(.bordered)
            .padding(12)
            if model.bookmarks.isEmpty {
                EmptyNote(symbol: "bookmark", title: String(localized: "No bookmarks yet"), detail: String(localized: "Bookmarks are kept in the app, not in the PDF."))
                Spacer(minLength: 0)
            } else {
                List {
                    ForEach(model.bookmarks, id: \.self) { index in
                        Button {
                            picked()
                            model.go(to: index)
                        } label: {
                            HStack(spacing: 14) {
                                PagePicture(page: model.document.page(at: index), side: 100).frame(width: 40, height: 52)
                                Text("Page \(index + 1)")
                                Spacer()
                            }
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                    }
                    .onDelete { places in places.map { model.bookmarks[$0] }.forEach { model.toggleBookmark($0) } }
                }
                .listStyle(.plain)
            }
        }
    }
}

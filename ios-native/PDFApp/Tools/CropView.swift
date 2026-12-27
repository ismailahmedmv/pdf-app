import PDFKit
import SwiftUI

struct CropView: View {
    @ObservedObject var model: ReaderModel
    @Environment(\.dismiss) private var dismiss
    @State private var index = 0
    @State private var picture: UIImage?
    /// What to keep, as parts of the page from 0 to 1, from the top left as shown.
    @State private var keep = CGRect(x: 0, y: 0, width: 1, height: 1)
    @State private var start: CGRect?
    @State private var everyPage = false
    @State private var leaving = false
    @State private var busy = false
    @State private var message: String?

    private let whole = CGRect(x: 0, y: 0, width: 1, height: 1)

    var body: some View {
        VStack(spacing: 0) {
            ZStack {
                Text("Crop pages").font(.headline)
                HStack {
                    IconButton(name: String(localized: "Close"), symbol: "xmark") { if keep == whole { dismiss() } else { leaving = true } }.keyboardShortcut(.cancelAction)
                    Spacer()
                    Button("Done", action: finish).keyboardShortcut(.return).fontWeight(.semibold).padding(.horizontal, 8).frame(minHeight: 44).disabled(keep == whole)
                }
            }
            .padding(.horizontal, 6)
            .frame(height: 52)
            .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
            Divider()
            GeometryReader { room in
                if let picture {
                    let size = fit(picture.size, in: CGSize(width: room.size.width - 56, height: room.size.height - 56))
                    ZStack(alignment: .topLeading) {
                        Image(uiImage: picture).resizable()
                        shade(size)
                        frame(size)
                    }
                    .frame(width: size.width, height: size.height)
                    .position(x: room.size.width / 2, y: room.size.height / 2)
                }
            }
            .background(Color(.secondarySystemBackground))
            // Places on the page are counted from the left in every language.
            .environment(\.layoutDirection, .leftToRight)
            Divider()
            VStack(spacing: 8) {
                HStack {
                    IconButton(name: String(localized: "Page before"), symbol: "chevron.backward") { show(index - 1) }.disabled(index == 0)
                    Text("Page \(index + 1) of \(model.pageCount)").font(.subheadline.monospacedDigit())
                    IconButton(name: String(localized: "Next page"), symbol: "chevron.forward") { show(index + 1) }.disabled(index >= model.pageCount - 1)
                    Spacer()
                    Button("Whole page") { keep = whole }.disabled(keep == whole).frame(minHeight: 44)
                }
                Toggle("Crop every page in the same way", isOn: $everyPage)
                Text("Cropping hides the edges. What was there is still inside the file, so don't use it to remove private details.")
                    .font(.caption).foregroundStyle(.secondary).frame(maxWidth: .infinity, alignment: .leading)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .frame(maxWidth: 640)
            // The page itself needs most of the screen.
            .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
        }
        .background(Color(.systemBackground).ignoresSafeArea())
        .overlay { if busy { ProgressView().controlSize(.large).padding(28).background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16)) } }
        .disabled(busy)
        .confirmationDialog("Throw away your changes?", isPresented: $leaving, titleVisibility: .visible) {
            Button("Throw away", role: .destructive) { dismiss() }
            Button("Keep working", role: .cancel) {}
        }
        .onAppear { show(model.pageIndex) }
        .onChange(of: keep) { _ in noteDraft() }
        .onChange(of: everyPage) { _ in noteDraft() }
        .onDisappear {
            model.coverDraft = nil
            model.draftSoon()
        }
        .problem($message)
    }

    private func show(_ next: Int) {
        guard let page = model.document.page(at: next) else { return }
        index = next
        if !everyPage { keep = whole }
        picture = DarkPage.withoutDark { PDFWork.picture(of: page, longestSide: 1400) }
    }

    private func fit(_ size: CGSize, in room: CGSize) -> CGSize {
        let scale = min(max(room.width, 1) / max(size.width, 1), max(room.height, 1) / max(size.height, 1))
        return CGSize(width: size.width * scale, height: size.height * scale)
    }

    private func shown(_ size: CGSize) -> CGRect {
        CGRect(x: keep.minX * size.width, y: keep.minY * size.height, width: keep.width * size.width, height: keep.height * size.height)
    }

    private func shade(_ size: CGSize) -> some View {
        Path { path in
            path.addRect(CGRect(origin: .zero, size: size))
            path.addRect(shown(size))
        }
        .fill(.black.opacity(0.5), style: FillStyle(eoFill: true))
        .allowsHitTesting(false)
    }

    private func frame(_ size: CGSize) -> some View {
        let box = shown(size)
        return ZStack(alignment: .topLeading) {
            Rectangle().fill(.white.opacity(0.001))
                .overlay(Rectangle().strokeBorder(Color.accentColor, lineWidth: 2))
                .frame(width: box.width, height: box.height)
                .offset(x: box.minX, y: box.minY)
                .gesture(drag(size) { start, x, y in
                    CGRect(x: min(max(start.minX + x, 0), 1 - start.width), y: min(max(start.minY + y, 0), 1 - start.height),
                           width: start.width, height: start.height)
                })
            ForEach(0..<4) { corner in
                let left = corner % 2 == 0, top = corner < 2
                Circle().fill(Color.accentColor).overlay(Circle().strokeBorder(.white, lineWidth: 2))
                    .frame(width: 22, height: 22)
                    .padding(11)
                    .contentShape(Rectangle())
                    .offset(x: (left ? box.minX : box.maxX) - 22, y: (top ? box.minY : box.maxY) - 22)
                    .gesture(drag(size) { start, x, y in
                        let least: CGFloat = 0.08
                        let minX = left ? min(max(start.minX + x, 0), start.maxX - least) : start.minX
                        let maxX = left ? start.maxX : max(min(start.maxX + x, 1), start.minX + least)
                        let minY = top ? min(max(start.minY + y, 0), start.maxY - least) : start.minY
                        let maxY = top ? start.maxY : max(min(start.maxY + y, 1), start.minY + least)
                        return CGRect(x: minX, y: minY, width: maxX - minX, height: maxY - minY)
                    })
                    .accessibilityAdjustableAction { direction in
                        // Up keeps more of the page, down keeps less.
                        let step: CGFloat = direction == .increment ? 0.02 : -0.02
                        let minX = left ? min(max(keep.minX - step, 0), keep.maxX - 0.08) : keep.minX
                        let maxX = left ? keep.maxX : max(min(keep.maxX + step, 1), keep.minX + 0.08)
                        let minY = top ? min(max(keep.minY - step, 0), keep.maxY - 0.08) : keep.minY
                        let maxY = top ? keep.maxY : max(min(keep.maxY + step, 1), keep.minY + 0.08)
                        keep = CGRect(x: minX, y: minY, width: maxX - minX, height: maxY - minY)
                    }
                    .accessibilityLabel(cornerName(top: top, left: left))
                    .accessibilityIdentifier("corner-\(corner)")
            }
        }
    }

    private func drag(_ size: CGSize, _ change: @escaping (CGRect, CGFloat, CGFloat) -> CGRect) -> some Gesture {
        DragGesture(minimumDistance: 1, coordinateSpace: .global)
            .onChanged { drag in
                let from = start ?? keep
                start = from
                keep = change(from, drag.translation.width / size.width, drag.translation.height / size.height)
            }
            .onEnded { _ in start = nil }
    }

    private func cornerName(top: Bool, left: Bool) -> String {
        if top { return left ? String(localized: "Top left corner") : String(localized: "Top right corner") }
        return left ? String(localized: "Bottom left corner") : String(localized: "Bottom right corner")
    }

    /// `page` is nil for every page.
    private nonisolated static func cropped(_ copy: PDFDocument, page: Int?, keep: CGRect) throws -> Data {
        var boxes: [Int: CGRect] = [:]
        for place in page.map({ [$0] }) ?? Array(0..<copy.pageCount) {
            if let page = copy.page(at: place) { boxes[place] = page.box(showing: keep) }
        }
        return try PDFWork.crop(copy, boxes: boxes)
    }

    private func noteDraft() {
        let page = everyPage ? nil : index, keep = keep
        model.coverDraft = keep == whole ? nil : { try Self.cropped($0, page: page, keep: keep) }
        model.draftSoon()
    }

    private func finish() {
        let page = everyPage ? nil : index, keep = keep
        busy = true
        Task {
            // Shows that the app is busy first, because a long file takes a moment.
            try? await Task.sleep(for: .milliseconds(60))
            defer { busy = false }
            do {
                let copy = try model.workingCopy(placedItems: false)
                let data = try await Task.detached { Result { try Self.cropped(copy, page: page, keep: keep) } }.value.get()
                model.replace(with: data, page: index)
                dismiss()
                model.toast = page == nil ? String(localized: "Every page is cropped") : String(localized: "Page \(index + 1) is cropped")
            } catch { message = error.localizedDescription }
        }
    }
}

extension PDFPage {
    /// Turns a part of the page as shown, from 0 to 1 from the top left, into the page's own coordinates.
    func box(showing part: CGRect) -> CGRect {
        let box = bounds(for: .cropBox)
        let own: CGRect
        switch ((rotation % 360) + 360) % 360 {
        case 90: own = CGRect(x: part.minY, y: part.minX, width: part.height, height: part.width)
        case 180: own = CGRect(x: 1 - part.maxX, y: part.minY, width: part.width, height: part.height)
        case 270: own = CGRect(x: 1 - part.maxY, y: 1 - part.maxX, width: part.height, height: part.width)
        default: own = CGRect(x: part.minX, y: 1 - part.maxY, width: part.width, height: part.height)
        }
        return CGRect(x: box.minX + own.minX * box.width, y: box.minY + own.minY * box.height,
                      width: own.width * box.width, height: own.height * box.height)
    }
}

import PhotosUI
import SwiftUI

struct SignatureView: View {
    private enum Way: String, CaseIterable, Identifiable {
        case draw = "Draw", type = "Type", photo = "Photo"

        var name: String {
            switch self {
            case .draw: return String(localized: "Draw")
            case .type: return String(localized: "Type")
            case .photo: return String(localized: "Photo")
            }
        }

        var id: String { rawValue }
    }

    @ObservedObject var model: ReaderModel
    /// Where to put it straight away, if the person tapped the page first.
    let spot: Spot?
    @Environment(\.dismiss) private var dismiss
    @Environment(\.verticalSizeClass) private var height
    @State private var way = Way.draw
    @State private var strokes: [[CGPoint]] = []
    @State private var name = ""
    @State private var photo: PhotosPickerItem?
    @State private var photoTask: Task<Void, Never>?
    @State private var fromPhoto: Signature?
    @State private var photoFailed = false
    @State private var ink = Palette.black
    @State private var remember = true
    @State private var changing = false
    @State private var forgetting = false

    var body: some View {
        NavigationStack {
            ScrollView {
                Group { if showsSaved, let saved = model.signature { savedSignature(saved) } else { maker } }
                    .padding(16)
                    .frame(maxWidth: 600)
                    .frame(maxWidth: .infinity)
            }
            // A stroke on the pad must not move the window.
            .scrollDisabled(way == .draw && !showsSaved)
            // Always in sight, because the window doesn't scroll while signing.
            .safeAreaInset(edge: .bottom) {
                if !showsSaved {
                    Toggle("Keep it on this device for next time", isOn: $remember).tint(.accentColor)
                        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
                        .padding(.horizontal, 16)
                        .padding(.vertical, 8)
                        .frame(maxWidth: 600)
                        .frame(maxWidth: .infinity)
                        .background(.bar)
                }
            }
            .scrollDismissesKeyboard(.interactively)
            .navigationTitle("Signature")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                // At the top, where the keyboard can't cover it.
                ToolbarItem(placement: .confirmationAction) {
                    if !showsSaved { Button("Use") { if let picture = made { use(picture, remember: remember) } }.disabled(!ready) }
                }
            }
        }
        .onDisappear { photoTask?.cancel() }
        .interactiveDismissDisabled(!strokes.isEmpty)
        .presentationDetents([.large])
    }

    private var showsSaved: Bool { model.signature != nil && !changing }

    private func savedSignature(_ picture: Signature) -> some View {
        VStack(spacing: 16) {
            Image(uiImage: picture.preview).resizable().scaledToFit().padding(16).frame(height: 180).frame(maxWidth: .infinity)
                .background(.white, in: RoundedRectangle(cornerRadius: 12))
                .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(.primary.opacity(0.2)))
                .accessibilityLabel("Your saved signature")
            Button { use(picture) } label: { Text("Use this signature").frame(maxWidth: .infinity).onAccent() }.buttonStyle(.borderedProminent).controlSize(.large)
            Button { changing = true } label: { Text("Make a new one").frame(maxWidth: .infinity) }.buttonStyle(.bordered).controlSize(.large)
            Button(role: .destructive) { forgetting = true } label: { DeleteLabel("Delete it from this device") }
                .padding(.top, 8)
                .confirmationDialog("Delete your signature?", isPresented: $forgetting, titleVisibility: .visible) {
                    Button("Delete", role: .destructive) { model.forgetSignature() }
                }
        }
    }

    private var maker: some View {
        VStack(spacing: 16) {
            Picker("How to sign", selection: $way) { ForEach(Way.allCases) { Text($0.name).tag($0) } }.pickerStyle(.segmented)
            ZStack {
                RoundedRectangle(cornerRadius: 12).fill(.white)
                switch way {
                case .draw: DrawingPad(strokes: $strokes, ink: Color(ink.color))
                case .type:
                    TextField("Your name", text: $name, prompt: Text("Your name").foregroundColor(.gray))
                        .font(Font(Fonts.signature(44)))
                        .foregroundStyle(Color(ink.color))
                        .multilineTextAlignment(.center)
                        .minimumScaleFactor(0.4)
                        .autocorrectionDisabled()
                        .padding(20)
                        .accessibilityIdentifier("typed-signature")
                case .photo:
                    if let fromPhoto { Image(uiImage: fromPhoto.preview).resizable().scaledToFit().padding(20) } else {
                        PhotosPicker(selection: $photo, matching: .images) {
                            Label(photoFailed ? "Try another photo" : "Choose a photo", systemImage: "photo")
                        }
                        .buttonStyle(.bordered)
                        .environment(\.colorScheme, .light)
                    }
                }
                RoundedRectangle(cornerRadius: 12).strokeBorder(.primary.opacity(0.2)).allowsHitTesting(false)
            }
            .frame(height: height == .compact ? 110 : 200)
            if height != .compact || photoFailed { Text(tip).font(.caption).foregroundStyle(.secondary).multilineTextAlignment(.center) }
            HStack {
                ColorDots(choices: Palette.inks, chosen: ink.color) { choice in
                    ink = choice
                    readPhoto()
                }
                Spacer()
                Button("Clear") {
                    strokes = []
                    name = ""
                    photo = nil
                    fromPhoto = nil
                    photoFailed = false
                    photoTask?.cancel()
                }
                .frame(minHeight: 44)
            }
        }
        .onChange(of: photo) { _ in readPhoto() }
    }

    private var tip: String {
        switch way {
        case .draw: return String(localized: "Sign with a finger or a pencil. This is a picture of your signature, not a certificate.")
        case .type: return String(localized: "This is a picture of your name, not a certificate.")
        case .photo: return photoFailed ? String(localized: "No signature was found. Use dark ink on plain white paper.") : String(localized: "Sign on white paper with a dark pen, and take a photo in good light.")
        }
    }

    private var ready: Bool {
        switch way {
        case .draw: return strokes.contains { $0.count > 1 }
        case .type: return !name.trimmingCharacters(in: .whitespaces).isEmpty
        case .photo: return fromPhoto != nil
        }
    }

    private var made: Signature? {
        switch way {
        case .draw: return SignatureMaker.drawn(strokes, ink: ink.color)
        case .type: return SignatureMaker.typed(name, ink: ink.color)
        case .photo: return fromPhoto
        }
    }

    private func readPhoto() {
        // An older photo that is still loading, or the older ink, must not come after this one.
        photoTask?.cancel()
        guard let photo else { return }
        let ink = ink.color
        photoTask = Task {
            let data = try? await photo.loadTransferable(type: Data.self)
            let picture = await Task.detached { data.flatMap(UIImage.init(data:)).flatMap { SignatureMaker.photographed($0, ink: ink) } }.value
            guard !Task.isCancelled else { return }
            fromPhoto = picture
            photoFailed = picture == nil
        }
    }

    private func use(_ picture: Signature, remember: Bool? = nil) {
        if let remember { model.keep(signature: picture, remember: remember) }
        model.fillTool = .signature
        dismiss()
        if let spot { model.place(.signature(picture), at: spot) } else { model.toast = String(localized: "Tap the page where you want to sign") }
    }
}

private struct DrawingPad: View {
    @Binding var strokes: [[CGPoint]]
    let ink: Color
    /// False again also when the system breaks the stroke off, which ends no gesture.
    @GestureState private var drawing = false
    /// Whether the last stroke goes on.
    @State private var isOpen = false

    var body: some View {
        Canvas { context, size in
            var line = Path()
            line.move(to: CGPoint(x: 24, y: size.height * 0.75))
            line.addLine(to: CGPoint(x: size.width - 24, y: size.height * 0.75))
            context.stroke(line, with: .color(.gray.opacity(0.4)), lineWidth: 1)
            for stroke in strokes {
                context.stroke(Path(Comments.smooth(stroke).cgPath), with: .color(ink), style: StrokeStyle(lineWidth: 3, lineCap: .round, lineJoin: .round))
            }
        }
        .contentShape(Rectangle())
        // A signature is not turned round in Dhivehi.
        .environment(\.layoutDirection, .leftToRight)
        .gesture(
            DragGesture(minimumDistance: 0)
                .updating($drawing) { _, drawing, _ in drawing = true }
                .onChanged { drag in
                    if isOpen, !strokes.isEmpty { strokes[strokes.count - 1].append(drag.location) } else {
                        isOpen = true
                        strokes.append([drag.location])
                    }
                }
                .onEnded { _ in isOpen = false }
        )
        .onChange(of: drawing) { if !$0 { isOpen = false } }
        .accessibilityLabel("Drawing area")
        .accessibilityIdentifier("drawing-area")
        .accessibilityAddTraits(.allowsDirectInteraction)
    }
}

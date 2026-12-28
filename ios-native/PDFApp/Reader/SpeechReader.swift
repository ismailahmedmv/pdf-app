import AVFoundation
import NaturalLanguage
import PDFKit
import UIKit

/// Reads pages with the voices that are on the device.
@MainActor
final class SpeechReader: NSObject, ObservableObject, AVSpeechSynthesizerDelegate {
    @Published private(set) var isActive = false
    @Published private(set) var isPaused = false
    @Published private(set) var page = 0
    @Published var speed = 1.0 { didSet { if isActive, speed != oldValue { restart() } } }

    private let voice = AVSpeechSynthesizer()
    private var document: PDFDocument?
    private var follow: ((Int, NSRange?) -> Void)?
    private var failed: ((String) -> Void)?
    private var current: AVSpeechUtterance?
    /// Where the words being read begin on the page, and how far the voice has come.
    private var offset = 0
    private var spoken = 0
    private var reading = 0

    override init() {
        super.init()
        voice.delegate = self
        // After a call, or when the app leaves the screen, the voice waits until the person goes on.
        for name in [AVAudioSession.interruptionNotification, UIApplication.didEnterBackgroundNotification] {
            NotificationCenter.default.addObserver(self, selector: #selector(interrupted), name: name, object: nil)
        }
    }

    @objc private func interrupted() {
        guard isActive, !isPaused else { return }
        voice.pauseSpeaking(at: .immediate)
        isPaused = true
    }

    func start(document: PDFDocument, page: Int, follow: @escaping (Int, NSRange?) -> Void, failed: @escaping (String) -> Void) {
        stop()
        self.document = document
        self.follow = follow
        self.failed = failed
        // Without this, the ring switch silences the voice.
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio)
        try? AVAudioSession.sharedInstance().setActive(true)
        isActive = true
        read(page, from: 0, first: true)
    }

    func stop() {
        guard isActive else { return }
        isActive = false
        isPaused = false
        current = nil
        voice.stopSpeaking(at: .immediate)
        follow?(page, nil)
        document = nil
        follow = nil
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }

    func togglePause() {
        if isPaused { voice.continueSpeaking() } else { voice.pauseSpeaking(at: .word) }
        isPaused.toggle()
    }

    func skip(_ pages: Int) {
        guard let document else { return }
        let next = page + pages
        guard (0..<document.pageCount).contains(next) else { return }
        read(next, from: 0)
    }

    private func restart() { read(page, from: spoken) }

    private func read(_ wanted: Int, from start: Int, first: Bool = false, noVoice skipped: Bool = false) {
        guard let document else { return }
        reading += 1
        current = nil
        voice.stopSpeaking(at: .immediate)
        isPaused = false

        var index = wanted, start = start, noVoice = skipped
        while index < document.pageCount {
            if index - wanted >= 20 {
                // Lets the screen go on in a long file.
                let round = reading, next = index, skipped = noVoice
                DispatchQueue.main.async { [weak self] in
                    if let self, self.isActive, self.reading == round { self.read(next, from: 0, first: first, noVoice: skipped) }
                }
                return
            }
            let text = (document.page(at: index)?.string ?? "") as NSString
            let rest = start < text.length ? text.substring(from: start) : ""
            if !rest.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                guard let chosen = Self.voice(for: rest) else {
                    // Go on with the next page that a voice can read.
                    noVoice = true
                    index += 1
                    start = 0
                    continue
                }
                page = index
                offset = start
                spoken = start
                let utterance = AVSpeechUtterance(string: rest)
                utterance.voice = chosen
                utterance.rate = min(AVSpeechUtteranceMaximumSpeechRate, AVSpeechUtteranceDefaultSpeechRate * Float(0.5 + speed / 2))
                current = utterance
                follow?(index, NSRange(location: start, length: 0))
                voice.speak(utterance)
                return
            }
            index += 1
            start = 0
        }
        let failed = failed
        stop()
        if noVoice { failed?(String(localized: "This device has no voice for the language on these pages.")) } else if first { failed?(PDFProblem.nothingToRead.errorDescription ?? "") }
    }

    private static func voice(for text: String) -> AVSpeechSynthesisVoice? {
        let sample = String(text.prefix(1000))
        let letters = sample.unicodeScalars.filter(\.properties.isAlphabetic)
        let thaana = letters.filter { (0x0780...0x07BF).contains($0.value) }.count
        if thaana * 2 > letters.count { return AVSpeechSynthesisVoice(language: "dv-MV") }
        guard let language = NLLanguageRecognizer.dominantLanguage(for: sample)?.rawValue else {
            return AVSpeechSynthesisVoice(language: nil)
        }
        // The person's own region first, such as British English.
        if AVSpeechSynthesisVoice.currentLanguageCode().hasPrefix(language) { return AVSpeechSynthesisVoice(language: nil) }
        return AVSpeechSynthesisVoice(language: language)
            ?? AVSpeechSynthesisVoice.speechVoices().first { $0.language.hasPrefix(language) }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, willSpeakRangeOfSpeechString range: NSRange, utterance: AVSpeechUtterance) {
        Task { @MainActor in
            guard utterance === current else { return }
            spoken = offset + range.location
            follow?(page, NSRange(location: spoken, length: range.length))
        }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        Task { @MainActor in
            guard utterance === current else { return }
            guard let document, page + 1 < document.pageCount else { stop(); return }
            read(page + 1, from: 0)
        }
    }
}

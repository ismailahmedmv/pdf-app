import Foundation

/// Some words that a search found, with what stands around them.
struct Snippet: Equatable, Sendable {
    var before = ""
    var match: String
    var after = ""
}

/// Finds words in the text of a page, as the search of PDFKit does: capitals and accents don't count, and words may go on
/// in the next line.
enum WordSearch {
    /// Without room around the words, and with single spaces between them.
    static func wanted(_ query: String) -> String { query.split(whereSeparator: \.isWhitespace).joined(separator: " ") }

    /// The ends of lines become spaces. Every letter keeps its place.
    static func flat(_ text: String) -> NSString {
        String(String.UnicodeScalarView(text.unicodeScalars.map { $0.value < 0x10000 && $0.properties.isWhitespace ? " " : $0 })) as NSString
    }

    /// `text` comes from `flat`.
    static func ranges(of words: String, in text: NSString, limit: Int) -> [NSRange] {
        guard !words.isEmpty else { return [] }
        var found: [NSRange] = [], start = 0
        while found.count < limit, start < text.length {
            let next = text.range(of: words, options: [.caseInsensitive, .diacriticInsensitive], range: NSRange(location: start, length: text.length - start))
            guard next.location != NSNotFound, next.length > 0 else { break }
            found.append(next)
            start = NSMaxRange(next)
        }
        return found
    }

    /// Whole words before and after the match. What is left out shows as "…".
    static func around(_ range: NSRange, in text: NSString) -> Snippet? {
        guard range.location != NSNotFound, range.length > 0, NSMaxRange(range) <= text.length else { return nil }
        // A letter stays together with its vowel sign.
        let match = text.rangeOfComposedCharacterSequences(for: range)
        let start = max(0, match.location - 24), end = min(text.length, NSMaxRange(match) + 90)
        var before = text.substring(with: NSRange(location: start, length: match.location - start))
        var after = text.substring(with: NSRange(location: NSMaxRange(match), length: end - NSMaxRange(match)))
        if start > 0 {
            // The first word may be cut, unless there is only one.
            before = "…" + (before.firstIndex(of: " ").map { String(before[before.index(after: $0)...]) } ?? "")
        }
        if end < text.length { after = (after.lastIndex(of: " ").map { String(after[..<$0]) } ?? "") + "…" }
        return Snippet(before: tidy(before), match: tidy(text.substring(with: match)), after: tidy(after))
    }

    private static func tidy(_ text: String) -> String { text.replacingOccurrences(of: #"\s+"#, with: " ", options: .regularExpression) }
}

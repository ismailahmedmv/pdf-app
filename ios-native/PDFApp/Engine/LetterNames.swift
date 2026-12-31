import Foundation

/// What the names of letters in older PDFs stand for, such as `comma` or `eacute`.
enum LetterNames {
    static func text(_ name: String) -> String? {
        // What comes after a dot only says how the letter looks.
        let name = String(name.prefix { $0 != "." })
        if name.count == 1 { return name }
        if let known = known[name] { return known }
        if name.hasPrefix("uni"), name.count == 7 { return letter(name.dropFirst(3)) }
        if name.hasPrefix("u"), (5...7).contains(name.count), let letter = letter(name.dropFirst()) { return letter }
        guard let first = name.first, first.isASCII, first.isLetter, let mark = marks[String(name.dropFirst())] else { return nil }
        return "\(first)\(mark)".precomposedStringWithCanonicalMapping
    }

    private static func letter(_ hex: Substring) -> String? { UInt32(hex, radix: 16).flatMap { UnicodeScalar($0) }.map { String($0) } }

    private static let marks = ["grave": "\u{300}", "acute": "\u{301}", "circumflex": "\u{302}", "tilde": "\u{303}", "macron": "\u{304}", "breve": "\u{306}",
                                "dotaccent": "\u{307}", "dieresis": "\u{308}", "ring": "\u{30A}", "hungarumlaut": "\u{30B}", "caron": "\u{30C}", "cedilla": "\u{327}", "ogonek": "\u{328}"]

    private static let known: [String: String] = {
        let names = """
        space exclam quotedbl numbersign dollar percent ampersand quotesingle parenleft parenright asterisk plus comma hyphen period slash \
        zero one two three four five six seven eight nine colon semicolon less equal greater question at
        """.split(separator: " ")
        var all: [String: String] = [:]
        for (index, name) in names.enumerated() { all[String(name)] = String(UnicodeScalar(UInt8(32 + index))) }
        let others = [
            "bracketleft": "[", "backslash": "\\", "bracketright": "]", "asciicircum": "^", "underscore": "_", "grave": "`", "braceleft": "{", "bar": "|",
            "braceright": "}", "asciitilde": "~", "quoteleft": "\u{2018}", "quoteright": "\u{2019}", "quotedblleft": "\u{201C}", "quotedblright": "\u{201D}",
            "quotesinglbase": "\u{201A}", "quotedblbase": "\u{201E}", "guillemotleft": "«", "guillemotright": "»", "guilsinglleft": "‹", "guilsinglright": "›",
            "endash": "–", "emdash": "—", "minus": "−", "bullet": "•", "periodcentered": "·", "ellipsis": "…", "dagger": "†", "daggerdbl": "‡", "fraction": "⁄",
            "ff": "ff", "fi": "fi", "fl": "fl", "ffi": "ffi", "ffl": "ffl", "dotlessi": "ı", "germandbls": "ß", "ae": "æ", "AE": "Æ", "oe": "œ", "OE": "Œ",
            "oslash": "ø", "Oslash": "Ø", "lslash": "ł", "Lslash": "Ł", "eth": "ð", "Eth": "Ð", "thorn": "þ", "Thorn": "Þ", "exclamdown": "¡", "questiondown": "¿",
            "cent": "¢", "sterling": "£", "yen": "¥", "Euro": "€", "currency": "¤", "florin": "ƒ", "section": "§", "paragraph": "¶", "copyright": "©",
            "registered": "®", "trademark": "™", "degree": "°", "plusminus": "±", "multiply": "×", "divide": "÷", "mu": "µ", "onequarter": "¼", "onehalf": "½",
            "threequarters": "¾", "onesuperior": "¹", "twosuperior": "²", "threesuperior": "³", "ordfeminine": "ª", "ordmasculine": "º", "brokenbar": "¦",
            "logicalnot": "¬", "perthousand": "‰", "acute": "´", "dieresis": "¨", "macron": "¯", "cedilla": "¸", "circumflex": "ˆ", "tilde": "˜", "nbspace": "\u{A0}",
        ]
        return all.merging(others) { $1 }
    }()
}

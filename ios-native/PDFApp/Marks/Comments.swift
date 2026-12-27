import PDFKit
import UIKit

enum MarkupStyle: String, CaseIterable, Identifiable {
    case highlight, underline, strike
    var id: String { rawValue }

    var type: PDFAnnotationSubtype {
        switch self {
        case .highlight: return .highlight
        case .underline: return .underline
        case .strike: return .strikeOut
        }
    }

    var name: String {
        switch self {
        case .highlight: return String(localized: "Highlight")
        case .underline: return String(localized: "Underline")
        case .strike: return String(localized: "Strike through")
        }
    }

    var symbol: String {
        switch self {
        case .highlight: return "highlighter"
        case .underline: return "underline"
        case .strike: return "strikethrough"
        }
    }
}

/// Makes the standard PDF comments, which other PDF apps can read.
enum Comments {
    /// One comment for each page that the selection touches.
    static func markup(_ style: MarkupStyle, over selection: PDFSelection, color: UIColor) -> [(PDFPage, PDFAnnotation)] {
        var lines: [PDFPage: [CGRect]] = [:]
        for line in selection.selectionsByLine() {
            for page in line.pages {
                let box = line.bounds(for: page)
                if box.width > 0.5, box.height > 0.5 { lines[page, default: []].append(box) }
            }
        }
        return lines.map { page, boxes in
            let whole = boxes.dropFirst().reduce(boxes[0]) { $0.union($1) }
            let mark = PDFAnnotation(bounds: whole, forType: style.type, withProperties: nil)
            mark.color = color
            // PDFKit wants the corners of every line, measured from the comment's own corner.
            mark.quadrilateralPoints = boxes.flatMap { box -> [NSValue] in
                let box = box.offsetBy(dx: -whole.minX, dy: -whole.minY)
                return [CGPoint(x: box.minX, y: box.maxY), CGPoint(x: box.maxX, y: box.maxY),
                        CGPoint(x: box.minX, y: box.minY), CGPoint(x: box.maxX, y: box.minY)].map(NSValue.init(cgPoint:))
            }
            return (page, sign(mark))
        }
    }

    static func note(_ text: String, at point: CGPoint, color: UIColor) -> PDFAnnotation {
        let size: CGFloat = 24
        let note = PDFAnnotation(bounds: CGRect(x: point.x - size / 2, y: point.y - size / 2, width: size, height: size),
                                 forType: .text, withProperties: nil)
        note.iconType = .note
        note.color = color
        note.contents = text
        return sign(note)
    }

    /// `points` are in the page's own coordinates, one list for each stroke.
    static func drawing(_ strokes: [[CGPoint]], color: UIColor, width: CGFloat) -> PDFAnnotation? {
        let all = strokes.flatMap { $0 }
        guard let first = all.first else { return nil }
        var box = CGRect(origin: first, size: .zero)
        for point in all { box = box.union(CGRect(origin: point, size: .zero)) }
        box = box.insetBy(dx: -width - 1, dy: -width - 1)
        let drawing = PDFAnnotation(bounds: box, forType: .ink, withProperties: nil)
        let border = PDFBorder()
        border.lineWidth = width
        drawing.border = border
        drawing.color = color
        for stroke in strokes {
            let path = smooth(stroke.map { CGPoint(x: $0.x - box.minX, y: $0.y - box.minY) })
            path.lineWidth = width
            drawing.add(path)
        }
        return sign(drawing)
    }

    static func smooth(_ points: [CGPoint]) -> UIBezierPath {
        let path = UIBezierPath()
        path.lineCapStyle = .round
        path.lineJoinStyle = .round
        guard let first = points.first else { return path }
        path.move(to: first)
        guard points.count > 2 else {
            path.addLine(to: points.count == 2 ? points[1] : CGPoint(x: first.x + 0.1, y: first.y))
            return path
        }
        for index in 1..<(points.count - 1) {
            let middle = CGPoint(x: (points[index].x + points[index + 1].x) / 2, y: (points[index].y + points[index + 1].y) / 2)
            // Short lines instead of a curve: PDFKit writes only the end points of curves in the list of
            // points that other apps and the eraser use.
            let start = path.currentPoint, control = points[index]
            for step in 1...4 {
                let t = CGFloat(step) / 4, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t
                path.addLine(to: CGPoint(x: a * start.x + b * control.x + c * middle.x, y: a * start.y + b * control.y + c * middle.y))
            }
        }
        path.addLine(to: points[points.count - 1])
        return path
    }

    /// No name is written into the file: the app doesn't know who is using it.
    private static func sign(_ annotation: PDFAnnotation) -> PDFAnnotation {
        annotation.modificationDate = Date()
        annotation.shouldPrint = true
        return annotation
    }

    // MARK: Listing

    /// The types that people think of as comments. Links, form fields and pop-ups are not.
    static func isComment(_ annotation: PDFAnnotation) -> Bool {
        guard let type = annotation.type else { return false }
        return ["Highlight", "Underline", "StrikeOut", "Squiggly", "Text", "Ink", "FreeText", "Square", "Circle", "Line", "Stamp"]
            .contains(type)
    }

    static func symbol(for annotation: PDFAnnotation) -> String {
        switch annotation.type {
        case "Highlight": return "highlighter"
        case "Underline", "Squiggly": return "underline"
        case "StrikeOut": return "strikethrough"
        case "Text": return "note.text"
        case "Ink": return "scribble"
        case "FreeText": return "textformat"
        case "Stamp": return "square.and.pencil"
        default: return "square.on.circle"
        }
    }

    static func name(for annotation: PDFAnnotation) -> String {
        if let placed = annotation as? PlacedItem {
            return placed.content.isText ? String(localized: "Text") : placed.content.spokenName
        }
        switch annotation.type {
        case "Highlight": return String(localized: "Highlight")
        case "Underline", "Squiggly": return String(localized: "Underline")
        case "StrikeOut": return String(localized: "Strike through")
        case "Text": return String(localized: "Note")
        case "Ink": return String(localized: "Drawing")
        case "FreeText": return String(localized: "Text")
        case "Stamp": return String(localized: "Placed on the page")
        default: return String(localized: "Shape")
        }
    }

    /// Whether a comment can hold words of its own that people see when they tap it.
    static func takesNote(_ annotation: PDFAnnotation) -> Bool {
        ["Highlight", "Underline", "StrikeOut", "Squiggly", "Text", "Ink", "Square", "Circle", "Line"].contains(annotation.type ?? "")
    }

    /// The words on the page under a highlight.
    static func markedText(_ annotation: PDFAnnotation) -> String? {
        guard ["Highlight", "Underline", "StrikeOut", "Squiggly"].contains(annotation.type ?? ""), let page = annotation.page else { return nil }
        let text = page.selection(for: annotation.bounds.insetBy(dx: 0, dy: annotation.bounds.height * 0.1))?.string
        return text?.trimmingCharacters(in: .whitespacesAndNewlines).replacingOccurrences(of: "\n", with: " ")
    }

    static func drawing(_ annotation: PDFAnnotation, isNear point: CGPoint, within reach: CGFloat) -> Bool {
        guard annotation.type == "Ink", annotation.bounds.insetBy(dx: -reach, dy: -reach).contains(point) else { return false }
        let local = CGPoint(x: point.x - annotation.bounds.minX, y: point.y - annotation.bounds.minY)
        guard let paths = annotation.paths, !paths.isEmpty else { return true }
        return paths.contains { path in
            path.cgPath.copy(strokingWithWidth: reach * 2, lineCap: .round, lineJoin: .round, miterLimit: 1).contains(local)
        }
    }
}

"""Makes large PDFs for the full test: many pages, large pictures, and a large form."""
import os
import sys


def write(path, pages, side, field=False):
    offsets = []
    with open(path, "wb") as out:
        def add(number, body, stream=None):
            offsets.append((number, out.tell()))
            out.write(b"%d 0 obj\n" % number + body)
            if stream is not None:
                out.write(b"\nstream\n" + stream + b"\nendstream")
            out.write(b"\nendobj\n")

        out.write(b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n")
        extra = b" /AcroForm << /Fields [4 0 R] /DA (/F 12 Tf 0 g) /DR << /Font << /F 3 0 R >> >> >>" if field else b""
        add(1, b"<< /Type /Catalog /Pages 2 0 R%s >>" % extra)
        kids = b" ".join(b"%d 0 R" % (10 + 3 * n) for n in range(pages))
        add(2, b"<< /Type /Pages /Count %d /Kids [%s] >>" % (pages, kids))
        add(3, b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
        if field:
            add(4, b"<< /Type /Annot /Subtype /Widget /FT /Tx /T (name) /F 4 /Rect [60 700 300 724] /P 10 0 R /DA (/F 12 Tf 0 g) >>")
        for n in range(pages):
            page = 10 + 3 * n
            lines = b"".join(b"0 -18 Td (Line %d: the garden is quiet and the path is long, page %d.) Tj " % (k + 1, n + 1) for k in range(24))
            words = b"BT /F 18 Tf 60 780 Td (Large file, page %d) Tj /F 11 Tf %sET" % (n + 1, lines)
            picture = b""
            if side:
                words += b" q 300 0 0 300 60 30 cm /I Do Q"
                picture = b" /XObject << /I %d 0 R >>" % (page + 2)
            annots = b" /Annots [4 0 R]" if field and n == 0 else b""
            add(page, b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents %d 0 R /Resources << /Font << /F 3 0 R >>%s >>%s >>" % (page + 1, picture, annots))
            add(page + 1, b"<< /Length %d >>" % len(words), words)
            if side:
                add(page + 2, b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /ColorSpace /DeviceRGB /BitsPerComponent 8 /Length %d >>" % (side, side, side * side * 3), os.urandom(side * side * 3))
        start = out.tell()
        out.write(b"xref\n0 1\n0000000000 65535 f \n")
        for number, place in offsets:
            out.write(b"%d 1\n%010d 00000 n \n" % (number, place))
        out.write(b"trailer << /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (max(n for n, _ in offsets) + 1, start))


folder = sys.argv[1]
os.makedirs(folder, exist_ok=True)
write(os.path.join(folder, "long.pdf"), 1000, 0)
write(os.path.join(folder, "heavy.pdf"), 60, 1300)
write(os.path.join(folder, "heavyform.pdf"), 20, 1300, field=True)

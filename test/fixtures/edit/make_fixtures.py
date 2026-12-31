"""Makes the PDFs in this folder, for the tests that take text and pictures out of pages.

Needs pypdf with cryptography. The .json files beside them say what an app has to find. They come from
test/engine/edit_test.dart and were read through by hand. For browser.pdf it needs a Chrome, and for those with
Dhivehi also LibreOffice and the fonts Noto Sans Thaana and FreeSerif. What they say is in dhivehi.txt, signs.txt and
numbers.txt.

Usage: python3 make_fixtures.py [path of Chrome]
"""

import base64
import html
import io
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zlib

from pypdf import PdfReader, PdfWriter
from pypdf.constants import UserAccessPermissions

OUT = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(OUT, "..", "..", "..")


def stream(content, extra=""):
    content = content.encode("latin-1") if isinstance(content, str) else content
    return b"<< /Length %d %s >>\nstream\n%s\nendstream" % (len(content), extra.encode(), content)


def pdf(objects):
    """Object 1 is the catalog."""
    out = io.BytesIO(b"%PDF-1.7\n")
    out.seek(0, 2)
    offsets = []
    for number, body in enumerate(objects, 1):
        offsets.append(out.tell())
        out.write(b"%d 0 obj\n" % number + (body.encode("latin-1") if isinstance(body, str) else body) + b"\nendobj\n")
    start = out.tell()
    out.write(b"xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1))
    for offset in offsets:
        out.write(b"%010d 00000 n \n" % offset)
    out.write(b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objects) + 1, start))
    return out.getvalue()


def save(name, data):
    with open(os.path.join(OUT, name), "wb") as file:
        file.write(data)


FONTS = (
    "<< /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> "
    "/F2 << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> "
    "/F3 << /Type /Font /Subtype /Type1 /BaseFont /Courier >> >>"
)
SHADING = (
    "<< /S1 << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 300 0] /Extend [true true] "
    "/Function << /FunctionType 2 /Domain [0 1] /N 1 /C0 [1 0.8 0.5] /C1 [0.5 0.8 1] >> >> >>"
)
# Two by two dots, red and green above blue and white.
DOTS = stream(
    bytes([255, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255]),
    "/Type /XObject /Subtype /Image /Width 2 /Height 2 /BitsPerComponent 8 /ColorSpace /DeviceRGB",
)


def pages(contents, extra=None, resources="", more=()):
    """One page of 300 by 400 for each of the contents. More objects start at number 6 + 2 for each page."""
    count = len(contents)
    kids = " ".join(f"{6 + i * 2} 0 R" for i in range(count))
    objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        f"<< /Type /Pages /Kids [{kids}] /Count {count} >>",
        FONTS,
        DOTS,
        f"<< /Font 3 0 R /Shading {SHADING} /XObject << /Dots 4 0 R {resources} >> >>",
    ]
    for i, content in enumerate(contents):
        turn = (extra or {}).get(i, "")
        objects.append(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources 5 0 R /Contents {7 + i * 2} 0 R {turn} >>"
        )
        objects.append(content if isinstance(content, bytes) and content.startswith(b"<<") else stream(content))
    return pdf([*objects, *more])


GRADIENT = "q 0 0 300 60 re W n /S1 sh Q\n"


def instructions():
    """Every way to show text, and text whose place follows from the text in front of it."""
    first = GRADIENT + """
BT /F1 14 Tf 30 350 Td (First line in one piece) Tj ET
BT 1 0 0 rg /F2 14 Tf 30 320 Td (Red ) Tj (words ) Tj 0 g /F1 14 Tf (then black) Tj ET
BT /F1 12 Tf 80 Tz 30 290 Td [-200 (Nar) 30 (row ) -120] TJ [-300] TJ [50 (letters) -4000 (far)] TJ 100 Tz ET
BT /F1 12 Tf 2 Tc 4 Tw 30 260 Td (Wide room ) Tj [(for all) ] TJ 0 Tc 0 Tw ET
BT /F1 12 Tf 16 TL 30 240 Td (Over) Tj (Below) ' 3 1 (and below again) " (, more) Tj ET
BT /F3 12 Tf 0 Tc 0 Tw 30 180 Td <4865782064696769747320> Tj (\\(brackets\\) \\101) Tj ET
BT /F1 12 Tf 30 150 Td () Tj [] TJ [()] TJ (After nothing) Tj ET
"""
    save("instructions.pdf", pages([first]))


def layout():
    """Columns, a small raised number, letters drawn twice to look bold, and lines that are not level."""
    first = """
BT /F1 12 Tf 30 350 Td (Name) Tj 120 0 Td (Price) Tj -120 -20 Td (Tea) Tj 120 0 Td (25) Tj ET
BT /F1 12 Tf 30 300 Td (Area in m) Tj /F1 7 Tf 5 Ts (2) Tj 0 Ts ET
BT /F1 12 Tf 30 270 Td (Thick) Tj 0.3 0 Td (Thick) Tj ET
BT /F1 12 Tf 0.5 w 2 Tr 30 250 Td (Outlined) Tj 0 Tr ET
BT /F1 12 Tf 0.866 0.5 -0.5 0.866 30 150 Tm (At an angle) Tj ET
BT /F1 12 Tf 0 1 -1 0 250 150 Tm (Going up) Tj ET
BT /F1 12 Tf -1 0 0 1 200 100 Tm (Mirror) Tj ET
BT /F1 12 Tf 3 Tr 30 60 Td (Unseen) Tj 0 Tr ET
BT /F1 1 Tf 12 0 0 12 30 40 Tm (Size in the matrix) Tj ET
BT /F1 12 Tf 30 -30 Td (Beside the page) Tj ET
"""
    save("layout.pdf", pages([first]))


def turned():
    """The same words, upright on pages that are turned. The first page does not start at 0, 0."""
    text = "BT /F1 14 Tf %s Tm (Upright words) Tj ET q 0.9 0.9 1 rg 100 100 50 50 re f Q\n"
    dots = "q %s cm /Dots Do Q\n"
    save(
        "turned.pdf",
        pages(
            [
                text % "1 0 0 1 60 340" + dots % "40 0 0 20 60 200",
                text % "0 1 -1 0 60 40" + dots % "0 40 -20 0 200 60",
                text % "-1 0 0 -1 240 60" + dots % "-40 0 0 -20 240 200",
                text % "0 -1 1 0 240 360" + dots % "0 -40 20 0 100 340",
            ],
            {0: "/CropBox [20 30 280 380]", 1: "/Rotate 90", 2: "/Rotate 180", 3: "/Rotate 270"},
        ),
    )


def shared():
    """Two pages with one stream and one list of pictures, one page in two parts, and one with text packed twice."""
    data = pages(
        [
            GRADIENT + "BT /F1 14 Tf 30 350 Td (On both pages) Tj ET q 100 0 0 50 30 200 cm /Dots Do Q\n",
            "BT /F1 14 Tf 30 350 Td (Not used) Tj ET",
            "BT /F1 14 Tf 30 350 Td (Part one) Tj",
            b"<< /Length 0 >>\nstream\n\nendstream",
        ]
    )
    data = data.replace(b"/Contents 9 0 R", b"/Contents 7 0 R")
    data = data.replace(b"/Contents 11 0 R ", b"/Contents [11 0 R 14 0 R]")
    packed = base64.a85encode(zlib.compress(b"BT /F1 14 Tf 30 350 Td (Packed twice) Tj ET")) + b"~>"
    body = data[: data.rindex(b"xref\n0")]
    parts = [part.split(b" obj\n", 1)[1] for part in body.split(b"\nendobj\n")[:-1]]
    parts[12] = stream(packed, "/Filter [/ASCII85Decode /FlateDecode]")
    parts.append(stream(" (and two) Tj ET"))
    save("shared.pdf", pdf(parts))
    return pdf(parts)


def spoken():
    """Words for screen readers and copying beside the text itself."""
    content = """
/Span << /MCID 0 /ActualText (Secret one) >> BDC BT /F1 14 Tf 30 350 Td (Secret one) Tj ET EMC
/Span /Words BDC BT /F1 14 Tf 30 320 Td (Secret two) Tj ET EMC
/P << /MCID 2 >> BDC BT /F1 14 Tf 30 290 Td (Stays) Tj ET EMC
"""
    data = pages([content])
    data = data.replace(b"/Font 3 0 R", b"/Properties << /Words << /MCID 1 /ActualText (Secret two) >> >> /Font 3 0 R")
    body = data[: data.rindex(b"xref\n0")]
    save("spoken.pdf", pdf([part.split(b" obj\n", 1)[1] for part in body.split(b"\nendobj\n")[:-1]]))


def pictures():
    """A scan with unseen words, a picture in the page itself, a nested drawing, and brackets that do not match."""
    scan = "q 300 0 0 400 0 0 cm /Dots Do Q BT /F1 14 Tf 3 Tr 30 350 Td (Words of the scan) Tj ET"
    inside = (
        b"q 60 0 0 60 30 300 cm BI /W 4 /H 4 /BPC 8 /CS /G ID \x00 EI \xff\x80\x90\xa0\x10\x20 EI\xf0\x30\x40 EI Q\n"
        b"q 20 0 0 20 150 300 cm /Dots Do Q q 20 0 0 20 200 300 cm /Dots Do Q\n"
        b"q /Nested Do Q BT /F1 14 Tf 30 250 Td (Below the pictures) Tj ET\n"
    )
    # Q without q, q without Q, and text that is not ended.
    loose = "Q Q q 2 0 0 2 0 0 cm BT /F1 7 Tf 15 175 Td (Twice as large) Tj 0 -20 Td (Left open) Tj"
    nested = stream(
        "BT /F1 14 Tf 30 200 Td (In a nested drawing) Tj ET",
        "/Type /XObject /Subtype /Form /BBox [0 0 300 400] /Resources << /Font 3 0 R >>",
    )
    save("pictures.pdf", pages([scan, stream(inside), loose], resources="/Nested 12 0 R", more=[nested]))


def unknown():
    """Packed in a way that apps need not know. The text can be read, but not changed."""
    content = b"BT /F1 14 Tf 30 350 Td (Packed in runs) Tj ET"
    packed = bytes([len(content) - 1]) + content + bytes([128])
    save("unknown.pdf", pages([stream(packed, "/Filter /RunLengthDecode")]))


def tagged():
    """The words are also in the structure for screen readers, in named facts and in what a program kept for itself."""
    page = (
        "/P << /MCID 0 >> BDC BT /F1 14 Tf 30 350 Td (Secret name) Tj ET EMC "
        "/P /Facts BDC BT /F1 14 Tf 30 320 Td (Secret sum) Tj ET EMC "
        "/P << /MCID 2 >> BDC BT /F1 14 Tf 30 290 Td (Open words) Tj ET EMC"
    )
    data = pdf([
        "<< /Type /Catalog /Pages 2 0 R /MarkInfo << /Marked true >> /StructTreeRoot 7 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /StructParents 0 /Contents 4 0 R /PieceInfo 5 0 R "
        f"/Resources << /Font {FONTS} /Properties << /Facts 6 0 R >> >> >>",
        stream(page),
        "<< /Maker << /LastModified (D:20260101) /Private (Secret name and Secret sum) >> >>",
        "<< /MCID 1 /ActualText (Secret sum) >>",
        "<< /Type /StructTreeRoot /K 8 0 R >>",
        "<< /Type /StructElem /S /Document /P 7 0 R /Pg 3 0 R /K [9 0 R 10 0 R 11 0 R] /Alt (About Secret name) >>",
        "<< /Type /StructElem /S /P /P 8 0 R /K 0 /ActualText (Secret name) /T (Secret name) /Lang (en) >>",
        "<< /Type /StructElem /S /P /P 8 0 R /K << /Type /MCR /Pg 3 0 R /MCID 1 >> /ActualText (Secret sum) >>",
        "<< /Type /StructElem /S /P /P 8 0 R /K [2] /ActualText (Open words) >>",
    ])
    save("tagged.pdf", data)
    return data


def scan():
    """A scan with its words unseen on top. The lists are not in the pages, and only the first page shows the scan."""
    seen = "BT /F1 14 Tf 30 350 Td (Another page) Tj ET"
    page = "q 300 0 0 400 0 0 cm /Scan Do Q BT 3 Tr /F1 14 Tf 30 350 Td (Words of the scan) Tj ET"
    objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        f"<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 /Resources << /Font {FONTS} /XObject << /Scan 5 0 R >> >> >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 6 0 R >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 7 0 R >>",
        DOTS, stream(page), stream(seen),
    ]
    save("scan.pdf", pdf(objects))


def locked(data):
    for name, method, limits in [("locked", "AES-256", False), ("locked_old", "RC4-128", False), ("limited", "AES-128", True)]:
        writer = PdfWriter(clone_from=PdfReader(io.BytesIO(data)))
        allowed = UserAccessPermissions.PRINT if limits else UserAccessPermissions.all()
        writer.encrypt("" if limits else "secret", "owner", algorithm=method, permissions_flag=allowed)
        writer.write(os.path.join(OUT, f"{name}.pdf"))


def browser(chrome):
    """Saved by Chrome, which writes Dhivehi and Arabic letter by letter."""
    fonts = os.path.join(ROOT, "assets", "fonts")
    dots = "data:image/png;base64," + base64.b64encode(png()).decode()
    page = f"""<meta charset=utf-8><title>Island</title><style>
@font-face{{font-family:T;src:url(file://{fonts}/NotoSansThaana-Regular.ttf)}}
@font-face{{font-family:A;src:url(file://{fonts}/NotoSansArabic-Regular.ttf)}}
@page{{size:400px 420px;margin:20px}} body{{margin:0;font:14px 'Liberation Sans'}}
.t{{font-family:T;direction:rtl}} .a{{font-family:A;direction:rtl}}
.g{{background:linear-gradient(90deg,#fc8,#8cf);height:30px}}</style>
<h2>Ferry times</h2><p>The boat leaves at 8:30, <b>not at 9:00</b>, from the north harbour.</p>
<p class=t>އައިޝަތު ނަސީމް މިއަދު މާލެއަށް ދިޔައެވެ.</p>
<p class=t>އަގަކީ 25.50 ރުފިޔާ (Tax ހިމެނޭ)</p>
<p class=a>مرحبا بكم في الجزيرة الجميلة، الساعة 8:30</p>
<div class=g>On a gradient</div><img width=60 src="{dots}"><p>After the picture</p>"""
    with tempfile.TemporaryDirectory() as folder:
        print_page(chrome, page, folder, "browser.pdf")


def print_page(chrome, page, folder, name):
    source = os.path.join(folder, "page.html")
    with open(source, "w", encoding="utf-8") as file:
        file.write(page)
    subprocess.run(
        [chrome, "--headless", "--no-sandbox", "--no-pdf-header-footer", "--allow-file-access-from-files",
         f"--print-to-pdf={os.path.join(OUT, name)}", source],
        check=True, stderr=subprocess.DEVNULL, timeout=60,
    )


def right_to_left(chrome, name, fonts):
    """The same lines from Chrome and from LibreOffice, on a page for each font. FreeSerif has narrow spaces and one shape
    for some pairs of Arabic letters, and Chrome writes its Dhivehi vowel signs as letters of their own. A line that
    starts with an English letter, or with a number and one, goes from left to right."""
    with open(os.path.join(OUT, f"{name}.txt"), encoding="utf-8") as file:
        lines = [line for line in file.read().split("\n") if line]
    way = {line: "ltr" if re.match(r"[0-9. ]*[A-Za-z]", line) else "rtl" for line in lines}
    texts = "".join(f"<p dir={way[line]}>{html.escape(line)}</p>" for line in lines)
    pages = "".join(f"<div style=\"font-family:'{font}'\">{texts}</div>" for font in fonts)
    height = max(420, 38 * len(lines))
    page = f"<meta charset=utf-8><style>@page{{size:400px {height}px;margin:20px}} body{{margin:0;font-size:14px}}"
    page += "p{margin:8px 0} div{break-after:page}</style>" + pages
    with tempfile.TemporaryDirectory() as folder:
        print_page(chrome, page, folder, f"{name}_browser.pdf")
        subprocess.run(
            ["soffice", f"-env:UserInstallation=file://{folder}/home", "--headless", "--convert-to",
             "pdf:writer_web_pdf_Export", "--outdir", folder, os.path.join(folder, "page.html")],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120,
        )
        shutil.copy(os.path.join(folder, "page.pdf"), os.path.join(OUT, f"{name}_office.pdf"))


def png():
    from PIL import Image

    out = io.BytesIO()
    Image.new("RGB", (20, 20), (200, 40, 40)).save(out, "PNG")
    return out.getvalue()


if __name__ == "__main__":
    instructions()
    layout()
    turned()
    data = shared()
    spoken()
    pictures()
    unknown()
    tagged()
    scan()
    locked(data)
    if len(sys.argv) > 1:
        browser(sys.argv[1])
        right_to_left(sys.argv[1], "dhivehi", ["Noto Sans Thaana", "FreeSerif"])
        right_to_left(sys.argv[1], "signs", ["FreeSerif"])
        right_to_left(sys.argv[1], "numbers", ["FreeSerif"])

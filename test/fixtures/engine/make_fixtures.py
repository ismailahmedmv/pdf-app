"""Makes the PDFs used by test/engine. Needs reportlab and pypdf.

Usage: python3 make_fixtures.py [output folder]
"""

import io
import os
import sys

from pypdf import PdfReader, PdfWriter
from pypdf.generic import BooleanObject, DecodedStreamObject, NameObject, RectangleObject
from reportlab.pdfgen import canvas

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))


def raw_pdf(objects, name):
    """Writes numbered objects by hand, for layouts the libraries do not make. Object 1 is the catalog."""
    out = io.BytesIO()
    out.write(b"%PDF-1.7\n")
    offsets = []
    for number, body in enumerate(objects, 1):
        offsets.append(out.tell())
        out.write(b"%d 0 obj\n" % number + body.encode("latin-1") + b"\nendobj\n")
    start = out.tell()
    out.write(b"xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1))
    for offset in offsets:
        out.write(b"%010d 00000 n \n" % offset)
    out.write(b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objects) + 1, start))
    with open(os.path.join(OUT, name), "wb") as file:
        file.write(out.getvalue())


def stream(content, extra=""):
    return f"<< /Length {len(content)} {extra}>>\nstream\n{content}\nendstream"


HELVETICA = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"


def turned():
    """Four 300 by 400 pages turned 0, 90, 180 and 270 degrees, each with a text field."""
    pages = " ".join(f"{4 + i * 3} 0 R" for i in range(4))
    fields = " ".join(f"{6 + i * 3} 0 R" for i in range(4))
    objects = [
        f"<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [{fields}] /DA (/Helv 12 Tf 0 g) "
        "/DR << /Font << /Helv 3 0 R >> >> >> >>",
        f"<< /Type /Pages /Kids [{pages}] /Count 4 >>",
        HELVETICA,
    ]
    for i in range(4):
        turn = i * 90
        content = f"BT /F1 18 Tf 60 200 Td (Turned {turn}) Tj ET"
        objects += [
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Rotate {turn} /Contents {5 + i * 3} 0 R "
            f"/Resources << /Font << /F1 3 0 R >> >> /Annots [{6 + i * 3} 0 R] >>",
            stream(content),
            f"<< /Type /Annot /Subtype /Widget /FT /Tx /T (box{turn}) /Rect [40 300 160 330] /F 4 "
            f"/P {4 + i * 3} 0 R /DA (/Helv 12 Tf 0 g) /MK << /R {turn} >> >>",
        ]
    raw_pdf(objects, "turned.pdf")


def offset_box():
    """A page whose crop box starts away from 0,0 and whose content leaves a scaled, flipped matrix behind."""
    content = "0.5 0 0 -0.5 0 800 cm\nBT /F1 36 Tf 1 0 0 -1 300 400 Tm (Offset page) Tj ET"
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [4 0 R 6 0 R] /Count 2 >>",
            HELVETICA,
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 600 800] /CropBox [100 150 400 650] /Contents 5 0 R "
            "/Resources << /Font << /F1 3 0 R >> >> >>",
            stream(content),
            "<< /Type /Page /Parent 2 0 R /MediaBox [-50 -50 550 750] /CropBox [100 150 400 650] /Rotate 90 "
            "/Contents 5 0 R /Resources << /Font << /F1 3 0 R >> >> >>",
        ],
        "offset.pdf",
    )


def nested():
    """Size, turn and resources are inherited from two different page tree nodes.

    The resources are shared, and hold each page's text as a form that only that page draws.
    """
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 4 /MediaBox [0 0 612 792] >>",
            "<< /Type /Pages /Parent 2 0 R /Kids [5 0 R 6 0 R] /Count 2 /MediaBox [0 0 300 400] "
            "/Resources << /XObject << /X1 13 0 R /X2 14 0 R >> /Font << /F1 9 0 R >> >> >>",
            "<< /Type /Pages /Parent 2 0 R /Kids [7 0 R 8 0 R] /Count 2 /MediaBox [0 0 500 200] /Rotate 90 "
            "/Resources << /XObject << /X1 15 0 R /X2 16 0 R >> /Font << /F1 9 0 R >> >> >>",
            "<< /Type /Page /Parent 3 0 R /Contents 10 0 R >>",
            "<< /Type /Page /Parent 3 0 R /Contents 11 0 R >>",
            "<< /Type /Page /Parent 4 0 R /Contents 10 0 R >>",
            "<< /Type /Page /Parent 4 0 R /Contents 11 0 R >>",
            HELVETICA,
            stream("/X1 Do"),
            stream("/X2 Do"),
            "null",
        ]
        + [
            stream(
                f"BT /F1 20 Tf 30 100 Td (Nested page {i}) Tj ET",
                "/Type /XObject /Subtype /Form /BBox [0 0 600 600] /Resources << /Font << /F1 9 0 R >> >> ",
            )
            for i in range(1, 5)
        ],
        "nested.pdf",
    )


def borrowed():
    """Page 1 draws a form that has no resources of its own and borrows the page's font. Page 2 has a private form."""
    form = "/Type /XObject /Subtype /Form /BBox [0 0 600 600] "
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [4 0 R 5 0 R] /Count 2 /MediaBox [0 0 300 400] /Resources 10 0 R >>",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Times-BoldItalic >>",
            "<< /Type /Page /Parent 2 0 R /Contents 6 0 R >>",
            "<< /Type /Page /Parent 2 0 R /Contents 7 0 R >>",
            stream("/X1 Do"),
            stream("/X2 Do"),
            stream("BT /F1 30 Tf 30 200 Td (Borrowed page 1) Tj ET", form),
            stream("BT /F1 30 Tf 30 200 Td (Borrowed page 2) Tj ET", form),
            "<< /Font << /F1 3 0 R >> /XObject << /X1 8 0 R /X2 9 0 R >> >>",
        ],
        "borrowed.pdf",
    )


def fields():
    """Every kind of field, with limits, on two pages."""
    target = io.BytesIO()
    page = canvas.Canvas(target, pageCompression=0, invariant=1)
    form = page.acroForm
    page.setFont("Helvetica", 18)
    page.drawString(72, 800, "Fields page 1")
    form.textfield(name="limited", x=72, y=740, width=200, height=24, maxlen=5)
    form.textfield(name="fixed", x=72, y=700, width=200, height=24, value="Locked in", fieldFlags="readOnly")
    form.textfield(name="notes", x=72, y=600, width=250, height=80, fieldFlags="multiline")
    form.checkbox(name="agree", x=72, y=560, size=20, checked=True)
    form.checkbox(name="frozen", x=120, y=560, size=20, fieldFlags="readOnly")
    for index, value in enumerate(["red", "green", "blue"]):
        form.radio(name="colour", value=value, x=72 + index * 40, y=520, size=20, selected=index == 0)
    form.choice(
        name="island", x=72, y=480, width=150, height=24, value="hdh",
        options=[("Male", "male"), ("Kulhudhuffushi", "hdh"), ("Fuvahmulah", "gn")],
    )
    form.listbox(
        name="meal", x=72, y=400, width=150, height=60, value="Fish",
        options=["Fish", "Rice", "Roshi"], fieldFlags="",
    )
    page.linkURL("https://example.com/", (72, 100, 200, 120))
    page.showPage()
    page.setFont("Helvetica", 18)
    page.drawString(72, 800, "Fields page 2")
    form.textfield(name="second", x=72, y=740, width=200, height=24, value="Page two value")
    page.showPage()
    page.save()
    with open(os.path.join(OUT, "fields.pdf"), "wb") as file:
        file.write(target.getvalue())


def shared_field():
    """One text field shown on two pages, and a group whose other member, on page 2, holds a private value.

    The limit of 6 characters is only on the parent of the shared field.
    """

    def widget(page, y, rest):
        return f"<< /Type /Annot /Subtype /Widget /Rect [50 {y} 250 {y + 24}] /F 4 /P {page} 0 R {rest} >>"

    appearance = stream(
        "/Tx BMC q BT /Helv 12 Tf 2 7 Td (Private value) Tj ET Q EMC",
        "/Type /XObject /Subtype /Form /BBox [0 0 200 24] /Resources << /Font << /Helv 3 0 R >> >> ",
    )
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [8 0 R 11 0 R] /DA (/Helv 12 Tf 0 g) "
            "/DR << /Font << /Helv 3 0 R >> >> >> >>",
            "<< /Type /Pages /Kids [4 0 R 5 0 R] /Count 2 >>",
            HELVETICA,
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 6 0 R /Annots [9 0 R 12 0 R] "
            "/Resources << /Font << /F1 3 0 R >> >> >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 7 0 R /Annots [10 0 R 13 0 R] "
            "/Resources << /Font << /F1 3 0 R >> >> >>",
            stream("BT /F1 18 Tf 50 350 Td (Shared page 1) Tj ET"),
            stream("BT /F1 18 Tf 50 350 Td (Shared page 2) Tj ET"),
            "<< /FT /Tx /T (both) /MaxLen 6 /DA (/Helv 12 Tf 0 g) /Kids [9 0 R 10 0 R] >>",
            widget(4, 300, "/Parent 8 0 R"),
            widget(5, 300, "/Parent 8 0 R"),
            "<< /T (group) /Kids [12 0 R 13 0 R] >>",
            widget(4, 200, "/Parent 11 0 R /FT /Tx /T (open) /V (Open value) /DA (/Helv 12 Tf 0 g)"),
            widget(5, 200, "/Parent 11 0 R /FT /Tx /T (private) /V (Private value) /DA (/Helv 12 Tf 0 g) "
                           "/AP << /N 14 0 R >>"),
            appearance,
        ],
        "shared.pdf",
    )


def signed():
    """Has a filled signature field. The signature itself is not real."""
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [4 0 R] /SigFlags 3 >> >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Annots [4 0 R] >>",
            "<< /Type /Annot /Subtype /Widget /FT /Sig /T (signature) /Rect [50 50 150 100] /F 4 /P 3 0 R /V 5 0 R >>",
            "<< /Type /Sig /Filter /Adobe.PPKLite /SubFilter /adbe.pkcs7.detached /Contents <00> /ByteRange [0 1 2 3] >>",
        ],
        "signed.pdf",
    )


def restricted():
    """Opens without a password, but its author allows no changes."""
    writer = PdfWriter(clone_from=PdfReader(os.path.join(OUT, "fields.pdf")))
    writer.encrypt("", "owner", algorithm="AES-256", permissions_flag=0b11111111111111111111000011010100)
    writer.write(os.path.join(OUT, "restricted.pdf"))



def boxes():
    """Tick boxes that share a name: two that exclude each other, and two that go together."""
    drawn = "/Type /XObject /Subtype /Form /BBox [0 0 20 20] "

    def box(x, y, parent, value, state):
        return (
            f"<< /Type /Annot /Subtype /Widget /Rect [{x} {y} {x + 20} {y + 20}] /F 4 /P 4 0 R /Parent {parent} 0 R "
            f"/AP << /N << /{value} 6 0 R /Off 7 0 R >> >> /AS /{state} >>"
        )

    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [8 0 R 11 0 R] >> >>",
            "<< /Type /Pages /Kids [4 0 R] /Count 1 >>",
            HELVETICA,
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 5 0 R "
            "/Annots [9 0 R 10 0 R 12 0 R 13 0 R] /Resources << /Font << /F1 3 0 R >> >> >>",
            stream("BT /F1 18 Tf 50 350 Td (Boxes) Tj ET"),
            stream("q 4 4 12 12 re f Q", drawn),
            stream("q Q", drawn),
            "<< /FT /Btn /T (pick) /V /A /Kids [9 0 R 10 0 R] >>",
            box(50, 300, 8, "A", "A"),
            box(100, 300, 8, "B", "Off"),
            "<< /FT /Btn /T (same) /V /Off /Kids [12 0 R 13 0 R] >>",
            box(50, 200, 11, "Yes", "Off"),
            box(100, 200, 11, "Yes", "Off"),
        ],
        "boxes.pdf",
    )


def clipped():
    """The page ends with only its lower left corner open for drawing."""
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Contents 4 0 R >>",
            stream("q 0 0 100 100 re W n 0 0 1 rg 10 10 50 50 re f"),
        ],
        "clipped.pdf",
    )


def covered():
    """A field with a solid background."""
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [4 0 R] >> >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Annots [4 0 R] >>",
            "<< /Type /Annot /Subtype /Widget /FT /Tx /T (name) /Rect [50 300 250 330] /F 4 /P 3 0 R "
            "/MK << /BG [1 1 0] >> /AP << /N 5 0 R >> >>",
            stream("1 1 0 rg 0 0 200 30 re f", "/Type /XObject /Subtype /Form /BBox [0 0 200 30] "),
        ],
        "covered.pdf",
    )


def old_font():
    """Page 1 uses a drawn font that borrows a picture from the list shared by both pages."""
    pixels = "".join(chr(value) for value in [0, 0, 0] * 4)
    page = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 400] /Resources 10 0 R /Contents {} 0 R >>"
    raw_pdf(
        [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>",
            page.format(4),
            stream("BT /T3 60 Tf 50 200 Td (aaa) Tj ET BT /F1 18 Tf 50 350 Td (Old page 1) Tj ET"),
            HELVETICA,
            page.format(7),
            stream("BT /F1 18 Tf 50 350 Td (Old page 2) Tj ET q 50 0 0 50 50 50 cm /Im2 Do Q"),
            stream(
                pixels,
                "/Type /XObject /Subtype /Image /Width 2 /Height 2 /ColorSpace /DeviceRGB /BitsPerComponent 8 ",
            ),
            stream("1000 0 d0 q 800 0 0 800 0 0 cm /Im1 Do Q"),
            "<< /Font << /F1 5 0 R /T3 11 0 R >> /XObject << /Im1 8 0 R /Im2 8 0 R >> >>",
            "<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] "
            "/CharProcs << /a 9 0 R >> /Encoding << /Type /Encoding /Differences [97 /a] >> "
            "/FirstChar 97 /LastChar 97 /Widths [1000] >>",
        ],
        "old_font.pdf",
    )


def cropped_form():
    """The first page of fields.pdf, cropped and moved away from 0,0; and again, turned."""
    writer = PdfWriter(clone_from=PdfReader(os.path.join(OUT, "fields.pdf")))
    for index, page in enumerate(writer.pages):
        page.cropbox = RectangleObject([50, 380, 400, 830])
        if index == 1:
            page.rotate(90)
    writer.write(os.path.join(OUT, "cropped_form.pdf"))


def second_form(name, is_dynamic):
    """A form that is also there as XFA. When dynamic, the XFA form is the only real one."""
    writer = PdfWriter(clone_from=PdfReader(os.path.join(OUT, "..", "form.pdf")))
    data = DecodedStreamObject()
    data.set_data(b"<xdp:xdp xmlns:xdp='http://ns.adobe.com/xdp/'><name>Old answer</name></xdp:xdp>")
    root = writer._root_object
    root["/AcroForm"].get_object()[NameObject("/XFA")] = writer._add_object(data)
    if is_dynamic:
        root[NameObject("/NeedsRendering")] = BooleanObject(True)
    writer.write(os.path.join(OUT, name))


def limited():
    """Opens without a password. Its pages may be changed, but not copied or printed."""
    writer = PdfWriter(clone_from=PdfReader(os.path.join(OUT, "..", "beta.pdf")))
    changes = 0x8 | 0x20 | 0x100 | 0x200 | 0x400
    writer.encrypt("", "owner", algorithm="AES-256", permissions_flag=0xFFFFF0C0 | changes)
    writer.write(os.path.join(OUT, "limited.pdf"))


def commented():
    """Comments as other apps make them, among links and form fields.

    Page 2 is turned and cropped, and lists a comment that is not there. The
    description for screen readers points to one of the comments.
    """
    objects = [
        None,
        "<< /Type /Pages /Kids [4 0 R 6 0 R] /Count 2 >>",
        HELVETICA,
        None,
        "<< /Type /Annot /Subtype /Widget /FT /Tx /T (name) /V (Kept) /Rect [40 20 160 50] /F 4 /P 4 0 R "
        "/DA (/Helv 12 Tf 0 g) >>",
        None,
        stream("BT /F1 18 Tf 40 340 Td (Marked words) Tj 0 -30 Td (and more) Tj ET"),
        "<< /Font << /F1 3 0 R >> >>",
    ]
    first, second = ["5 0 R"], []

    def add(body, page=first):
        objects.append(body)
        page.append(f"{len(objects)} 0 R")
        return len(objects)

    def annotation(subtype, rect, extra, page=first):
        return add(f"<< /Type /Annot /Subtype /{subtype} /Rect [{rect}] {extra} >>", page)

    def drawn(content, rect, extra=""):
        objects.append(stream(content, f"/Type /XObject /Subtype /Form /BBox [{rect}] {extra}"))
        return f"/AP << /N {len(objects)} 0 R >>"

    annotation("Link", "40 335 100 355", "/Border [0 0 0] /A << /S /URI /URI (https://example.com) >>")
    look = drawn(
        "/M gs 0.5 1 0.5 rg 40 335 110 20 re 40 305 80 20 re f",
        "40 305 150 355",
        "/Resources << /ExtGState << /M << /BM /Multiply >> >> >> ",
    )
    mark = len(objects) + 1
    annotation(
        "Highlight",
        "40 305 150 355",
        f"/F 4 /C [0.5 1 0.5] /CA 0.8 /T (Reader one) /Contents (Look\\rhere) /M (D:20240229101530+05'00') "
        f"/QuadPoints [40 355 150 355 40 335 150 335 40 325 120 325 40 305 120 305] /Popup {mark + 1} 0 R {look}",
    )
    annotation("Popup", "200 300 290 360", f"/F 28 /Parent {mark} 0 R")
    answer = len(objects) + 1
    annotation(
        "Text",
        "40 335 60 355",
        f"/F 28 /IRT {mark} 0 R /T (Reader two) /Contents (I agree) /M (D:20240301) /Popup {answer + 1} 0 R",
    )
    annotation("Popup", "200 200 290 260", f"/F 28 /Parent {answer} 0 R")
    tick = annotation("Text", "40 335 60 355", f"/F 28 /IRT {mark} 0 R /StateModel (Review) /State (Accepted)")
    annotation("Text", "40 335 60 355", f"/F 30 /IRT {mark} 0 R /Contents (Hidden answer)")
    annotation("Text", "40 335 60 355", f"/F 28 /IRT {tick} 0 R /Contents (Answer to a tick)")
    insertion = annotation("Caret", "150 330 160 340", "/F 4 /C [0 0 1] /Contents (other words)")
    annotation(
        "StrikeOut",
        "100 335 150 355",
        f"/F 4 /QuadPoints [100 355 150 355 100 335 150 335] /IRT {insertion} 0 R /RT /Group",
    )
    annotation(
        "FreeText",
        "40 250 140 270",
        "/F 4 /DA (/Helv 12 Tf 0 g) /Contents (Written on the page) "
        + drawn("BT /F1 12 Tf 42 255 Td (Written on the page) Tj ET", "40 250 140 270", "/Resources 8 0 R "),
    )
    annotation(
        "Ink",
        "40 200 100 240",
        "/F 4 /C [1 0 0] /BS << /W 3 >> /InkList [[42 202 70 238 98 202] [42 238 98 238]] "
        + drawn("1 0 0 RG 3 w 42 202 m 70 238 l 98 202 l S 42 238 m 98 238 l S", "40 200 100 240"),
    )
    annotation("Square", "120 200 180 240", "/F 4 /C [0 0 1] /BS << /W 2 >> /Contents (No look of its own)")
    annotation(
        "Text",
        "200 200 220 220",
        "/F 28 /C [0 1 1 0] /Contents (Plain) /RC (<body><p><b>Plain</b></p></body>) /Name /Comment",
    )
    annotation("Text", "200 170 220 190", "/F 668 /C [1 1 0] /Contents (Locked)")
    annotation("Stamp", "200 100 280 160", "/F 196 " + drawn("0 0 1 rg 200 100 80 60 re f", "200 100 280 160"))
    annotation("Text", "240 200 260 220", "/F 30 /Contents (Hidden)")
    annotation(
        "Text",
        "70 180 90 200",
        "/F 28 /C [1 0.8 0] /Contents <FEFF078B07A8078807AC078007A8> /M (yesterday)",
        second,
    )
    second.append("999 0 R")
    annotation("Underline", "120 80 140 300", "/QuadPoints [120 80 120 300 140 80 140 300]", second)

    page = "/Type /Page /Parent 2 0 R /Contents 7 0 R /Resources 8 0 R"
    objects[0] = (
        "<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [5 0 R] /DA (/Helv 12 Tf 0 g) "
        "/DR << /Font << /Helv 3 0 R >> >> >> /StructTreeRoot << /Type /StructTreeRoot "
        f"/K << /S /Annot /K << /Type /OBJR /Obj {insertion} 0 R /Pg 4 0 R >> >> >> >>"
    )
    objects[3] = f"<< {page} /MediaBox [0 0 300 400] /Annots [{' '.join(first)}] >>"
    objects[5] = (
        f"<< {page} /MediaBox [0 0 300 400] /CropBox [20 50 280 390] /Rotate 90 /Annots [{' '.join(second)}] >>"
    )
    raw_pdf(objects, "commented.pdf")


def comments_only():
    """Opens without a password. Its author allows nothing but comments."""
    writer = PdfWriter(clone_from=PdfReader(os.path.join(OUT, "commented.pdf")))
    writer.encrypt("", "owner", algorithm="AES-256", permissions_flag=0xFFFFF0C0 | 0x20)
    writer.write(os.path.join(OUT, "comments_only.pdf"))


turned()
offset_box()
nested()
borrowed()
fields()
shared_field()
signed()
restricted()
boxes()
clipped()
covered()
old_font()
cropped_form()
second_form("second_form.pdf", is_dynamic=False)
second_form("dynamic_form.pdf", is_dynamic=True)
limited()
commented()
comments_only()

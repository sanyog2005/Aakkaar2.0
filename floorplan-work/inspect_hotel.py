import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\hotel+restrawnt.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
doc = fitz.open(pdf)
print("pages", doc.page_count)
for i, page in enumerate(doc):
    print("--- page", i, "rect", page.rect)
    data = page.get_text("dict")
    n_img = 0
    n_text = 0
    for block in data["blocks"]:
        if block.get("type") != 0:
            n_img += 1
            print("IMAGE", [round(v, 1) for v in block["bbox"]])
            continue
        for line in block["lines"]:
            n_text += 1
            parts = []
            for span in line["spans"]:
                box = [round(v, 1) for v in span["bbox"]]
                parts.append(repr(span["text"]) + " " + str(box))
            print(" | ".join(parts))
    print("images", n_img, "textlines", n_text)
    drawings = page.get_drawings()
    print("drawings", len(drawings))

page = doc[0]
mat = fitz.Matrix(120 / 72, 120 / 72)
pix = page.get_pixmap(matrix=mat, alpha=False)
pix.save(os.path.join(out, "hotel_render.png"))
print("png", pix.width, pix.height)

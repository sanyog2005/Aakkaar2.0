import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\3BHK-house-plan-with-car-parking-2.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
doc = fitz.open(pdf)
print("pages", doc.page_count)
for i, page in enumerate(doc):
    print("--- page", i, "rect", page.rect)
    data = page.get_text("dict")
    for block in data["blocks"]:
        if block.get("type") != 0:
            print("IMAGE", [round(v, 1) for v in block["bbox"]])
            continue
        for line in block["lines"]:
            parts = []
            for span in line["spans"]:
                box = [round(v, 1) for v in span["bbox"]]
                parts.append(repr(span["text"]) + " " + str(box) + " size=" + str(round(span["size"], 1)))
            print(" | ".join(parts))

page = doc[0]
mat = fitz.Matrix(110 / 72, 110 / 72)
pix = page.get_pixmap(matrix=mat, alpha=False)
pix.save(os.path.join(out, "bhk3_render.png"))
print("png", pix.width, pix.height)

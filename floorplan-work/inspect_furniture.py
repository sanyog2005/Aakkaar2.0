import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\furniture.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
doc = fitz.open(pdf)
print("pages", doc.page_count)
page = doc[0]
print("rect", page.rect)
data = page.get_text("dict")
for block in data["blocks"]:
    if block.get("type") != 0:
        continue
    for line in block["lines"]:
        parts = []
        for span in line["spans"]:
            box = [round(v, 1) for v in span["bbox"]]
            parts.append(repr(span["text"]) + " " + str(box))
        print(" | ".join(parts))

mat = fitz.Matrix(140 / 72, 140 / 72)
pix = page.get_pixmap(matrix=mat, alpha=False)
pix.save(os.path.join(out, "furniture_render.png"))
print("png", pix.width, pix.height)

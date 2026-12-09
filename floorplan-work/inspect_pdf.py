import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\plotSize15by30.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
os.makedirs(out, exist_ok=True)

doc = fitz.open(pdf)
page = doc[0]
mat = fitz.Matrix(160 / 72, 160 / 72)
pix = page.get_pixmap(matrix=mat, alpha=False)
pix.save(os.path.join(out, "plan_render.png"))
print("png", pix.width, pix.height)

data = page.get_text("dict")
for block in data["blocks"]:
    if block.get("type") != 0:
        continue
    for line in block["lines"]:
        parts = []
        for span in line["spans"]:
            box = [round(v, 1) for v in span["bbox"]]
            parts.append(repr(span["text"]) + " size=" + f"{span['size']:.1f} " + str(box))
        print(" | ".join(parts))

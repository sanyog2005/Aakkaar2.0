"""Map structural lines into feet and crop the plan for reading openings."""
import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\plotSize15by30.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
page = fitz.open(pdf)[0]

X0, Y0 = 151.2, 117.1
PPF = (439.4 - 151.2) / 15.0  # points per foot


def ft_x(x):
    return (x - X0) / PPF


def ft_y(y):
    return (y - Y0) / PPF


drawings = page.get_drawings()
print(f"pt/ft {PPF:.4f}  4.5in = {4.5/12:.4f} ft = {4.5/12*PPF:.2f} pt")

# Black structural segments longer than 12 pt
walls = []
for d in drawings:
    color = d.get("color")
    if not color or max(color) > 0.2:
        continue
    width = d.get("width") or 0
    for item in d["items"]:
        if item[0] != "l":
            continue
        x1, y1, x2, y2 = item[1].x, item[1].y, item[2].x, item[2].y
        if abs(y2 - y1) < 0.8 and abs(x2 - x1) > 12:
            walls.append(("H", round(ft_y((y1 + y2) / 2), 3), round(ft_x(min(x1, x2)), 3), round(ft_x(max(x1, x2)), 3), round(width, 2)))
        elif abs(x2 - x1) < 0.8 and abs(y2 - y1) > 12:
            walls.append(("V", round(ft_x((x1 + x2) / 2), 3), round(ft_y(min(y1, y2)), 3), round(ft_y(max(y1, y2)), 3), round(width, 2)))

print("\nH lines y, x0, x1")
for row in sorted(w for w in walls if w[0] == "H"):
    print(row)
print("\nV lines x, y0, y1")
for row in sorted(w for w in walls if w[0] == "V"):
    print(row)

# Crops of the plan body (building bbox plus margin), 220 dpi
body = fitz.Rect(130, 80, 490, 790)
mat = fitz.Matrix(220 / 72, 220 / 72)
pix = page.get_pixmap(matrix=mat, clip=body, alpha=False)
pix.save(os.path.join(out, "plan_body.png"))
print("body", pix.width, pix.height)

# Four vertical bands of the body for closer reading
h = pix.height
w = pix.width
for i, name in enumerate(("back", "mid", "front", "stoop")):
    clip_img = fitz.Pixmap(pix, fitz.IRect(0, int(h * i / 4), w, int(h * (i + 1) / 4) + 8))
    clip_img.save(os.path.join(out, f"band_{name}.png"))

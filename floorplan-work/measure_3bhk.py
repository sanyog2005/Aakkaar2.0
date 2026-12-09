"""Wall grid from the raster 3 BHK sheet, plus cell crops for OCR."""
import os

import fitz
import numpy as np
from PIL import Image, ImageDraw

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\3BHK-house-plan-with-car-parking-2.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
page = fitz.open(pdf)[0]
scale = 220 / 72
pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
png = os.path.join(out, "bhk3_hi.png")
pix.save(png)
im = Image.open(png).convert("L")
arr = np.asarray(im)
h, w = arr.shape
print("size", w, h)
dark = arr < 70

# Longest consecutive run per row/col via difference of indices is heavy; use a simple count of dark pixels
row_count = dark.sum(axis=1)
col_count = dark.sum(axis=0)
ys = np.where(row_count > w * 0.55)[0]
xs = np.where(col_count > h * 0.42)[0]
print("border y", int(ys[0]), int(ys[-1]), "n", len(ys))
print("border x", int(xs[0]), int(xs[-1]), "n", len(xs))
y0, y1 = int(ys[0]), int(ys[-1])
x0, x1 = int(xs[0]), int(xs[-1])

band = 10
inner = dark[y0 + band : y1 - band, x0 + band : x1 - band]
ih, iw = inner.shape
row_frac = inner.mean(axis=1)
col_frac = inner.mean(axis=0)

def clusters(frac, thresh, gap):
    hot = np.where(frac >= thresh)[0]
    if len(hot) == 0:
        return []
    groups = [[int(hot[0])]]
    for p in hot[1:]:
        p = int(p)
        if p - groups[-1][-1] <= gap:
            groups[-1].append(p)
        else:
            groups.append([p])
    rows = []
    for g in groups:
        if len(g) < 3:
            continue
        rows.append((round(sum(g) / len(g) + (y0 + band if False else 0), 1), len(g), g[0], g[-1]))
    return rows

print("\nH walls inside, thresh 0.32 (offset from inner top)")
for center, thick, a, b in clusters(row_frac, 0.32, 4):
    print("y", a + y0 + band, "to", b + y0 + band, "thick", thick, "center", round((a + b) / 2 + y0 + band, 1))
print("\nV walls inside, thresh 0.18")
for center, thick, a, b in clusters(col_frac, 0.18, 4):
    print("x", a + x0 + band, "to", b + x0 + band, "thick", thick, "center", round((a + b) / 2 + x0 + band, 1))

print("\nstrong rows y frac")
order = np.argsort(-row_frac)
shown = 0
last = -99
for i in order:
    if row_frac[i] < 0.2:
        break
    y = int(i) + y0 + band
    if abs(y - last) < 6:
        continue
    print(y, round(float(row_frac[i]), 3))
    last = y
    shown += 1
    if shown > 25:
        break

print("\nstrong cols x frac")
order = np.argsort(-col_frac)
shown = 0
last = -99
for i in order:
    if col_frac[i] < 0.12:
        break
    x = int(i) + x0 + band
    if abs(x - last) < 6:
        continue
    print(x, round(float(col_frac[i]), 3))
    last = x
    shown += 1
    if shown > 25:
        break

overlay = im.convert("RGB")
dr = ImageDraw.Draw(overlay)
for i, s in enumerate(row_frac):
    if s >= 0.32:
        y = i + y0 + band
        dr.line([(x0, y), (x1, y)], fill=(220, 60, 40))
for i, s in enumerate(col_frac):
    if s >= 0.18:
        x = i + x0 + band
        dr.line([(x, y0), (x, y1)], fill=(40, 90, 200))
overlay.resize((overlay.width // 2, overlay.height // 2)).save(os.path.join(out, "bhk3_walls.png"))

plan = im.crop((x0, y0, x1 + 1, y1 + 1))
pw, ph = plan.size
print("\nplan px", pw, ph, "outer ft if 40 wide", round(pw / 40, 2), "if 50 tall", round(ph / 50, 2))
for r in range(4):
    for c in range(3):
        box = (c * pw // 3, r * ph // 4, (c + 1) * pw // 3, (r + 1) * ph // 4)
        crop = plan.crop(box).resize((box[2] - box[0]) * 2, Image.Resampling.NEAREST) if False else plan.crop(box)
        crop = crop.resize((crop.width * 2, crop.height * 2), Image.Resampling.LANCZOS)
        crop.save(os.path.join(out, f"bhk3_{r}{c}.png"))
print("crops saved")

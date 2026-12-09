"""Color extents that locate stairs, windows, and furniture."""
import fitz

page = fitz.open(r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\furniture.pdf")[0]
X0, Y0, PPF = 253.2, 90.8, 60.4 / 3.0

def ft(x, y):
    return round((x - X0) / PPF, 2), round((y - Y0) / PPF, 2)

buckets = {}
for d in page.get_drawings():
    color = d.get("color")
    if not color:
        continue
    key = tuple(round(c, 2) for c in color)
    rect = d["rect"]
    buckets.setdefault(key, []).append(rect)

for key, rects in sorted(buckets.items(), key=lambda kv: -len(kv[1])):
    if len(rects) < 3:
        continue
    x0 = min(r.x0 for r in rects)
    y0 = min(r.y0 for r in rects)
    x1 = max(r.x1 for r in rects)
    y1 = max(r.y1 for r in rects)
    a, b = ft(x0, y0)
    c, e = ft(x1, y1)
    print(f"{key} n={len(rects):4}  x {a:6.2f}-{c:6.2f}  z {b:6.2f}-{e:6.2f}")

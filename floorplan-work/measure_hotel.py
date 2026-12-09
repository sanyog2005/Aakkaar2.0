"""Long axis-aligned strokes on the hotel sheet, in PDF points."""
import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\hotel+restrawnt.pdf"
page = fitz.open(pdf)[0]
drawings = page.get_drawings()

widths = {}
colors = {}
for d in drawings:
    w = round(d.get("width") or 0, 2)
    widths[w] = widths.get(w, 0) + 1
    c = d.get("color")
    key = None if not c else tuple(round(x, 2) for x in c)
    colors[key] = colors.get(key, 0) + 1
print("widths", sorted(widths.items(), key=lambda kv: -kv[1])[:20])
print("colors", sorted(colors.items(), key=lambda kv: -kv[1])[:15])

def near_black(c):
    return bool(c) and max(c) < 0.25

h_rows = []
v_rows = []
for d in drawings:
    color = d.get("color")
    stroke = d.get("width") or 0
    if stroke < 0.4:
        continue
    if not near_black(color):
        continue
    for item in d["items"]:
        if item[0] != "l":
            continue
        x1, y1, x2, y2 = item[1].x, item[1].y, item[2].x, item[2].y
        dx, dy = abs(x2 - x1), abs(y2 - y1)
        length = (dx * dx + dy * dy) ** 0.5
        if length < 25:
            continue
        if dy < 0.8:
            h_rows.append((round((y1 + y2) / 2, 1), round(length, 1), round(min(x1, x2), 1), round(max(x1, x2), 1), round(stroke, 2)))
        elif dx < 0.8:
            v_rows.append((round((x1 + x2) / 2, 1), round(length, 1), round(min(y1, y2), 1), round(max(y1, y2), 1), round(stroke, 2)))

def cluster(rows, tol=1.6):
    rows = sorted(rows)
    groups = []
    for row in rows:
        if not groups or abs(row[0] - groups[-1][0][0]) > tol:
            groups.append([row])
        else:
            groups[-1].append(row)
    out = []
    for g in groups:
        pos = sum(r[0] for r in g) / len(g)
        longest = max(r[1] for r in g)
        span0 = min(r[2] for r in g)
        span1 = max(r[3] for r in g)
        thick = max(r[4] for r in g)
        if longest > 40:
            out.append((round(pos, 1), round(longest, 1), round(span0, 1), round(span1, 1), round(thick, 2), len(g)))
    return out

print("\nH y longest x0 x1 stroke n")
for row in cluster(h_rows):
    print(row)
print("\nV x longest y0 y1 stroke n")
for row in cluster(v_rows):
    print(row)

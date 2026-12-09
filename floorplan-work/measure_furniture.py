"""Structural lines and door-swing radii for the 2 BHK sheet."""
import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\furniture.pdf"
page = fitz.open(pdf)[0]
drawings = page.get_drawings()

def near_black(c):
    return bool(c) and max(c) < 0.2

h_rows = []
v_rows = []
arcs = []
for d in drawings:
    color = d.get("color")
    for item in d["items"]:
        kind = item[0]
        if kind == "l":
            x1, y1, x2, y2 = item[1].x, item[1].y, item[2].x, item[2].y
            dx, dy = abs(x2 - x1), abs(y2 - y1)
            length = (dx * dx + dy * dy) ** 0.5
            if length < 18:
                continue
            if near_black(color) and dy < 0.8:
                h_rows.append((round((y1 + y2) / 2, 1), round(length, 1), round(min(x1, x2), 1), round(max(x1, x2), 1)))
            elif near_black(color) and dx < 0.8:
                v_rows.append((round((x1 + x2) / 2, 1), round(length, 1), round(min(y1, y2), 1), round(max(y1, y2), 1)))
        elif kind == "c":
            pts = [p for p in item[1:] if hasattr(p, "x")]
            if len(pts) < 2:
                continue
            xs = [p.x for p in pts]
            ys = [p.y for p in pts]
            w = max(xs) - min(xs)
            h = max(ys) - min(ys)
            if 8 < max(w, h) < 80:
                arcs.append((round(min(xs), 1), round(min(ys), 1), round(w, 1), round(h, 1), None if not color else [round(c, 2) for c in color]))

def cluster(rows, tol=1.4):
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
        if longest > 30:
            out.append((round(pos, 1), round(longest, 1), round(span0, 1), round(span1, 1), len(g)))
    return out

print("H y longest x0 x1 n")
for row in cluster(h_rows):
    print(row)
print("\nV x longest y0 y1 n")
for row in cluster(v_rows):
    print(row)
print("\nARCS", len(arcs))
for arc in arcs:
    if max(arc[2], arc[3]) > 20:
        print(arc)

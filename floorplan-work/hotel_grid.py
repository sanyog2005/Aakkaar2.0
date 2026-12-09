"""Wall grid of the hotel building, in feet from the outer top-left."""
import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\hotel+restrawnt.pdf"
page = fitz.open(pdf)[0]
X0, Y0, PPF = 144.4, 306.4, 4.3625

h_rows = []
v_rows = []
for d in page.get_drawings():
    color = d.get("color")
    stroke = d.get("width") or 0
    if stroke < 0.45 or not color or max(color) > 0.25:
        continue
    for item in d["items"]:
        kind = item[0]
        if kind == "l":
            x1, y1, x2, y2 = item[1].x, item[1].y, item[2].x, item[2].y
        elif kind == "re":
            r = item[1]
            # rectangle edges
            segs = [
                (r.x0, r.y0, r.x1, r.y0),
                (r.x0, r.y1, r.x1, r.y1),
                (r.x0, r.y0, r.x0, r.y1),
                (r.x1, r.y0, r.x1, r.y1),
            ]
            for x1, y1, x2, y2 in segs:
                dx, dy = abs(x2 - x1), abs(y2 - y1)
                length = (dx * dx + dy * dy) ** 0.5
                if length < 8:
                    continue
                if dy < 0.7:
                    h_rows.append(((y1 + y2) / 2, min(x1, x2), max(x1, x2)))
                elif dx < 0.7:
                    v_rows.append(((x1 + x2) / 2, min(y1, y2), max(y1, y2)))
            continue
        else:
            continue
        dx, dy = abs(x2 - x1), abs(y2 - y1)
        length = (dx * dx + dy * dy) ** 0.5
        if length < 8:
            continue
        if dy < 0.7:
            h_rows.append(((y1 + y2) / 2, min(x1, x2), max(x1, x2)))
        elif dx < 0.7:
            v_rows.append(((x1 + x2) / 2, min(y1, y2), max(y1, y2)))

def merge(rows, tol=2.2):
    rows = sorted(rows)
    groups = []
    for pos, a, b in rows:
        placed = False
        for g in groups:
            if abs(pos - g[0]) <= tol and not (b < g[1] - 8 or a > g[2] + 8):
                n = g[3] + 1
                g[0] = (g[0] * g[3] + pos) / n
                g[1] = min(g[1], a)
                g[2] = max(g[2], b)
                g[3] = n
                placed = True
                break
        if not placed:
            groups.append([pos, a, b, 1])
    return groups

print("H z_ft x0_ft x1_ft span")
for pos, a, b, n in sorted(merge(h_rows), key=lambda g: g[0]):
    if b - a < 12:
        continue
    if not (180 < pos < 760 and 120 < a < 430):
        continue
    print(round((pos - Y0) / PPF, 2), round((a - X0) / PPF, 2), round((b - X0) / PPF, 2), n)

print("\nV x_ft z0_ft z1_ft")
for pos, a, b, n in sorted(merge(v_rows), key=lambda g: g[0]):
    if b - a < 12:
        continue
    if not (120 < pos < 430 and 180 < a < 760):
        continue
    print(round((pos - X0) / PPF, 2), round((a - Y0) / PPF, 2), round((b - Y0) / PPF, 2), n)
